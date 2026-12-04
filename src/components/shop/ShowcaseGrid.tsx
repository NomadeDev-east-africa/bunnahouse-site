import { RevealImage } from "@/components/motion/primitives";

/* Grille de vitrine (pâtisseries, boissons, plats) : photo dévoilée + nom */
export function ShowcaseGrid({
  items,
  columns = 4,
  aspect = "aspect-[4/5]",
}: {
  items: { name: string; image: string; label?: string }[];
  columns?: 2 | 3 | 4;
  aspect?: string;
}) {
  return (
    <ul className={`grid grid-cols-2 gap-x-6 gap-y-12 ${{ 2: "", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" }[columns]}`}>
      {items.map((it) => (
        <li key={it.name} className="group">
          <div className="overflow-hidden rounded-sm">
            <RevealImage
              src={it.image}
              alt={it.name}
              sizes={`(min-width: 1024px) ${Math.round(95 / columns)}vw, 45vw`}
              className={`${aspect} w-full transition-transform duration-[900ms] ease-[var(--ease-brew)] group-hover:scale-[1.03]`}
            />
          </div>
          {it.label && <p className="eyebrow mt-4 text-latte">{it.label}</p>}
          <h3 className={`font-display text-xl ${it.label ? "mt-1" : "mt-4"}`}>{it.name}</h3>
        </li>
      ))}
    </ul>
  );
}
