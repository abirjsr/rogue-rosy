import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { FLAVORS, type FlavorId, type PackSize } from '../data/catalog';
import { formatCurrency } from '../utils/storeLogic';
import { OffsetButton } from './OffsetButton';

interface ProductModalProps {
  flavorId: FlavorId | null;
  onChangeFlavor: (flavorId: FlavorId) => void;
  onClose: () => void;
  onAddToCart: (flavorId: FlavorId, packSize: PackSize) => void;
}

export function ProductModal({
  flavorId,
  onChangeFlavor,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [packSize, setPackSize] = useState<PackSize>('single');

  useEffect(() => {
    setPackSize('single');
  }, [flavorId]);

  useEffect(() => {
    if (!flavorId) return;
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
  }, [flavorId, onClose]);

  if (!flavorId) return null;
  const flavor = FLAVORS.find((f) => f.id === flavorId) ?? FLAVORS[0];
  const price = packSize === 'single' ? flavor.singlePrice : flavor.threePackPrice;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
    >
      <button
        type="button"
        aria-label="Close product dialog"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 border-0 p-0 cursor-default"
      />

      <div
        data-lenis-prevent
        className="relative z-10 w-full max-w-[880px] max-h-[90vh] overflow-y-auto rounded-[20px] bg-[#e01a1a] border-2 border-[#ecff00] text-white p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/25">
          {/* Flavor switcher tabs */}
          <div role="tablist" aria-label="Choose jam flavor" className="flex flex-wrap items-center gap-2">
            {FLAVORS.map((item) => {
              const active = item.id === flavor.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onChangeFlavor(item.id)}
                  className={`px-3.5 py-1.5 rounded-[10px] font-cool text-[14px] uppercase tracking-[0.6px] whitespace-nowrap transition-colors border ${
                    active
                      ? 'bg-[#ecff00] text-[#e01a1a] border-[#ecff00] font-bold'
                      : 'bg-transparent text-white border-white/40 hover:border-[#ecff00]'
                  }`}
                >
                  {item.shortName}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product modal"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-white/60 bg-transparent text-white hover:bg-[#ecff00] hover:text-[#e01a1a] hover:border-[#ecff00] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-7 items-center">
          {/* Left: Jar showcase */}
          <div className="flex flex-col items-center justify-center rounded-[16px] bg-[#c41414] border border-white/20 p-6 sm:p-8">
            <img
              src={flavor.flavorImage}
              alt={flavor.fullName}
              className="w-[260px] sm:w-[320px] h-auto object-contain"
            />
            <p className="mt-4 font-body text-[13px] font-semibold text-white/90 text-center m-0">
              {flavor.abv} &middot; {flavor.netWeight} &middot; Organic &amp; Gluten Free
            </p>
          </div>

          {/* Right: Details & Purchase */}
          <div className="flex flex-col gap-5">
            <div>
              <p className="font-body text-[13px] font-bold uppercase tracking-[0.8px] text-[#ecff00] m-0">
                {flavor.spirit}
              </p>
              <h2
                id="product-modal-title"
                className="font-display text-[48px] sm:text-[58px] font-bold leading-[1.02] uppercase text-white mt-1 mb-0"
              >
                {flavor.fullName}
              </h2>
              <p className="font-cool text-[26px] text-[#ecff00] tabular-nums mt-2 m-0">
                {formatCurrency(price)}
              </p>
            </div>

            <p className="font-body text-[15px] leading-[1.55] text-white/95 m-0">
              {flavor.description}
            </p>

            {/* Tasting notes as clean inline text */}
            <div className="text-[13px] font-body text-white/90">
              <span className="font-bold text-[#ecff00]">Notes: </span>
              {flavor.tastingNotes.join(' · ')}
            </div>

            {/* Nutrition strip */}
            <div className="flex items-center gap-4 py-3 border-y border-white/25 font-body text-[13px] font-semibold text-white tabular-nums">
              <span>{flavor.calories}</span>
              <span aria-hidden="true">/</span>
              <span>{flavor.fat}</span>
              <span aria-hidden="true">/</span>
              <span>{flavor.carbs}</span>
            </div>

            {/* Pack selector */}
            <div>
              <p className="font-cool text-[14px] uppercase tracking-[0.6px] text-white mb-2 mt-0">
                Select Pack Size
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPackSize('single')}
                  aria-pressed={packSize === 'single'}
                  className={`rounded-[12px] p-3 text-left border-2 transition-colors ${
                    packSize === 'single'
                      ? 'bg-[#ecff00] text-[#e01a1a] border-[#ecff00]'
                      : 'bg-transparent text-white border-white/40 hover:border-[#ecff00]'
                  }`}
                >
                  <span className="block font-cool text-[15px] uppercase font-bold">
                    Single Jar
                  </span>
                  <span className="block font-body text-[13px] font-semibold tabular-nums mt-0.5">
                    {formatCurrency(flavor.singlePrice)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPackSize('three-pack')}
                  aria-pressed={packSize === 'three-pack'}
                  className={`rounded-[12px] p-3 text-left border-2 transition-colors ${
                    packSize === 'three-pack'
                      ? 'bg-[#ecff00] text-[#e01a1a] border-[#ecff00]'
                      : 'bg-transparent text-white border-white/40 hover:border-[#ecff00]'
                  }`}
                >
                  <span className="block font-cool text-[15px] uppercase font-bold">
                    3-Pack Bundle
                  </span>
                  <span className="block font-body text-[13px] font-semibold tabular-nums mt-0.5">
                    {formatCurrency(flavor.threePackPrice)} &middot; Save $6
                  </span>
                </button>
              </div>
            </div>

            <div className="pt-1 pb-2">
              <OffsetButton
                onClick={() => onAddToCart(flavor.id, packSize)}
                className="w-full"
                faceClassName="w-full px-6 py-4"
              >
                Add to Cart &mdash; {formatCurrency(price)}
              </OffsetButton>
            </div>

            <details className="border-t border-white/25 pt-3 font-body text-[13px] text-white/90">
              <summary className="cursor-pointer font-bold text-white hover:text-[#ecff00]">
                Ingredients &amp; Pairings
              </summary>
              <p className="mt-2 leading-[1.5] m-0">
                <strong className="text-[#ecff00]">Ingredients:</strong> {flavor.ingredients}
              </p>
              <p className="mt-2 leading-[1.5] m-0">
                <strong className="text-[#ecff00]">Best with:</strong> {flavor.pairings}
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
