export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden px-4 py-8 text-white sm:px-6 md:px-0 md:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(ellipse_at_bottom_right,rgba(205,251,63,0.2),transparent_65%)]"
      />
      <div className="relative flex min-h-[338px] flex-col items-stretch gap-3 md:flex-row md:gap-[17px]">
        <div className="flex h-14 w-full shrink-0 items-center rounded-2xl bg-lime px-5 text-ink md:my-auto md:h-[500px] md:w-[150px] md:justify-center md:rounded-l-none md:rounded-r-[21px] md:px-0">
          <span className="font-display text-2xl font-bold leading-none tracking-tight md:-rotate-90 md:whitespace-nowrap md:text-[4.5rem]">
            Experience
          </span>
        </div>

        <div className="min-w-0 flex-1 rounded-[21px] border border-white/20 bg-[#191919] px-5 py-6 sm:px-6 md:px-[19px] md:py-8">
          <h2 id="about-heading" className="font-display text-[2rem] font-bold leading-tight sm:text-[2.4rem] md:text-[4.6rem]">
            About <span className="text-[#C2F22E]">Me</span>
          </h2>
          <p className="mt-2 max-w-7xl text-sm leading-[1.35] text-white/95 md:text-[25px]">
            I&apos;m Harshad Nimble, a Creative Designer with 8+ years of experience in graphic design, motion graphics, video editing, creative strategy, and brand communication. I specialize in creating impactful brand visuals, engaging digital experiences, motion graphics, and marketing creatives. I have worked across industries including sports, e-commerce, automotive, and real estate, combining creative thinking with visual storytelling to deliver meaningful design solutions.
          </p>

          <h3 className="mt-4 font-display text-[2rem] font-bold leading-tight sm:text-[2.4rem] md:text-[3.6rem]">
            <span className="text-[#C2F22E]">Education</span>
          </h3>
          <div className="mt-2 space-y-1 text-base leading-relaxed text-white/95 md:text-[25px] md:leading-5">
            <p>VFX in Film Making</p>
          </div>
        </div>
      </div>
    </section>
  );
}
