import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { CoffeeShowcase } from "@/components/home/CoffeeShowcase";
import { Journey } from "@/components/home/Journey";
import { Bakery } from "@/components/home/Bakery";
import { Numbers } from "@/components/home/Numbers";
import { VeniseMosaic } from "@/components/home/VeniseMosaic";
import { CuisineReel } from "@/components/home/CuisineReel";
import { getDishes } from "@/lib/catalog";
import { Rendezvous } from "@/components/home/Rendezvous";
import { Marquee } from "@/components/motion/primitives";
import { Testimonials } from "@/components/home/Testimonials";
import { Clients } from "@/components/home/Clients";

export default async function Home() {
  return (
    <>
      <Hero />
      <Marquee
        className="border-y border-cream/10 py-6 font-display text-2xl text-cream/80 md:text-3xl"
        items={[
          "Café de spécialité",
          "Torréfié à Djibouti",
          "Origine Éthiopie",
          "Boulangerie française",
          "Fait maison chaque matin",
        ]}
      />
      <Manifesto />
      <Rendezvous />
      <CoffeeShowcase />
      <Journey />
      <Bakery />
      <CuisineReel dishes={(await getDishes()).slice(0, 7)} />
      <Numbers />
      <Testimonials />
      <Clients />
      <VeniseMosaic />
    </>
  );
}
