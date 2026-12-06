"use client";

import * as m from "motion/react-m";
import { DrawLine, SplitTitle, Reveal } from "@/components/motion/primitives";
import { duration, ease, fadeUp, stagger, viewportOnce } from "@/lib/motion";

/* Les clients affichés sur l'ancien site (section « Some of Our Clients »).
   Logos convertis en silhouettes blanches sur fond transparent : public/images/clients/.
   `h` équilibre visuellement les formats (un logo large paraît plus gros à hauteur égale). */
const CLIENTS = [
  { name: "Sheraton Hotels & Resorts", src: "/images/clients/sheraton.png", ratio: 341 / 220, h: "h-16 md:h-24" },
  { name: "UNICEF", src: "/images/clients/unicef.png", ratio: 217 / 220, h: "h-16 md:h-24" },
  { name: "PNUD, Programme des Nations unies pour le développement", src: "/images/clients/pnud.png", ratio: 109 / 220, h: "h-20 md:h-28" },
  { name: "Autorité des ports et zones franches de Djibouti", src: "/images/clients/djibouti-ports.png", ratio: 270 / 220, h: "h-16 md:h-24" },
  { name: "Bank of Africa", src: "/images/clients/bank-of-africa.png", ratio: 640 / 113, h: "h-7 md:h-10" },
];

/**
 * « Ils nous font confiance » : les logos montent un à un, puis un reflet doré
 * les traverse une seule fois, comme la lumière sur une enseigne. Au survol, le logo s'allume en or.
 */
export function Clients() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-40">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Reveal>
            <p className="eyebrow text-gold">Ils nous font confiance</p>
          </Reveal>
          <SplitTitle
            text={"Ils choisissent\nBunna House."}
            className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-light leading-[1] tracking-[-0.02em]"
          />
        </div>
        <Reveal delay={0.2}>
          <p className="max-w-sm text-sm leading-relaxed text-cream/60">
            Des hôtels, des organisations internationales et des entreprises de Djibouti comptent parmi nos clients.
          </p>
        </Reveal>
      </div>

      <DrawLine className="mt-14 text-cream/15" />

      <m.ul
        className="grid grid-cols-2 gap-px bg-cream/10 lg:grid-cols-5"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger.loose } } }}
      >
        {CLIENTS.map((c, i) => (
          <m.li
            key={c.name}
            variants={fadeUp}
            className={`group relative flex h-40 items-center justify-center bg-espresso md:h-52 ${
              i === CLIENTS.length - 1 ? "col-span-2 lg:col-span-1" : ""
            }`}
          >
            <Logo client={c} index={i} />
          </m.li>
        ))}
      </m.ul>

      <DrawLine className="text-cream/15" />
    </section>
  );
}

function Logo({ client, index }: { client: (typeof CLIENTS)[number]; index: number }) {
  const mask = {
    maskImage: `url(${client.src})`,
    WebkitMaskImage: `url(${client.src})`,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  } as const;

  return (
    <div
      role="img"
      aria-label={client.name}
      title={client.name}
      className={`relative overflow-hidden transition-transform duration-500 ease-[var(--ease-brew)] group-hover:-translate-y-1 ${client.h}`}
      style={{ aspectRatio: client.ratio, ...mask }}
    >
      {/* teinte de base */}
      <span className="absolute inset-0 bg-cream/55" />
      {/* allumage en or au survol */}
      <span className="absolute inset-0 bg-gold opacity-0 transition-opacity duration-500 ease-[var(--ease-brew)] group-hover:opacity-100" />
      {/* reflet qui traverse le logo une fois, à l'apparition */}
      <m.span
        aria-hidden
        className="absolute inset-y-0 left-0 w-[60%] bg-[linear-gradient(100deg,transparent_10%,var(--color-gold-soft)_50%,transparent_90%)]"
        initial={{ x: "-120%" }}
        whileInView={{ x: "260%" }}
        viewport={viewportOnce}
        transition={{ duration: duration.hero, ease: ease.steam, delay: 0.5 + index * stagger.loose }}
      />
    </div>
  );
}
