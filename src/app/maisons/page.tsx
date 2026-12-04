import type { Metadata } from "next";
import Link from "next/link";
import { getBranches } from "@/lib/catalog";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal, RevealImage, RevealItem, SplitTitle, Stagger } from "@/components/motion/primitives";
import { BranchGallery } from "./BranchGallery";
import { whatsappLink, WHATSAPP_DISPLAY } from "@/lib/site";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Nos maisons",
  description: "Les maisons Bunna House à Djibouti : café, boulangerie et restaurant.",
};

export default async function MaisonsPage() {
  const branches = await getBranches();
  const [first] = branches;

  return (
    <>
      <PageHero
        eyebrow="Nos maisons à Djibouti"
        title={"Venez nous\nrendre visite."}
        intro="Café, boulangerie et restaurant : chaque maison Bunna House vous accueille du petit-déjeuner au dîner."
        image={first.cover}
        imageAlt={`${first.name}, façade illuminée la nuit`}
      />

      {branches.map((b, i) => (
        <section key={b.slug} id={b.slug} className="mx-auto max-w-[1440px] scroll-mt-24 px-6 py-28 md:px-10 md:py-40">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <p className="font-display text-sm text-latte">0{i + 1}</p>
              </Reveal>
              <SplitTitle
                as="h2"
                text={b.name.replace("Bunna House ", "")}
                className="mt-3 font-display text-[clamp(3rem,7vw,6.5rem)] font-light leading-[0.9] tracking-[-0.02em]"
              />
              <Reveal>
                <p className="mt-8 max-w-md text-lg leading-relaxed text-cream/75">{b.tagline}</p>
              </Reveal>
              <Stagger as="ul" gap={0.06} className="mt-8 flex flex-wrap gap-2">
                {b.features.map((f) => (
                  <RevealItem as="li" key={f} className="rounded-full border border-cream/15 px-4 py-1.5 text-sm text-cream/80">
                    {f}
                  </RevealItem>
                ))}
              </Stagger>
              <Reveal>
                <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-cream/10 pt-8 text-sm">
                  <div>
                    <dt className="eyebrow text-latte">Ville</dt>
                    <dd className="mt-2">{b.city}</dd>
                  </div>
                  {b.address && (
                    <div>
                      <dt className="eyebrow text-latte">Adresse</dt>
                      <dd className="mt-2">{b.address}</dd>
                    </div>
                  )}
                  {b.hours && (
                    <div>
                      <dt className="eyebrow text-latte">Horaires</dt>
                      <dd className="mt-2">{b.hours}</dd>
                    </div>
                  )}
                  {b.phone && (
                    <div>
                      <dt className="eyebrow text-latte">Téléphone</dt>
                      <dd className="mt-2">
                        <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="hover:text-gold">{b.phone}</a>
                      </dd>
                    </div>
                  )}
                </dl>
                <a
                  href={whatsappLink(`Bonjour ${b.name}, `, b.whatsapp)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-espresso transition-transform duration-300 hover:scale-[1.03]"
                >
                  <WhatsAppIcon className="size-5" />
                  Écrire à la maison · {b.whatsappDisplay ?? WHATSAPP_DISPLAY}
                </a>
              </Reveal>
            </div>
            <div className="md:col-span-7">
              <RevealImage
                src={b.gallery[0].src}
                alt={b.gallery[0].alt}
                sizes="(min-width: 768px) 55vw, 100vw"
                className="aspect-[4/3] w-full rounded-sm"
              />
            </div>
          </div>

          <BranchGallery images={b.gallery.slice(1)} />
        </section>
      ))}

      <section className="border-t border-cream/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center md:px-10">
          <p className="max-w-xl font-display text-3xl leading-tight">
            Une question sur une maison, une réservation de groupe ?
          </p>
          <Link
            href="/contact"
            className="rounded-full bg-gold px-7 py-4 text-sm font-semibold text-espresso transition-transform duration-300 hover:scale-[1.03]"
          >
            Nous écrire
          </Link>
        </div>
      </section>
    </>
  );
}
