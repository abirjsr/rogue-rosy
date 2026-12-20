import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import {
  FLAVORS,
  SUBSCRIPTION_PLANS,
  type FlavorId,
  type SubscriptionCadence,
} from '../data/catalog';
import {
  DEFAULT_BOX_MIX,
  REQUIRED_BOX_JARS,
  adjustBoxMix,
  countBoxJars,
  formatCurrency,
  isBoxMixValid,
  type BoxMix,
} from '../utils/storeLogic';
import { OffsetButton } from './OffsetButton';

interface SubscriptionModalProps {
  open: boolean;
  onClose: () => void;
  onAddSubscription: (cadence: SubscriptionCadence, mix: BoxMix) => void;
}

export function SubscriptionModal({
  open,
  onClose,
  onAddSubscription,
}: SubscriptionModalProps) {
  const [cadence, setCadence] = useState<SubscriptionCadence>('monthly');
  const [mix, setMix] = useState<BoxMix>(DEFAULT_BOX_MIX);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const selectedPlan =
    SUBSCRIPTION_PLANS.find((p) => p.cadence === cadence) ?? SUBSCRIPTION_PLANS[0];
  const totalJars = countBoxJars(mix);
  const valid = isBoxMixValid(mix);

  const handleAdjust = (flavorId: FlavorId, delta: number) => {
    setMix((prev) => adjustBoxMix(prev, flavorId, delta));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sub-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
    >
      <button
        type="button"
        aria-label="Close subscription dialog"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 border-0 p-0 cursor-default"
      />

      <div
        data-lenis-prevent
        className="relative z-10 w-full max-w-[820px] max-h-[90vh] overflow-y-auto rounded-[20px] bg-[#e01a1a] border-2 border-[#ecff00] text-white p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/25">
          <div>
            <p className="font-cool text-[16px] uppercase tracking-[0.8px] text-[#ecff00] m-0">
              Subscribe &amp; Save &middot; Free Shipping
            </p>
            <h2
              id="sub-modal-title"
              className="font-display text-[48px] sm:text-[60px] font-bold leading-[1.02] uppercase text-white mt-1 m-0"
            >
              Build Your <span className="text-[#ecff00]">3-Jar Box</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close subscription modal"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-white/60 bg-transparent text-white hover:bg-[#ecff00] hover:text-[#e01a1a] hover:border-[#ecff00] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-7 pt-6 items-start">
          {/* Left: Box preview & cadence */}
          <div className="flex flex-col gap-5">
            <div className="rounded-[16px] bg-[#c41414] border border-white/20 p-5 flex items-center justify-center">
              <img
                src="/assets/subscription-box.png"
                alt="Rogue & Rosy 3-jar gift box"
                className="w-full max-w-[280px] h-auto object-contain"
              />
            </div>

            <div>
              <p className="font-cool text-[14px] uppercase tracking-[0.6px] text-white mb-2 mt-0">
                1. Delivery Frequency
              </p>
              <div className="flex flex-col gap-2.5">
                {SUBSCRIPTION_PLANS.map((plan) => {
                  const active = plan.cadence === cadence;
                  return (
                    <button
                      key={plan.cadence}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCadence(plan.cadence)}
                      className={`rounded-[12px] p-3.5 text-left border-2 transition-colors flex items-center justify-between gap-3 ${
                        active
                          ? 'bg-[#ecff00] text-[#e01a1a] border-[#ecff00]'
                          : 'bg-transparent text-white border-white/40 hover:border-[#ecff00]'
                      }`}
                    >
                      <div>
                        <span className="block font-cool text-[16px] uppercase font-bold">
                          {plan.label}
                        </span>
                        <span className="block font-body text-[12px] font-semibold mt-0.5">
                          {plan.intervalLabel} &middot; {plan.savingsNote}
                        </span>
                      </div>
                      <span className="font-cool text-[20px] font-bold tabular-nums shrink-0">
                        {formatCurrency(plan.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Pick 3 jars */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <p className="font-cool text-[14px] uppercase tracking-[0.6px] text-white m-0">
                2. Choose {REQUIRED_BOX_JARS} Jars
              </p>
              <span
                data-testid="box-jar-count"
                className={`font-body text-[13px] font-bold tabular-nums ${
                  valid ? 'text-[#ecff00]' : 'text-white'
                }`}
              >
                {totalJars} / {REQUIRED_BOX_JARS} selected
              </span>
            </div>

            <div className="flex flex-col divide-y divide-white/20 border-y border-white/20">
              {FLAVORS.map((flavor) => {
                const qty = mix[flavor.id];
                return (
                  <div key={flavor.id} className="flex items-center justify-between gap-3 py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={flavor.menuImage}
                        alt={flavor.fullName}
                        className="w-14 h-14 object-contain shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-cool text-[17px] text-white m-0 truncate">
                          {flavor.shortName}
                        </p>
                        <p className="font-body text-[12px] text-white/85 m-0 truncate">
                          {flavor.fullName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleAdjust(flavor.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Remove one ${flavor.shortName} jar from box`}
                        className="w-9 h-9 rounded-full border border-white/60 bg-transparent text-white flex items-center justify-center disabled:opacity-35 hover:border-[#ecff00] hover:text-[#ecff00]"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-6 text-center font-body text-[16px] font-bold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAdjust(flavor.id, 1)}
                        disabled={totalJars >= REQUIRED_BOX_JARS}
                        aria-label={`Add one ${flavor.shortName} jar to box`}
                        className="w-9 h-9 rounded-full border border-white/60 bg-transparent text-white flex items-center justify-center disabled:opacity-35 hover:border-[#ecff00] hover:text-[#ecff00]"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {!valid && (
              <p className="font-body text-[13px] font-semibold text-[#ecff00] m-0">
                Add {REQUIRED_BOX_JARS - totalJars} more{' '}
                {REQUIRED_BOX_JARS - totalJars === 1 ? 'jar' : 'jars'} to complete your box.
              </p>
            )}

            <p className="font-body text-[13px] text-white/90 m-0">
              Skip, swap flavors, or cancel anytime before your next renewal. Always ships free.
            </p>

            <div className="pt-2 pb-2">
              <OffsetButton
                disabled={!valid}
                onClick={() => onAddSubscription(cadence, mix)}
                className="w-full"
                faceClassName="w-full px-6 py-4"
              >
                Add Box to Cart &mdash; {formatCurrency(selectedPlan.price)}
              </OffsetButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
