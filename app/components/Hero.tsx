import Image from "next/image";

const workPreviews = [
  {
    href: "/portfolio/khelo-fantasy",
    src: "/projects/khelo-fantasy/gallery/image-01.jpg",
    alt: "Khelo Fantasy Live app and campaign design",
    className:
      "left-[3%] top-[8%] z-20 aspect-[0.88] w-[45%] sm:left-[7%] sm:w-[42%] lg:left-[2%] lg:top-[8%] lg:w-[42%]",
    sizes: "(max-width: 640px) 42vw, 260px",
  },
  {
    href: "/portfolio/amg",
    src: "/projects/amg/gallery/amgperformancecentermumbai_1661752926_2915317307140016054_11335775649.jpg",
    alt: "AMG automotive campaign artwork",
    className:
      "right-[1%] top-[20%] z-10 aspect-[1.16] w-[54%] sm:right-[2%] sm:top-[14%] sm:w-[54%] lg:right-[0%] lg:top-[17%] lg:w-[55%]",
    sizes: "(max-width: 640px) 50vw, 360px",
  },
  {
    href: "/portfolio/olivia",
    src: "/projects/olivia/gallery/image-01.jpg",
    alt: "Olivia beauty campaign artwork",
    className:
      "bottom-[4%] right-[8%] z-30 aspect-[1.48] w-[50%] sm:bottom-[3%] sm:right-[11%] sm:w-[48%] lg:bottom-[3%] lg:right-[12%] lg:w-[48%]",
    sizes: "(max-width: 640px) 46vw, 340px",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-[#050706] text-white"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 67% 55%, rgba(133, 205, 37, 0.19), transparent 44%), linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
        backgroundSize: "auto, 54px 54px, 54px 54px",
      }}
    >
      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-[1600px] grid-cols-1 items-center gap-5 px-6 py-12 sm:px-10 md:px-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-4 lg:px-16 lg:py-10">
        <div className="relative z-30 max-w-[760px]" data-enter>
          <p className="mb-5 font-display text-sm font-semibold uppercase tracking-wide text-lime sm:mb-6 sm:text-base">
            Product &amp; Brand Designer
          </p>
          <h1
            id="hero-heading"
            className="font-display text-[clamp(3rem,8.4vw,5.7rem)] font-bold leading-[0.96] tracking-[-0.055em] sm:text-[clamp(4rem,7.2vw,6.5rem)] lg:text-[clamp(4.1rem,5.7vw,5.8rem)]"
          >
            <span className="block">Design That</span>
            <span className="block">Speaks</span>
            <span className="block text-lime lg:whitespace-nowrap">to Your Audience</span>
          </h1>
          <p className="mt-6 max-w-[600px] text-base leading-relaxed text-white/70 sm:mt-8 sm:text-lg sm:leading-[1.6]">
            I create brand identities, motion graphics, and digital experiences
            that help brands connect with the people they want to reach.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
            <a
              href="#selected-work"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-lime px-6 text-base font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:bg-lime-dim active:translate-y-0 sm:px-7"
            >
              View Selected Work <span aria-hidden="true" className="text-xl leading-none">→</span>
            </a>
            <a
              href="#portfolio-contact"
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/75 px-6 text-base font-medium text-white transition duration-200 hover:-translate-y-0.5 hover:border-lime hover:text-lime active:translate-y-0 sm:px-7"
            >
              Let&apos;s Collaborate
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-[370px] w-full max-w-[620px] sm:h-[500px] lg:h-[570px]" role="group" aria-label="Selected design work">
          <div aria-hidden="true" className="absolute inset-[15%] rounded-full bg-lime/15 blur-[90px]" />
          {workPreviews.map((work) => (
            <a
              key={work.src}
              href={work.href}
              aria-label={`View ${work.alt}`}
              className={`group absolute overflow-hidden rounded-xl border border-white/35 bg-[#111511] shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition duration-300 hover:z-40 hover:-translate-y-1 hover:border-lime/80 hover:shadow-[0_24px_80px_rgba(122,198,38,0.24)] sm:rounded-2xl ${work.className}`}
            >
              <Image
                src={work.src}
                alt={work.alt}
                fill
                priority={work.src.includes("khelo-fantasy")}
                sizes={work.sizes}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
              />
            </a>
          ))}
          <span aria-hidden="true" className="absolute bottom-[1%] right-[2%] z-40 text-5xl leading-none text-white/60">✦</span>
        </div>
      </div>
    </section>
  );
}
