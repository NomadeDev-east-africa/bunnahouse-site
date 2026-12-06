"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as m from "motion/react-m";
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { duration, ease, spring, stagger } from "@/lib/motion";

const NAV = [
  { href: "/cafes", label: "Nos cafés" },
  { href: "/boulangerie", label: "Boulangerie" },
  { href: "/cuisine", label: "Cuisine" },
  { href: "/maisons", label: "Nos maisons" },
  { href: "/histoire", label: "Notre histoire" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160 && !open);
    setSolid(y > 80);
  });

  // Fermer le menu à chaque navigation (ajustement pendant le rendu, sans effet)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  return (
    <>
      <m.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={spring.soft}
      >
        <div
          className={`transition-[background-color,backdrop-filter,border-color] duration-500 ease-[var(--ease-brew)] border-b ${
            solid && !open
              ? "bg-espresso/75 backdrop-blur-xl border-cream/10"
              : "bg-transparent border-transparent"
          }`}
        >
          <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-10">
            <Link href="/" className="flex items-center gap-3" aria-label="Bunna House, accueil">
              <Image src="/images/logo.png" alt="" width={44} height={44} priority className="size-11" />
              <span className="font-display text-lg tracking-tight">Bunna House</span>
            </Link>

            <ul className="hidden items-center gap-8 lg:flex">
              {NAV.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link href={item.href} className="group relative py-2 text-sm text-cream/80 transition-colors duration-300 hover:text-cream">
                      {item.label}
                      <span
                        className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ease-[var(--ease-brew)] ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/cafes"
              className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-espresso transition-transform duration-300 hover:scale-[1.03] lg:inline-block"
            >
              Commander
            </Link>

            <button
              type="button"
              className="relative z-50 flex size-11 items-center justify-center lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              <span className="relative block h-3 w-6">
                <m.span
                  className="absolute left-0 top-0 h-px w-full bg-cream"
                  animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: duration.micro, ease: ease.brew }}
                />
                <m.span
                  className="absolute bottom-0 left-0 h-px w-full bg-cream"
                  animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: duration.micro, ease: ease.brew }}
                />
              </span>
            </button>
          </nav>
        </div>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu-mobile"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-roast px-6 pb-14 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: duration.reveal, ease: ease.steam }}
          >
            <m.ul
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: stagger.base, delayChildren: 0.25 } } }}
              className="space-y-3"
            >
              {[{ href: "/", label: "Accueil" }, ...NAV].map((item) => (
                <li key={item.href} className="overflow-hidden">
                  <m.span
                    className="block"
                    variants={{
                      hidden: { y: "110%" },
                      visible: { y: "0%", transition: { duration: duration.reveal, ease: ease.brew } },
                    }}
                  >
                    <Link href={item.href} className="font-display text-[clamp(2.4rem,9vw,3.5rem)] leading-tight">
                      {item.label}
                    </Link>
                  </m.span>
                </li>
              ))}
            </m.ul>
            <p className="eyebrow mt-12 text-latte">Café · Boulangerie · Djibouti</p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
