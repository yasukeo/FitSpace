# Fit Space — Site vitrine

Site de démonstration pour **Fit Space**, salle de personal training / coaching
fonctionnel à **Guich El Oudaya, Témara** (Maroc). Construit autour de
l'identité de marque **existante** (navy + orange + rappel kaki), pas d'une
identité réinventée.

## Stack

- **Next.js 16** (App Router) — _le brief demandait Next 15 ; `create-next-app`
  installe désormais la 16, successeur direct de la 15 (même App Router, React
  19, Tailwind v4). Aucun changement d'API côté projet._
- **TypeScript** strict
- **Tailwind CSS v4** (design system par tokens, voir `globals.css`)
- **shadcn-style + Radix UI** (`Slot`, `Label`) pour des composants accessibles
- **motion** (`motion/react`, ex-Framer Motion) — micro-interactions
- **GSAP + ScrollTrigger** — parallax & compteurs au scroll
- **Lenis** — smooth scroll (branché sur le ticker GSAP)
- **lucide-react** — icônes
- `next/font` — Oswald (display) + Inter (body)
- Déploiement cible : **Vercel**

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
npm start        # sert le build
```

## Design system (dérivé des vrais visuels)

Tokens définis dans [`src/app/globals.css`](src/app/globals.css) (`@theme`) :

| Token             | Valeur    | Usage                                            |
| ----------------- | --------- | ------------------------------------------------ |
| `--color-ink`     | `#080E1A` | Fond principal (façade / fond du logo)           |
| `--color-surface` | `#25304A` | Cartes, sections alternées                       |
| `--color-orange`  | `#FF9000` | Accent signature, CTA, enseigne                  |
| `--color-kaki`    | `#A38E61` | Accent tertiaire (mur intérieur), **parcimonie** |
| `--color-bone`    | `#F4F1EA` | Texte principal (blanc cassé chaud)              |
| `--color-muted`   | `#9AA3B8` | Texte secondaire                                 |

- **Typo display** : Oswald (condensée, athlétique — écho aux capitales de
  l'enseigne) pour titres et chiffres.
- **Typo body** : Inter (lisibilité).
- **Élément signature** : la **ligne cardio (ECG)** du logo
  ([`cardio-line.tsx`](src/components/cardio-line.tsx)) — animée dans le hero
  (« moniteur de séance »), reprise en divider entre sections.
- **Favicon** : version plate/vectorisée du monogramme (haltère + ligne cardio)
  dans [`src/app/icon.svg`](src/app/icon.svg).
- **Textures Higgsfield** (`nano_banana_pro`) dans `public/textures/` —
  complément **discret** à faible opacité, jamais en remplacement des vraies
  photos : ligne ECG derrière la réservation (`cardio-ecg`), motif pulse sur le
  concept (`pulse-pattern`), champ d'énergie chaud rappelant le mur kaki sur la
  section coach (`energy-streaks`).

## Accessibilité & performance

- Focus clavier visible (outline orange), lien d'évitement « Aller au contenu ».
- `prefers-reduced-motion` respecté (CSS global + garde dans chaque composant
  animé + Lenis désactivé).
- Contrastes AA (texte bone/muted/orange sur navy).
- Images optimisées (`next/image`), polices préchargées (`next/font`).
- SEO local : meta + OpenGraph + **OG image générée** (`opengraph-image.tsx`),
  `sitemap.xml`, `robots.txt`, et **JSON-LD `LocalBusiness`** (géo, adresse,
  horaires) dans le `layout`.

---

## ⚠️ Champs à compléter avant mise en ligne

Tout est centralisé dans **[`src/lib/site.ts`](src/lib/site.ts)** (cherchez les
`TODO`) :

- [ ] **Adresse postale exacte** (numéro + rue à Guich El Oudaya)
- [x] **Numéro WhatsApp** — `0661206005` (renseigné)
- [ ] **Nom et bio du coach / fondateur** (`coach.name`, `coach.role`,
      `coach.certifications`) — la bio générique est dans
      [`coach.tsx`](src/components/sections/coach.tsx)
- [ ] **Horaires réels** (`hours`)
- [ ] **Liens réseaux sociaux** (`social.instagram`, etc. — vides = masqués)
- [ ] **Domaine final** (`url`) pour les métadonnées / sitemap / OG
- [ ] **Avis clients** : section volontairement **absente** — à n'ajouter
      qu'avec de **vrais** avis Google (aucun avis inventé).

### Réservation = WhatsApp uniquement

Pas de formulaire ni de backend : la réservation passe entièrement par WhatsApp
(deep links `wa.me` pré-remplis). Dans la section contact, le choix d'objectif
adapte automatiquement le message envoyé. Rien à brancher — il suffit que le
numéro (`whatsapp` dans `site.ts`) soit correct.

## Déploiement Vercel

1. Pousser le repo sur GitHub.
2. Importer le projet sur Vercel (preset Next.js détecté automatiquement).
3. Renseigner `url` dans `site.ts` avec le domaine attribué.
