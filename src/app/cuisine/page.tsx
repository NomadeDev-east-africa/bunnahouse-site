import type { Metadata } from "next";
import Link from "next/link";
import { getDishes } from "@/lib/catalog";
import { PageHero } from "@/components/layout/PageHero";
import { ShowcaseGrid } from "@/components/shop/ShowcaseGrid";
import { Reveal, RevealImage, SplitTitle } from "@/components/motion/primitives";
import { CuisineReel } from "@/components/home/CuisineReel";

export const metadata: Metadata = {
  title: "La cuisine",
  description: "Burgers, pâtes, salades, plats à partager : la cuisine Bunna House, du déjeuner au dîner.",
};

export default async function CuisinePage() {
  const dishes = await getDishes();
  const courses = [...new Set(dishes.map((d) => d.course))];

  return (
    <>
      <PageHero
        eyebrow="Restaurant"
        title={"Du déjeuner\nau dîner."}
        intro="Plats généreux, salades fraîches et assiettes à partager, servis dans toutes nos maisons."
        image="/images/cuisine/table-plats.jpg"
        imageAlt="Table garnie de plats Bunna House : burger, spaghetti, crevettes, bœuf sauté"
      />

      <CuisineReel dishes={dishes} eyebrow="En cuisine" title={"Des assiettes\ngénéreuses."} cta={false} />

      <section className="mx-auto grid max-w-[1440px] gap-6 px-6 md:grid-cols-12 md:px-10">
        <RevealImage
          src="/images/cuisine/table-plats-2.jpg"
          alt="Table garnie de plats Bunna House : spaghetti, ailes de poulet, burger, crevettes et bœuf sauté"
          sizes="(min-width: 768px) 60vw, 100vw"
          className="aspect-[2/1] rounded-sm md:col-span-8"
        />
        <RevealImage
          src="/images/cuisine/burger-2.jpg"
          alt="Burger maison, frites et sauce"
          sizes="(min-width: 768px) 35vw, 100vw"
          className="aspect-[4/3] rounded-sm md:col-span-4 md:aspect-auto"
        />
        <Reveal className="flex flex-col justify-center md:col-span-4">
          <p className="font-display text-3xl leading-tight md:text-4xl">À partager, ou à savourer seul entre deux cafés.</p>
        </Reveal>
        <RevealImage
          src="/images/cuisine/table-plats-3.jpg"
          alt="Table dressée de plats Bunna House sur marbre noir"
          sizes="(min-width: 768px) 60vw, 100vw"
          className="aspect-[2/1] rounded-sm md:col-span-8"
        />
      </section>

      {courses.map((course) => (
        <section key={course} className="mx-auto max-w-[1440px] px-6 pt-28 md:px-10 md:pt-40">
          <div className="mb-12 flex items-end justify-between border-b border-cream/10 pb-6">
            <SplitTitle as="h2" text={course} className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-light leading-none" />
            <Reveal>
              <p className="text-sm text-latte">
                {dishes.filter((d) => d.course === course).length}{" "}
                {dishes.filter((d) => d.course === course).length > 1 ? "plats" : "plat"}
              </p>
            </Reveal>
          </div>
          <ShowcaseGrid
            columns={Math.min(4, Math.max(2, dishes.filter((d) => d.course === course).length)) as 2 | 3 | 4}
            aspect="aspect-[4/3]"
            items={dishes.filter((d) => d.course === course)}
          />
        </section>
      ))}

      <section className="mx-auto max-w-[1440px] px-6 py-32 md:px-10 md:py-44">
        <Reveal className="flex flex-col items-start justify-between gap-8 rounded-sm bg-roast p-10 md:flex-row md:items-center md:p-14">
          <div>
            <p className="eyebrow text-gold">Carte complète</p>
            <p className="mt-4 max-w-xl font-display text-3xl leading-tight">
              Retrouvez la carte complète dans nos maisons.
            </p>
          </div>
          <Link
            href="/maisons"
            className="shrink-0 rounded-full bg-gold px-7 py-4 text-sm font-semibold text-espresso transition-transform duration-300 hover:scale-[1.03]"
          >
            Trouver une maison
          </Link>
        </Reveal>
      </section>
    </>
  );
}
