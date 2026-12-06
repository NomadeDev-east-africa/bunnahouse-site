"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-m";
import { useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";
import { SplitTitle } from "@/components/motion/primitives";
import type { Dish } from "@/lib/catalog";

/**
 * Défilé horizontal des plats : la section est épinglée et le scroll vertical fait glisser
 * une bande de photos vers la gauche. Chaque photo se déplace un peu à l'intérieur de son
 * cadre (parallaxe) et se redresse en entrant dans l'écran.
 */
export function CuisineReel({ dishes, eyebrow = "La cuisine", title = "Du déjeuner\nau dîner.", cta = true }: {
  dishes: Dish[];
  eyebrow?: string;
  title?: string;
  cta?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.5 });
  // la bande fait ~ (n × 34vw) : on la fait glisser jusqu'à ce que la dernière photo soit visible
  const x = useTransform(p, [0, 1], ["0%", `-${Math.max(0, dishes.length * 26 - 55)}%`]);

  if (reduce) {
    return (
      <section ref={ref} className="mx-auto max-w-[1440px] px-6 py-28 md:px-10">
        <Header eyebrow={eyebrow} title={title} cta={cta} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((d) => (
            <Card key={d.image} dish={d} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative" style={{ height: `${100 + dishes.length * 22}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10">
          <Header eyebrow={eyebrow} title={title} cta={cta} />
        </div>
        <m.ul style={{ x }} className="mt-10 flex gap-5 pl-6 md:mt-14 md:gap-8 md:pl-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]">
          {dishes.map((d, i) => (
            <ReelItem key={d.image} dish={d} index={i} count={dishes.length} progress={p} />
          ))}
        </m.ul>
      </div>
    </section>
  );
}

function Header({ eyebrow, title, cta }: { eyebrow: string; title: string; cta: boolean }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="eyebrow text-gold">{eyebrow}</p>
        <SplitTitle
          text={title}
          className="mt-5 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[0.95] tracking-[-0.02em]"
        />
      </div>
      {cta && (
        <Link
          href="/cuisine"
          className="rounded-full border border-cream/30 px-6 py-3 text-sm font-semibold transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-espresso"
        >
          Voir la cuisine
        </Link>
      )}
    </div>
  );
}

function ReelItem({ dish, index, count, progress }: { dish: Dish; index: number; count: number; progress: MotionValue<number> }) {
  const at = index / Math.max(1, count - 1);
  const inner = useTransform(progress, [at - 0.5, at + 0.5], ["-8%", "8%"]);
  const rotate = useTransform(progress, [at - 0.35, at - 0.05], [3, 0]);
  return (
    <m.li style={{ rotate }} className="w-[72vw] shrink-0 sm:w-[44vw] lg:w-[30vw]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
        <m.div style={{ x: inner }} className="absolute -inset-x-[10%] inset-y-0">
          <Image src={dish.image} alt={dish.name} fill sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 80vw" className="object-cover" />
        </m.div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <p className="font-display text-xl md:text-2xl">{dish.name}</p>
        <p className="shrink-0 text-xs uppercase tracking-[0.2em] text-latte">{dish.course}</p>
      </div>
    </m.li>
  );
}

function Card({ dish }: { dish: Dish }) {
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
        <Image src={dish.image} alt={dish.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
      </div>
      <p className="mt-4 font-display text-xl">{dish.name}</p>
    </div>
  );
}
