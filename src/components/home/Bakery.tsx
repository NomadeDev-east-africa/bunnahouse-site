import Link from "next/link";
import { getProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal, RevealImage, SplitTitle, Stagger, Steam } from "@/components/motion/primitives";

export async function Bakery() {
  const viennoiseries = await getProducts("viennoiserie");

  return (
    <section className="relative py-32 md:py-44">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5 md:pt-24">
          <Reveal>
            <p className="eyebrow text-gold">Boulangerie d&apos;inspiration française</p>
          </Reveal>
          <SplitTitle
            text={"Sortis du four,\nchaque matin."}
            className="mt-6 font-display text-[clamp(2.6rem,5.4vw,5rem)] font-light leading-[0.95] tracking-[-0.02em]"
          />
          <Reveal>
            <p className="mt-8 max-w-md leading-relaxed text-cream/70">
              Baguettes, pains au levain, croissants pur beurre et pâtisseries fines : notre fournil
              travaille avant l&apos;aube pour que tout soit prêt à l&apos;ouverture.
            </p>
            <Link
              href="/boulangerie"
              className="mt-10 inline-block rounded-full border border-cream/30 px-7 py-4 text-sm font-semibold transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-espresso"
            >
              Découvrir la boulangerie
            </Link>
          </Reveal>
        </div>

        <div className="relative md:col-span-7">
          <RevealImage
            src="/images/pains.jpg"
            alt="Baguettes, pains au levain et pains aux graines sur une table en bois"
            sizes="(min-width: 768px) 55vw, 100vw"
            className="aspect-[4/3] w-full rounded-sm"
          />
          <Steam className="absolute -bottom-16 -left-6 hidden w-[42%] md:block" amplitude={50}>
            <RevealImage
              src="/images/studio/trio-choux.jpg"
              alt="Trio de choux garnis : vanille, fraise et chocolat"
              sizes="25vw"
              className="aspect-[3/4] w-full rounded-sm shadow-2xl shadow-black/60 ring-8 ring-espresso"
            />
          </Steam>
        </div>
      </div>

      <div className="mx-auto mt-32 max-w-[1440px] px-6 md:px-10">
        <Reveal className="flex items-end justify-between border-b border-cream/10 pb-6">
          <h3 className="font-display text-3xl">Viennoiseries du jour</h3>
          <Link href="/boulangerie" className="text-sm font-semibold text-gold">Tout voir →</Link>
        </Reveal>
        <Stagger className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {viennoiseries.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
