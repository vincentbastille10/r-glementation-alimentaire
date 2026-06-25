# Réglementation Alimentaire

L'application 'Réglementation Alimentaire' fournit aux restaurateurs et producteurs alimentaires un accès instantané aux dernières réglementations alimentaires, facilitant ainsi la conformité et réduisant le risque de sanctions. Elle offre une base de données classée, des notifications de mises à jour et un moteur de recherche performant.

Landing page premium (template `premium_corporate`) — Next.js 15 · TypeScript · Tailwind.

## Contenu dynamique (JSON-driven)

Tout le contenu métier vit dans `generated/` — jamais en dur dans le React :

- `generated/content.generated.json` — textes (hero, features, pricing, FAQ…)
- `generated/images.generated.json` — chemins + prompts d'images
- `generated/seo.generated.json` — métadonnées SEO
- `generated/app.meta.json` — nom, slug, lien de paiement

Les composants lisent ces données via `lib/content.ts`.

## Design lock

Après validation utilisateur, `generated/build.lock.json` gèle l'UI (`app/`,
`components/`, `styles/`, config). Seuls `generated/*.json` et `public/generated/`
restent modifiables — aucun LLM ne peut réécrire le design validé.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```
