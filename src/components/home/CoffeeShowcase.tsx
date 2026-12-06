import Link from "next/link";
import { getFeaturedCoffees } from "@/lib/catalog";
import { SachetCard } from "@/components/shop/SachetCard";
import { Reveal, SplitTitle } from "@/components/motion/primitives";

export async function CoffeeShowcase() {
  const coffees = await getFeaturedCoffees(3);

  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-32 md:px-10 md:pb-44">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <Reveal>
            <p className="eyebrow text-gold">Torréfiés à Djibouti</p>
          </Reveal>
          <SplitTitle
            text={"Nos cafés\nd'origine."}
            className="mt-6 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-[0.95] tracking-[-0.02em]"
          />
        </div>
        <Reveal className="max-w-sm">
          <p className="leading-relaxed text-cream/70">
            Des arabicas éthiopiens choisis pour leur caractère : agrumes et notes florales de Guji, fruits rouges de
            Sidamo, notes vineuses de Yirgacheffe.
          </p>
          <Link href="/cafes" className="group mt-6 inline-flex items-center gap-3 text-sm font-semibold text-gold">
            Toute la boutique
            <span className="transition-transform duration-500 ease-[var(--ease-brew)] group-hover:translate-x-1.5">→</span>
          </Link>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {coffees.map((p, i) => (
          <SachetCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
