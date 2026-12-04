"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { duration, ease } from "@/lib/motion";

export function Newsletter() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="mt-8 max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO : enregistrer l'adresse dans la base de données du projet
        setSent(true);
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <m.p
            key="ok"
            className="border-b border-gold py-4 text-gold"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.base, ease: ease.brew }}
          >
            Merci, à très vite.
          </m.p>
        ) : (
          <m.div
            key="form"
            className="flex items-center border-b border-cream/30 focus-within:border-gold transition-colors duration-300"
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: duration.micro, ease: ease.brew }}
          >
            <label htmlFor="nl-email" className="sr-only">Adresse e-mail</label>
            <input
              id="nl-email"
              type="email"
              required
              placeholder="votre@email.com"
              className="w-full bg-transparent py-4 text-cream placeholder:text-latte/60 focus:outline-none"
            />
            <button type="submit" className="shrink-0 py-4 pl-4 text-sm font-semibold text-gold">
              S&apos;inscrire →
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </form>
  );
}
