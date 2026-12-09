import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Harshad Nimble, designer"
      data-enter
      className="relative isolate w-full overflow-hidden bg-black"
    >
      <Image
        src="/hero-banner-original.jpg"
        alt="Harshad Nimble — Designer: Motion, Graphics, Branding"
        width={1024}
        height={548}
        unoptimized
        preload
        sizes="100vw"
        className="block h-auto w-full"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#C2F22E]/25 via-[#C2F22E] to-[#C2F22E]/25 shadow-[0_0_16px_rgba(194,242,46,0.7)]"
      />
    </section>
  );
}
