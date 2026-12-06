"use client";

import { useRef } from "react";
import Image from "next/image";
import * as m from "motion/react-m";
import { useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";

/* Galerie qui glisse horizontalement au fil du scroll vertical */
export function BranchGallery({ images }: { images: { src: string; alt: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-38%"]);

  return (
    <div ref={ref} className="mt-20 overflow-hidden md:mt-28">
      <m.ul
        className={`flex gap-6 ${reduce ? "overflow-x-auto pb-4" : "w-max"}`}
        style={reduce ? undefined : { x }}
      >
        {images.map((img, i) => (
          <li
            key={img.src}
            className={`relative shrink-0 overflow-hidden rounded-sm ${
              i % 2 ? "h-[46vh] w-[70vw] md:w-[34vw]" : "h-[58vh] w-[78vw] md:w-[42vw]"
            } ${i % 2 ? "self-end" : ""}`}
          >
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 42vw, 80vw" className="object-cover" />
          </li>
        ))}
      </m.ul>
    </div>
  );
}
