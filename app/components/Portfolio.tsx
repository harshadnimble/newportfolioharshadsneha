import { profile } from "../lib/profile";

const categories = ["Landing Page", "Product Design", "Animation", "Glassmorphism", "Cards"];

function ProjectPreview({ variant }: { variant: "wide" | "detail" }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#f4f0e9] p-4 text-[#34251f] sm:p-5 ${variant === "detail" ? "scale-[1.04]" : ""}`}>
      <div className="flex items-center justify-between text-[8px] font-semibold sm:text-[10px]">
        <span className="text-[#b54f2f]">LIRANTE</span>
        <span className="flex gap-3 text-[#625850]"><span>Menu</span><span>About</span><span>Contact</span></span>
      </div>
      <div className="mt-5 grid grid-cols-[1.1fr_0.9fr] gap-3 sm:mt-7 sm:gap-5">
        <div>
          <p className="text-[6px] uppercase tracking-[0.18em] text-[#b54f2f] sm:text-[8px]">Fresh, fast, and full of flavor</p>
          <h3 className="mt-1 font-display text-sm font-bold leading-[1.05] sm:text-xl">Good food,<br />good mood.</h3>
          <div className="mt-2 inline-flex rounded-full bg-[#b54f2f] px-2 py-1 text-[6px] font-semibold text-white sm:mt-3 sm:px-3 sm:text-[8px]">Explore menu</div>
        </div>
        <div className="relative min-h-[75px] overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_45%,#f4c879_0_20%,#dc824b_21%_42%,#47704b_43%_65%,#e8d5b7_66%)] sm:min-h-[110px]">
          <div className="absolute bottom-2 left-1/2 h-8 w-12 -translate-x-1/2 rounded-[50%] bg-[#f3dfb2] shadow-md sm:h-12 sm:w-16" />
          <div className="absolute bottom-4 left-1/2 h-4 w-8 -translate-x-1/2 rounded-full bg-[#a83b28] sm:bottom-6 sm:h-6 sm:w-11" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 border-t border-[#d8d0c6] pt-3 sm:mt-6">
        {[0, 1, 2].map((item) => (
          <div key={item} className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-white/80 p-1.5 sm:gap-2 sm:p-2">
            <span className={`h-7 w-7 shrink-0 rounded-md sm:h-10 sm:w-10 ${item === 0 ? "bg-[#d99668]" : item === 1 ? "bg-[#72835d]" : "bg-[#e8c36c]"}`} />
            <span className="min-w-0"><span className="block truncate text-[6px] font-bold sm:text-[8px]">Chef&apos;s Special</span><span className="text-[5px] text-[#87796d] sm:text-[7px]">Freshly prepared</span></span>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/65 via-black/15 to-transparent px-3 pb-2 pt-8 sm:px-4 sm:pb-3">
        <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">Lirante</span>
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <section id="work" className="relative overflow-hidden bg-[#050605] px-6 py-14 text-white sm:px-8 md:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-lime/10 blur-[100px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-7 flex items-center justify-between gap-4 sm:mb-8">
          <h2 className="max-w-[12ch] font-display text-3xl font-bold leading-[1.15] tracking-tight sm:max-w-none sm:text-4xl md:text-5xl">
            Lets have a look at<br className="hidden sm:block" /> my <span className="text-lime">Portfolio</span>
          </h2>
          <a href={profile.behance} target="_blank" rel="noreferrer" className="shrink-0 rounded-full bg-lime px-5 py-3 text-xs font-bold text-ink transition-colors hover:bg-lime-dim sm:px-6 sm:text-sm">
            See All
          </a>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {["wide", "detail"].map((variant) => (
            <a key={variant} href={profile.behance} target="_blank" rel="noreferrer" aria-label="View Lirante food delivery project on Behance" className="group relative block aspect-[1.65/1] overflow-hidden rounded-xl bg-[#eee9e1] sm:rounded-2xl">
              <ProjectPreview variant={variant as "wide" | "detail"} />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-lime/80 bg-white/85 text-xl leading-none text-lime transition-colors group-hover:bg-lime group-hover:text-ink">↗</span>
            </a>
          ))}
        </div>

        <div className="mt-5 flex justify-center gap-2" aria-label="Portfolio project pages">
          <span className="h-2 w-8 rounded-full bg-lime" />
          <span className="h-2 w-2 rounded-full bg-white/85" />
          <span className="h-2 w-2 rounded-full bg-white/85" />
          <span className="h-2 w-2 rounded-full bg-white/85" />
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <span key={category} className="rounded-full bg-[#f2f3ed] px-4 py-2 text-xs font-medium text-[#20221c] sm:px-5 sm:text-sm">{category}</span>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-2xl text-center">
          <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">Lirante - Food Delivery Solution <span className="inline-flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-lime text-lg font-normal text-ink">↗</span></h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80">A fresh and friendly food delivery experience designed to make discovering, choosing, and ordering great food feel effortless.</p>
        </div>
      </div>
    </section>
  );
}
