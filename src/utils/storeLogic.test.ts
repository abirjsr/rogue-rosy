import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BOX_MIX,
  addToCart,
  adjustBoxMix,
  calculateItemCount,
  calculateShipping,
  calculateSubtotal,
  clamp,
  countBoxJars,
  createProductCartItem,
  createSubscriptionCartItem,
  formatCurrency,
  formatMixSummary,
  isBoxMixValid,
  isValidEmail,
  removeFromCart,
  updateCartQuantity,
  validateCheckoutForm,
  validateContactForm,
} from './storeLogic';

test('cart add merges identical SKU and keeps separate pack sizes distinct', () => {
  const single = createProductCartItem('blood-orange', 'single');
  const pack = createProductCartItem('blood-orange', 'three-pack');

  let cart = addToCart([], single);
  cart = addToCart(cart, single);
  cart = addToCart(cart, pack);

  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 2);
  assert.equal(cart[1].quantity, 1);
  assert.equal(calculateItemCount(cart), 3);
  assert.equal(calculateSubtotal(cart), 14 * 2 + 36);
});

test('cart quantity updates remove items when decremented to zero', () => {
  const item = createProductCartItem('strawberry', 'single');
  let cart = addToCart([], item);
  cart = updateCartQuantity(cart, item.key, 1);
  assert.equal(cart[0].quantity, 2);

  cart = updateCartQuantity(cart, item.key, -2);
  assert.equal(cart.length, 0);
  assert.equal(calculateSubtotal(cart), 0);
});

test('removeFromCart removes matching key only', () => {
  const a = createProductCartItem('blueberry', 'single');
  const b = createProductCartItem('strawberry', 'single');
  const cart = removeFromCart(addToCart(addToCart([], a), b), a.key);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].key, b.key);
});

test('shipping is $6 below $40, free at/above $40, and free for subscriptions', () => {
  assert.equal(calculateShipping([]), 0);
  assert.equal(calculateShipping([createProductCartItem('blueberry', 'single')]), 6);
  assert.equal(calculateShipping([createProductCartItem('blueberry', 'three-pack')]), 6);

  const fourJars = { ...createProductCartItem('blueberry', 'single'), quantity: 3 };
  assert.equal(calculateSubtotal([fourJars]), 42);
  assert.equal(calculateShipping([fourJars]), 0);

  const sub = createSubscriptionCartItem('monthly', DEFAULT_BOX_MIX);
  assert.equal(sub.unitPrice, 32);
  assert.equal(calculateShipping([sub]), 0);
});

test('subscription box mix enforces 0..3 bounds and total of 3 jars', () => {
  assert.equal(countBoxJars(DEFAULT_BOX_MIX), 3);
  assert.equal(isBoxMixValid(DEFAULT_BOX_MIX), true);

  // Cannot exceed 3 jars
  const unchanged = adjustBoxMix(DEFAULT_BOX_MIX, 'blueberry', 1);
  assert.deepEqual(unchanged, DEFAULT_BOX_MIX);

  // Decrement then swap
  const two = adjustBoxMix(DEFAULT_BOX_MIX, 'strawberry', -1);
  assert.equal(isBoxMixValid(two), false);
  assert.throws(() => createSubscriptionCartItem('monthly', two));

  const swapped = adjustBoxMix(two, 'blueberry', 1);
  assert.equal(isBoxMixValid(swapped), true);
  assert.equal(formatMixSummary(swapped), '1× Blood Orange, 2× Blueberry');

  // Cannot go below 0
  const floor = adjustBoxMix(swapped, 'strawberry', -1);
  assert.equal(floor.strawberry, 0);
});

test('email validation rejects malformed values and accepts valid addresses', () => {
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('user@domain'), false);
  assert.equal(isValidEmail('  jam@rogueandrosy.com  '), true);
});

test('checkout validation requires all fields and 21+ confirmation', () => {
  const emptyErrors = validateCheckoutForm({
    fullName: '',
    email: 'bad',
    address: '12',
    city: '',
    postalCode: '',
    confirmAge: false,
  });
  assert.equal(Object.keys(emptyErrors).length, 6);

  const validErrors = validateCheckoutForm({
    fullName: 'Alex Rivera',
    email: 'alex@example.com',
    address: '123 Berry Lane',
    city: 'Austin',
    postalCode: '78701',
    confirmAge: true,
  });
  assert.deepEqual(validErrors, {});
});

test('contact validation enforces name, email, and message length', () => {
  const errs = validateContactForm({ name: 'A', email: 'x', message: 'hi' });
  assert.equal(Object.keys(errs).length, 3);
  assert.deepEqual(
    validateContactForm({
      name: 'Sam',
      email: 'sam@example.com',
      message: 'Love the blueberry tequila jam!',
    }),
    {}
  );
});

test('formatting and clamp helpers behave accurately', () => {
  assert.equal(formatCurrency(36), '$36.00');
  assert.equal(clamp(1.5, 0, 1), 1);
  assert.equal(clamp(-2, -1, 1), -1);
  assert.equal(clamp(0.4, 0, 1), 0.4);
});
