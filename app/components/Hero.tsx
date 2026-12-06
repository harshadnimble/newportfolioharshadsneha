import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[690px] w-full items-start overflow-hidden text-white md:min-h-[min(880px,calc(100svh-4rem))]"
    >
      <div className="absolute inset-x-0 bottom-0 top-[150px] md:inset-0">
        <Image
          src="/banner-harshad.png"
          alt="Harshad Nimble seated at his keyboard, with a plant behind him"
          fill
          priority
          sizes="100vw"
          className="object-contain object-bottom md:object-cover"
        />
      </div>

      <div className="relative z-10 w-full px-6 pb-20 pt-10 sm:px-10 sm:pt-14 md:px-16 md:pt-24">
        <h1 className="whitespace-nowrap font-display text-[clamp(1.55rem,7.6vw,3rem)] font-bold leading-[0.92] tracking-tight text-white md:text-6xl">
          HARSHAD <span className="text-[#C2F22E]">NIMBLE</span>
        </h1>
        <p className="mt-4 font-display text-xl font-bold uppercase leading-tight text-lime sm:text-2xl md:text-3xl">
          Designer
        </p>
      </div>
    </section>
  );
}
