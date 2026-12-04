"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { duration, ease } from "@/lib/motion";

const FIELDS = [
  { id: "name", label: "Nom", type: "text", autoComplete: "name" },
  { id: "email", label: "E-mail", type: "email", autoComplete: "email" },
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <m.div
          key="ok"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.reveal, ease: ease.brew }}
          className="border-t border-gold pt-10"
        >
          <p className="font-display text-4xl">Merci.</p>
          <p className="mt-4 text-cream/70">Votre message est bien parti. Nous revenons vers vous très vite.</p>
        </m.div>
      ) : (
        <m.form
          key="form"
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: duration.base, ease: ease.brew }}
          className="space-y-10"
          onSubmit={(e) => {
            e.preventDefault();
            // TODO : enregistrer le message dans la base de données du projet
            setSent(true);
          }}
        >
          {FIELDS.map((f) => (
            <Field key={f.id} {...f} />
          ))}
          <div className="group relative">
            <label htmlFor="message" className="eyebrow text-latte">Message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="peer mt-3 w-full resize-none border-b border-cream/25 bg-transparent pb-3 text-lg text-cream focus:outline-none"
            />
            <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-brew)] peer-focus:scale-x-100" />
          </div>
          <button
            type="submit"
            className="rounded-full bg-gold px-8 py-4 text-sm font-semibold text-espresso transition-transform duration-300 hover:scale-[1.03]"
          >
            Envoyer le message
          </button>
        </m.form>
      )}
    </AnimatePresence>
  );
}

function Field({ id, label, type, autoComplete }: (typeof FIELDS)[number]) {
  return (
    <div className="relative">
      <label htmlFor={id} className="eyebrow text-latte">{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={autoComplete}
        className="peer mt-3 w-full border-b border-cream/25 bg-transparent pb-3 text-lg text-cream focus:outline-none"
      />
      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-brew)] peer-focus:scale-x-100" />
    </div>
  );
}
