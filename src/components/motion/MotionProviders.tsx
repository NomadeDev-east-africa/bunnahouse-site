"use client";

import { LazyMotion, MotionConfig, domMax, useReducedMotion } from "motion/react";
import { ReactLenis } from "lenis/react";
import { lenisOptions } from "@/lib/motion";

export function MotionProviders({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  const content = (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );

  if (reduce) return content;

  return (
    <ReactLenis root options={{ ...lenisOptions, autoRaf: true }}>
      {content}
    </ReactLenis>
  );
}
