import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Numbers } from "@/components/home/Numbers";
import { Reveal, RevealImage, RevealItem, SplitTitle, Stagger } from "@/components/motion/primitives";

export const metadata: Metadata = {
  title: "Notre histoire",
  description: "Depuis 2013, Bunna House réunit café de spécialité, boulangerie et convivialité à Djibouti.",
};

const PILLARS = [
  { title: "Le café", text: "Sélectionné en direct auprès de fermes éthiopiennes, torréfié dans notre atelier de Djibouti." },
  { title: "La boulangerie", text: "Un fournil d'inspiration française, des produits faits maison chaque matin." },
  { title: "La cuisine", text: "Du petit-déjeuner au dîner, une carte simple et généreuse." },
  { title: "Les gens", text: "Des équipes formées avec soin, et des maisons pensées pour se retrouver." },
];

export default function HistoirePage() {
  return (
    <>
      <PageHero
        eyebrow="Depuis 2013"
        title={"Une maison,\npuis six."}
        intro="Bunna veut dire « café » en amharique. Tout a commencé en 2013 avec une première maison à Djibouti."
        image="/images/salle.jpg"
        imageAlt="Salle Bunna House avec baristas au comptoir"
      />

      <section className="mx-auto grid max-w-[1440px] gap-16 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="md:col-span-6">
          <SplitTitle
            text={"Café.\nBoulangerie.\nGens."}
            className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-[0.95] tracking-[-0.02em]"
          />
        </div>
        <Reveal className="space-y-6 text-lg leading-relaxed text-cream/75 md:col-span-5 md:col-start-8 md:pt-4">
          <p>
            En 2013, Bunna House ouvre sa première maison à Djibouti avec une idée simple : servir un
            café d&apos;exception, venu des terres où il est né, accompagné de pains et de viennoiseries
            faits sur place.
          </p>
          <p>
            Avec les années, la maison a grandi jusqu&apos;à six adresses, un atelier de torréfaction et
            un fournil. L&apos;exigence, elle, n&apos;a pas changé.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pb-28 md:px-10 md:pb-40">
        <Stagger className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <RevealItem key={p.title} className="border-t border-cream/15 pt-8">
              <p className="font-display text-sm text-latte">0{i + 1}</p>
              <h3 className="mt-3 font-display text-3xl">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-cream/70">{p.text}</p>
            </RevealItem>
          ))}
        </Stagger>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-8 px-6 pb-28 md:grid-cols-2 md:px-10 md:pb-40">
        <RevealImage src="/images/maisons/venise-comptoir.jpg" alt="Comptoir café de Bunna House Venise" sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/5] w-full rounded-sm" />
        <RevealImage src="/images/studio/cappuccino.jpg" alt="Cappuccino Bunna House servi en salle" sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/5] w-full rounded-sm md:mt-24" />
      </section>

      <Numbers />
    </>
  );
}
