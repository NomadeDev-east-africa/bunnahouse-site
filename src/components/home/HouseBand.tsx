import Image from "next/image";
import Link from "next/link";
import { Parallax, Reveal, SplitTitle } from "@/components/motion/primitives";

/* Grande image de salle en parallaxe + invitation */
export function HouseBand() {
  return (
    <section className="relative">
      <Parallax className="h-[85svh] min-h-[560px]" amplitude={70}>
        <Image
          src="/images/maisons/venise-salle-3.jpg"
          alt="Salle de Bunna House Venise : tables, jardinières et suspensions végétales"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-espresso/20" />

      <div className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col justify-end px-6 pb-20 md:px-10 md:pb-28">
        <Reveal>
          <p className="eyebrow text-gold">Nos maisons</p>
        </Reveal>
        <SplitTitle
          text={"Le bon café\nrassemble."}
          className="mt-6 font-display text-[clamp(2.8rem,7vw,6.5rem)] font-light leading-[0.92] tracking-[-0.02em]"
        />
        <Reveal className="mt-10 flex flex-wrap items-center gap-6">
          <p className="max-w-md text-cream/80">
            Six maisons à Djibouti pour le petit-déjeuner, le déjeuner ou une pause entre deux rendez-vous.
          </p>
          <Link
            href="/maisons"
            className="rounded-full bg-gold px-7 py-4 text-sm font-semibold text-espresso transition-transform duration-300 hover:scale-[1.03]"
          >
            Découvrir nos maisons
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
