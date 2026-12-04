// Source de vérité des animations Bunna House.
// À copier tel quel dans le projet sous lib/motion.ts.
import type { Transition, Variants } from "motion/react";

export const ease = {
  brew: [0.22, 1, 0.36, 1], // défaut : départ franc, arrivée très douce
  steam: [0.65, 0, 0.35, 1], // symétrique : masques, rideaux, pages
  pour: [0.33, 1, 0.68, 1], // déroulés longs : lignes, timeline
} as const;

export const duration = {
  micro: 0.25,
  base: 0.6,
  reveal: 0.9,
  hero: 1.4,
} as const;

export const stagger = {
  tight: 0.04,
  base: 0.08,
  loose: 0.14,
} as const;

export const distance = {
  sm: 12,
  md: 24,
  lg: 48,
} as const;

export const spring = {
  soft: { type: "spring", stiffness: 120, damping: 20, mass: 1 },
  press: { type: "spring", stiffness: 400, damping: 30 },
} satisfies Record<string, Transition>;

export const viewportOnce = { once: true, amount: 0.3 } as const;

// Apparition de section
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: distance.md },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: ease.brew },
  },
};

// Conteneur qui décale ses enfants
export const staggerContainer = (gap: number = stagger.base): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap } },
});

// Mot/ligne de titre qui monte depuis un masque overflow-hidden
export const titleLine: Variants = {
  hidden: { y: "100%" },
  visible: {
    y: "0%",
    transition: { duration: duration.reveal, ease: ease.brew },
  },
};

// Image qui se dévoile comme un rideau
export const imageReveal: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  visible: {
    clipPath: "inset(0% 0 0 0)",
    transition: { duration: duration.reveal, ease: ease.steam },
  },
};

export const imageInner: Variants = {
  hidden: { scale: 1.08 },
  visible: {
    scale: 1,
    transition: { duration: duration.reveal * 1.3, ease: ease.brew },
  },
};

// Lenis
export const lenisOptions = {
  lerp: 0.09,
  duration: 1.2,
  smoothWheel: true,
} as const;
