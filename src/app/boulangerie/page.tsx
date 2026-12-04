import type { Metadata } from "next";
import { getPatisseries, getProducts } from "@/lib/catalog";
import { ShowcaseGrid } from "@/components/shop/ShowcaseGrid";
import { PageHero } from "@/components/layout/PageHero";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal, RevealImage, SplitTitle, Stagger } from "@/components/motion/primitives";

export const metadata: Metadata = {
  title: "Boulangerie",
  description: "Pains, viennoiseries et pâtisseries d'inspiration française, faits maison chaque matin à Djibouti.",
};

const FAMILIES = [
  {
    title: "Boulangerie",
    text: "Baguettes, pains au levain, multicéréales : des pains à la croûte franche et à la mie alvéolée.",
    image: "/images/boulangerie.jpg",
    alt: "Pains au levain, baguettes et brioches sur un comptoir en bois",
  },
  {
    title: "Viennoiserie",
    text: "Croissants, pains au chocolat, pains aux raisins, torsadés : feuilletage travaillé à la main.",
    image: "/images/viennoiserie-comptoir.jpg",
    alt: "Croissants et pains au chocolat sur un comptoir en marbre, avec une tasse Bunna House",
  },
  {
    title: "Pâtisserie",
    text: "Tartelettes aux fruits, entremets chocolat, millefeuilles : la pâtisserie française, version Bunna.",
    image: "/images/studio/dome-fraise.jpg",
    alt: "Dôme à la fraise sur une assiette blanche",
  },
];

export default async function BoulangeriePage() {
  const [viennoiseries, patisseries] = await Promise.all([getProducts("viennoiserie"), getPatisseries()]);

  return (
    <>
      <PageHero
        eyebrow="Boulangerie d'inspiration française"
        title={"Le fournil,\navant l'aube."}
        intro="Chaque matin, nos boulangers façonnent pains, viennoiseries et pâtisseries pour nos six maisons."
        image="/images/maison.jpg"
        imageAlt="Le fournil Bunna House : pains, croissants et pâtisseries en vitrine"
      />

      <section className="mx-auto max-w-[1440px] space-y-28 px-6 py-28 md:space-y-40 md:px-10 md:py-40">
        {FAMILIES.map((f, i) => (
          <div key={f.title} className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
            <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
              <RevealImage src={f.image} alt={f.alt} sizes="(min-width: 768px) 55vw, 100vw" className="aspect-[4/3] w-full rounded-sm" />
            </div>
            <div className="md:col-span-5">
              <Reveal>
                <p className="font-display text-sm text-latte">0{i + 1}</p>
              </Reveal>
              <SplitTitle text={f.title} as="h2" className="mt-3 font-display text-[clamp(2.4rem,4.5vw,4rem)] font-light leading-none" />
              <Reveal>
                <p className="mt-6 max-w-md leading-relaxed text-cream/70">{f.text}</p>
              </Reveal>
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pb-28 md:px-10 md:pb-40">
        <Reveal className="mb-12 flex items-end justify-between border-b border-cream/10 pb-6">
          <h2 className="font-display text-3xl md:text-4xl">La vitrine pâtisserie</h2>
          <p className="text-sm text-latte">Faites maison</p>
        </Reveal>
        <ShowcaseGrid items={patisseries} />
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pb-32 md:px-10 md:pb-44">
        <Reveal className="flex items-end justify-between border-b border-cream/10 pb-6">
          <h2 className="font-display text-3xl md:text-4xl">À commander</h2>
          <p className="text-sm text-latte">Viennoiseries</p>
        </Reveal>
        <Stagger className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {viennoiseries.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </Stagger>
      </section>
    </>
  );
}
