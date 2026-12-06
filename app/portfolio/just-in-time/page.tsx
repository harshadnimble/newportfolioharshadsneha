"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const folders = [
  {
    name: "c1",
    images: [
      "justintime.watches_1642601239_2754661308071057208_2535601422.jpg",
      "justintime.watches_1642601239_2754661308087673345_2535601422.jpg",
      "justintime.watches_1642601239_2754661308096091119_2535601422.jpg",
      "justintime.watches_1642601239_2754661308104601495_2535601422.jpg",
      "justintime.watches_1642601239_2754661308112937803_2535601422.jpg",
    ],
  },
  {
    name: "c2",
    images: [
      "justintime.watches_1642255233_2751758799472765185_2535601422.jpg",
      "justintime.watches_1642255233_2751758799489610293_2535601422.jpg",
      "justintime.watches_1642255233_2751758799498088301_2535601422.jpg",
      "justintime.watches_1642255233_2751758799850183049_2535601422.jpg",
    ],
  },
  {
    name: "c3",
    images: [
      "justintime.watches_1646663492_2788737958142670759_2535601422.jpg",
      "justintime.watches_1646663492_2788737958159329833_2535601422.jpg",
      "justintime.watches_1646663492_2788737958159480165_2535601422.jpg",
      "justintime.watches_1646663492_2788737958343958144_2535601422.jpg",
    ],
  },
  {
    name: "c4",
    images: [
      "justintime.watches_1646404052_2786561621808980659_2535601422.jpg",
      "justintime.watches_1646404052_2786561621825755935_2535601422.jpg",
      "justintime.watches_1646404052_2786561621834146616_2535601422.jpg",
      "justintime.watches_1646404052_2786561621851066834_2535601422.jpg",
    ],
  },
] as const;

export default function JustInTimeProjectPage() {
  const [folderIndex, setFolderIndex] = useState(0);
  const folder = folders[folderIndex];

  function moveFolder(direction: number) {
    setFolderIndex((current) => (current + direction + folders.length) % folders.length);
  }

  return (
    <main className="min-h-screen bg-[rgba(17,18,16,0.15)] [background-image:radial-gradient(50%_50%_at_50%_50%,rgba(194,242,46,0.36)_0%,rgba(217,217,217,0)_100%)] px-5 py-8 text-[#f6f6ef] sm:px-8 md:px-12 md:py-12">
      <div className="mx-auto max-w-7xl">
        <a href="/portfolio" className="inline-flex min-h-11 items-center text-sm font-medium text-white/70 transition-colors hover:text-white">
          <span aria-hidden="true" className="mr-2">←</span>Back to portfolio
        </a>

        <header className="mb-10 mt-10 max-w-3xl sm:mb-14 md:mt-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">Selected project</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">Just In Time</h1>
          <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
            Watch campaign imagery and product storytelling for Just In Time.
          </p>
        </header>

        <section aria-label="Just In Time project folders" className="overflow-hidden border border-white/10 bg-[#1a1b18]">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Campaign folder</p>
              <h2 className="mt-1 text-xl font-semibold uppercase tracking-wide">{folder.name}</h2>
            </div>
            <p className="text-xs font-medium tabular-nums text-white/50">{String(folderIndex + 1).padStart(2, "0")} / {String(folders.length).padStart(2, "0")}</p>
          </div>

          <div className="relative bg-[#ecebed] p-4 sm:p-7">
            <div key={folder.name} className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {folder.images.map((image, index) => (
                <figure key={image} className="overflow-hidden bg-white">
                  <img
                    src={`/projects/just-in-time/${folder.name}/${image}`}
                    alt={`Just In Time ${folder.name} campaign visual ${index + 1}`}
                    className="aspect-[4/5] w-full object-contain"
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>
            <button type="button" onClick={() => moveFolder(-1)} aria-label="Previous folder" className="absolute left-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-[#111210]/85 text-white transition-colors hover:bg-[#111210] sm:left-3">
              <ChevronLeft aria-hidden="true" size={22} />
            </button>
            <button type="button" onClick={() => moveFolder(1)} aria-label="Next folder" className="absolute right-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-[#111210]/85 text-white transition-colors hover:bg-[#111210] sm:right-3">
              <ChevronRight aria-hidden="true" size={22} />
            </button>
          </div>

          <nav aria-label="Choose campaign folder" className="flex justify-center gap-3 px-5 py-5">
            {folders.map((item, index) => (
              <button key={item.name} type="button" onClick={() => setFolderIndex(index)} aria-label={`Show ${item.name} folder`} aria-current={folderIndex === index ? "true" : undefined} className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${folderIndex === index ? "bg-[#f6f6ef] text-[#111210]" : "border border-white/20 text-white/60 hover:border-white/50 hover:text-white"}`}>
                {item.name}
              </button>
            ))}
          </nav>
        </section>
      </div>
    </main>
  );
}
