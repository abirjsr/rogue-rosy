import { FLAVORS, NUTRITION_FACTS, type FlavorId } from '../data/catalog';
import { OffsetButton } from './OffsetButton';

interface FlavorsProps {
  onSelectFlavor: (flavorId: FlavorId) => void;
  onOpenShopAll: () => void;
}

const FLAVOR_BG_CLASS: Record<FlavorId, string> = {
  'blood-orange': 'flavor-bg-blood-orange',
  blueberry: 'flavor-bg-blueberry',
  strawberry: 'flavor-bg-strawberry',
};

export function Flavors({ onSelectFlavor, onOpenShopAll }: FlavorsProps) {
  return (
    <section id="Products" aria-label="Boozy Jam Flavors" className="relative z-20 w-full bg-[#e01a1a]">
      {/* Desktop: Sticky title + 3 full-viewport fixed-background wipe slides */}
      <div className="hidden md:block relative w-full">
        {/* Sticky left headline pinned while scrolling through the 3 flavor slides */}
        <div className="sticky top-[10px] z-30 pointer-events-none h-screen flex flex-col justify-start">
          <div className="pt-[108px] pl-[64px] xl:pl-[84px] max-w-[520px]">
            <p className="font-cool text-[42px] xl:text-[50px] font-normal leading-[1.15] text-white mt-0 mx-0 mb-4 xl:mb-5">
              Boozy Jam
            </p>
            <h2 className="font-display text-[116px] lg:text-[132px] xl:text-[154px] font-bold leading-[1.08] uppercase text-[#ecff00] m-0">
              Flavors
            </h2>
            <p className="font-body text-[21px] xl:text-[24px] font-normal leading-[1.3] text-white mt-5 mb-0 mx-0">
              3 Fantastic Flavors
            </p>
          </div>
        </div>

        {/* 3 stacked 100vh slides overlapping the sticky wrapper via negative top margin */}
        <div className="relative -mt-[100vh] z-10 w-full">
          {FLAVORS.map((flavor, idx) => (
            <div
              key={flavor.id}
              className={`relative w-full h-screen flex items-center justify-end overflow-hidden ${
                idx === 0 ? 'border-t border-white' : ''
              }`}
            >
              {/* Fixed-attachment jar graphic wipes cleanly across the 1px white border */}
              <div
                aria-hidden="true"
                className={`flavor-bg-fixed ${FLAVOR_BG_CLASS[flavor.id]}`}
              />

              {/* Accessible click zone over the centered jar graphic */}
              <button
                type="button"
                onClick={() => onSelectFlavor(flavor.id)}
                aria-label={`View and shop ${flavor.fullName}`}
                className="absolute left-[40%] top-1/2 -translate-y-1/2 w-[34%] h-[68vh] z-20 bg-transparent border-0 p-0 rounded-3xl"
              />

              {/* Right-aligned nutrition facts + subtle shop link */}
              <div className="relative z-30 w-[210px] mr-[28px] xl:mr-[48px] flex flex-col gap-5">
                {NUTRITION_FACTS.map((fact) => (
                  <div key={fact.label} className="flex items-center gap-3">
                    <img
                      src={fact.icon}
                      alt={fact.alt}
                      className="w-[46px] h-[46px] object-contain shrink-0"
                    />
                    <span className="font-body text-[19px] font-medium text-white whitespace-nowrap">
                      {fact.label}
                    </span>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => onSelectFlavor(flavor.id)}
                  className="mt-2 self-start bg-transparent border-0 border-b-2 border-[#ecff00] pb-1 font-cool text-[16px] uppercase tracking-[0.8px] text-[#ecff00] hover:text-white hover:border-white transition-colors whitespace-nowrap"
                >
                  Shop {flavor.shortName} &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: Sticky header + 3 stacked clickable jars */}
      <div className="md:hidden relative w-full">
        <div className="sticky top-0 z-30 bg-[#e01a1a] border-b-2 border-white flex flex-col items-center text-center pt-10 pb-10 px-4">
          <h2 className="font-display text-[56px] font-bold leading-[1.05] uppercase text-white m-0">
            Flavors
          </h2>
          <p className="font-body text-[21px] text-white mt-2 mb-6">
            3 Fantastic Flavors
          </p>
          <OffsetButton onClick={onOpenShopAll} faceClassName="px-[48px] py-[13px]">
            Shop Now
          </OffsetButton>
        </div>

        <div className="flex flex-col w-full">
          {FLAVORS.map((flavor) => (
            <button
              key={flavor.id}
              type="button"
              onClick={() => onSelectFlavor(flavor.id)}
              aria-label={`View and shop ${flavor.fullName}`}
              className="relative flex flex-col items-center justify-center w-full py-16 px-4 bg-[#e01a1a] border-0 text-center"
            >
              <img
                src={flavor.flavorImage}
                alt={flavor.fullName}
                className="w-[300px] max-w-[86vw] h-auto object-contain"
              />
              <span className="mt-3 font-cool text-[16px] uppercase tracking-[0.8px] text-[#ecff00] border-b border-[#ecff00] pb-0.5">
                Shop {flavor.shortName} &middot; ${flavor.singlePrice}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
