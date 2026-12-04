"use client";

import Image from "next/image";
import * as m from "motion/react-m";
import { distance, duration, ease, spring, stagger, viewportOnce } from "@/lib/motion";
import { formatPrice, type Product } from "@/lib/catalog";

const zoom = { hidden: { scale: 1 }, visible: { scale: 1 }, hover: { scale: 1.04 } };

/* Pattern 5 — carte produit */
export function ProductCard({
  product,
  priority = false,
  index = 0,
}: {
  product: Product;
  priority?: boolean;
  /** position dans la grille, pour le décalage d'apparition */
  index?: number;
}) {
  const isCoffee = product.category === "cafe";

  return (
    <m.article
      // whileHover="hover" rend la carte maîtresse de ses variantes :
      // elle gère donc elle-même son apparition (pas d'héritage depuis <Stagger>).
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        hidden: { opacity: 0, y: distance.md },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: duration.base, ease: ease.brew, delay: (index % 4) * stagger.base },
        },
      }}
      whileHover="hover"
      whileTap={{ scale: 0.98, transition: spring.press }}
      className="group relative flex flex-col"
    >
      <m.div
        variants={{ hidden: { y: 0 }, visible: { y: 0 }, hover: { y: -4 } }}
        transition={spring.soft}
        className={`relative aspect-[4/5] overflow-hidden rounded-sm ${isCoffee ? "bg-sand" : "bg-bean"}`}
      >
        {product.image ? (
          <m.div
            className="absolute inset-0"
            variants={zoom}
            transition={{ duration: duration.reveal, ease: ease.brew }}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              className={isCoffee ? "object-cover object-[85%_center]" : "object-cover"}
            />
          </m.div>
        ) : (
          <CoffeeLabel product={product} />
        )}

        {/* CTA qui glisse depuis le bas */}
        <m.div
          className="absolute inset-x-3 bottom-3 pointer-coarse:hidden"
          variants={{
            hidden: { y: "130%", opacity: 0 },
            visible: { y: "130%", opacity: 0 },
            hover: { y: "0%", opacity: 1 },
          }}
          transition={{ duration: duration.base, ease: ease.brew }}
        >
          <button
            type="button"
            className="w-full rounded-full bg-espresso/90 py-3 text-sm font-semibold text-cream backdrop-blur transition-colors duration-300 hover:bg-gold hover:text-espresso focus-visible:opacity-100"
          >
            Ajouter au panier
          </button>
        </m.div>
      </m.div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl leading-snug">{product.name}</h3>
          {product.origin && <p className="mt-1 text-sm text-latte">{product.origin}</p>}
        </div>
        <div className="shrink-0 pt-1 text-right">
          <p className="text-sm font-semibold text-gold">{formatPrice(product)}</p>
          <button type="button" className="mt-2 hidden text-xs font-semibold text-cream underline underline-offset-4 pointer-coarse:inline-block">
            Ajouter
          </button>
        </div>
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
    </m.article>
  );
}

/* Visuel typographique quand le produit n'a pas encore de photo :
   mieux qu'une photo qui ne correspond pas au produit. */
function CoffeeLabel({ product }: { product: Product }) {
  return (
    <m.div
      className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-bean to-roast p-6 ring-1 ring-inset ring-cream/10"
      variants={zoom}
      transition={{ duration: duration.reveal, ease: ease.brew }}
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow text-gold">Single origin</span>
        <span className="eyebrow text-latte">Arabica</span>
      </div>
      <div>
        <div className="mb-5 h-1 w-12 bg-gold" />
        <p className="font-display text-4xl leading-[0.95] text-cream">{product.name}</p>
        {product.process && <p className="mt-3 text-sm text-latte">Procédé {product.process.toLowerCase()}</p>}
      </div>
      <span className="eyebrow text-cream/40">Torréfié à Djibouti</span>
    </m.div>
  );
}
