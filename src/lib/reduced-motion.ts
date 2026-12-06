"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const q = window.matchMedia(QUERY);
  q.addEventListener("change", onChange);
  return () => q.removeEventListener("change", onChange);
}

/**
 * Préférence « réduire les animations » du visiteur.
 * Pendant l'hydratation, renvoie `false` comme le rendu serveur (qui ne connaît pas la préférence),
 * puis la vraie valeur juste après : le HTML du serveur et le premier rendu du navigateur restent
 * identiques, ce qui évite l'erreur d'hydratation qu'entraîne `useReducedMotion` de Motion.
 */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
