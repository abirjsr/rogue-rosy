import { useEffect, useRef, useState } from 'react';
import { clamp } from '../utils/storeLogic';
import { OffsetButton } from './OffsetButton';

interface SubscriptionSectionProps {
  onOpenSubscribe: () => void;
}

export function SubscriptionSection({ onOpenSubscribe }: SubscriptionSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [settle, setSettle] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setSettle(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw = (vh - rect.top) / (vh * 0.72);
      setSettle(clamp(raw, 0, 1));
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

  const tiltA = (1 - settle) * 5;
  const tiltB = (1 - settle) * -4;
  const shiftX = (1 - settle) * 140;

  return (
    <section
      id="Subscribe"
      ref={sectionRef}
      aria-labelledby="subscribe-heading"
      className="relative w-full overflow-x-clip bg-[#e01a1a] py-16 md:py-10"
    >
      {/* Desktop / Tablet */}
      <div className="hidden sm:flex relative w-[95%] max-w-[1440px] mx-auto min-h-[760px] xl:min-h-[860px] flex-col justify-center">
        <div id="subscribe-heading" className="relative z-10 pb-10">
          <h2
            className="font-display text-[92px] md:text-[112px] lg:text-[128px] xl:text-[148px] font-bold leading-[1.06] uppercase text-white m-0 origin-left will-change-transform"
            style={{ transform: `rotate(${tiltA}deg)` }}
          >
            Delivered
          </h2>
          <h2
            className="font-display text-[92px] md:text-[112px] lg:text-[128px] xl:text-[148px] font-bold leading-[1.06] uppercase text-[#ecff00] m-0 origin-left will-change-transform"
            style={{ transform: `translate3d(${shiftX}px, 0, 0) rotate(${tiltB}deg)` }}
          >
            Every Month
          </h2>
          <h2 className="font-display text-[92px] md:text-[112px] lg:text-[128px] xl:text-[148px] font-bold leading-[1.06] uppercase text-white m-0">
            to your door step
          </h2>

          <div className="pt-9">
            <OffsetButton onClick={onOpenSubscribe}>Subscribe</OffsetButton>
          </div>
        </div>

        <div
          data-scroll
          data-scroll-speed="0.16"
          data-scroll-delay="0.11"
          className="pointer-events-none absolute top-[18%] xl:top-[20%] right-0 z-20 w-[340px] md:w-[440px] lg:w-[540px] xl:w-[630px] will-change-transform"
        >
          <img
            src="/assets/subscription-box.png"
            alt="Rogue & Rosy yellow and white monthly subscription gift box with three jam jars"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* Mobile */}
      <div className="sm:hidden flex flex-col items-start px-5 py-8">
        <div className="w-full">
          <h2 className="font-display text-[64px] font-bold leading-[1.04] uppercase text-white m-0">
            Delivered
          </h2>
          <h2 className="font-display text-[64px] font-bold leading-[1.04] uppercase text-white m-0">
            <span className="text-[#ecff00]">Monthly</span> to
          </h2>
          <h2 className="font-display text-[64px] font-bold leading-[1.04] uppercase text-white m-0">
            your doorstep
          </h2>

          <div className="pt-7">
            <OffsetButton onClick={onOpenSubscribe}>Subscribe</OffsetButton>
          </div>
        </div>

        <div
          data-scroll
          data-scroll-speed="0.08"
          data-scroll-enable-touch-speed
          className="w-full mt-10 will-change-transform"
        >
          <img
            src="/assets/subscription-box.png"
            alt="Rogue & Rosy monthly subscription box with three jam jars"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
