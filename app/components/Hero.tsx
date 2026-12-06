import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[max(38rem,calc(100svh-5rem))] w-full items-start overflow-hidden text-white md:min-h-[calc(100svh-5rem)]"
    >
      <div className="absolute inset-x-0 bottom-0 top-[145px] md:inset-0">
        <Image
          src="/banner-harshad.png"
          alt="Harshad Nimble seated at his keyboard, with a plant behind him"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_bottom]"
        />
      </div>

      <div className="relative z-10 w-full px-6 pb-20 pt-10 sm:px-10 sm:pt-14 md:px-16 md:pt-24">
        <h1 className="font-display text-[clamp(1.25rem,7.2vw,2.8rem)] font-bold leading-[0.92] tracking-tight text-white md:whitespace-nowrap md:text-6xl">
          HARSHAD <span className="text-[#C2F22E]">NIMBLE</span>
        </h1>
        <p className="mt-4 font-display text-xl font-bold uppercase leading-tight text-lime sm:text-2xl md:text-3xl">
          Designer
        </p>
      </div>
    </section>
  );
}
