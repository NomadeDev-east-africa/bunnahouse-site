"use client";

import { useEffect, useRef, useState } from "react";
import * as m from "motion/react-m";
import { animate, useInView, useMotionValue, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";
import { Reveal, SplitTitle } from "@/components/motion/primitives";
import { duration, ease, stagger } from "@/lib/motion";

/* Avis repris de l'ancien site (section « What Our Customers Say »), traduits de l'anglais.
   Les deux « The » du premier avis (pour « They ») sont rendus par « Ils ».
   Espaces insécables (U+00A0) avant « ! » et à l'intérieur des guillemets. */
const REVIEWS = [
  {
    text: "Si vous êtes de passage à Djibouti et que vous n’avez pas goûté le café de Bunna, vous êtes vraiment passé à côté. Ils servent le meilleur café de Djibouti. Ils utilisent des grains éthiopiens, il est tellement aromatique.",
    author: "Swaraj Shahid",
  },
  {
    text: "Je suis agréablement surpris par la qualité du service. L’ambiance est calme.",
    author: "Abdi Rizzak",
  },
  {
    text: "Les croissants étaient feuilletés et parfaits ! Le café était superbe ! Nous reviendrons sans aucun doute plus souvent.",
    author: "Ilyas Mohamed",
  },
];

const DWELL = 9; // secondes par avis

/**
 * « Ce que disent nos clients » : une grande citation qui s'écrit mot à mot.
 * Les avis se succèdent seuls (une ligne dorée mesure le temps), en pause au survol ou au focus.
 */
export function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const seen = useInView(ref, { amount: 0.4, once: true });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false); // bouton pause/lecture
  const [focused, setFocused] = useState(false); // pause tant que le clavier est dans les contrôles
  const progress = useMotionValue(0);

  // Grand guillemet qui dérive lentement au scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const quoteY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  useEffect(() => {
    if (!inView || paused || focused || reduce) return;
    const controls = animate(progress, 1, {
      duration: DWELL * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        progress.set(0);
        setActive((a) => (a + 1) % REVIEWS.length);
      },
    });
    return () => controls.stop();
  }, [active, paused, focused, inView, reduce, progress]);

  const go = (i: number) => {
    progress.set(0);
    setActive((i + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section
      ref={ref}
      aria-roledescription="carrousel"
      aria-label="Avis de nos clients"
      className="grain relative isolate overflow-hidden bg-roast"
    >
      {/* halo chaud */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/2 -z-10 size-[42rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(244,176,28,0.14),transparent)]"
      />
      {/* grand guillemet */}
      <m.span
        aria-hidden
        style={reduce ? undefined : { y: quoteY }}
        className="pointer-events-none absolute -top-10 right-4 -z-10 select-none font-display text-[clamp(16rem,34vw,32rem)] font-light leading-none text-gold/[0.07] md:right-16"
      >
        &rdquo;
      </m.span>

      <div className="mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-40">
        <Reveal>
          <p className="eyebrow text-gold">Avis clients</p>
        </Reveal>
        <SplitTitle
          text="Ce que disent nos clients."
          className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-light leading-[1] tracking-[-0.02em]"
        />

        {/* La scène : les trois avis empilés dans la même case, la plus haute donne la hauteur */}
        <div className="mt-16 grid md:mt-24">
          {REVIEWS.map((r, i) => (
            <Quote key={r.author} review={r} active={seen && i === active} />
          ))}
        </div>

        {/* Auteurs : onglets avec la ligne de progression */}
        <div className="mt-14 flex flex-col gap-8 md:mt-20 md:flex-row md:items-end md:justify-between">
          <div role="tablist" aria-label="Choisir un avis" onFocusCapture={(e) => setFocused((e.target as HTMLElement).matches(":focus-visible"))} onBlurCapture={() => setFocused(false)} className="grid grid-cols-3 gap-4 md:w-[36rem] md:gap-8">
            {REVIEWS.map((r, i) => (
              <button
                key={r.author}
                role="tab"
                type="button"
                aria-selected={i === active}
                onClick={() => go(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") go(active + 1);
                  if (e.key === "ArrowLeft") go(active - 1);
                }}
                tabIndex={i === active ? 0 : -1}
                className="group flex flex-col text-left"
              >
                <span className="relative block h-px overflow-hidden bg-cream/15">
                  {i === active && (
                    <m.span
                      className="absolute inset-0 origin-left bg-gold"
                      style={reduce ? { scaleX: 1 } : { scaleX: progress }}
                    />
                  )}
                </span>
                <span
                  className={`mt-4 block text-sm font-semibold transition-colors duration-300 md:text-base ${
                    i === active ? "text-cream" : "text-cream/40 group-hover:text-cream/70"
                  }`}
                >
                  {r.author}
                </span>
                <span className="mt-1 block text-xs text-cream/40">Djibouti</span>
              </button>
            ))}
          </div>

          <div
            className="flex items-center gap-3"
            onFocusCapture={(e) => setFocused((e.target as HTMLElement).matches(":focus-visible"))}
            onBlurCapture={() => setFocused(false)}
          >
            <m.button
              type="button"
              aria-label={paused ? "Reprendre le défilement des avis" : "Mettre en pause le défilement des avis"}
              aria-pressed={paused}
              onClick={() => setPaused((v) => !v)}
              whileTap={{ scale: 0.94 }}
              className="mr-2 flex size-12 items-center justify-center rounded-full text-cream/60 transition-colors duration-300 hover:text-gold"
            >
              <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
                {paused ? <path d="M7 4.5v15l12-7.5z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
              </svg>
            </m.button>
            <Arrow label="Avis précédent" onClick={() => go(active - 1)} flip />
            <Arrow label="Avis suivant" onClick={() => go(active + 1)} />
          </div>
        </div>

        <p className="mt-12 text-xs text-cream/35">Avis laissés par nos clients, traduits de l’anglais.</p>
      </div>
    </section>
  );
}

function Quote({ review, active }: { review: (typeof REVIEWS)[number]; active: boolean }) {
  const words = review.text.split(" ");
  return (
    <m.figure
      role="tabpanel"
      aria-hidden={!active}
      className={`col-start-1 row-start-1 ${active ? "" : "pointer-events-none"}`}
      initial={false}
      animate={active ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, transition: { duration: duration.micro, ease: ease.steam } },
        visible: { opacity: 1, transition: { duration: 0.01 } },
      }}
    >
      <Stars active={active} />
      <blockquote className="mt-8">
        <m.p
          className="max-w-5xl font-display text-[clamp(1.7rem,3.6vw,3.4rem)] font-light leading-[1.15] tracking-[-0.01em]"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: stagger.tight * 0.75, delayChildren: 0.3 } },
          }}
        >
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <m.span
                className="inline-block will-change-transform"
                variants={{
                  hidden: { y: "105%", opacity: 0, filter: "blur(4px)" },
                  visible: {
                    y: "0%",
                    opacity: 1,
                    filter: "blur(0px)",
                    transition: { duration: duration.reveal, ease: ease.brew },
                  },
                }}
              >
                {i === 0 && <span className="text-gold">« </span>}
                {w}
                {i < words.length - 1 ? " " : <span className="text-gold"> »</span>}
              </m.span>
            </span>
          ))}
        </m.p>
      </blockquote>
      <figcaption className="sr-only">{review.author}, Djibouti</figcaption>
    </m.figure>
  );
}

function Stars({ active }: { active: boolean }) {
  return (
    <m.div
      role="img"
      aria-label={"Note : 5 sur 5"}
      className="flex gap-1.5 text-gold"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger.base } } }}
      animate={active ? "visible" : "hidden"}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <m.svg
          key={i}
          viewBox="0 0 20 20"
          className="size-4 fill-current md:size-5"
          aria-hidden
          variants={{
            hidden: { opacity: 0, scale: 0.6 },
            visible: { opacity: 1, scale: 1, transition: { duration: duration.base, ease: ease.brew } },
          }}
        >
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
        </m.svg>
      ))}
    </m.div>
  );
}

function Arrow({ label, onClick, flip = false }: { label: string; onClick: () => void; flip?: boolean }) {
  return (
    <m.button
      type="button"
      aria-label={label}
      onClick={onClick}
      whileTap={{ scale: 0.94 }}
      className="flex size-12 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-espresso"
    >
      <svg viewBox="0 0 24 24" className={`size-5 ${flip ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </m.button>
  );
}
