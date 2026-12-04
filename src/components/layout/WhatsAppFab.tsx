"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import { duration, ease, spring } from "@/lib/motion";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

/* Bouton WhatsApp flottant : apparaît après le premier écran */
export function WhatsAppFab() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 480));

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href={whatsappLink("Bonjour Bunna House, ")}
          target="_blank"
          rel="noreferrer"
          aria-label="Nous écrire sur WhatsApp"
          className="fixed bottom-5 right-5 z-40 flex h-14 items-center overflow-hidden rounded-full bg-[#25D366] text-espresso shadow-[0_12px_30px_-8px_rgba(37,211,102,0.55)] md:bottom-8 md:right-8"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={spring.soft}
          whileTap={{ scale: 0.94, transition: spring.press }}
          onHoverStart={() => setHover(true)}
          onHoverEnd={() => setHover(false)}
        >
          <span className="relative flex size-14 shrink-0 items-center justify-center">
            <span className="absolute inset-2 animate-ping rounded-full bg-[#25D366] opacity-30 motion-reduce:hidden [animation-duration:2.4s]" />
            <WhatsAppIcon className="relative size-7" />
          </span>
          <AnimatePresence initial={false}>
            {hover && (
              <m.span
                className="whitespace-nowrap pr-5 text-sm font-semibold"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "auto", opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: duration.base, ease: ease.brew }}
              >
                Commander sur WhatsApp
              </m.span>
            )}
          </AnimatePresence>
        </m.a>
      )}
    </AnimatePresence>
  );
}
