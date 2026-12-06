"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-m";
import { useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";

/* Les photos qui viennent entourer la salle. Positions en % de la scène (grille 4 × 3). */
const TILES = [
  { src: "/images/maisons/venise-facade-nuit.jpg", alt: "Façade de Bunna House Venise illuminée la nuit", area: "left-0 top-0 w-[10%] md:w-[24%] h-[31%]", from: [-40, -30] },
  { src: "/images/maisons/venise-enseigne-portrait.jpg", alt: "Enseigne lumineuse Bunna House et palmiers", area: "left-0 top-[34.5%] w-[10%] md:w-[24%] h-[65.5%]", from: [-50, 10] },
  { src: "/images/maisons/venise-comptoir.jpg", alt: "Le comptoir café de Bunna House Venise", area: "left-[12%] md:left-[26%] top-0 w-[76%] md:w-[48%] h-[16%]", from: [0, -60] },
  { src: "/images/maisons/venise-terrasse.jpg", alt: "Terrasse avec parasols Bunna House", area: "left-[12%] md:left-[26%] top-[84%] w-[76%] md:w-[48%] h-[16%]", from: [0, 60] },
  { src: "/images/maisons/venise-interieur-portrait.jpg", alt: "Intérieur avec banquettes et plantes suspendues", area: "left-[90%] md:left-[76%] top-0 w-[10%] md:w-[24%] h-[65.5%]", from: [50, -10] },
  { src: "/images/maisons/venise-rue.jpg", alt: "Bunna House Venise vue depuis la rue, bordée de palmiers", area: "left-[90%] md:left-[76%] top-[69%] w-[10%] md:w-[24%] h-[31%]", from: [40, 30] },
];

/**
 * Mosaïque Venise : la photo de la salle remplit l'écran, puis se resserre au centre
 * pendant que six autres photos de la maison arrivent des bords pour l'entourer.
 */
export function VeniseMosaic() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.5 });

  // la scène vaut 100vw × 100vh ; la case centrale vaut 48% × 64% → échelle de départ ≈ 2.1
  const desktop = useSyncExternalStore(
    (cb) => {
      const q = window.matchMedia("(min-width: 768px)");
      q.addEventListener("change", cb);
      return () => q.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => true,
  );
  const centerScale = useTransform(p, [0, 0.55], [desktop ? 2.1 : 1.6, 1]);
  const imgScale = useTransform(p, [0, 0.55], [1, 1.15]);
  const titleOpacity = useTransform(p, [0.55, 0.75], [0, 1]);
  const titleY = useTransform(p, [0.55, 0.8], [30, 0]);
  const introOpacity = useTransform(p, [0, 0.18], [1, 0]);
  const shade = useTransform(p, [0.5, 0.75], [0.15, 0.55]);

  if (reduce) return <Static ref={ref} />;

  return (
    <section ref={ref} className="relative h-[300vh] bg-espresso">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-3 md:inset-6">
          {TILES.map((t, i) => (
            <Tile key={t.src} tile={t} index={i} progress={p} />
          ))}

          {/* La salle, au centre */}
          <m.div
            style={{ scale: centerScale }}
            className="absolute left-[12%] top-[18%] z-10 h-[64%] w-[76%] overflow-hidden rounded-sm md:left-[26%] md:w-[48%]"
          >
            <m.div style={{ scale: imgScale }} className="absolute inset-0">
              <Image
                src="/images/maisons/venise-salle-3.jpg"
                alt="Salle de Bunna House Venise : tables, jardinières et suspensions végétales"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </m.div>
            <m.div className="absolute inset-0 bg-espresso" style={{ opacity: shade }} />

            <m.div style={{ opacity: introOpacity }} className="absolute inset-0 flex items-end p-[6%]">
              <p className="eyebrow text-gold">Bunna House Venise</p>
            </m.div>

            <m.div style={{ opacity: titleOpacity, y: titleY }} className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <p className="eyebrow text-gold">Nos maisons</p>
              <p className="mt-4 font-display text-[clamp(1.8rem,3.6vw,3.6rem)] font-light leading-[0.95] tracking-[-0.02em]">
                Le bon café
                <br />
                rassemble.
              </p>
              <Link
                href="/maisons"
                className="mt-6 whitespace-nowrap rounded-full bg-gold px-6 py-3 text-sm font-semibold text-espresso transition-transform duration-300 hover:scale-[1.03]"
              >
                Découvrir Venise
              </Link>
            </m.div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

function Tile({ tile, index, progress }: { tile: (typeof TILES)[number]; index: number; progress: MotionValue<number> }) {
  const start = 0.12 + index * 0.035;
  const end = start + 0.4;
  const x = useTransform(progress, [start, end], [`${tile.from[0]}%`, "0%"]);
  const y = useTransform(progress, [start, end], [`${tile.from[1]}%`, "0%"]);
  const opacity = useTransform(progress, [start, start + 0.15], [0, 1]);
  const scale = useTransform(progress, [start, end], [0.85, 1]);
  return (
    <m.div style={{ x, y, opacity, scale }} className={`absolute overflow-hidden rounded-sm ${tile.area}`}>
      <Image src={tile.src} alt={tile.alt} fill sizes="(min-width: 768px) 30vw, 50vw" className="object-cover" />
    </m.div>
  );
}

function Static({ ref }: { ref: React.Ref<HTMLDivElement> }) {
  return (
    <section ref={ref} className="mx-auto max-w-[1440px] px-6 py-28 md:px-10">
      <p className="eyebrow text-gold">Nos maisons</p>
      <p className="mt-4 font-display text-5xl font-light">Le bon café rassemble.</p>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[{ src: "/images/maisons/venise-salle-3.jpg", alt: "Salle de Bunna House Venise" }, ...TILES].map((t) => (
          <div key={t.src} className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image src={t.src} alt={t.alt} fill sizes="25vw" className="object-cover" />
          </div>
        ))}
      </div>
      <Link href="/maisons" className="mt-10 inline-block rounded-full bg-gold px-6 py-3 text-sm font-semibold text-espresso">
        Découvrir Venise
      </Link>
    </section>
  );
}
