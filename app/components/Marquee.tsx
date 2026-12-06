type MarqueeProps = {
  text: string;
  tone?: "lime" | "ink";
};

export default function Marquee({ text, tone = "ink" }: MarqueeProps) {
  const isPortfolioRibbon = tone === "lime";
  const bg = isPortfolioRibbon ? "bg-lime text-ink" : "bg-ink text-lime";
  const items = Array.from({ length: 8 });

  return (
    <div className={`${bg} overflow-hidden ${isPortfolioRibbon ? "py-2" : "border-y border-ink/10"}`}>
      <div className={`flex w-max animate-marquee ${isPortfolioRibbon ? "-ml-[4%] -rotate-2 bg-white py-1 text-ink" : "py-4"}`}>
        {[0, 1].map((group) => (
          <div key={group} className="flex items-center shrink-0">
            {items.map((_, i) => (
              <span
                key={i}
                className="flex items-center gap-6 px-6 font-display text-2xl md:text-4xl font-bold uppercase tracking-tight whitespace-nowrap"
              >
                {text}
                <span aria-hidden className={`text-xl md:text-3xl ${isPortfolioRibbon ? "text-violet-600" : ""}`}>
                  {isPortfolioRibbon ? "✦" : "+"}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
