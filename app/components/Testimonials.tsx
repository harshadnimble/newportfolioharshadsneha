"use client";

import { useState } from "react";

const testimonials = [
  {
    name: "Jayesh Patil",
    role: "CEO, Lirante",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lobortis orci elementum egestas lobortis.",
  },
  {
    name: "Jayesh Patil",
    role: "CEO, Lirante",
    text: "Consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lobortis orci elementum egestas lobortis. Sed lobortis orci elementum egestas lobortis.",
  },
  {
    name: "Jayesh Patil",
    role: "CEO, Lirante",
    text: "A thoughtful design process and a polished final experience made this project a pleasure from start to finish.",
  },
];

function ReviewCard({ quote }: { quote: (typeof testimonials)[number] }) {
  return (
    <article className="relative h-[146px] w-[min(425px,calc(100vw-48px))] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.12] px-4 py-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:h-[146px] sm:px-5">
      <span aria-hidden="true" className="pointer-events-none absolute right-4 top-0 font-serif text-[88px] leading-none text-white/10">”</span>
      <div className="relative z-10 flex items-center gap-2">
        <div aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-[#9bca73] to-[#4e6045] text-xs font-bold text-white">JP</div>
        <div>
          <p className="text-xs font-semibold leading-tight">{quote.name}</p>
          <p className="text-[10px] text-white/65">{quote.role}</p>
        </div>
      </div>
      <div className="relative z-10 mt-2 flex items-center gap-1">
        <span aria-label="5 out of 5 stars" className="tracking-[1px] text-[#ff8146]">★★★★★</span>
        <span className="text-xs font-medium">5.0</span>
      </div>
      <p className="relative z-10 mt-2 line-clamp-3 text-[11px] leading-[1.45] text-white/85">{quote.text}</p>
    </article>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(1);
  const previous = (current + testimonials.length - 1) % testimonials.length;
  const next = (current + 1) % testimonials.length;

  return (
    <section id="testimonials" className="relative overflow-hidden bg-[radial-gradient(ellipse_at_20%_70%,#293513_0%,#151a0f_43%,#090a08_100%)] pb-8 pt-12 text-white sm:pt-14 md:pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute left-[24%] top-8 text-3xl text-white/80">〃</div>
      <div className="relative mx-auto max-w-6xl px-6">
        <header className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-2xl font-semibold leading-[1.15] tracking-tight sm:text-3xl">
            Testimonials That<br />Speak to <span className="text-[#C2F22E]">My Results</span>
          </h2>
          <p className="mx-auto mt-2 max-w-[430px] text-[11px] leading-relaxed text-white/80 sm:text-xs">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lobortis orci elementum egestas lobortis.
          </p>
        </header>

        <div className="mt-8 md:mt-12">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-center gap-4 overflow-hidden md:hidden">
            <ReviewCard quote={testimonials[current]} />
          </div>
          <div className="mx-auto hidden max-w-6xl grid-cols-[minmax(0,1fr)_minmax(0,425px)_minmax(0,1fr)] gap-4 overflow-hidden md:grid">
            <div className="flex justify-end overflow-hidden"><ReviewCard quote={testimonials[previous]} /></div>
            <ReviewCard quote={testimonials[current]} />
            <div className="flex justify-start overflow-hidden"><ReviewCard quote={testimonials[next]} /></div>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2" aria-label="Choose a testimonial">
          {testimonials.map((quote, index) => (
            <button key={`${quote.name}-${index}`} type="button" onClick={() => setCurrent(index)} aria-label={`Show testimonial ${index + 1}`} aria-current={current === index} className={`h-2 rounded-full transition-all ${current === index ? "w-8 bg-lime" : "w-2 bg-white/80"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
