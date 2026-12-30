import siteConfig from "@/config/siteConfig";

export default function MarqueeBand() {
  const items = siteConfig.maktab.marqueeItems || [];
  const repeated = [...items, ...items];

  return (
    <div
      aria-label="Syllabus Highlights Marquee"
      className="as-band relative w-full py-3.5 sm:py-4 border-y border-[#9C7426]/40 select-none"
    >
      <div className="as-marquee-mask">
        <div className="maktab-marquee-track flex items-center gap-7">
          {repeated.map((text, idx) => (
            <div
              key={`${idx}-${text}`}
              className="inline-flex items-center gap-7 whitespace-nowrap"
            >
              <span className="as-disp text-base sm:text-[19px] font-semibold text-[#081B33] tracking-wide">
                {text}
              </span>
              <span aria-hidden="true" className="as-marquee-star" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
