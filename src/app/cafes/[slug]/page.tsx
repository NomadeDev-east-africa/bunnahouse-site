import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getProducts, getWeights } from "@/lib/catalog";
import { Reveal, RevealItem, SplitTitle, Stagger } from "@/components/motion/primitives";
import { SachetCard } from "@/components/shop/SachetCard";
import { SachetViewer } from "./SachetViewer";
import { OrderPanel } from "./OrderPanel";

/* La page entière dépend du café choisi : on la laisse « bloquer » la navigation
   (elle est pré-rendue pour chaque café). Ainsi le contenu arrive dans le même rendu
   que la navigation, ce qui permet au sachet de morpher depuis la boutique. */
export const instant = false;

export async function generateStaticParams() {
  const coffees = await getProducts("cafe");
  return coffees.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/cafes/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const coffee = (await getProducts("cafe")).find((c) => c.slug === slug);
  if (!coffee) return {};
  return {
    title: `${coffee.name} — café de spécialité`,
    description: `${coffee.name}, ${coffee.origin}. Café de spécialité torréfié à Djibouti par Bunna House. Commande sur WhatsApp.`,
  };
}

export default async function CoffeePage(props: PageProps<"/cafes/[slug]">) {
  const { slug } = await props.params;
  const coffees = await getProducts("cafe");
  const coffee = coffees.find((c) => c.slug === slug);
  if (!coffee) notFound();
  const others = coffees.filter((c) => c.slug !== slug).slice(0, 3);

  const facts = [
    { k: "Origine", v: coffee.origin },
    { k: "Procédé", v: coffee.process },
    { k: "Torréfaction", v: coffee.roast },
    { k: "Espèce", v: "100 % Arabica" },
  ].filter((f) => f.v);

  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-40">
        <div className="pointer-events-none absolute left-[8%] top-[18%] size-[60vw] max-w-[760px] rounded-full bg-[radial-gradient(closest-side,rgba(244,176,28,0.14),transparent)]" />
        <div className="relative mx-auto grid max-w-[1440px] items-start gap-16 px-6 md:grid-cols-12 md:px-10">
          <div className="md:sticky md:top-28 md:col-span-6">
            <Reveal>
              <Link href="/cafes" className="eyebrow text-latte transition-colors hover:text-gold">
                ← Tous les cafés
              </Link>
            </Reveal>
            <div className="mt-10">
              <SachetViewer product={coffee} />
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-8 md:pt-16">
            <Reveal>
              <p className="eyebrow text-gold">Café de spécialité · Single origin</p>
            </Reveal>
            <SplitTitle
              as="h1"
              hero
              text={coffee.name}
              className="mt-5 font-display text-[clamp(3rem,6vw,5.5rem)] font-light leading-[0.92] tracking-[-0.02em]"
            />
            <Reveal delay={0.2}>
              <p className="mt-4 text-lg text-cream/70">{coffee.origin}</p>
              <p className="mt-6 text-2xl font-semibold text-gold">{formatPrice(coffee)} <span className="text-sm font-normal text-latte">· 250 g</span></p>
            </Reveal>

            {coffee.notes && (
              <Stagger as="ul" gap={0.06} className="mt-8 flex flex-wrap gap-2">
                {coffee.notes.map((n) => (
                  <RevealItem as="li" key={n} className="rounded-full border border-gold/40 px-4 py-1.5 text-sm text-gold-soft">
                    {n}
                  </RevealItem>
                ))}
              </Stagger>
            )}

            {coffee.description && (
              <Reveal>
                <p className="mt-8 max-w-md leading-relaxed text-cream/75">{coffee.description}</p>
              </Reveal>
            )}

            <Reveal delay={0.3} className="mt-12">
              <OrderPanel product={coffee} weights={getWeights(coffee)} />
            </Reveal>

            <Reveal className="mt-14">
              <dl className="grid grid-cols-2 gap-6 border-t border-cream/10 pt-8">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt className="eyebrow text-latte">{f.k}</dt>
                    <dd className="mt-2">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] border-t border-cream/10 px-6 py-28 md:px-10 md:py-36">
        <SplitTitle text="À découvrir aussi" className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-light leading-none" />
        <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((c, i) => (
            <SachetCard key={c.slug} product={c} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
