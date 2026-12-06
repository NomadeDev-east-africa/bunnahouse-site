"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";
import * as m from "motion/react-m";
import {
  animate,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";
import {
  distance,
  duration,
  ease,
  fadeUp,
  imageInner,
  imageReveal,
  stagger,
  staggerContainer,
  titleLine,
  viewportOnce,
} from "@/lib/motion";

/* ── 1. Apparition de section ─────────────────────────────── */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "p" | "span";
}) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </Comp>
  );
}

/* Conteneur qui décale ses enfants <RevealItem> */
export function Stagger({
  children,
  className,
  gap = stagger.base,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  as?: "div" | "ul";
}) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer(gap)}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Comp = m[as];
  return (
    <Comp className={className} variants={fadeUp}>
      {children}
    </Comp>
  );
}

/* ── 2. Titre révélé mot par mot depuis un masque ─────────── */
export function SplitTitle({
  text,
  className,
  as = "h2",
  hero = false,
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  hero?: boolean;
  delay?: number;
}) {
  const Comp = m[as];
  const lines = text.split("\n");
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger.base, delayChildren: delay } },
      }}
      aria-label={text.replace(/\n/g, " ")}
    >
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden>
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <m.span
                className="inline-block will-change-transform"
                variants={{
                  hidden: titleLine.hidden,
                  visible: {
                    y: "0%",
                    transition: {
                      duration: hero ? duration.hero : duration.reveal,
                      ease: ease.brew,
                    },
                  },
                }}
              >
                {word}
                {wi < line.split(" ").length - 1 ? " " : ""}
              </m.span>
            </span>
          ))}
        </span>
      ))}
    </Comp>
  );
}

/* ── 3. Image dévoilée comme un rideau ────────────────────── */
export function RevealImage({
  className,
  imgClassName,
  ...img
}: ImageProps & { className?: string; imgClassName?: string }) {
  return (
    // Le déclencheur (whileInView) est sur un conteneur sans clip-path :
    // Chrome tient compte du clip-path de la cible dans l'IntersectionObserver.
    <m.div
      className={`relative ${className ?? ""}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <m.div className="absolute inset-0 overflow-hidden rounded-[inherit]" variants={imageReveal}>
        <m.div className="absolute inset-0" variants={imageInner}>
          <Image {...img} alt={img.alt} className={`object-cover ${imgClassName ?? ""}`} fill />
        </m.div>
      </m.div>
    </m.div>
  );
}

/* ── 4. Vapeur : parallaxe lent + flou qui se dissipe ─────── */
export function Steam({
  children,
  className,
  amplitude = 60,
}: {
  children: React.ReactNode;
  className?: string;
  amplitude?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [amplitude, -amplitude]);
  return (
    <m.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { y }}
      initial={{ filter: "blur(8px)", opacity: 0 }}
      whileInView={{ filter: "blur(0px)", opacity: 1 }}
      viewport={viewportOnce}
      transition={{ duration: duration.hero, ease: ease.brew }}
    >
      {children}
    </m.div>
  );
}

/* Parallaxe simple (fonds, hero) */
export function Parallax({
  children,
  className,
  amplitude = 40,
}: {
  children: React.ReactNode;
  className?: string;
  amplitude?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-amplitude, amplitude]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <m.div className="absolute inset-[-8%]" style={reduce ? undefined : { y }}>
        {children}
      </m.div>
    </div>
  );
}

/* ── 7. Compteur ──────────────────────────────────────────── */
export function Counter({
  to,
  suffix = "",
  className,
  format = true,
}: {
  to: number;
  suffix?: string;
  className?: string;
  format?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: duration.hero,
      ease: ease.brew,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className={className}>
      {format ? (reduce ? to : value).toLocaleString("fr-FR") : reduce ? to : value}
      {suffix}
    </span>
  );
}

/* ── 8. Bandeau défilant ──────────────────────────────────── */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee overflow-hidden ${className ?? ""}`} aria-hidden>
      <div className="marquee-track flex w-max">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 pr-10 whitespace-nowrap">
            {t}
            <span className="inline-block size-2 rounded-full bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* Ligne fine qui se trace */
export function DrawLine({ className }: { className?: string }) {
  return (
    <m.span
      className={`block h-px origin-left bg-current ${className ?? ""}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewportOnce}
      transition={{ duration: duration.hero, ease: ease.pour }}
    />
  );
}

export { distance };
