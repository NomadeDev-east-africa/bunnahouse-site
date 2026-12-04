/**
 * Données de démarrage reprises du site actuel (bunnahouse.com).
 * À remplacer par la base de données du projet — voir src/lib/catalog.ts.
 * Les champs absents (notes, procédé…) sont à compléter avec le client :
 * on n'invente pas de notes de dégustation.
 */
import type { Branch, Dish, Origin, Product, Showcase } from "@/lib/catalog";

export const products: Product[] = [
  {
    id: "c1",
    slug: "guji-natural",
    name: "Guji Natural",
    category: "cafe",
    price: 1000,
    fromPrice: true,
    image: "/images/cafe-guji.jpg",
    sachet: { front: "/images/sachets/sachet-guji-front.png", back: "/images/sachets/sachet-guji-back.png" },
    origin: "Guji, Éthiopie",
    process: "Nature",
    roast: "Moyenne",
    notes: ["Orange", "Zeste d'agrume", "Cacao", "Floral"],
  },
  {
    id: "c2",
    slug: "sidamo",
    name: "Sidamo",
    category: "cafe",
    price: 1000,
    fromPrice: true,
    image: "/images/cafe-sidamo.jpg",
    sachet: { front: "/images/sachets/sachet-sidamo-front.png", back: "/images/sachets/sachet-sidamo-back.png" },
    origin: "Sidamo, Éthiopie",
    notes: ["Fraise", "Prune", "Citron jaune", "Cacao"],
    description: "Cultivé entre 1 500 et 2 200 m d'altitude, dans la province de Sidamo.",
  },
  {
    id: "c3",
    slug: "yirgacheffe",
    name: "Yirgacheffe",
    category: "cafe",
    price: 2500,
    fromPrice: true,
    image: "/images/cafe-yirgacheffe.jpg",
    sachet: { front: "/images/sachets/sachet-yirgacheffe-front.png", back: "/images/sachets/sachet-yirgacheffe-back.png" },
    origin: "Yirgacheffe, Éthiopie",
    roast: "Moyenne",
    notes: ["Fraise", "Prune", "Citron jaune", "Vineux", "Cacao"],
  },
  {
    id: "c4",
    slug: "harrar-anaerobic",
    name: "Harrar Anaerobic Natural",
    category: "cafe",
    price: 2000,
    fromPrice: true,
    origin: "Harrar, Éthiopie",
    process: "Anaérobie nature",
    sachetLabel: "HARRAR",
  },
  {
    id: "c5",
    slug: "kafa",
    name: "Kafa",
    category: "cafe",
    price: 1000,
    fromPrice: true,
    origin: "Kafa, Éthiopie",
    sachetLabel: "KAFA",
    description: "La forêt de Kafa, berceau historique de l'arabica.",
  },
  {
    id: "c6",
    slug: "guji-washed",
    name: "Guji Washed",
    category: "cafe",
    price: 1000,
    fromPrice: true,
    origin: "Guji, Éthiopie",
    process: "Lavé",
    sachetLabel: "GUJI",
  },
  {
    id: "v1",
    slug: "croissant",
    name: "Croissant",
    category: "viennoiserie",
    price: 250,
    image: "/images/studio/croissant.jpg",
  },
  {
    id: "v2",
    slug: "pain-au-chocolat",
    name: "Pain au chocolat",
    category: "viennoiserie",
    price: 250,
    image: "/images/studio/pain-au-chocolat.jpg",
  },
  {
    id: "v3",
    slug: "pain-aux-raisins",
    name: "Pain aux raisins",
    category: "viennoiserie",
    price: 300,
    image: "/images/studio/pain-aux-raisins.jpg",
  },
  {
    id: "v4",
    slug: "torsade",
    name: "Torsadé",
    category: "viennoiserie",
    price: 300,
    image: "/images/studio/torsade.jpg",
  },
];

export const origins: Origin[] = [
  { name: "Shakisso", region: "Éthiopie", ethiopian: true },
  { name: "Aricha", region: "Éthiopie", ethiopian: true },
  { name: "Hambella", region: "Éthiopie", ethiopian: true },
  { name: "Moka Harrar « Wild Horse »", region: "Éthiopie", ethiopian: true },
  { name: "Kenya AA", region: "Kenya", ethiopian: false },
  { name: "Skybury", region: "Australie", ethiopian: false },
  { name: "Cerrado", region: "Brésil", ethiopian: false },
  { name: "Excelso", region: "Colombie", ethiopian: false },
  { name: "SHB", region: "Costa Rica", ethiopian: false },
  { name: "San Cristóbal", region: "Galápagos", ethiopian: false },
  { name: "Blue Mountain", region: "Jamaïque", ethiopian: false },
  { name: "Huehuetenango", region: "Guatemala", ethiopian: false },
  { name: "Serrano Lavado", region: "Cuba", ethiopian: false },
];

/* Pâtisseries et boissons : photos studio fournies par le client.
   Noms descriptifs provisoires, prix à compléter. */
export const patisseries: Showcase[] = [
  { name: "Dôme fraise", image: "/images/studio/dome-fraise.jpg" },
  { name: "Éclair café", image: "/images/studio/eclair-cafe.jpg" },
  { name: "Entremets moka", image: "/images/studio/entremets-moka.jpg" },
  { name: "Gâteau caramel", image: "/images/studio/gateau-caramel.jpg" },
  { name: "Boule coco", image: "/images/studio/boule-coco.jpg" },
  { name: "Chou chocolat", image: "/images/studio/chou-chocolat.jpg" },
  { name: "Chou fraise", image: "/images/studio/chou-fraise.jpg" },
  { name: "Trio de choux", image: "/images/studio/trio-choux.jpg" },
];

export const boissons: Showcase[] = [
  { name: "Cappuccino", image: "/images/studio/cappuccino.jpg" },
  { name: "Latte glacé", image: "/images/studio/latte-glace.jpg" },
  { name: "Latte art", image: "/images/studio/latte-art.jpg" },
  { name: "Café & capsules", image: "/images/studio/capsules.jpg" },
];

/* Cuisine : photos fournies par le client. Noms descriptifs provisoires. */
export const dishes: Dish[] = [
  { name: "Burger maison & frites", course: "Plats", image: "/images/cuisine/burger.jpg" },
  { name: "Spaghetti aux crevettes", course: "Plats", image: "/images/cuisine/spaghetti-crevettes.jpg" },
  { name: "Bœuf sauté, riz & légumes", course: "Plats", image: "/images/cuisine/boeuf-riz.jpg" },
  { name: "Pâtes au pesto", course: "Plats", image: "/images/cuisine/pates-pesto.jpg" },
  { name: "Bœuf, frites & légumes poêlés", course: "Plats", image: "/images/cuisine/boeuf-frites.jpg" },
  { name: "Crevettes croustillantes", course: "À partager", image: "/images/cuisine/crevettes-croustillantes.jpg" },
  { name: "Ailes de poulet", course: "À partager", image: "/images/cuisine/ailes-poulet.jpg" },
  { name: "Salade de poulet grillé", course: "Salades & soupes", image: "/images/cuisine/salade-poulet.jpg" },
  { name: "Soupe de nouilles", course: "Salades & soupes", image: "/images/cuisine/soupe-nouilles.jpg" },
];

/* Maisons. Seule Venise a des photos pour l'instant.
   TODO client : les cinq autres maisons (nom, adresse, horaires, téléphone, photos). */
export const branches: Branch[] = [
  {
    slug: "venise",
    name: "Bunna House Venise",
    city: "Djibouti",
    tagline: "Une grande salle lumineuse, un comptoir café et une terrasse sous les parasols.",
    features: ["Grande salle", "Terrasse", "Comptoir café"],
    cover: "/images/maisons/venise-nuit.jpg",
    gallery: [
      { src: "/images/maisons/venise-comptoir.jpg", alt: "Le comptoir café de Bunna House Venise" },
      { src: "/images/maisons/venise-salle.jpg", alt: "Salle avec banquettes vertes et tables en marbre noir" },
      { src: "/images/maisons/venise-terrasse.jpg", alt: "Terrasse avec parasols Bunna House" },
      { src: "/images/maisons/venise-enseigne.jpg", alt: "Enseigne lumineuse Bunna House la nuit" },
      { src: "/images/maisons/venise-salle-3.jpg", alt: "Salle avec jardinières et suspensions végétales" },
      { src: "/images/maisons/venise-facade.jpg", alt: "Façade de Bunna House Venise en journée, bordée de palmiers" },
      { src: "/images/maisons/venise-salle-nuit.jpg", alt: "Salle et terrasse couverte de Bunna House Venise le soir" },
      { src: "/images/maisons/venise-interieur-portrait.jpg", alt: "Intérieur avec banquettes et plantes suspendues" },
      { src: "/images/maisons/venise-facade-nuit.jpg", alt: "Façade de Bunna House Venise illuminée la nuit" },
      { src: "/images/maisons/venise-terrasse-jour.jpg", alt: "Grande terrasse à l'étage sous un ciel bleu" },
      { src: "/images/maisons/venise-detail.jpg", alt: "Détail de la façade et de son claustra doré" },
      { src: "/images/maisons/venise-rue.jpg", alt: "Bunna House Venise vue depuis la rue, bordée de palmiers" },
    ],
  },
];
