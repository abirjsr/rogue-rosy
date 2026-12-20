import { useEffect, useRef, useState } from 'react';
import { clamp } from '../utils/storeLogic';

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setRevealed(true);
      return () => observer.disconnect();
    }

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        if (rect.top < vh * 0.95) {
          setRevealed(true);
        }
        const raw = (vh - rect.top) / (vh + rect.height);
        setParallax((clamp(raw, 0, 1) - 0.5) * 40);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="Story"
      ref={sectionRef}
      aria-labelledby="story-heading"
      className="relative w-full overflow-hidden bg-[#e01a1a] pt-[90px] md:pt-[110px] pb-[100px] md:pb-[160px]"
    >
      {/* Desktop / Tablet */}
      <div className="hidden md:block relative w-full max-w-[1162px] mx-auto px-10 min-h-[1080px]">
        {/* Heading block */}
        <div
          className={`relative z-30 ml-[40px] lg:ml-[84px] pt-[56px] max-w-[540px] transition-all duration-700 ease-out ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="font-cool text-[34px] lg:text-[39px] leading-[1.35] text-white mt-0 mx-0 mb-4 lg:mb-5">
            Rogue&amp;Rosy&apos;s
          </p>
          <h2
            id="story-heading"
            className="font-display text-[104px] lg:text-[126px] font-bold leading-[1.08] uppercase text-white m-0"
          >
            Our <span className="text-[#ecff00]">story</span>
          </h2>
          <p className="font-body text-[21px] lg:text-[24px] leading-[1.35] text-white mt-3 m-0">
            Started by two jam lovers.
          </p>
        </div>

        {/* Staggered editorial photos */}
        <div className="relative md:absolute inset-0 pointer-events-none">
          {/* Top-right: 3 spoons */}
          <div
            className={`absolute top-[95px] right-0 z-20 w-[290px] lg:w-[378px] overflow-hidden transition-opacity duration-700 delay-100 ${
              revealed ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transform: `translate3d(0, ${-parallax * 0.6}px, 0)` }}
          >
            <img
              src="/assets/story-spoons.png"
              alt="Three porcelain tasting spoons filled with orange, strawberry, and blueberry jam"
              className="w-full h-auto block object-cover"
            />
          </div>

          {/* Center: two founders */}
          <div
            className={`absolute top-[360px] left-[30%] lg:left-[380px] z-10 w-[390px] lg:w-[500px] overflow-hidden transition-opacity duration-700 delay-150 ${
              revealed ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transform: `translate3d(0, ${parallax * 0.35}px, 0)` }}
          >
            <img
              src="/assets/story-founders.png"
              alt="The two Rogue & Rosy founders in white t-shirts"
              className="w-full h-auto block object-cover"
            />
          </div>

          {/* Bottom-left: toast with jam */}
          <div
            className={`absolute top-[650px] left-[50px] lg:left-[140px] z-0 w-[320px] lg:w-[410px] overflow-hidden transition-opacity duration-700 delay-200 ${
              revealed ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transform: `translate3d(0, ${-parallax * 0.4}px, 0)` }}
          >
            <img
              src="/assets/story-toast.png"
              alt="Toast triangles topped with cream cheese and Rogue & Rosy fruit jams"
              className="w-full h-auto block object-cover"
            />
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden px-5">
        <div className="mb-10">
          <p className="font-cool text-[28px] leading-[1.3] text-white mt-0 mx-0 mb-2.5">
            Rogue&amp;Rosy&apos;s
          </p>
          <h2 className="font-display text-[68px] font-bold leading-[1.06] uppercase text-white m-0">
            Our <span className="text-[#ecff00]">story</span>
          </h2>
          <p className="font-body text-[19px] leading-[1.35] text-white mt-2 m-0">
            Started by two jam lovers.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <img
            src="/assets/story-spoons.png"
            alt="Three porcelain tasting spoons filled with Rogue & Rosy jam"
            className="w-[78%] self-end h-auto object-cover"
          />
          <img
            src="/assets/story-founders.png"
            alt="The two Rogue & Rosy founders"
            className="w-[90%] self-center h-auto object-cover -mt-6"
          />
          <img
            src="/assets/story-toast.png"
            alt="Toast topped with Rogue & Rosy jam"
            className="w-[78%] self-start h-auto object-cover -mt-6"
          />
        </div>
      </div>
    </section>
  );
}
