/**
 * Coordonnées de la boutique.
 * Numéro WhatsApp PROVISOIRE — à remplacer par le numéro définitif du client.
 */
export const WHATSAPP_NUMBER = "25377591823"; // format international, sans « + » ni espaces
export const WHATSAPP_DISPLAY = "+253 77 59 18 23";

/** Lien WhatsApp avec un message déjà rédigé */
export function whatsappLink(message = "Bonjour Bunna House, ", number = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
