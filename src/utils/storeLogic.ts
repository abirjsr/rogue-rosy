import {
  FLAVORS,
  FREE_SHIPPING_THRESHOLD,
  SUBSCRIPTION_PLANS,
  type FlavorId,
  type PackSize,
  type SubscriptionCadence,
} from '../data/catalog';

export interface CartItem {
  key: string;
  kind: 'product' | 'subscription';
  title: string;
  subtitle: string;
  image: string;
  unitPrice: number;
  quantity: number;
}

export type BoxMix = Record<FlavorId, number>;

export const DEFAULT_BOX_MIX: BoxMix = {
  'blood-orange': 1,
  blueberry: 1,
  strawberry: 1,
};

export const REQUIRED_BOX_JARS = 3;

export function getProductCartKey(flavorId: FlavorId, packSize: PackSize): string {
  return `product:${flavorId}:${packSize}`;
}

export function getSubscriptionCartKey(
  cadence: SubscriptionCadence,
  mix: BoxMix
): string {
  return `sub:${cadence}:${mix['blood-orange']}-${mix.blueberry}-${mix.strawberry}`;
}

export function formatMixSummary(mix: BoxMix): string {
  const parts: string[] = [];
  for (const flavor of FLAVORS) {
    const count = mix[flavor.id] ?? 0;
    if (count > 0) {
      parts.push(`${count}× ${flavor.shortName}`);
    }
  }
  return parts.join(', ');
}

export function countBoxJars(mix: BoxMix): number {
  return (mix['blood-orange'] ?? 0) + (mix.blueberry ?? 0) + (mix.strawberry ?? 0);
}

export function isBoxMixValid(mix: BoxMix): boolean {
  const values = [mix['blood-orange'] ?? 0, mix.blueberry ?? 0, mix.strawberry ?? 0];
  return values.every((v) => Number.isInteger(v) && v >= 0) && countBoxJars(mix) === REQUIRED_BOX_JARS;
}

export function adjustBoxMix(mix: BoxMix, flavorId: FlavorId, delta: number): BoxMix {
  const current = mix[flavorId] ?? 0;
  const total = countBoxJars(mix);
  const next = current + delta;
  if (next < 0) return mix;
  if (delta > 0 && total >= REQUIRED_BOX_JARS) return mix;
  return { ...mix, [flavorId]: next };
}

export function createProductCartItem(flavorId: FlavorId, packSize: PackSize): CartItem {
  const flavor = FLAVORS.find((f) => f.id === flavorId);
  if (!flavor) {
    throw new Error(`Unknown flavor: ${flavorId}`);
  }
  return {
    key: getProductCartKey(flavorId, packSize),
    kind: 'product',
    title: flavor.fullName,
    subtitle: packSize === 'single' ? 'Single Jar (8 oz)' : '3-Pack Bundle (Save $6)',
    image: flavor.menuImage,
    unitPrice: packSize === 'single' ? flavor.singlePrice : flavor.threePackPrice,
    quantity: 1,
  };
}

export function createSubscriptionCartItem(
  cadence: SubscriptionCadence,
  mix: BoxMix
): CartItem {
  if (!isBoxMixValid(mix)) {
    throw new Error(`Subscription box must contain exactly ${REQUIRED_BOX_JARS} jars`);
  }
  const plan = SUBSCRIPTION_PLANS.find((p) => p.cadence === cadence);
  if (!plan) {
    throw new Error(`Unknown cadence: ${cadence}`);
  }
  return {
    key: getSubscriptionCartKey(cadence, mix),
    kind: 'subscription',
    title: `Rogue & Rosy ${plan.label}`,
    subtitle: `${plan.intervalLabel} · ${formatMixSummary(mix)}`,
    image: '/assets/subscription-box.png',
    unitPrice: plan.price,
    quantity: 1,
  };
}

export function addToCart(items: CartItem[], incoming: CartItem): CartItem[] {
  const existingIndex = items.findIndex((i) => i.key === incoming.key);
  if (existingIndex === -1) {
    return [...items, { ...incoming, quantity: Math.max(1, incoming.quantity) }];
  }
  return items.map((item, idx) =>
    idx === existingIndex
      ? { ...item, quantity: item.quantity + Math.max(1, incoming.quantity) }
      : item
  );
}

export function updateCartQuantity(items: CartItem[], key: string, delta: number): CartItem[] {
  return items
    .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
    .filter((item) => item.quantity > 0);
}

export function removeFromCart(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function calculateItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateShipping(items: CartItem[]): number {
  if (items.length === 0) return 0;
  if (items.some((item) => item.kind === 'subscription')) return 0;
  return calculateSubtotal(items) >= FREE_SHIPPING_THRESHOLD ? 0 : 6;
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export interface CheckoutFormValues {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  confirmAge: boolean;
}

export function validateCheckoutForm(
  values: CheckoutFormValues
): Partial<Record<keyof CheckoutFormValues, string>> {
  const errors: Partial<Record<keyof CheckoutFormValues, string>> = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.address.trim().length < 5) {
    errors.address = 'Please enter a street address.';
  }
  if (values.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }
  if (values.postalCode.trim().length < 3) {
    errors.postalCode = 'Please enter a postal code.';
  }
  if (!values.confirmAge) {
    errors.confirmAge = 'You must confirm you are 21 or older.';
  }
  return errors;
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export function validateContactForm(
  values: ContactFormValues
): Partial<Record<keyof ContactFormValues, string>> {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }
  return errors;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
