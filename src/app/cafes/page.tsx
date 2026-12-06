import type { Metadata } from "next";
import { getBoissons, getOrigins, getProducts } from "@/lib/catalog";
import { ShowcaseGrid } from "@/components/shop/ShowcaseGrid";
import { PageHero } from "@/components/layout/PageHero";
import { SachetCard } from "@/components/shop/SachetCard";
import { Journey } from "@/components/home/Journey";
import { Reveal, RevealItem, SplitTitle, Stagger } from "@/components/motion/primitives";

export const metadata: Metadata = {
  title: "Nos cafés",
  description: "Cafés de spécialité éthiopiens torréfiés à Djibouti : Guji, Sidamo, Yirgacheffe, Harrar, Kafa.",
};

const FACTORS = [
  { title: "L'origine", text: "Le terroir, l'altitude et la variété donnent à chaque café sa signature aromatique." },
  { title: "Le procédé", text: "Nature, lavé ou anaérobie : la façon de traiter la cerise transforme la tasse." },
  { title: "La torréfaction", text: "Nous ajustons chaque profil pour révéler l'origine plutôt que de la masquer." },
];

export default async function CafesPage() {
  const [coffees, origins, boissons] = await Promise.all([getProducts("cafe"), getOrigins(), getBoissons()]);

  return (
    <>
      <PageHero
        eyebrow="Torréfiés à Djibouti"
        title={"Nos cafés\nd'origine."}
        intro="Des arabicas de spécialité sélectionnés auprès de fermes éthiopiennes, torréfiés en petits lots dans notre atelier."
        image="/images/guji-sachet.jpg"
        imageAlt="Sachet de café Guji, tasse fumante et cafetière filtre"
      />

      <section className="mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-40">
        <Reveal className="flex items-end justify-between border-b border-cream/10 pb-6">
          <h2 className="font-display text-3xl md:text-4xl">La boutique en ligne</h2>
          <p className="text-sm text-latte">{coffees.length} cafés · commande sur WhatsApp</p>
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {coffees.map((p, i) => (
            <SachetCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pb-28 md:px-10 md:pb-40">
        <p className="eyebrow text-gold">Ce qui fait la tasse</p>
        <Stagger className="mt-10 grid gap-12 md:grid-cols-3">
          {FACTORS.map((f, i) => (
            <RevealItem key={f.title} className="border-t border-cream/15 pt-8">
              <p className="font-display text-sm text-latte">0{i + 1}</p>
              <h3 className="mt-3 font-display text-3xl">{f.title}</h3>
              <p className="mt-4 max-w-sm leading-relaxed text-cream/70">{f.text}</p>
            </RevealItem>
          ))}
        </Stagger>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pb-28 md:px-10 md:pb-40">
        <Reveal className="mb-12 flex items-end justify-between border-b border-cream/10 pb-6">
          <h2 className="font-display text-3xl md:text-4xl">Au comptoir</h2>
          <p className="text-sm text-latte">Dans nos maisons</p>
        </Reveal>
        <ShowcaseGrid items={boissons} />
      </section>

      <Journey />

      <section className="mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-40">
        <SplitTitle
          text={"Nos origines."}
          className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-none"
        />
        <Stagger as="ul" gap={0.04} className="mt-14 grid border-t border-cream/10 md:grid-cols-2 md:gap-x-16">
          {origins.map((o) => (
            <RevealItem as="li" key={o.name} className="flex items-baseline justify-between border-b border-cream/10 py-5">
              <span className="font-display text-2xl">{o.name}</span>
              <span className={`text-sm ${o.ethiopian ? "text-gold" : "text-latte"}`}>{o.region}</span>
            </RevealItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
