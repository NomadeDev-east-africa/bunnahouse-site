import Image from "next/image";
import type { Product } from "@/lib/catalog";

/* Dimensions des détourages (face : 670×1006, dos : 665×978) */
const FRONT = { w: 670, h: 1006 };
const BACK = { w: 665, h: 978 };

/**
 * Un sachet de café, face ou dos.
 * - Vrais sachets : photo détourée.
 * - Cafés sans photo : gabarit vierge du sachet Bunna House + nom imprimé en surimpression,
 *   pour que toute la gamme reste cohérente en attendant les photos du client.
 */
export function Sachet({
  product,
  side = "front",
  sizes = "(min-width: 1024px) 30vw, 60vw",
  priority = false,
}: {
  product: Product;
  side?: "front" | "back";
  sizes?: string;
  priority?: boolean;
}) {
  const real = product.sachet;
  const dims = side === "front" ? FRONT : BACK;
  const src = real ? real[side] : `/images/sachets/sachet-blank-${side}.png`;
  const alt = `Sachet de café ${product.name}${side === "back" ? ", dos" : ""}`;

  return (
    <div className="relative [container-type:inline-size]" style={{ aspectRatio: `${dims.w} / ${dims.h}` }}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-contain" />
      {!real && side === "front" && <FrontPrint product={product} />}
      {!real && side === "back" && <BackPrint product={product} />}
    </div>
  );
}

/* Impression de la face : nom de l'origine + encart doré */
function FrontPrint({ product }: { product: Product }) {
  const label = product.sachetLabel ?? product.name.toUpperCase();
  return (
    <>
      <p
        aria-hidden
        className="absolute left-[28%] right-[9%] top-[41.5%] text-center font-sans font-extrabold leading-none tracking-[-0.02em] text-gold"
        style={{ fontSize: label.length > 6 ? "11cqw" : "14.5cqw" }}
      >
        {label}
      </p>
      <div
        aria-hidden
        className="absolute left-[43.4%] right-[21.8%] top-[58.7%] bottom-[7.6%] flex flex-col items-center justify-center gap-[2cqw] px-[2cqw] text-center text-espresso"
      >
        <span className="font-sans font-bold uppercase tracking-[0.12em]" style={{ fontSize: "3.2cqw" }}>
          Éthiopie
        </span>
        <span className="block h-px w-1/3 bg-espresso/40" />
        {product.process && (
          <span className="font-sans" style={{ fontSize: "3cqw" }}>
            {product.process}
          </span>
        )}
        <span className="font-sans" style={{ fontSize: "2.6cqw" }}>
          100 % Arabica
        </span>
      </div>
    </>
  );
}

/* Impression du dos : origine, procédé, notes */
function BackPrint({ product }: { product: Product }) {
  return (
    <div
      aria-hidden
      className="absolute left-[30%] right-[13%] top-[38%] bottom-[31%] flex flex-col items-center justify-center text-center text-gold"
    >
      <span className="font-sans font-bold uppercase tracking-[0.08em]" style={{ fontSize: "3.4cqw" }}>
        Single origin
      </span>
      <span className="mt-[1.5cqw] font-sans font-extrabold uppercase leading-none" style={{ fontSize: "7cqw" }}>
        {product.name}
      </span>
      <span className="mt-[3cqw] font-sans text-cream/80" style={{ fontSize: "2.8cqw" }}>
        {product.origin}
        {product.process ? ` · ${product.process}` : ""}
      </span>
      {product.description && (
        <span className="mt-[2.5cqw] max-w-[90%] font-sans leading-snug text-gold/90" style={{ fontSize: "2.6cqw" }}>
          {product.description}
        </span>
      )}
      <span className="mt-[3cqw] font-sans text-cream/60" style={{ fontSize: "2.4cqw" }}>
        Torréfié à Djibouti par Bunna House
      </span>
    </div>
  );
}
