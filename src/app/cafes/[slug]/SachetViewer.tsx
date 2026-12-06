"use client";

import { ViewTransition, useState } from "react";
import * as m from "motion/react-m";
import { useMotionValue, useSpring, useTransform, animate } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";
import type { Product } from "@/lib/catalog";
import { Sachet } from "@/components/shop/Sachet";

/**
 * Grand sachet de la page produit.
 * - Glisser horizontalement le fait tourner sur lui-même ; relâché, il se cale sur la face ou le dos.
 * - Le bouton « Voir le dos / la face » fait la même rotation.
 * - Il flotte doucement, et son ombre suit.
 */
export function SachetViewer({ product }: { product: Product }) {
  const reduce = useReducedMotion();
  const angle = useMotionValue(0); // degrés
  const smooth = useSpring(angle, { stiffness: 120, damping: 20 });
  const [back, setBack] = useState(false);
  const shadow = useTransform(smooth, (a) => 0.75 + 0.25 * Math.abs(Math.cos((a * Math.PI) / 180)));

  const snapTo = (target: number) => {
    setBack(Math.round(target / 180) % 2 !== 0);
    if (reduce) angle.set(target);
    else animate(angle, target, { type: "spring", stiffness: 110, damping: 18 });
  };

  return (
    <div className="relative">
      <div className="relative mx-auto w-[min(72vw,390px)] select-none [perspective:1400px]">
        <m.span
          aria-hidden
          className="absolute inset-x-[16%] -bottom-6 h-10 rounded-[50%] bg-black blur-xl"
          style={{ scaleX: shadow, opacity: 0.7 }}
        />
        <m.div
          className="relative cursor-grab touch-pan-y active:cursor-grabbing"
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
          onPan={(_, info) => !reduce && angle.set(angle.get() + info.delta.x * 0.6)}
          onPanEnd={() => snapTo(Math.round(angle.get() / 180) * 180)}
        >
          <m.div className="relative [transform-style:preserve-3d]" style={{ rotateY: smooth }}>
            <ViewTransition name={`sachet-${product.slug}`} share="morph" default="none">
              <div className="[backface-visibility:hidden]">
                <Sachet product={product} side="front" priority sizes="(min-width: 1024px) 390px, 72vw" />
              </div>
            </ViewTransition>
            <div className="absolute inset-0 flex items-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <div className="w-full">
                <Sachet product={product} side="back" sizes="(min-width: 1024px) 390px, 72vw" />
              </div>
            </div>
          </m.div>
        </m.div>
      </div>

      <div className="mt-12 flex items-center justify-center gap-4 text-sm">
        <button
          type="button"
          onClick={() => snapTo((Math.round(angle.get() / 180) + 1) * 180)}
          className="rounded-full border border-cream/25 px-5 py-2.5 font-semibold transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-espresso"
        >
          {back ? "Voir la face ↺" : "Voir le dos ↻"}
        </button>
        <span className="hidden text-latte md:inline">ou faites glisser le sachet</span>
      </div>
    </div>
  );
}
