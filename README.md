# Bunna House — site web

Site de Bunna House (café de spécialité & boulangerie, Djibouti).
Next.js 16 · React 19 · Tailwind CSS 4 · Motion · Lenis.

## Développement

```bash
npm install
npm run dev        # http://localhost:3000
```

## Déploiement (Hostinger, hébergement Node.js)

- Version de Node : **20.9 ou plus** (22 recommandé)
- Commande d'installation : `npm install`
- Commande de build : `npm run build`
- Commande de démarrage : `npm start`
- Les images sont servies sans l'optimiseur Next.js (`images.unoptimized` dans `next.config.ts`).

## Où modifier le contenu

- `src/data/seed.ts` : cafés, prix, pâtisseries, plats, maisons (provisoire, en attendant la base de données)
- `src/lib/catalog.ts` : couche d'accès aux données (à rebrancher sur la base de données)
- `src/lib/site.ts` : numéro WhatsApp
- `public/images/` : photos
