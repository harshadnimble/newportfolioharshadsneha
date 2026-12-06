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
      className="relative overflow-hidden border-l border-[#354b61] bg-[linear-gradient(110deg,#11120f_0%,#10110f_53%,#26320d_100%)] px-5 py-12 text-white sm:px-8 md:px-10 md:py-16"
    >
      <div className="relative mx-auto max-w-5xl">
        <h2
          id="experience-heading"
          className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl"
        >
          My <span className="text-lime">Work Experience</span>
        </h2>

        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-[9px] top-5 border-l border-dotted border-white/50 md:left-1/2 md:-translate-x-1/2"
          />
          <div className="space-y-8 md:space-y-0">
            {roles.map((role, index) => (
              <article
                key={role.company}
                className="relative grid grid-cols-[20px_minmax(0,1fr)] gap-x-4 md:min-h-[132px] md:grid-cols-[1fr_36px_1fr] md:gap-x-7"
              >
                <div
                  aria-hidden="true"
                  className={`z-10 mt-1 h-3 w-3 rounded-full border border-white ${index === 0 ? "bg-white" : "bg-transparent"} md:col-start-2 md:justify-self-center`}
                />
                <div className="md:col-start-1 md:row-start-1 md:pr-2 md:text-right">
                  <h3 className="font-display text-lg font-bold uppercase leading-tight sm:text-xl">
                    {role.company}
                  </h3>
                  <p className="text-sm text-slate-300">({role.title})</p>
                  <p className="mt-1 text-sm text-slate-300">
                    {role.location} / {role.period}
                  </p>
                </div>
                <p className="col-start-2 row-start-2 pb-1 text-sm leading-relaxed text-slate-300 md:col-start-3 md:row-start-1 md:pl-2 sm:text-base">
                  {role.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
