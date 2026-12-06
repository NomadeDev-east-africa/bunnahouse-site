"use client";

import { useRef, useSyncExternalStore } from "react";
import * as m from "motion/react-m";
import { useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";
import { SplitTitle } from "@/components/motion/primitives";
import { distance } from "@/lib/motion";

const STEPS = [
  {
    n: "01",
    title: "Cultivé",
    text: "Sur les hauts plateaux d'Éthiopie, entre 1 500 et 2 200 mètres, auprès de fermes avec lesquelles nous travaillons en direct.",
    Art: ArtBranch,
  },
  {
    n: "02",
    title: "Récolté",
    text: "Cerises cueillies à maturité, puis travaillées en procédé nature, lavé ou anaérobie, selon le profil recherché.",
    Art: ArtBasket,
  },
  {
    n: "03",
    title: "Torréfié",
    text: "Dans notre atelier de Djibouti, en petits lots, pour révéler le caractère propre à chaque origine.",
    Art: ArtRoast,
  },
  {
    n: "04",
    title: "Infusé",
    text: "Servi dans nos six maisons ou chez vous, fraîchement torréfié.",
    Art: ArtCup,
  },
];

/* Desktop = frise horizontale épinglée ; mobile = frise verticale qui défile */
const mq = "(min-width: 768px)";
function useIsDesktop() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(mq);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(mq).matches,
    () => false,
  );
}

/**
 * Pattern 6 — « De l'arbre à la tasse ».
 * Sur desktop la section est épinglée (260vh) : la frise se trace, chaque étape se dessine
 * (illustration au trait) et un grain voyage le long de la ligne en changeant de couleur :
 * vert (cerise immature) → rouge (cerise mûre) → brun (torréfié), puis tombe dans la tasse.
 */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const desktop = useIsDesktop();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: desktop ? ["start start", "end end"] : ["start 70%", "end 75%"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.5 });
  const line = useTransform(p, [0.05, 0.9], [0, 1]);

  return (
    <section ref={ref} className="relative bg-cream text-espresso md:h-[260vh]">
      <div className="mx-auto max-w-[1440px] px-6 py-32 md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:px-10 md:py-0">
        <p className="eyebrow text-cherry">Notre savoir-faire</p>
        <SplitTitle
          text={"De l'arbre\nà la tasse."}
          className="mt-6 font-display text-[clamp(2.6rem,5.5vw,5rem)] font-light leading-[0.95] tracking-[-0.02em]"
        />

        <div className="relative mt-16 md:mt-20">
          {/* lignes horizontales (desktop) */}
          <div className="absolute left-0 top-0 hidden h-px w-full bg-espresso/15 md:block" />
          <m.div
            className="absolute left-0 top-0 hidden h-px w-full origin-left bg-espresso md:block"
            style={{ scaleX: reduce ? 1 : line }}
          />
          {/* lignes verticales (mobile) */}
          <div className="absolute left-[7px] top-0 h-full w-px bg-espresso/15 md:hidden" />
          <m.div
            className="absolute left-[7px] top-0 h-full w-px origin-top bg-espresso md:hidden"
            style={{ scaleY: reduce ? 1 : line }}
          />

          {!reduce && <TravelingBean progress={p} desktop={desktop} />}

          <ol className="grid gap-14 md:grid-cols-4 md:gap-10">
            {STEPS.map((s, i) => (
              <Step key={s.n} step={s} index={i} progress={p} reduce={reduce} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Step({
  step,
  index,
  progress,
  reduce,
}: {
  step: (typeof STEPS)[number];
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const at = 0.05 + (index / STEPS.length) * 0.85; // moment où la ligne atteint l'étape
  const opacity = useTransform(progress, [at - 0.04, at + 0.1], [0.25, 1]);
  const y = useTransform(progress, [at - 0.04, at + 0.12], [distance.md, 0]);
  const dot = useTransform(progress, [at - 0.02, at + 0.03], [0, 1]);
  const draw = useTransform(progress, [at - 0.05, at + 0.14], [0, 1]);
  const fill = useTransform(progress, [at + 0.06, at + 0.18], [0, 1]);
  const one = useMotionValue(1);
  const artOpacity = useTransform(draw, [0, 0.04], [0, 1]);
  const { Art } = step;

  return (
    <li className="relative pl-10 md:pl-0 md:pt-12">
      <m.span
        className="absolute left-0 top-1 block size-[15px] rounded-full border border-espresso bg-gold md:-top-[7px]"
        style={reduce ? undefined : { scale: dot }}
      />
      <m.div style={reduce ? undefined : { opacity, y }}>
        <m.div className="mb-6 size-24 md:size-32 lg:size-36" style={reduce ? undefined : { opacity: artOpacity }}>
          <Art draw={reduce ? one : draw} fill={reduce ? one : fill} />
        </m.div>
        <p className="font-display text-sm text-mocha">{step.n}</p>
        <h3 className="mt-2 font-display text-3xl">{step.title}</h3>
        <p className="mt-4 max-w-xs leading-relaxed text-espresso/70">{step.text}</p>
      </m.div>
    </li>
  );
}

/* ───────── Le grain voyageur ───────── */
function TravelingBean({ progress, desktop }: { progress: MotionValue<number>; desktop: boolean }) {
  const pos = useTransform(progress, [0.05, 0.9], ["0%", "100%"]);
  const color = useTransform(progress, [0.05, 0.25, 0.45, 0.6, 0.75], ["#7a9a3c", "#7a9a3c", "#b23a1f", "#b23a1f", "#4a2a17"]);
  const rotate = useTransform(progress, [0.05, 0.9], [0, 900]);
  const scale = useTransform(progress, [0, 0.05, 0.86, 0.95], [0, 1, 1, 0.3]);
  const opacity = useTransform(progress, [0, 0.04, 0.88, 0.95], [0, 1, 1, 0]);

  return (
    <m.div
      aria-hidden
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 max-md:left-[7px]"
      style={desktop ? { left: pos, top: 0, opacity } : { top: pos, opacity }}
    >
      <m.svg viewBox="-14 -18 28 36" className="h-9 w-7 drop-shadow-[0_6px_6px_rgba(14,10,7,0.3)]" style={{ rotate, scale }}>
        <m.ellipse rx="11" ry="15" style={{ fill: color }} stroke="#0e0a07" strokeWidth="1.5" />
        <path d="M0 -13 C 5 -4, -5 4, 0 13" fill="none" stroke="#0e0a07" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
      </m.svg>
    </m.div>
  );
}

/* ───────── Illustrations au trait (se dessinent avec `draw`, se colorent avec `fill`) ───────── */
type ArtProps = { draw: MotionValue<number>; fill: MotionValue<number> };
const stroke = { fill: "none", stroke: "#0e0a07", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function ArtBranch({ draw, fill }: ArtProps) {
  return (
    <svg viewBox="0 0 120 120" className="size-full overflow-visible">
      <m.path d="M8 100 C 38 86, 70 62, 112 26" {...stroke} style={{ pathLength: draw }} />
      {[
        "M36 86 C 22 66, 40 50, 54 66 C 50 76, 44 82, 36 86 Z",
        "M74 58 C 74 34, 98 30, 98 50 C 90 56, 82 58, 74 58 Z",
        "M58 72 C 72 92, 96 90, 90 74 C 80 70, 68 70, 58 72 Z",
        "M96 38 C 92 18, 112 12, 114 30 C 108 34, 102 36, 96 38 Z",
      ].map((d, i) => (
        <m.path key={i} d={d} {...stroke} style={{ pathLength: draw, fill: "#5f7d33", fillOpacity: fill }} />
      ))}
      {[
        [46, 94, 7, "#b23a1f"],
        [60, 88, 7, "#b23a1f"],
        [52, 104, 6, "#7a9a3c"],
        [84, 70, 6, "#b23a1f"],
      ].map(([cx, cy, r, c], i) => (
        <m.circle key={i} cx={cx} cy={cy} r={r} {...stroke} style={{ pathLength: draw, fill: c as string, fillOpacity: fill }} />
      ))}
    </svg>
  );
}

function ArtBasket({ draw, fill }: ArtProps) {
  return (
    <svg viewBox="0 0 120 120" className="size-full overflow-visible">
      {[
        [40, 50, 9], [58, 44, 9], [76, 50, 9], [49, 36, 8], [67, 32, 8], [86, 40, 7], [32, 40, 7],
      ].map(([cx, cy, r], i) => (
        <m.circle key={i} cx={cx} cy={cy} r={r} {...stroke} style={{ pathLength: draw, fill: "#b23a1f", fillOpacity: fill }} />
      ))}
      <m.path d="M14 58 L106 58 L94 104 L26 104 Z" {...stroke} style={{ pathLength: draw, fill: "#c9a46a", fillOpacity: fill }} />
      <m.path d="M19 72 L101 72 M23 88 L97 88" {...stroke} style={{ pathLength: draw }} />
      <m.path d="M40 58 L44 104 M60 58 L60 104 M80 58 L76 104" {...stroke} strokeWidth={1.4} style={{ pathLength: draw }} />
    </svg>
  );
}

function ArtRoast({ draw, fill }: ArtProps) {
  const bean = (x: number, y: number, r: number) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
      <m.ellipse rx="13" ry="18" {...stroke} style={{ pathLength: draw, fill: "#5a321b", fillOpacity: fill }} />
      <m.path d="M0 -16 C 7 -5, -7 5, 0 16" {...stroke} stroke="#f5eee3" strokeWidth={1.8} style={{ pathLength: draw, opacity: fill }} />
    </g>
  );
  return (
    <svg viewBox="0 0 120 120" className="size-full overflow-visible">
      {bean(40, 48, -25)}
      {bean(78, 40, 20)}
      {bean(60, 78, 70)}
      {/* flamme */}
      <m.path
        d="M52 116 C 44 104, 56 100, 54 90 C 64 98, 70 106, 64 116 Z"
        {...stroke}
        style={{ pathLength: draw, fill: "#f4b01c", fillOpacity: fill }}
      />
    </svg>
  );
}

function ArtCup({ draw, fill }: ArtProps) {
  return (
    <svg viewBox="0 0 120 120" className="size-full overflow-visible">
      {["M48 40 C 42 30, 54 24, 48 12", "M62 40 C 56 30, 68 24, 62 12", "M76 40 C 70 30, 82 24, 76 12"].map((d, i) => (
        <m.path key={i} d={d} {...stroke} strokeWidth={1.8} opacity={0.6} style={{ pathLength: fill }} />
      ))}
      <m.path d="M26 50 L98 50 L91 92 C 89 102, 35 102, 33 92 Z" {...stroke} style={{ pathLength: draw, fill: "#2f6f63", fillOpacity: fill }} />
      <m.ellipse cx="62" cy="50" rx="36" ry="6" {...stroke} style={{ pathLength: draw, fill: "#8a5a35", fillOpacity: fill }} />
      <m.path d="M97 58 C 116 58, 116 82, 92 82" {...stroke} style={{ pathLength: draw }} />
      <m.path d="M12 104 C 40 114, 84 114, 112 104" {...stroke} style={{ pathLength: draw }} />
    </svg>
  );
}
