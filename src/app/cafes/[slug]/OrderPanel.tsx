"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence, LayoutGroup } from "motion/react";
import { GRINDS, type Product, type Weight } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";
import { duration, ease, spring } from "@/lib/motion";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";

const fdj = (n: number) => `${n.toLocaleString("fr-FR")} Fdj`;

export function OrderPanel({ product, weights }: { product: Product; weights: Weight[] }) {
  const [weight, setWeight] = useState(weights[0]);
  const [grind, setGrind] = useState<string>(GRINDS[0]);
  const [qty, setQty] = useState(1);

  const total = weight.price ? weight.price * qty : undefined;
  const message =
    `Bonjour Bunna House, je souhaite commander :\n` +
    `• ${qty} × ${product.name} — ${weight.label}, ${grind.toLowerCase()}` +
    (total ? ` (${fdj(total)})` : "") +
    `\nMerci de me confirmer la disponibilité et la livraison.`;

  return (
    <div className="space-y-9">
      <Choice label="Format" options={weights.map((w) => w.label)} value={weight.label} onChange={(l) => setWeight(weights.find((w) => w.label === l)!)} />
      <Choice label="Mouture" options={[...GRINDS]} value={grind} onChange={setGrind} />

      <div>
        <p className="eyebrow text-latte">Quantité</p>
        <div className="mt-3 inline-flex items-center rounded-full border border-cream/20">
          <button type="button" aria-label="Retirer un sachet" onClick={() => setQty((q) => Math.max(1, q - 1))} className="size-11 text-lg hover:text-gold">−</button>
          <span className="w-10 text-center tabular-nums" aria-live="polite">{qty}</span>
          <button type="button" aria-label="Ajouter un sachet" onClick={() => setQty((q) => Math.min(20, q + 1))} className="size-11 text-lg hover:text-gold">+</button>
        </div>
      </div>

      <div className="flex items-end justify-between border-t border-cream/10 pt-7">
        <div>
          <p className="eyebrow text-latte">Total</p>
          <div className="mt-2 h-10 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.p
                key={`${weight.label}-${qty}`}
                className="font-display text-4xl text-gold"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: duration.base, ease: ease.brew }}
              >
                {total ? fdj(total) : "Prix sur demande"}
              </m.p>
            </AnimatePresence>
          </div>
          {!total && <p className="mt-2 text-xs text-latte">Prix de ce format confirmé sur WhatsApp</p>}
        </div>
      </div>

      <m.a
        href={whatsappLink(message)}
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98, transition: spring.press }}
        className="flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] py-5 text-base font-semibold text-espresso shadow-[0_16px_40px_-12px_rgba(37,211,102,0.5)]"
      >
        <WhatsAppIcon className="size-6" />
        Commander sur WhatsApp
      </m.a>
      <p className="text-center text-xs text-latte">
        Votre commande s&apos;ouvre dans WhatsApp, déjà rédigée. La boutique vous confirme la disponibilité et la livraison.
      </p>
    </div>
  );
}

function Choice({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="eyebrow text-latte">{label}</legend>
      <LayoutGroup id={label}>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup">
          {options.map((o) => {
            const active = o === value;
            return (
              <button
                key={o}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChange(o)}
                className={`relative rounded-full border px-5 py-2.5 text-sm transition-colors duration-300 ${
                  active ? "border-gold text-espresso" : "border-cream/20 text-cream/80 hover:border-cream/50"
                }`}
              >
                {active && (
                  <m.span
                    layoutId={`${label}-pill`}
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={spring.soft}
                  />
                )}
                <span className="relative font-semibold">{o}</span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>
    </fieldset>
  );
}
