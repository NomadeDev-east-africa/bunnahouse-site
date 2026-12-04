import Image from "next/image";
import Link from "next/link";
import { Newsletter } from "./Newsletter";

const COLS = [
  {
    title: "Maison",
    links: [
      { href: "/cafes", label: "Nos cafés" },
      { href: "/boulangerie", label: "Boulangerie" },
      { href: "/cuisine", label: "Cuisine" },
      { href: "/maisons", label: "Nos maisons" },
      { href: "/histoire", label: "Notre histoire" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Informations",
    links: [
      { href: "/contact", label: "Livraison & retours" },
      { href: "/contact", label: "Conditions générales" },
      { href: "/contact", label: "Confidentialité" },
      { href: "/contact", label: "FAQ" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-roast">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 py-20 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="eyebrow text-gold">Lettre de la maison</p>
          <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">
            Nouvelles récoltes, fournées du jour et ouvertures.
          </h2>
          <Newsletter />
        </div>

        <div className="grid grid-cols-2 gap-10 md:col-span-5 md:col-start-8">
          {COLS.map((col) => (
            <div key={col.title}>
              <p className="eyebrow text-latte">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-cream/75 transition-colors duration-300 hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <p
          aria-hidden
          className="select-none font-display text-[19vw] leading-[0.8] tracking-tight text-cream/[0.06] md:text-[15vw]"
        >
          Bunna House
        </p>
      </div>

      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 border-t border-cream/10 px-6 py-8 text-sm text-latte md:flex-row md:items-center md:px-10">
        <div className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="" width={28} height={28} />
          <span>© 2026 Bunna House · Djibouti</span>
        </div>
        <div className="flex gap-6">
          <a href="https://www.instagram.com/bunnahouse/" className="hover:text-gold" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.facebook.com/bunnahouse" className="hover:text-gold" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.youtube.com/@bunnahouse" className="hover:text-gold" target="_blank" rel="noreferrer">YouTube</a>
        </div>
      </div>
    </footer>
  );
}
