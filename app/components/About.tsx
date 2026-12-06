export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden px-0 py-9 text-white md:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(ellipse_at_bottom_right,rgba(205,251,63,0.2),transparent_65%)]"
      />
      <div className="relative flex min-h-[338px] items-stretch gap-4 md:gap-[17px]">
        <div className="my-auto flex h-[500px] w-[300px] shrink-0 items-center justify-center rounded-r-[21px] bg-lime text-ink md:w-[150px]">
          <span className="-rotate-90 whitespace-nowrap font-display text-[4.5rem] font-bold leading-none tracking-tight">
            Experience
          </span>
        </div>

        <div className="flex-1 rounded-[21px] border border-white/20 bg-[#191919] px-5 py-7 md:px-[19px] md:py-8">
          <h2 id="about-heading" className="font-display text-[2.4rem] font-bold leading-tight md:text-[4.6rem]">
            About <span className="text-[#C2F22E]">Me</span>
          </h2>
          <p className="mt-2 max-w-7xl text-sm leading-[1.35] text-white/95 md:text-[25px]">
            I&apos;m Harshad Nimble, a Creative Designer with 8+ years of experience in graphic design, motion graphics, video editing, creative strategy, and brand communication. I specialize in creating impactful brand visuals, engaging digital experiences, motion graphics, and marketing creatives. I have worked across industries including sports, e-commerce, automotive, and real estate, combining creative thinking with visual storytelling to deliver meaningful design solutions.
          </p>

          <h3 className="mt-4 font-display text-[2.4rem] font-bold leading-tight md:text-[3.6rem]">
            <span className="text-[#C2F22E]">Education</span>
          </h3>
          <div className="mt-2 space-y-1 text-[25px] leading-5 text-white/95">
            <p>VFX in Film Making</p>
          </div>
        </div>
      </div>
    </section>
  );
}
