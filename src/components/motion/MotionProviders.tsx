"use client";

import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";
import { ReactLenis } from "lenis/react";
import { lenisOptions } from "@/lib/motion";

export function MotionProviders({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  const content = (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion={reduce ? "always" : "never"}>{children}</MotionConfig>
    </LazyMotion>
  );

  if (reduce) return content;

  return (
    <ReactLenis root options={{ ...lenisOptions, autoRaf: true }}>
      {content}
    </ReactLenis>
  );
}
