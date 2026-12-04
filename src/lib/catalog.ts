/**
 * Couche d'accès aux données.
 *
 * Aujourd'hui elle lit les données de démarrage (src/data/seed.ts).
 * Pour brancher la base de données du projet, il suffit de réécrire
 * le corps de ces fonctions : les pages et composants n'appellent
 * que ces fonctions et ne savent pas d'où viennent les données.
 */
import { boissons, branches, dishes, origins, patisseries, products } from "@/data/seed";

export type Category = "cafe" | "viennoiserie" | "patisserie" | "boulangerie";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  /** Prix en francs Djibouti (Fdj). `fromPrice` = « à partir de ». */
  price: number;
  fromPrice?: boolean;
  image?: string;
  /** Café uniquement */
  origin?: string;
  process?: string;
  roast?: string;
  notes?: string[];
  description?: string;
  /** Café : photos du vrai sachet (face / dos). Sans photo, un sachet est généré
      à partir du gabarit vierge avec `sachetLabel` comme nom imprimé. */
  sachet?: { front: string; back: string };
  sachetLabel?: string;
};

export type Weight = { label: string; price?: number };

export const GRINDS = ["En grains", "Moulu espresso", "Moulu filtre"] as const;

/** Formats proposés. Seul le prix du plus petit format est connu (prix « dès » du site actuel) :
    les autres sont confirmés sur WhatsApp. TODO : grille de prix du client. */
export function getWeights(p: Product): Weight[] {
  return [{ label: "250 g", price: p.price }, { label: "500 g" }, { label: "1 kg" }];
}

export type Origin = {
  name: string;
  region: string;
  altitude?: string;
  ethiopian: boolean;
};

/** Élément de vitrine (pas encore commandable : pas de prix). */
export type Showcase = { name: string; image: string };

export type Dish = { name: string; course: string; image: string; price?: number };

export type Branch = {
  slug: string;
  name: string;
  city: string;
  tagline: string;
  address?: string;
  hours?: string;
  phone?: string;
  /** WhatsApp propre à la maison (sinon, numéro central de lib/site.ts) */
  whatsapp?: string;
  whatsappDisplay?: string;
  features: string[];
  cover: string;
  gallery: { src: string; alt: string }[];
};

export async function getPatisseries(): Promise<Showcase[]> {
  return patisseries;
}

export async function getBoissons(): Promise<Showcase[]> {
  return boissons;
}

export async function getDishes(): Promise<Dish[]> {
  return dishes;
}

export async function getBranches(): Promise<Branch[]> {
  return branches;
}

export async function getProducts(category?: Category): Promise<Product[]> {
  return category ? products.filter((p) => p.category === category) : products;
}

export async function getFeaturedCoffees(limit = 3): Promise<Product[]> {
  return products.filter((p) => p.category === "cafe" && p.image).slice(0, limit);
}

export async function getOrigins(): Promise<Origin[]> {
  return origins;
}

export function formatPrice(p: Product) {
  const value = `${p.price.toLocaleString("fr-FR")} Fdj`;
  return p.fromPrice ? `dès ${value}` : value;
}
