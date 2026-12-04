import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Comme pour SolarGen : l'optimiseur d'images de Next.js (/_next/image) n'est pas fiable
    // sur l'hébergement Node de Hostinger. Les images sont servies telles quelles depuis /public
    // (elles y sont déjà compressées).
    unoptimized: true,
  },
  experimental: {
    // Hostinger bloque les connexions locales (TCP loopback) utilisées par défaut par Turbopack
    // pour exécuter PostCSS/Tailwind dans des processus enfants : on passe par des worker threads.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
