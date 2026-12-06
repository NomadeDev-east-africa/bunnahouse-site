"use client";

import { useRef } from "react";
import * as m from "motion/react-m";
import { useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";
import { Reveal } from "@/components/motion/primitives";

const TEXT =
  "Chez Bunna House, tout commence par un grain choisi sur les hauts plateaux d'Éthiopie et par une pâte qui lève doucement la nuit. Nous torréfions, nous pétrissons, nous servons. Un café. Une boulangerie. Des gens.";

/* Le texte s'éclaire mot après mot au fil du scroll */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = TEXT.split(" ");

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-32 md:px-10 md:py-48">
      <Reveal>
        <p className="eyebrow text-gold">Café · Boulangerie · Gens</p>
      </Reveal>
      <p
        ref={ref}
        className="mt-10 max-w-5xl font-display text-[clamp(1.9rem,4.2vw,3.9rem)] font-light leading-[1.15] tracking-[-0.01em]"
      >
        {words.map((w, i) => (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
            reduce={!!reduce}
          >
            {w}
          </Word>
        ))}
      </p>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
  reduce,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduce: boolean;
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <m.span style={reduce ? undefined : { opacity }} className="inline-block pr-[0.25em]">
      {children}
    </m.span>
  );
}
