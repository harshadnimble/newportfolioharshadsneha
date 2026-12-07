export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="px-4 py-5 text-white sm:px-6 sm:py-7 lg:px-8"
    >
      <div className="mx-auto max-w-6xl rounded-2xl border border-white/20 bg-[#191919] p-4 sm:p-6">
        <div className="flex items-center gap-3 border-b border-white/20 pb-5 sm:gap-4 sm:pb-6">
          <span className="flex min-h-14 min-w-20 items-center justify-center rounded-xl bg-lime px-4 text-lg font-semibold text-ink sm:min-h-14 sm:min-w-[88px] sm:text-xl">
            About
          </span>
          <div>
            <h2 id="about-heading" className="font-display text-2xl font-bold leading-tight sm:text-3xl">
              About <span className="text-lime">Me</span>
            </h2>
            <p className="mt-1 text-sm text-white/75 sm:text-base">
              Creative Designer <span aria-hidden="true">·</span> 8+ Years Experience
            </p>
          </div>
        </div>

        <div className="py-5 sm:py-6">
          <h3 className="font-display text-base font-semibold sm:text-lg">
            Creative thinking meets visual storytelling.
          </h3>
          <p className="mt-3 max-w-5xl text-sm leading-relaxed text-white/70 sm:text-base">
            I&apos;m Harshad Nimble, a Creative Designer with 8+ years of experience in graphic design, motion graphics, video editing, and creative strategy. I create impactful brand visuals, digital experiences, and marketing campaigns for brands across multiple industries.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
            <div className="rounded-xl bg-[#252525] p-4 sm:p-5">
              <p className="font-display text-2xl font-bold leading-none text-lime">08+</p>
              <p className="mt-5 text-sm text-white/90">Years of Experience</p>
            </div>
            <div className="rounded-xl bg-[#252525] p-4 sm:p-5">
              <p className="font-display text-2xl font-bold leading-none text-lime">50+</p>
              <p className="mt-5 text-sm text-white/90">Brands Worked With</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-5 sm:pt-6">
          <h3 className="font-display text-base font-semibold text-white/90 sm:text-lg">Education</h3>
          <p className="mt-4 text-sm text-white/90 sm:text-base">VFX in Film Making</p>
        </div>
      </div>
    </section>
  );
}
