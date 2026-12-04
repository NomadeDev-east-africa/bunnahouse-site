import { Counter, DrawLine, Stagger, RevealItem } from "@/components/motion/primitives";

const STATS = [
  { value: 2013, label: "Année d'ouverture de la première maison", format: false },
  { value: 6, label: "Maisons à Djibouti" },
  { value: 13, label: "Origines torréfiées" },
  { value: 100, label: "Arabica", suffix: " %" },
];

/* Pattern 7 — compteurs */
export function Numbers() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-32 md:px-10 md:pb-44">
      <DrawLine className="text-cream/15" />
      <Stagger className="grid grid-cols-2 gap-y-14 pt-16 md:grid-cols-4">
        {STATS.map((s) => (
          <RevealItem key={s.label} className="pr-6">
            <Counter
              to={s.value}
              suffix={s.suffix}
              format={s.format !== false}
              className="block font-display text-[clamp(3rem,6vw,5.5rem)] font-light leading-none text-gold"
            />
            <p className="mt-4 max-w-[14rem] text-sm leading-relaxed text-cream/60">{s.label}</p>
          </RevealItem>
        ))}
      </Stagger>
    </section>
  );
}
