interface InstaSectionProps {
  onOpenInstagram: () => void;
}

export function InstaSection({ onOpenInstagram }: InstaSectionProps) {
  return (
    <section
      aria-labelledby="insta-heading"
      className="relative w-full overflow-hidden bg-[#e01a1a] pt-[60px] md:pt-[93px] pb-6"
    >
      <div className="w-[92%] md:w-[90%] mx-auto flex flex-col items-center">
        <div className="text-center mb-6 md:mb-8">
          <h2
            id="insta-heading"
            className="font-display text-[68px] sm:text-[98px] lg:text-[126px] xl:text-[154px] font-semibold leading-[1.12] uppercase text-[#ecff00] m-0"
          >
            Our Insta
          </h2>
          <button
            type="button"
            onClick={onOpenInstagram}
            className="mt-2 bg-transparent border-0 p-0 font-body text-[22px] md:text-[30px] font-normal leading-[1.3] text-white hover:text-[#ecff00] transition-colors"
          >
            @rogueandrosy
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenInstagram}
          aria-label="Follow @rogueandrosy on Instagram"
          className="w-full max-w-[1260px] bg-transparent border-0 p-0 group"
        >
          <img
            src="/assets/insta-desktop.png"
            alt="Collage of five Rogue & Rosy Instagram polaroid snapshots"
            className="hidden md:block w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
          />
          <img
            src="/assets/insta-mobile.png"
            alt="Collage of Rogue & Rosy Instagram polaroid snapshots"
            className="md:hidden block w-full h-auto object-contain"
          />
        </button>
      </div>
    </section>
  );
}
