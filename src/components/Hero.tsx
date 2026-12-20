import type { FlavorId } from '../data/catalog';
import { OffsetButton } from './OffsetButton';

interface HeroProps {
  onShopNow: () => void;
  onSelectFlavor: (flavorId: FlavorId) => void;
}

export function Hero({ onShopNow, onSelectFlavor }: HeroProps) {
  return (
    <section
      id="Hero"
      aria-label="Hero"
      className="relative w-full overflow-hidden bg-[#e01a1a]"
    >
      <h1 className="sr-only">Alcohol Infused Fruit Jam</h1>

      {/* Desktop / Tablet Hero */}
      <div className="hidden md:block relative w-full pt-[112px] lg:pt-[118px] pb-[390px] xl:pb-[520px] min-h-[100vh]">
        {/* Floating splash jars: outer layer owns Locomotive vertical parallax, inner button owns scroll-linked tilt */}
        <div className="absolute inset-0 pointer-events-none overflow-visible">
          {/* Strawberry (top-right — fastest foreground layer) */}
          <div
            data-scroll
            data-scroll-speed="0.28"
            data-scroll-delay="0.14"
            className="pointer-events-none absolute top-[110px] right-[2.8vw] w-[260px] h-[260px] lg:w-[320px] lg:h-[320px] xl:w-[400px] xl:h-[400px] will-change-transform"
          >
            <div className="animate-hero-jars w-full h-full">
              <button
                type="button"
                onClick={() => onSelectFlavor('strawberry')}
                aria-label="Shop Strawberry & Lavender Gin Jam"
                className="pointer-events-auto group hero-jar-tilt-strawberry w-full h-full bg-transparent border-0 p-0"
              >
                <img
                  src="/assets/hero-jar-strawberry.png"
                  alt="Strawberry & Lavender Gin Jam with splashing strawberries"
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            </div>
          </div>

          {/* Blueberry (bottom-center-right — slowest deepest layer) */}
          <div
            data-scroll
            data-scroll-speed="0.12"
            data-scroll-delay="0.09"
            className="pointer-events-none absolute top-[580px] xl:top-[640px] right-[22vw] xl:right-[28.3vw] w-[260px] h-[260px] lg:w-[320px] lg:h-[320px] xl:w-[400px] xl:h-[400px] will-change-transform"
          >
            <div className="animate-hero-jars w-full h-full">
              <button
                type="button"
                onClick={() => onSelectFlavor('blueberry')}
                aria-label="Shop Blueberry & Tequila Jam"
                className="pointer-events-auto group hero-jar-tilt-blueberry w-full h-full bg-transparent border-0 p-0"
              >
                <img
                  src="/assets/hero-jar-blueberry.png"
                  alt="Blueberry & Tequila Jam with splashing blueberries"
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            </div>
          </div>

          {/* Blood Orange (bottom-left — medium midground layer) */}
          <div
            data-scroll
            data-scroll-speed="0.2"
            data-scroll-delay="0.11"
            className="pointer-events-none absolute top-[700px] xl:top-[750px] left-[4.5vw] xl:left-[6vw] w-[250px] h-[250px] lg:w-[310px] lg:h-[310px] xl:w-[400px] xl:h-[400px] will-change-transform"
          >
            <div className="animate-hero-jars w-full h-full">
              <button
                type="button"
                onClick={() => onSelectFlavor('blood-orange')}
                aria-label="Shop Blood Orange & Marmalade Jam"
                className="pointer-events-auto group hero-jar-tilt-orange w-full h-full bg-transparent border-0 p-0"
              >
                <img
                  src="/assets/hero-jar-orange.png"
                  alt="Blood Orange & Marmalade Jam with citrus slices"
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Left Hero Content */}
        <div className="relative z-20 max-w-[90%] mx-auto pt-3 xl:pt-5 pointer-events-none">
          <div className="animate-hero-rise">
            <img
              src="/assets/hero-heading.png"
              alt="Alcohol Infused Fruit Jam"
              className="w-[460px] lg:w-[600px] xl:w-[750px] max-w-full h-auto select-none"
            />
          </div>

          <div className="pl-[86px] lg:pl-[116px] xl:pl-[130px] pt-2">
            <p className="animate-hero-rise-delay-1 pointer-events-auto font-body text-[19px] xl:text-[21px] font-normal leading-[1.35] text-white max-w-[390px] xl:max-w-[430px] mb-7">
              An amazing, all natural, organic jam for parties and events.
            </p>
            <div className="animate-hero-rise-delay-2 inline-block pointer-events-auto">
              <OffsetButton href="#Products" onClick={onShopNow}>
                Shop Now
              </OffsetButton>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Hero: subtle touch-enabled vertical drift, resting tilts preserved */}
      <div className="md:hidden relative w-full min-h-[100svh] flex flex-col justify-center px-3 pt-[150px] pb-[200px] overflow-hidden">
        {/* Top-right strawberry */}
        <div
          data-scroll
          data-scroll-speed="0.12"
          data-scroll-enable-touch-speed
          className="pointer-events-none absolute top-[115px] right-[-4px] w-[155px] h-[155px] z-10 will-change-transform"
        >
          <button
            type="button"
            onClick={() => onSelectFlavor('strawberry')}
            aria-label="Shop Strawberry & Lavender Gin Jam"
            className="pointer-events-auto w-full h-full bg-transparent border-0 p-0 -rotate-[10deg]"
          >
            <img
              src="/assets/hero-jar-strawberry.png"
              alt="Strawberry & Lavender Gin Jam"
              className="w-full h-full object-contain"
            />
          </button>
        </div>

        {/* Bottom-right blueberry */}
        <div
          data-scroll
          data-scroll-speed="0.05"
          data-scroll-enable-touch-speed
          className="pointer-events-none absolute bottom-[115px] right-[-4px] w-[155px] h-[155px] z-10 will-change-transform"
        >
          <button
            type="button"
            onClick={() => onSelectFlavor('blueberry')}
            aria-label="Shop Blueberry & Tequila Jam"
            className="pointer-events-auto w-full h-full bg-transparent border-0 p-0 -rotate-[3deg]"
          >
            <img
              src="/assets/hero-jar-blueberry.png"
              alt="Blueberry & Tequila Jam"
              className="w-full h-full object-contain"
            />
          </button>
        </div>

        {/* Bottom-left blood orange */}
        <div
          data-scroll
          data-scroll-speed="0.08"
          data-scroll-enable-touch-speed
          className="pointer-events-none absolute bottom-[75px] left-[-4px] w-[155px] h-[155px] z-10 will-change-transform"
        >
          <button
            type="button"
            onClick={() => onSelectFlavor('blood-orange')}
            aria-label="Shop Blood Orange & Marmalade Jam"
            className="pointer-events-auto w-full h-full bg-transparent border-0 p-0"
          >
            <img
              src="/assets/hero-jar-orange.png"
              alt="Blood Orange & Marmalade Jam"
              className="w-full h-full object-contain"
            />
          </button>
        </div>

        {/* Headline + Copy + CTA */}
        <div className="relative z-20 mt-8 pointer-events-none">
          <img
            src="/assets/hero-heading.png"
            alt="Alcohol Infused Fruit Jam"
            className="w-[310px] max-w-full h-auto"
          />
          <div className="pl-[62px] pt-3">
            <p className="pointer-events-auto font-body text-[16px] leading-[1.35] text-white max-w-[235px] mb-6">
              An amazing, all natural, organic jam for brunch, parties and events.
            </p>
            <div className="inline-block pointer-events-auto">
              <OffsetButton href="#Products" onClick={onShopNow} faceClassName="px-[48px] py-[13px]">
                Shop Now
              </OffsetButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
