# SŌMA : refonte du comparateur 2EP

Cette application web aide les gérants de studios de Pilates et de yoga sur deux points :
- choisir un logiciel de gestion ;
- ouvrir leurs premiers cours à la réservation, étape par étape.

Elle prolonge la phase 1 de la feuille de route 2EP (comparateur) et préfigure la phase 2 (prise en main autonome).

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # export statique dans out/ (chemins relatifs)
npx serve out    # tester l'export
```

`out/` peut être hébergé tel quel, dans n'importe quel dossier (GitHub Pages, Netlify, etc.). Le coût reste de 0 €.

## Pile technique

- Next.js 15 (App Router, `output: 'export'`), React 19, TypeScript
- Tailwind CSS 4, avec les couleurs SŌMA déclarées dans `app/globals.css` (`@theme`)
- Framer Motion : apparitions, transitions de pages, tiroirs, puces de filtres
- React Three Fiber et Drei : studio 3D, chargé à la demande (`next/dynamic`)
- Lucide (traits fins), Instrument Serif et Manrope (via `@fontsource`, sans appel à Google)

GSAP, prévu dans le brief, n'est pas utilisé : Framer Motion couvre toutes les animations demandées, et un seul moteur d'animation allège le site.

## Organisation

| Dossier | Contenu |
|---|---|
| `lib/data.ts` | Catalogue : 7 offres, 5 logiciels, sourcées et datées. **C'est le fichier à enrichir.** |
| `lib/engine.ts` | Évaluation et classement expliqué (mêmes règles que le prototype de la phase 1) |
| `lib/guides.ts` | Contenu des 6 étapes du parcours, stades du studio, phrases du jour |
| `lib/store.tsx` | État partagé, enregistré dans le navigateur (localStorage) ; navigation par ancres |
| `components/views/` | Accueil, Explorer, Comparer, Quiz, Studio (tableau de bord), Guides |
| `components/Studio3D.tsx` | Studio isométrique 3D (5 stades, objets cliquables) |
| `components/Studio2D.tsx` | Version 2D illustrée (sans WebGL, ou au choix) |
| `components/Chrome.tsx` | Navigation, pied de page, pause respiration, célébration |
| `components/illus/` | Logo et illustrations SVG, en attendant les photographies |

## Règles de données (feuille de route)

- Un tarif sur devis reste **inconnu** : il n'est jamais estimé.
- Un critère non vérifié vaut `inconnu` et s'affiche « Non vérifié » (cercle pointillé). Il se distingue de `non` (« Non proposé ») et de `option` (« Forfait supérieur »).
- Chaque offre a ses sources et sa date de vérification.
- L'assistance et la facilité de mise en place sont marquées « non évaluées » : elles seront mesurées pendant les tests utilisateurs.
- Les logos officiels ne sont pas reproduits : des monogrammes les remplacent.

## Remplacer les illustrations par des photos

Les illustrations sont des composants de `components/illus/Scenes.tsx` (`SceneStudio`, `SceneDetail`, `SceneAccueil`, `IllusPratique`).

1. Placez les photos dans `public/photos/`.
2. Remplacez chaque composant par une balise `<img src="photos/xxx.jpg" className="w-full h-full object-cover" alt="…">` dans le même conteneur.

La mise en page ne change pas.

## Ce qui reste à faire

- Vérifier les informations « non vérifiées », en priorité les inscriptions au trimestre.
- Confirmer le tarif Deciplus et passer de 5 à 20 logiciels.
- Remplacer les guides de démonstration par les guides réels des deux logiciels pilotes : version, date de vérification, captures et vidéos.
- Ajouter les comptes utilisateurs. Pour l'instant, tout est enregistré sur l'appareil.
