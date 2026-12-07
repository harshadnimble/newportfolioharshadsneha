import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[max(42rem,calc(100svh-5rem))] w-full items-center overflow-hidden bg-[#090a08] text-white md:min-h-[calc(100svh-5rem)]"
    >
      <div className="absolute inset-0">
        <Image
          src="/banner-2.png"
          alt="Harshad Nimble seated at his keyboard in his design studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-transparent md:from-black/85 md:via-black/25" />
      </div>

      <div className="relative z-10 w-full px-6 py-16 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-[48rem]" data-enter>
          <p className="mb-5 flex items-center gap-4 font-display text-xs font-semibold uppercase tracking-[0.55em] text-white/90 sm:text-sm">
            Designer <span className="h-px w-24 bg-white/80 sm:w-36" />
          </p>
          <h1 className="font-display text-[clamp(3.25rem,9.4vw,8rem)] font-black uppercase leading-[0.82] tracking-[-0.055em]">
            <span className="block">Harshad</span>
            <span className="block italic text-[#b9f400]">Nimble</span>
          </h1>
          <p className="mt-6 font-display text-[0.68rem] font-bold uppercase tracking-[0.34em] text-white/90 sm:text-sm sm:tracking-[0.42em]">
            Motion <span className="px-2 text-[#b9f400]">•</span> Graphics <span className="px-2 text-[#b9f400]">•</span> Branding
          </p>
          <p className="mt-10 max-w-sm font-display text-3xl font-semibold italic leading-[0.95] text-white sm:text-5xl">
            Design<br />Create<br />Inspire
            <span className="mt-3 block h-1 w-44 -rotate-6 rounded-full bg-[#b9f400]" />
          </p>
          <ul className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3.5" aria-label="Creative and development tools">
            <li>
              <button type="button" aria-label="Adobe After Effects" title="After Effects" className="group relative flex size-10 items-center justify-center rounded-lg border border-[#9992ff]/70 bg-[#1b1140]/90 shadow-[0_0_14px_rgba(153,146,255,0.12)] transition duration-200 hover:-translate-y-1 hover:scale-110 hover:border-[#c5c1ff] hover:shadow-[0_0_22px_rgba(153,146,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5c1ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:size-11">
                <Image unoptimized src="https://img.icons8.com/color/48/adobe-after-effects.png" alt="" width={28} height={28} className="object-contain transition-transform duration-200 group-hover:scale-110" /><span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">After Effects</span>
              </button>
            </li>
            <li>
              <button type="button" aria-label="Adobe Premiere Pro" title="Premiere Pro" className="group relative flex size-10 items-center justify-center rounded-lg border border-[#9b9dff]/70 bg-[#101640]/90 shadow-[0_0_14px_rgba(115,120,255,0.12)] transition duration-200 hover:-translate-y-1 hover:scale-110 hover:border-[#c8caff] hover:shadow-[0_0_22px_rgba(115,120,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8caff] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:size-11">
                <Image unoptimized src="https://img.icons8.com/color/48/adobe-premiere-pro.png" alt="" width={28} height={28} className="object-contain transition-transform duration-200 group-hover:scale-110" /><span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">Premiere Pro</span>
              </button>
            </li>
            <li>
              <button type="button" aria-label="Adobe Photoshop" title="Photoshop" className="group relative flex size-10 items-center justify-center rounded-lg border border-[#36c8ff]/70 bg-[#06283a]/90 shadow-[0_0_14px_rgba(54,200,255,0.12)] transition duration-200 hover:-translate-y-1 hover:scale-110 hover:border-[#8ae1ff] hover:shadow-[0_0_22px_rgba(54,200,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ae1ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:size-11">
                <Image unoptimized src="https://img.icons8.com/color/48/adobe-photoshop.png" alt="" width={28} height={28} className="object-contain transition-transform duration-200 group-hover:scale-110" /><span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">Photoshop</span>
              </button>
            </li>
            <li>
              <button type="button" aria-label="Adobe Illustrator" title="Illustrator" className="group relative flex size-10 items-center justify-center rounded-lg border border-[#ffbd4b]/70 bg-[#39220a]/90 shadow-[0_0_14px_rgba(255,189,75,0.12)] transition duration-200 hover:-translate-y-1 hover:scale-110 hover:border-[#ffda8a] hover:shadow-[0_0_22px_rgba(255,189,75,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffda8a] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:size-11">
                <Image unoptimized src="https://img.icons8.com/color/48/adobe-illustrator.png" alt="" width={28} height={28} className="object-contain transition-transform duration-200 group-hover:scale-110" /><span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">Illustrator</span>
              </button>
            </li>
            <li>
              <button type="button" aria-label="Figma" title="Figma" className="group relative flex size-10 items-center justify-center rounded-lg border border-white/35 bg-black/75 transition duration-200 hover:-translate-y-1 hover:scale-110 hover:border-white/80 hover:shadow-[0_0_22px_rgba(255,255,255,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:size-11">
                <Image unoptimized src="https://img.icons8.com/color/48/figma--v1.png" alt="" width={28} height={28} className="object-contain transition-transform duration-200 group-hover:scale-110" /><span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">Figma</span>
              </button>
            </li>
            <li>
              <button type="button" aria-label="Visual Studio Code" title="VS Code" className="group relative flex size-10 items-center justify-center rounded-lg border border-[#36a9f4]/50 bg-[#071e32]/90 transition duration-200 hover:-translate-y-1 hover:scale-110 hover:border-[#74c7ff] hover:shadow-[0_0_22px_rgba(54,169,244,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#74c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:size-11">
                <Image unoptimized src="https://img.icons8.com/color/48/visual-studio-code-2019.png" alt="" width={28} height={28} className="object-contain transition-transform duration-200 group-hover:scale-110" /><span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">VS Code</span>
              </button>
            </li>
            <li>
              <button type="button" aria-label="Google Antigravity" title="Antigravity" className="group relative flex size-10 items-center justify-center rounded-lg border border-[#8fa6ff]/45 bg-[#101426]/90 transition duration-200 hover:-translate-y-1 hover:scale-110 hover:border-[#a7c7ff] hover:shadow-[0_0_22px_rgba(92,151,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a7c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:size-11">
                <Image unoptimized src="https://antigravity.google/assets/image/brand/antigravity-icon__full-color.png" alt="" width={28} height={28} className="object-contain transition-transform duration-200 group-hover:scale-110" /><span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">Antigravity</span>
              </button>
            </li>
            <li>
              <button type="button" aria-label="Google Stitch" title="Google Stitch" className="group relative flex size-10 items-center justify-center rounded-lg border border-[#8ee5da]/45 bg-[#071f20]/90 transition duration-200 hover:-translate-y-1 hover:scale-110 hover:border-[#9af4e8] hover:shadow-[0_0_22px_rgba(87,221,203,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9af4e8] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:size-11">
                <Image unoptimized src="https://www.gstatic.com/labs-code/stitch/favicon-512x512.png" alt="" width={28} height={28} className="object-contain transition-transform duration-200 group-hover:scale-110" /><span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">Google Stitch</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
