import { PRESS_ITEMS, type PressItem } from '../data/catalog';

interface PressSectionProps {
  onSelectPress: (item: PressItem) => void;
}

export function PressSection({ onSelectPress }: PressSectionProps) {
  return (
    <section
      aria-labelledby="press-heading"
      className="relative w-full overflow-hidden bg-[#e01a1a] pt-[120px] md:pt-[173px] pb-[130px] md:pb-[226px] px-[5%]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="text-center pb-[72px] md:pb-[133px]">
          <h2
            id="press-heading"
            className="font-display text-[64px] sm:text-[96px] lg:text-[126px] xl:text-[154px] font-semibold leading-[1.15] uppercase text-[#ecff00] m-0"
          >
            As seen in
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[48px] xl:gap-x-[57px] gap-y-[72px] lg:gap-y-[44px] items-start">
          {PRESS_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col items-center relative ${
                item.staggerUp ? 'lg:-top-[44px]' : ''
              }`}
            >
              <img
                src={item.logo}
                alt={item.publication}
                className={`w-[180px] xl:w-[200px] h-auto pb-5 object-contain ${item.logoClass}`}
              />

              <button
                type="button"
                onClick={() => onSelectPress(item)}
                aria-label={`Read ${item.publication} review`}
                className={`group relative block w-full max-w-[290px] bg-transparent border-0 p-0 text-left ${item.cardClass}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-[7%] w-[99.5%] h-full rounded-[12px] bg-[#ecff00] border-2 border-[#ecff00] ${
                    item.shadowSide === 'right' ? 'left-[5%]' : '-left-[4%]'
                  }`}
                />
                <span className="relative z-10 block rounded-[12px] bg-[#e01a1a] border-2 border-[#ecff00] px-[16px] py-[28px] xl:py-[36px] transition-transform duration-150 group-hover:translate-y-[-3px]">
                  <span className="block font-body text-[15px] xl:text-[16px] font-bold uppercase leading-[1.38] text-white">
                    {item.quote}
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
