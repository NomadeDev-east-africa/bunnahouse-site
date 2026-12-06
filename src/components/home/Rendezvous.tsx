"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-m";
import {
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";

/**
 * Pattern 11 — « Le rendez-vous » (signature de la page d'accueil).
 * Section collante de 320vh : au fil du scroll, un croissant arrive par la
 * gauche et un cappuccino par la droite, descendent et se posent côte à côte
 * sur la table. Les ombres se resserrent à l'atterrissage, puis la vapeur
 * monte de la tasse et le titre se révèle.
 */
export function Rendezvous() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Lissage léger : le mouvement garde de l'inertie même avec une molette crantée
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.6 });

  return (
    <section ref={ref} className="relative h-[320vh]" aria-label="Le rendez-vous du matin">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Table />
        {reduce ? <StaticScene /> : <AnimatedScene p={p} />}
      </div>
    </section>
  );
}

/* La table : bois sombre éclairé par une lampe suspendue */
function Table() {
  return (
    <div className="grain absolute inset-0 bg-[#0b0806]">
      {/* plateau en perspective */}
      <div
        className="absolute inset-x-[-20%] bottom-[-10%] top-[46%] origin-top"
        style={{
          transform: "perspective(900px) rotateX(58deg)",
          background:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.018) 0 2px, transparent 2px 38px), linear-gradient(180deg, #2a1b12 0%, #1a110b 55%, #0e0907 100%)",
        }}
      />
      {/* halo de lumière */}
      <div className="absolute left-1/2 top-[58%] h-[70vh] w-[110vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(244,176,28,0.20),rgba(244,176,28,0.06)_55%,transparent)]" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-espresso to-transparent" />
    </div>
  );
}

function AnimatedScene({ p }: { p: MotionValue<number> }) {
  // Phase 1 (0 → 0.55) : approche et atterrissage
  const land = [0.05, 0.55];
  const croissantX = useTransform(p, land, ["-75vw", "-13vw"]);
  const croissantY = useTransform(p, [0.05, 0.4, 0.55], ["-38vh", "-6vh", "0vh"]);
  const croissantR = useTransform(p, land, [-38, -8]);
  const cupX = useTransform(p, land, ["75vw", "13vw"]);
  const cupY = useTransform(p, [0.05, 0.4, 0.55], ["-42vh", "-7vh", "0vh"]);
  const cupR = useTransform(p, land, [24, 0]);
  const lift = useTransform(p, [0.05, 0.55], [1.18, 1]); // plus gros = plus haut, plus près de l'œil
  const shadowOpacity = useTransform(p, [0.2, 0.55], [0, 0.85]);
  const shadowScale = useTransform(p, [0.2, 0.55], [1.6, 1]);
  const shadowBlur = useTransform(p, [0.2, 0.55], ["blur(28px)", "blur(10px)"]);
  // petit tassement à l'atterrissage
  const settle = useTransform(p, [0.53, 0.57, 0.62], [1, 0.985, 1]);

  // Phase 2 (0.55 → 0.75) : vapeur
  const steam = useTransform(p, [0.56, 0.74], [0, 1]);
  const steamOpacity = useTransform(p, [0.56, 0.64, 0.95], [0, 0.9, 0.6]);

  // Phase 3 (0.62 → 0.85) : texte
  const textOpacity = useTransform(p, [0.62, 0.78], [0, 1]);
  const textY = useTransform(p, [0.62, 0.8], [40, 0]);
  const introOpacity = useTransform(p, [0, 0.12, 0.3], [1, 1, 0]);
  const introY = useTransform(p, [0, 0.3], [0, -60]);

  return (
    <>
      {/* Accroche de départ */}
      <m.div
        style={{ opacity: introOpacity, y: introY }}
        className="absolute inset-x-0 top-[18vh] text-center"
      >
        <p className="eyebrow text-gold">Chaque matin, à Djibouti</p>
        <p className="mx-auto mt-5 max-w-xl px-6 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-light leading-tight">
          Deux classiques qui ne se quittent jamais.
        </p>
      </m.div>

      {/* Croissant */}
      <m.div
        className="absolute left-1/2 top-[71%] w-[58vw] -translate-x-[60%] -translate-y-1/2 md:w-[min(46vw,560px)]"
        style={{ x: croissantX, y: croissantY, rotate: croissantR, scale: lift }}
      >
        <m.div
          aria-hidden
          className="absolute inset-x-[6%] bottom-[2%] h-[22%] rounded-[50%] bg-black"
          style={{ opacity: shadowOpacity, scale: shadowScale, filter: shadowBlur }}
        />
        <m.div style={{ scaleY: settle }} className="relative origin-bottom">
          <Image
            src="/images/studio/croissant-cut.png"
            alt="Croissant pur beurre Bunna House"
            width={1390}
            height={610}
            sizes="(min-width: 1024px) 560px, 46vw"
            className="h-auto w-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
          />
        </m.div>
      </m.div>

      {/* Tasse */}
      <m.div
        className="absolute left-1/2 top-[69%] w-[50vw] -translate-x-[40%] -translate-y-1/2 md:w-[min(40vw,480px)]"
        style={{ x: cupX, y: cupY, rotate: cupR, scale: lift }}
      >
        <m.div
          aria-hidden
          className="absolute inset-x-[2%] bottom-[0%] h-[30%] rounded-[50%] bg-black"
          style={{ opacity: shadowOpacity, scale: shadowScale, filter: shadowBlur }}
        />
        <m.div style={{ scaleY: settle }} className="relative origin-bottom">
          <Image
            src="/images/studio/cup-cut.png"
            alt="Cappuccino Bunna House avec latte art"
            width={1400}
            height={952}
            sizes="(min-width: 1024px) 480px, 40vw"
            className="h-auto w-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
          />
        </m.div>
        <Steam progress={steam} opacity={steamOpacity} />
      </m.div>

      {/* Titre final */}
      <m.div
        style={{ opacity: textOpacity, y: textY }}
        className="absolute inset-x-0 top-[10vh] px-6 text-center"
      >
        <p className="eyebrow text-gold">Le rendez-vous du matin</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[0.95] tracking-[-0.02em]">
          Un croissant, un cappuccino.
          <br />
          <span className="italic text-gold-soft">La journée commence.</span>
        </h2>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/boulangerie"
            className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-espresso transition-transform duration-300 hover:scale-[1.03]"
          >
            Voir les viennoiseries
          </Link>
        </div>
      </m.div>
    </>
  );
}

/* Trois volutes de vapeur dessinées au scroll, puis qui ondulent doucement */
function Steam({ progress, opacity }: { progress: MotionValue<number>; opacity: MotionValue<number> }) {
  const paths = [
    "M40 200 C 20 160, 60 140, 40 100 S 20 40, 45 0",
    "M80 200 C 100 165, 60 135, 82 95 S 105 45, 78 5",
    "M120 200 C 104 170, 140 140, 118 105 S 100 50, 125 10",
  ];
  return (
    <m.svg
      aria-hidden
      viewBox="0 0 160 200"
      className="steam pointer-events-none absolute left-[22%] top-[-62%] w-[40%] overflow-visible"
      style={{ opacity }}
    >
      <defs>
        <filter id="steam-blur">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {paths.map((d, i) => (
        <m.path
          key={i}
          d={d}
          fill="none"
          stroke="rgba(245,238,227,0.55)"
          strokeWidth={i === 1 ? 7 : 5}
          strokeLinecap="round"
          filter="url(#steam-blur)"
          style={{ pathLength: progress }}
          className={`steam-wisp steam-wisp-${i}`}
        />
      ))}
    </m.svg>
  );
}

/* Version sans mouvement (prefers-reduced-motion) : la scène finale, posée */
function StaticScene() {
  return (
    <>
      <div className="absolute inset-x-0 top-[10vh] px-6 text-center">
        <p className="eyebrow text-gold">Le rendez-vous du matin</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[0.95]">
          Un croissant, un cappuccino.
          <br />
          <span className="italic text-gold-soft">La journée commence.</span>
        </h2>
      </div>
      <div className="absolute left-1/2 top-[71%] w-[min(46vw,560px)] -translate-x-[90%] -translate-y-1/2 -rotate-[8deg]">
        <Image src="/images/studio/croissant-cut.png" alt="Croissant pur beurre Bunna House" width={1390} height={610} className="h-auto w-full" />
      </div>
      <div className="absolute left-1/2 top-[69%] w-[min(40vw,480px)] -translate-x-[10%] -translate-y-1/2">
        <Image src="/images/studio/cup-cut.png" alt="Cappuccino Bunna House avec latte art" width={1400} height={952} className="h-auto w-full" />
      </div>
    </>
  );
}
