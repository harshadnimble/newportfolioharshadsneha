import { profile } from "../lib/profile";

const blogs = [
  {
    title: "Design Unraveled: Behind the Scenes of UI/UX Magic",
    category: "UI/UX Design",
    author: "Jayesh Patil",
    date: "10 Nov, 2023",
    kind: "magic",
  },
  {
    title: "Sugee: Loan Management System for Rural Sector.",
    category: "App Design",
    author: "Jayesh Patil",
    date: "09 Oct, 2023",
    kind: "sugee",
  },
  {
    title: "Cinetrade: Innovative way to invest in Digital Media",
    category: "App Design",
    author: "Jayesh Patil",
    date: "13 Aug, 2023",
    kind: "cinetrade",
  },
];

function BlogArtwork({ kind }: { kind: string }) {
  if (kind === "sugee") {
    return (
      <div className="relative h-full overflow-hidden rounded-[inherit] bg-[#078e68] p-5">
        <span className="font-display text-4xl font-bold text-white">sugee</span>
        <div className="absolute bottom-0 left-[28%] right-0 top-[30%] rounded-tl-xl bg-white p-2 shadow-xl">
          <div className="flex gap-1 border-b border-slate-200 pb-2"><span className="h-2 w-2 rounded-full bg-[#0b9e74]" /><span className="h-2 w-2 rounded-full bg-slate-200" /><span className="h-2 w-2 rounded-full bg-slate-200" /></div>
          <p className="mt-2 text-[7px] font-bold text-slate-700">Analytics</p>
          <div className="mt-2 grid grid-cols-3 gap-1"><div className="h-7 rounded bg-emerald-50" /><div className="h-7 rounded bg-slate-50" /><div className="h-7 rounded bg-emerald-50" /></div>
          <div className="mt-2 h-10 rounded bg-[linear-gradient(160deg,transparent_45%,#13a77b_46%,#13a77b_49%,transparent_50%),linear-gradient(#eef2f3_1px,transparent_1px)] bg-[length:100%_100%,100%_12px]" />
        </div>
      </div>
    );
  }

  if (kind === "cinetrade") {
    return (
      <div className="relative h-full overflow-hidden rounded-[inherit] bg-[#ffb900]">
        <div className="absolute inset-y-5 left-[18%] right-[23%] overflow-hidden rounded-[18px] border-[5px] border-[#1b2227] bg-white shadow-lg">
          <div className="flex h-full flex-col p-2 text-[#202731]">
            <div className="flex items-center justify-between text-[6px] font-bold"><span>9:41 PM</span><span>● ◔ ▰</span></div>
            <p className="mt-2 text-[7px] font-bold">Good Evening<br />Jayesh Patil</p>
            <div className="mt-2 h-3 rounded-full bg-slate-100" />
            <div className="mt-2 flex h-12 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#15253d,#20aab0,#ec6d36)] text-[7px] font-black text-white">GUARDIANS<br />OF GALAXY</div>
            <div className="mt-2 grid grid-cols-3 gap-1">{[0, 1, 2].map((item) => <span key={item} className="h-6 rounded bg-amber-100" />)}</div>
            <div className="mt-2 grid grid-cols-2 gap-1">{[0, 1].map((item) => <span key={item} className="h-8 rounded bg-slate-200" />)}</div>
          </div>
        </div>
        <span className="absolute right-4 top-5 [writing-mode:vertical-rl] rotate-180 font-display text-xl font-bold text-[#092f48]">Cinetrade</span>
      </div>
    );
  }

  return (
    <div className="relative h-full overflow-hidden rounded-[inherit] bg-[radial-gradient(ellipse_at_50%_45%,#b3c3ff_0%,#7b80e8_55%,#8276ce_100%)] p-4">
      <div className="absolute inset-y-5 left-5 w-[42%] -rotate-2 rounded-[16px] border-4 border-white/70 bg-[linear-gradient(160deg,#31217b,#8c6df2_52%,#28bad1)] p-2 shadow-xl">
        <div className="h-2 rounded-full bg-white/40" /><div className="mx-auto mt-5 h-14 w-14 rounded-2xl bg-[radial-gradient(circle_at_35%_30%,#f7b5ff,#6458d7_55%,#27ccdb)] shadow-lg" /><div className="mt-3 h-2 rounded-full bg-white/65" /><div className="mt-1 h-1.5 w-2/3 rounded-full bg-white/40" />
      </div>
      <div className="absolute inset-y-7 right-4 w-[42%] rotate-2 rounded-[16px] border-4 border-white/70 bg-[linear-gradient(155deg,#222867,#5576e4,#a783f2)] p-2 shadow-xl">
        <div className="flex gap-1"><span className="h-7 flex-1 rounded bg-[#f5a8d0]" /><span className="h-7 flex-1 rounded bg-[#252c5b]" /></div><div className="mt-2 h-9 rounded bg-white/15" /><div className="mt-2 grid grid-cols-2 gap-1"><span className="h-8 rounded bg-white/50" /><span className="h-8 rounded bg-[#46c4d4]" /></div><div className="mt-2 h-2 rounded bg-white/60" />
      </div>
      <span className="absolute left-1/2 top-2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-[#e3dcff]" />
    </div>
  );
}

export default function Blog() {
  return (
    <section id="blog" className="relative overflow-hidden bg-[radial-gradient(ellipse_at_12%_20%,#1b2116_0%,#090a08_55%,#050605_100%)] px-6 py-14 text-white sm:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">From my<br /><span className="text-[#C2F22E]">blog post</span></h2>
          <a href={profile.behance} target="_blank" rel="noreferrer" className="shrink-0 rounded-full bg-[#ff8138] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#ff9a60] sm:text-sm">See All</a>
        </header>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {blogs.map((blog) => (
            <article key={blog.title} className="min-w-0">
              <a href={profile.behance} target="_blank" rel="noreferrer" aria-label={`Read ${blog.title} on Behance`} className="group relative block aspect-square overflow-visible rounded-[22px]">
                <div className="h-full overflow-hidden rounded-[22px]">
                  <BlogArtwork kind={blog.kind} />
                </div>
                <span aria-hidden="true" className="absolute -bottom-1 right-0 flex h-16 w-16 translate-x-1/4 translate-y-1/4 items-center justify-center rounded-full bg-[#172435] text-4xl font-light text-white transition-colors group-hover:bg-[#ff8138]">↗</span>
              </a>

              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#f1f2ee] px-4 py-2 text-[11px] font-medium text-[#20221f] sm:text-xs">{blog.category}</span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#8490a2]">
                <span><i className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#ff8138]" />{blog.author}</span>
                <span><i className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#ff8138]" />{blog.date}</span>
              </div>
              <h3 className="mt-3 max-w-sm font-display text-base font-medium leading-snug text-[#aeb9c9] sm:text-lg">{blog.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
