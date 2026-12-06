export default function Connect() {
  return (
    <section id="connect" className="relative overflow-hidden bg-[radial-gradient(ellipse_at_22%_45%,#293513_0%,#151a0f_43%,#090a08_100%)] px-6 pb-12 pt-16 text-white sm:pb-14 sm:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-1/4 h-72 w-72 rounded-full bg-lime/10 blur-[90px]" />
      <div className="relative mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl md:text-5xl">
          Have an Awesome Project<br />Idea? <span className="text-lime">Let&apos;s Discuss</span>
        </h2>

        <form action="mailto:harshadnimble@gmail.com" method="post" encType="text/plain" className="mx-auto mt-5 flex max-w-[450px] items-center gap-2 rounded-full border border-white/60 p-1.5 pl-2">
          <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm text-lime">✉</span>
          <label className="sr-only" htmlFor="project-email">Enter your email address</label>
          <input id="project-email" name="email" type="email" required placeholder="Enter Email Address" className="min-w-0 flex-1 bg-transparent px-1 text-left text-xs text-white outline-none placeholder:text-white/80 sm:text-sm" />
          <button type="submit" className="rounded-full bg-lime px-6 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-lime-dim sm:px-7 sm:text-sm">Send</button>
        </form>

        <div className="mx-auto mt-2 flex max-w-[450px] flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[9px] text-white/85 sm:justify-between sm:text-[10px]">
          <span>✦ 4.9/5 Average Ratings</span>
          <span>✿ 25+ Winning Awards</span>
          <span>◆ Certified Product Designer</span>
        </div>
      </div>
    </section>
  );
}
