import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import {
  calculateShipping,
  calculateSubtotal,
  formatCurrency,
  validateCheckoutForm,
  type CartItem,
  type CheckoutFormValues,
} from '../utils/storeLogic';
import { OffsetButton } from './OffsetButton';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onBrowseFlavors: () => void;
}

const INITIAL_FORM: CheckoutFormValues = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  confirmAge: false,
};

interface CompletedOrder {
  orderNumber: string;
  email: string;
  total: number;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseFlavors,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [form, setForm] = useState<CheckoutFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormValues, string>>>({});
  const [order, setOrder] = useState<CompletedOrder | null>(null);

  useEffect(() => {
    if (!open) return;
    if (items.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [items.length, open, step]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (step === 'confirmed') {
          setStep('cart');
          setOrder(null);
        }
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, step]);

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setOrder(null);
    }
    onClose();
  };

  if (!open) return null;

  const subtotal = calculateSubtotal(items);
  const shipping = calculateShipping(items);
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const hasSubscription = items.some((i) => i.kind === 'subscription');

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    const orderNumber = `RR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrder({ orderNumber, email: form.email.trim(), total });
    setForm(INITIAL_FORM);
    setErrors({});
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-[95] flex justify-end"
    >
      <button
        type="button"
        aria-label="Close shopping cart overlay"
        onClick={handleClose}
        className="absolute inset-0 bg-black/65 border-0 p-0 cursor-default"
      />

      <aside className="relative z-10 w-full max-w-[440px] h-full bg-[#e01a1a] border-l-2 border-[#ecff00] text-white flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/25">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart"
                className="w-8 h-8 rounded-full border border-white/50 bg-transparent text-white flex items-center justify-center hover:border-[#ecff00] hover:text-[#ecff00]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2
              id="cart-drawer-title"
              className="font-display text-[36px] font-bold uppercase leading-none text-white m-0"
            >
              {step === 'cart' && 'Your Cart'}
              {step === 'checkout' && 'Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping cart"
            className="w-10 h-10 rounded-full border border-white/60 bg-transparent text-white flex items-center justify-center hover:bg-[#ecff00] hover:text-[#e01a1a] hover:border-[#ecff00] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && order ? (
            <div className="flex flex-col items-center text-center py-10 gap-4">
              <CheckCircle2 className="w-14 h-14 text-[#ecff00]" />
              <h3 className="font-display text-[44px] uppercase leading-[1.05] text-[#ecff00] m-0">
                Cheers!
              </h3>
              <p className="font-body text-[15px] leading-[1.5] text-white m-0 max-w-[300px]">
                Order <strong className="text-[#ecff00] tabular-nums">{order.orderNumber}</strong> is
                confirmed for <strong className="tabular-nums">{formatCurrency(order.total)}</strong>.
                A receipt preview was prepared for {order.email}.
              </p>
              <p className="font-body text-[13px] text-white/80 m-0 max-w-[280px]">
                Demo storefront checkout &mdash; no payment was charged.
              </p>
              <div className="pt-4">
                <OffsetButton onClick={handleClose}>Continue Browsing</OffsetButton>
              </div>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} noValidate className="flex flex-col gap-4">
              <div>
                <label htmlFor="co-name" className="block font-cool text-[14px] uppercase mb-1">
                  Full Name
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full rounded-[10px] bg-[#c41414] border border-white/50 px-3.5 py-2.5 text-white placeholder:text-white/60 font-body text-[15px] focus:border-[#ecff00] focus:outline-none"
                  placeholder="Alex Rivera"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1 text-[12px] font-bold text-[#ecff00] m-0">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="co-email" className="block font-cool text-[14px] uppercase mb-1">
                  Email
                </label>
                <input
                  id="co-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-[10px] bg-[#c41414] border border-white/50 px-3.5 py-2.5 text-white placeholder:text-white/60 font-body text-[15px] focus:border-[#ecff00] focus:outline-none"
                  placeholder="alex@example.com"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-[12px] font-bold text-[#ecff00] m-0">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="co-address" className="block font-cool text-[14px] uppercase mb-1">
                  Street Address
                </label>
                <input
                  id="co-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full rounded-[10px] bg-[#c41414] border border-white/50 px-3.5 py-2.5 text-white placeholder:text-white/60 font-body text-[15px] focus:border-[#ecff00] focus:outline-none"
                  placeholder="123 Berry Lane"
                />
                {errors.address && (
                  <p role="alert" className="mt-1 text-[12px] font-bold text-[#ecff00] m-0">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="co-city" className="block font-cool text-[14px] uppercase mb-1">
                    City
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full rounded-[10px] bg-[#c41414] border border-white/50 px-3.5 py-2.5 text-white placeholder:text-white/60 font-body text-[15px] focus:border-[#ecff00] focus:outline-none"
                    placeholder="Austin"
                  />
                  {errors.city && (
                    <p role="alert" className="mt-1 text-[12px] font-bold text-[#ecff00] m-0">
                      {errors.city}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="co-zip" className="block font-cool text-[14px] uppercase mb-1">
                    Postal Code
                  </label>
                  <input
                    id="co-zip"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    className="w-full rounded-[10px] bg-[#c41414] border border-white/50 px-3.5 py-2.5 text-white placeholder:text-white/60 font-body text-[15px] focus:border-[#ecff00] focus:outline-none"
                    placeholder="78701"
                  />
                  {errors.postalCode && (
                    <p role="alert" className="mt-1 text-[12px] font-bold text-[#ecff00] m-0">
                      {errors.postalCode}
                    </p>
                  )}
                </div>
              </div>

              <label className="flex items-start gap-2.5 pt-2 cursor-pointer font-body text-[14px]">
                <input
                  type="checkbox"
                  checked={form.confirmAge}
                  onChange={(e) => setForm({ ...form, confirmAge: e.target.checked })}
                  className="mt-1 w-4 h-4 accent-[#ecff00]"
                />
                <span>I confirm that I am 21 years of age or older (5% ABV product).</span>
              </label>
              {errors.confirmAge && (
                <p role="alert" className="text-[12px] font-bold text-[#ecff00] m-0 -mt-2">
                  {errors.confirmAge}
                </p>
              )}
            </form>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-16 gap-5">
              <img
                src="/assets/menu-jar-strawberry.png"
                alt="Rogue & Rosy strawberry jam jar"
                className="w-36 h-36 object-contain opacity-95"
              />
              <div>
                <p className="font-cool text-[22px] text-white m-0">Your cart is empty</p>
                <p className="font-body text-[14px] text-white/85 mt-1 m-0 max-w-[260px]">
                  Pick a boozy jam flavor or build your monthly 3-jar box.
                </p>
              </div>
              <OffsetButton
                onClick={() => {
                  handleClose();
                  onBrowseFlavors();
                }}
              >
                Shop Flavors
              </OffsetButton>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {/* Free shipping note */}
              <div className="rounded-[10px] bg-[#c41414] border border-white/25 px-3.5 py-2.5 font-body text-[13px] font-semibold text-white">
                {shipping === 0 ? (
                  <span className="text-[#ecff00]">
                    You unlocked free shipping{hasSubscription ? ' with your subscription box' : ''}!
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-[#ecff00] tabular-nums">{formatCurrency(remainingForFreeShipping)}</strong> more for free shipping.
                  </span>
                )}
              </div>

              <ul className="list-none m-0 p-0 divide-y divide-white/20">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-3.5 py-4 items-start">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 object-contain rounded-[10px] bg-[#c41414] p-1 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-cool text-[16px] leading-tight text-white m-0">
                          {item.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.title} from cart`}
                          className="bg-transparent border-0 p-1 text-white/75 hover:text-[#ecff00]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="font-body text-[12px] text-white/85 mt-0.5 mb-2.5">
                        {item.subtitle}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.title}`}
                            className="w-7 h-7 rounded-full border border-white/60 bg-transparent text-white flex items-center justify-center hover:border-[#ecff00] hover:text-[#ecff00]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-5 text-center font-body text-[14px] font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={`Increase quantity of ${item.title}`}
                            className="w-7 h-7 rounded-full border border-white/60 bg-transparent text-white flex items-center justify-center hover:border-[#ecff00] hover:text-[#ecff00]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-cool text-[16px] text-[#ecff00] tabular-nums">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer totals */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-white/25 bg-[#c41414]">
            <div className="flex flex-col gap-1.5 font-body text-[14px] mb-4">
              <div className="flex justify-between">
                <span className="text-white/90">Subtotal</span>
                <span data-testid="cart-subtotal" className="font-bold tabular-nums">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/90">Shipping</span>
                <span className="font-bold tabular-nums">
                  {shipping === 0 ? 'Free' : formatCurrency(shipping)}
                </span>
              </div>
              <div className="flex justify-between pt-2 mt-1 border-t border-white/20 text-[16px]">
                <span className="font-cool uppercase">Total</span>
                <span className="font-cool text-[#ecff00] tabular-nums">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>

            <div className="pb-2">
              {step === 'cart' ? (
                <OffsetButton
                  onClick={() => setStep('checkout')}
                  className="w-full"
                  faceClassName="w-full py-3.5 px-6"
                >
                  Proceed to Checkout
                </OffsetButton>
              ) : (
                <OffsetButton
                  type="button"
                  onClick={() => {
                    const formEl = document.getElementById('checkout-form') as HTMLFormElement | null;
                    formEl?.requestSubmit();
                  }}
                  className="w-full"
                  faceClassName="w-full py-3.5 px-6"
                >
                  Place Demo Order &mdash; {formatCurrency(total)}
                </OffsetButton>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
