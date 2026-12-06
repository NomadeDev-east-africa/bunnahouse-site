import type { Metadata } from "next";
import { Reveal, SplitTitle } from "@/components/motion/primitives";
import { ContactForm } from "./ContactForm";
import { whatsappLink, WHATSAPP_DISPLAY } from "@/lib/site";
import { WhatsAppIcon } from "@/components/layout/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez Bunna House : commandes, événements, partenariats.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-[1440px] gap-16 px-6 pb-32 pt-40 md:grid-cols-12 md:px-10 md:pb-44 md:pt-52">
      <div className="md:col-span-5">
        <Reveal>
          <p className="eyebrow text-gold">Contact</p>
        </Reveal>
        <SplitTitle
          as="h1"
          hero
          text={"Parlons\ncafé."}
          className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] font-light leading-[0.92] tracking-[-0.02em]"
        />
        <Reveal delay={0.3} className="mt-10 space-y-8 text-cream/75">
          <p className="max-w-sm leading-relaxed">
            Une commande, un événement, un partenariat ? Écrivez-nous, nous répondons sous un jour ouvré.
          </p>
          <a
            href={whatsappLink("Bonjour Bunna House, ")}
            target="_blank"
            rel="noreferrer"
            className="flex max-w-sm items-center gap-4 rounded-sm border border-[#25D366]/40 bg-[#25D366]/10 p-5 transition-colors duration-300 hover:bg-[#25D366]/20"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-espresso">
              <WhatsAppIcon className="size-6" />
            </span>
            <span>
              <span className="block font-semibold text-cream">Le plus rapide : WhatsApp</span>
              <span className="text-sm text-cream/70">{WHATSAPP_DISPLAY}</span>
            </span>
          </a>
          <dl className="space-y-6">
            <div>
              <dt className="eyebrow text-latte">Horaires du service client</dt>
              <dd className="mt-2">Du lundi au vendredi, 9 h – 18 h</dd>
            </div>
            {/* TODO client : adresses des 6 maisons, téléphone / WhatsApp, carte */}
          </dl>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="md:col-span-6 md:col-start-7">
        <ContactForm />
      </Reveal>
    </section>
  );
}
