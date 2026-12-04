import Image from "next/image";
import { Parallax, Reveal, SplitTitle } from "@/components/motion/primitives";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="grain relative">
      <Parallax className="h-[78svh] min-h-[520px]" amplitude={50}>
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-espresso/30" />
      <div className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col justify-end px-6 pb-16 md:px-10 md:pb-24">
        <Reveal>
          <p className="eyebrow text-gold">{eyebrow}</p>
        </Reveal>
        <SplitTitle
          as="h1"
          hero
          text={title}
          className="mt-6 font-display text-[clamp(3rem,8vw,7.5rem)] font-light leading-[0.92] tracking-[-0.02em]"
        />
        <Reveal delay={0.4}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/75">{intro}</p>
        </Reveal>
      </div>
    </section>
  );
}
