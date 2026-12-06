"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-m";
import { useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";
import { SplitTitle } from "@/components/motion/primitives";
import { distance, duration, ease } from "@/lib/motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0, y: distance.md },
    animate: { opacity: 1, y: 0 },
    transition: { duration: duration.reveal, ease: ease.brew, delay },
  });

  return (
    <section ref={ref} className="grain relative h-[100svh] min-h-[640px] overflow-hidden">
      <m.div
        className="absolute inset-0"
        style={reduce ? undefined : { y: imgY, scale: imgScale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: duration.hero, ease: ease.steam }}
      >
        <Image
          src="/images/hero-cafe.jpg"
          alt="Sachet de café Guji Bunna House, grains torréfiés et tasse de cappuccino sur le comptoir"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
      </m.div>
      <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/75 to-espresso/10" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-espresso to-transparent" />

      <m.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-24 md:justify-center md:px-10 md:pb-0"
      >
        <m.p className="eyebrow text-gold" {...fadeIn(0.2)}>
          Djibouti · Depuis 2013
        </m.p>

        <SplitTitle
          as="h1"
          hero
          delay={0.3}
          text={"Du caféier\nà votre tasse."}
          className="mt-6 max-w-4xl font-display text-[clamp(3.2rem,9vw,8.5rem)] font-light leading-[0.92] tracking-[-0.02em]"
        />

        <m.p className="mt-8 max-w-md text-lg leading-relaxed text-cream/75" {...fadeIn(0.9)}>
          Café de spécialité éthiopien, torréfié chez nous à Djibouti. Pains et viennoiseries
          d&apos;inspiration française, sortis du four chaque matin.
        </m.p>

        <m.div className="mt-10 flex flex-wrap gap-4" {...fadeIn(1.05)}>
          <Link
            href="/cafes"
            className="rounded-full bg-gold px-7 py-4 text-sm font-semibold text-espresso transition-transform duration-300 hover:scale-[1.03]"
          >
            Découvrir nos cafés
          </Link>
          <Link
            href="/boulangerie"
            className="rounded-full border border-cream/30 px-7 py-4 text-sm font-semibold text-cream transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-espresso"
          >
            La boulangerie
          </Link>
        </m.div>
      </m.div>

      <m.div
        className="absolute bottom-8 right-6 hidden items-center gap-4 md:right-10 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: duration.base }}
        aria-hidden
      >
        <span className="eyebrow text-cream/60">Défiler</span>
        <span className="relative block h-14 w-px overflow-hidden bg-cream/20">
          <m.span
            className="absolute inset-x-0 top-0 h-1/2 bg-gold"
            animate={reduce ? undefined : { y: ["-100%", "200%"] }}
            transition={{ duration: 2.2, ease: ease.steam, repeat: Infinity }}
          />
        </span>
      </m.div>
    </section>
  );
}
