"use client";

import { ViewTransition } from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import { useMotionValue, useSpring, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";
import { distance, duration, ease, stagger, viewportOnce } from "@/lib/motion";
import { formatPrice, type Product } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";
import { Sachet } from "./Sachet";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";

/* Carte sachet : inclinaison 3D qui suit la souris, ombre qui s'allonge,
   et morphing du sachet vers la page produit (View Transition partagée). */
export function SachetCard({ product, index = 0 }: { product: Product; index?: number }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 18 });
  const lift = useSpring(0, { stiffness: 160, damping: 20 });
  const y = useTransform(lift, [0, 1], [0, -14]);
  const shadowScale = useTransform(lift, [0, 1], [1, 0.82]);
  const shadowOpacity = useTransform(lift, [0, 1], [0.55, 0.3]);

  const href = `/cafes/${product.slug}`;

  return (
    <m.article
      initial={{ opacity: 0, y: distance.md }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: duration.base, ease: ease.brew, delay: (index % 3) * stagger.base }}
      className="group flex flex-col"
    >
      <Link
        href={href}
        className="relative block rounded-sm bg-gradient-to-b from-bean/70 to-roast px-[14%] pb-10 pt-12 [perspective:1000px]"
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerEnter={() => !reduce && lift.set(1)}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
          lift.set(0);
        }}
        aria-label={`${product.name}, voir le café`}
      >
        {/* halo doré au survol */}
        <span className="pointer-events-none absolute inset-0 rounded-sm bg-[radial-gradient(60%_50%_at_50%_45%,rgba(244,176,28,0.16),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <m.span
          aria-hidden
          className="absolute inset-x-[22%] bottom-7 h-6 rounded-[50%] bg-black blur-md"
          style={{ scaleX: shadowScale, opacity: shadowOpacity }}
        />
        <m.div style={{ rotateX: rx, rotateY: ry, y }} className="relative [transform-style:preserve-3d]">
          <ViewTransition name={`sachet-${product.slug}`} share="morph" default="none">
            <div>
              <Sachet product={product} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 34vw, 70vw" />
            </div>
          </ViewTransition>
        </m.div>
      </Link>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl leading-snug">
            <Link href={href} className="transition-colors duration-300 hover:text-gold">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-latte">
            {product.origin}
            {product.process ? ` · ${product.process}` : ""}
          </p>
        </div>
        <p className="shrink-0 pt-1.5 text-sm font-semibold text-gold">{formatPrice(product)}</p>
      </div>

      {product.notes && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {product.notes.map((n) => (
            <li key={n} className="rounded-full border border-cream/15 px-3 py-1 text-xs text-cream/70">
              {n}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex gap-3">
        <Link
          href={href}
          className="flex-1 rounded-full border border-cream/25 py-3 text-center text-sm font-semibold transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-espresso"
        >
          Choisir
        </Link>
        <a
          href={whatsappLink(`Bonjour Bunna House, je souhaite commander le café ${product.name}.`)}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-espresso transition-transform duration-300 hover:scale-[1.03]"
          aria-label={`Commander ${product.name} sur WhatsApp`}
        >
          <WhatsAppIcon className="size-4" />
          <span className="hidden sm:inline">Commander</span>
        </a>
      </div>
    </m.article>
  );
}
