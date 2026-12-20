import { useEffect, useRef, useState } from 'react';
import { clamp } from '../utils/storeLogic';

export function Benefits() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0.5);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setProgress(0.65);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw = (vh - rect.top) / (vh + rect.height * 0.7);
      setProgress(clamp(raw, 0, 1));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const lineShift = (progress - 0.5) * 48;
  const arrowDraw = clamp((progress - 0.15) / 0.5, 0.25, 1);
  const smileyRotate = progress * 180;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="benefits-heading"
      className="relative w-full overflow-hidden bg-[#e01a1a] pt-[90px] md:pt-[150px] pb-[120px] md:pb-[89px]"
    >
      <div className="w-[92%] md:w-[85%] mx-auto">
        <div id="benefits-heading">
          <h2
            className="font-display text-[64px] sm:text-[98px] lg:text-[126px] xl:text-[154px] font-bold leading-[1.06] uppercase text-white m-0 will-change-transform"
            style={{ transform: `translate3d(${lineShift}px, 0, 0)` }}
          >
            The <span className="text-[#ecff00]">first</span>
          </h2>
          <h2
            className="font-display text-[64px] sm:text-[98px] lg:text-[126px] xl:text-[154px] font-bold leading-[1.06] uppercase text-white m-0 pl-[56px] sm:pl-[110px] xl:pl-[165px] will-change-transform"
            style={{ transform: `translate3d(${-lineShift}px, 0, 0)` }}
          >
            Of its <span className="text-[#ecff00]">kind</span>
          </h2>
        </div>

        <div className="mt-5 md:mt-6 max-w-[270px] md:max-w-[340px]">
          <p className="font-body text-[16px] md:text-[19.5px] leading-[1.35] text-white m-0">
            Rogue&amp;Rosy is changing up the jam industry with its brand new alcohol infused fruit jam.
          </p>
        </div>

        {/* Hand-drawn curved arrow SVG */}
        <div className="relative flex justify-end md:justify-start -mt-4 md:mt-2 mb-2 md:-mb-4 pr-2 md:pl-0">
          <svg
            width="110"
            height="190"
            viewBox="0 0 110 190"
            fill="none"
            aria-hidden="true"
            className="hidden md:block -ml-14 w-[95px] h-[185px] overflow-visible"
          >
            <path
              d="M78 8 C32 62, 26 122, 58 176"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="240"
              strokeDashoffset={240 * (1 - arrowDraw)}
            />
            <path
              d="M44 166 L59 178 L68 160"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={arrowDraw > 0.7 ? 1 : 0.4}
            />
          </svg>

          {/* Mobile right-curving arrow */}
          <svg
            width="80"
            height="140"
            viewBox="0 0 80 140"
            fill="none"
            aria-hidden="true"
            className="md:hidden w-[72px] h-[135px] overflow-visible"
          >
            <path
              d="M28 8 C62 46, 58 94, 30 130"
              stroke="#ffffff"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="190"
              strokeDashoffset={190 * (1 - arrowDraw)}
            />
            <path
              d="M22 117 L29 131 L43 125"
              stroke="#ffffff"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Animated Benefits Graphic + Rotating Smiley */}
      <div className="relative w-[95%] mx-auto pt-4 md:pt-8">
        <div
          aria-hidden="true"
          className="absolute -bottom-[86px] left-2 md:bottom-auto md:left-auto md:-top-[44px] md:right-[3%] w-[72px] h-[72px] md:w-[76px] md:h-[76px] z-20 will-change-transform"
          style={{ transform: `rotate(${smileyRotate}deg)` }}
        >
          <img
            src="/assets/smiley.png"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>

        {/* Desktop GIF */}
        <img
          src="/assets/benefits-desktop.gif"
          alt="No Sugar, Gluten Free, 5% Alcohol, Zero Calories"
          className="hidden md:block w-full h-auto"
        />

        {/* Mobile / Tablet GIF */}
        <img
          src="/assets/benefits-mobile.gif"
          alt="No Sugar, Gluten Free, 5% Alcohol, Zero Calories"
          className="md:hidden block w-full max-w-[420px] mx-auto h-auto"
        />
      </div>
    </section>
  );
}
