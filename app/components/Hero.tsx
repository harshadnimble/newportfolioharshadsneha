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
        src="/banner.jpg"
        alt="Harshad Nimble — Designer: Motion, Graphics, Branding"
        width={2752}
        height={1536}
        preload
        sizes="100vw"
        className="block h-auto w-full"
      />
    </section>
  );
}
