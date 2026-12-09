const roles = [
  {
    company: "Sharpsell.ai",
    location: "Andheri",
    period: "2026 – Present",
    title: "Lead Motion Graphic Designer",
    description:
      "Led motion graphics, promotional videos, and digital creatives at SharpSell, ensuring brand consistency and delivering impactful visual content for AI-powered sales solutions.",
  },
  {
    company: "Filter Coffee Co.",
    location: "Lower Parel",
    period: "2025 – 2026",
    title: "Senior Motion Graphic Designer",
    description:
      "Designed engaging motion visuals for social media, ads, and product launches, increasing audience engagement and brand visibility.",
  },
  {
    company: "Logicloop & Realtte",
    location: "Andheri",
    period: "2022 – 2023 / 2024 – 2025",
    title: "Senior Motion Graphic Designer",
    description:
      "Translated concepts into captivating visual narratives through advanced animation and design techniques.",
  },
  {
    company: "Primarc Peacan",
    location: "Andheri",
    period: "2023 – 2024",
    title: "Senior Motion Graphic Designer",
    description:
      "Created dynamic animated elements, including logos, text, and illustrations, to strengthen storytelling and convey information in videos.",
  },
  {
    company: "Webshakers",
    location: "Malad",
    period: "2021 – 2022",
    title: "Senior Graphic Designer",
    description:
      "Collaborated with teams to deliver impactful designs that align with brand identity.",
  },
  {
    company: "Cyringe Media",
    location: "Malad",
    period: "2020 – 2021",
    title: "Associate Graphic Designer",
    description:
      "Entry-level graphic design role focused on visual communication and building a strong foundation in design principles.",
  },
  {
    company: "ED Marketing",
    location: "Mira Road",
    period: "2018 – 2020",
    title: "Graphic Designer",
    description:
      "Created versatile visual designs using industry-standard design tools, with a focus on strong aesthetics.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative px-5 py-10 text-white sm:px-8 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-6xl rounded-2xl border border-white/25 bg-[#191919] p-5 shadow-2xl sm:p-7 md:p-8">
        <header className="flex items-center gap-4 border-b border-white/20 pb-6">
          <span className="grid h-14 min-w-20 place-items-center rounded-xl bg-lime px-4 font-display text-lg font-bold text-black">Experience</span>
          <div>
            <h2 id="experience-heading" className="font-display text-2xl font-bold sm:text-3xl">
              Work <span className="text-lime">Experience</span>
            </h2>
            <p className="mt-1 text-sm text-white/70 sm:text-base">Creative Designer · 8+ Years Experience</p>
          </div>
        </header>

        <div className="py-6">
          <p className="font-semibold">Creative thinking meets visual storytelling.</p>
          <p className="mt-3 max-w-5xl text-sm leading-relaxed text-white/70 sm:text-base">
            I’m Harshad Nimble, a creative designer with experience in graphic design, motion graphics, video editing, and creative strategy. I create impactful brand visuals and campaigns for brands across multiple industries.
          </p>
        </div>

        <div className="grid gap-3 border-b border-white/20 pb-6 sm:grid-cols-2">
          <div className="rounded-xl bg-[#252525] p-5">
            <p className="font-display text-2xl font-bold text-lime">08+</p>
            <p className="mt-3 text-sm text-white/80">Years of Experience</p>
          </div>
          <div className="rounded-xl bg-[#252525] p-5">
            <p className="font-display text-2xl font-bold text-lime">50+</p>
            <p className="mt-3 text-sm text-white/80">Brands Worked With</p>
          </div>
        </div>

      </div>
    </section>
  );
}
