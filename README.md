# KotaCar — Site vitrine

Site vitrine officiel de KotaCar, plateforme de réservation et de location de véhicules au Congo (lancement à Brazzaville).

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Lucide React

## Lancer en local

```bash
npm install
npm run dev
```

Le site est disponible sur http://localhost:5173 (ou le port affiché).

## Build de production

```bash
npm run build
npm run preview
```

Les fichiers de production sont générés dans `dist/`.

## Configuration

- Numéro de téléphone / WhatsApp : modifier `src/config.ts` (`KOTACAR_PHONE` et `KOTACAR_PHONE_DISPLAY`).
- Logo officiel : `src/assets/KotaCar-logo.png` (copié dans `public/logo.png`).
- Maquette mobile officielle : `src/assets/KotaCar Car Rental App Mockup.png`, intégrée dans la section application.
- Photos automobiles : URLs Unsplash dans `src/images.ts` à remplacer par les photos officielles si disponibles.

## Déploiement

Le dossier `dist/` peut être déployé sur tout hébergeur statique (Vercel, Netlify, Cloudflare Pages, GitHub Pages). Pour les SPA avec React Router, configurer le fallback vers `index.html`.

## Mentions

Les pages Mentions légales et Politique de confidentialité sont des emplacements réservés à compléter avant le lancement.
