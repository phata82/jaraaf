# JARAAF — Les parfums de la mémoire
## Phase 1 · Analyse et conception

> Document de travail soumis à validation. Il s'appuie exclusivement sur le cahier des charges officiel (6 pages), le logo et les quatre visuels GOWE fournis. Toute information absente de ces documents est signalée **[À fournir]** et n'a pas été inventée.

Livrables de cette phase :

| Livrable | Emplacement |
|---|---|
| Ce dossier (analyse, fonctionnalités, architecture, arborescence, direction artistique) | `docs/PHASE-1-CONCEPTION.md` |
| Maquette haute fidélité de la page d'accueil, desktop + mobile (responsive) | `maquette/index.html` |
| Déclinaisons du logo détourées (or champagne / noir) | `maquette/assets/img/` |

---

## 1. Synthèse du cahier des charges

**La maison.** JARAAF est une maison de parfum de niche en cours de développement, positionnée sur le luxe contemporain. Son ambition : faire émerger une identité olfactive africaine contemporaine dans la parfumerie de luxe, à partir d'une histoire personnelle, culturelle et familiale — souvenirs d'enfance, transmission, senteurs d'encens ayant marqué l'histoire du fondateur. Contrainte d'image explicite : **élégante, singulière, internationale, sans représentation folklorique de l'Afrique.**

**Signatures.** « JARAAF – Les parfums de la mémoire. » · « GOWE : une mémoire que l'on porte. »

**Marché.** France au lancement, puis international, notamment le Sénégal — dont l'ouverture est **conditionnée** à la vérification des formalités d'importation, de distribution et des obligations réglementaires sur les parfums.

**Ce que le site doit être.** Vitrine officielle d'abord, principale plateforme commerciale ensuite. « Pas une simple boutique en ligne » : raconter, émouvoir, créer une relation durable.

**Points structurants pour la conception :**

1. **Propriété** (§9 et page 6) — domaine, hébergement, comptes de paiement, code source, accès admin au nom de JARAAF ; aucun contrôle exclusif du prestataire. → oriente vers une stack **open source, auto-hébergeable, sans verrou propriétaire**.
2. **Autonomie** — « interface d'administration simple », « gestion autonome des produits ». → back-office pensé pour un non-technicien.
3. **Évolutivité** (§11) — nouvelles créations, éditions limitées, coffrets, accessoires, nouvelles catégories, espaces par marché. → modèle produit générique (variantes, catégories, collections), multi-régions.
4. **International** (§6) — FR/EN, EUR puis autres devises, taxes par destination, paiements adaptés au Sénégal.
5. **Conformité** (§7) — RGPD, cookies, CGV, rétractation, informations réglementaires cosmétiques.
6. **Données GOWE incomplètes** — famille et notes « après validation de la formule définitive ». La maquette réserve leur place sans les remplir.

---

## 2. Inventaire des fonctionnalités

Légende source : **CDC** = cahier des charges · **Brief** = votre message de cadrage. Toutes sont retenues ; aucune n'est supprimée.

### 2.1 Front-office (pages publiques)

| Page | Contenu | Source |
|---|---|---|
| Accueil | Visuel principal, présentation de JARAAF, signature, mise en avant de GOWE, accès direct boutique | CDC §4 |
| La Maison | Histoire, vision du fondateur, inspiration africaine contemporaine, valeurs et philosophie | CDC §4 |
| Nos créations | GOWE : description olfactive, famille & notes (après validation), concentration, contenance, conseils d'utilisation, photos flacon & packaging | CDC §4 |
| Boutique | Catalogue, filtres, fiches détaillées, prix TTC, stock, panier | CDC §4 + Brief |
| Journal / Univers | Histoires & inspirations, coulisses de la création, patrimoine olfactif africain, actualités | CDC §4 |
| Espace professionnel | Distributeurs, parfumeries, concept stores, partenaires ; formulaire de collaboration | CDC §4 |
| Contact | Formulaire, service client, demandes pro, distribution & partenariats | CDC §4 |
| Espace client | Compte, commandes, adresses, historique | Brief |
| Pages légales | Mentions légales, CGV, confidentialité, cookies, rétractation & garanties | CDC §7 |

### 2.2 E-commerce

| Fonction | Détail | Source |
|---|---|---|
| Catalogue dynamique | Produits, variantes (contenances), collections, catégories évolutives (coffrets, éditions limitées, accessoires) | CDC §4, §11 |
| Fiches produits | Photos, description, informations réglementaires cosmétiques, prix TTC | CDC §4, §7 |
| Stocks | Quantités, seuils d'alerte, rupture, réservation au paiement | CDC §4, §5 |
| Panier | Persistant, invité ou connecté | CDC §4 |
| Codes promotionnels | %, montant fixe, livraison offerte, dates, quotas | CDC §4 |
| Tunnel de commande | Adresse → livraison → paiement → confirmation, compte invité possible | Brief |
| Paiement sécurisé | Carte bancaire ; **mode test exclusivement** tant que les comptes ne sont pas configurés | CDC §5 + Brief |
| Paiements internationaux / Sénégal | Architecture à fournisseurs interchangeables (Wave, Orange Money… via agrégateur) | CDC §5, §6 |
| Livraisons | Zones, tarifs, transporteurs, international, suivi | CDC §5, §6 |
| Taxes | TVA FR, règles par destination | CDC §6 |
| Factures & confirmations | Génération PDF, e-mails transactionnels | CDC §5 |
| Notifications de commande | Client (confirmation, expédition) + administrateur (nouvelle commande, stock bas) | Brief |
| Historique & clients | Historique d'achats, fiche client, segmentation | Brief |
| Multilingue / multidevise | FR + EN ; EUR au lancement ; devises ajoutables | CDC §6 |

### 2.3 Back-office

| Module | Source |
|---|---|
| Produits & photographies | CDC §5 + Brief |
| Prix & stocks | CDC §5 + Brief |
| Commandes (statuts, remboursements, factures, expéditions) | CDC §4, §5 |
| Clients | Brief |
| Codes promotionnels | CDC §4 |
| Articles du Journal & actualités | Brief |
| Contenus des pages (textes, images, blocs éditoriaux, FR/EN) | Brief |
| Demandes de partenariat & contact | CDC §4 + Brief |
| Statistiques commerciales (ventes, conversions, fiches vues, provenance) | CDC §8 |
| Utilisateurs & rôles | Brief §7 |

### 2.4 Transverses

Responsive (desktop / tablette / mobile) · SEO (mots-clés §8) · statistiques · réseaux sociaux · bandeau cookies · sauvegardes régulières · protection contre les attaques · accessibilité · performance.

---

## 3. Informations manquantes — à fournir par JARAAF

Je ne les ai pas inventées. Dans la maquette, elles apparaissent comme **« À confirmer »** et sont surlignées en mode annotations.

| # | Information | Utilisée par |
|---|---|---|
| 1 | **GOWE** : famille olfactive, notes, concentration (EDP, extrait…), contenance(s), prix TTC, conseils d'utilisation | Nos créations, Boutique |
| 2 | Liste INCI, allergènes, numéro de lot, personne responsable (règlement cosmétique UE) | Fiche produit, conformité |
| 3 | Signification de « Jaraaf » et de « Gowe », si la maison souhaite la raconter | La Maison, Nos créations |
| 4 | Texte d'histoire et vision du fondateur ; nom, portrait et accord pour leur publication | La Maison |
| 5 | **Photographies haute définition** : les visuels fournis font 765 × 508 px ; il faut ≥ 2 560 px de large pour une bannière plein écran nette (écrans Retina) | Tout le site |
| 6 | **Logo vectoriel** (SVG / AI / PDF). Le PNG fourni (1 440 px) a été détouré pour la maquette, mais un vecteur est nécessaire en production | Tout le site |
| 7 | Typographies de marque éventuelles (le mot-symbole « Jaraaf » du logo utilise une police à identifier) | Charte |
| 8 | Raison sociale, forme juridique, SIREN, adresse, n° TVA, directeur de publication, hébergeur | Mentions légales |
| 9 | CGV, politique de confidentialité, politique de retour (validées par un juriste, cf. CDC §7) | Pages légales |
| 10 | Zones de livraison, transporteurs, délais, tarifs, emballage | Livraison |
| 11 | Stock initial et seuils d'alerte | Stocks |
| 12 | Nom de domaine choisi ; comptes réseaux sociaux | Technique, footer |
| 13 | Adresse e-mail et téléphone du service client ; horaires | Contact |
| 14 | Compte Stripe (ou autre PSP) **au nom de JARAAF** ; plus tard, prestataire Sénégal | Paiement |
| 15 | Conditions professionnelles (tarifs revendeurs, minimums de commande) si elles doivent être affichées | Espace pro |

---

## 4. Architecture technique recommandée

### 4.1 Choix et justification

| Brique | Recommandation | Pourquoi |
|---|---|---|
| **Front-office** | **Next.js 15 (React, TypeScript)**, rendu serveur + génération statique, i18n `next-intl` | Rendu serveur = SEO et vitesse ; pages éditoriales servies statiquement et revalidées à la publication ; écosystème mature ; animations fines possibles sans alourdir |
| **Moteur e-commerce** | **Medusa v2** (open source, Node.js) | Gratuit, auto-hébergeable, **propriété totale** (CDC §9). Natif : multi-régions, multi-devises, taxes par région, stocks multi-entrepôts, promotions, retours, clients. Fournisseurs de paiement interchangeables → ajout Sénégal sans refonte (CDC §6, §11). Back-office commerce inclus, extensible |
| **Gestion de contenu (CMS)** | **Payload CMS 3** (open source, s'intègre à Next.js) | Édition visuelle des pages, du Journal, des textes FR/EN, des médias ; brouillons, aperçu, planification ; formulaires (contact, partenariat) stockés et consultables |
| **Base de données** | **PostgreSQL** managé (hébergement UE) | Une base par service (commerce / contenu), sauvegardes automatiques + restauration à un instant donné |
| **Cache & files d'attente** | **Redis** | Sessions, événements Medusa (e-mails, stock bas), tâches planifiées |
| **Paiement** | **Stripe** en **mode test** jusqu'à activation du compte JARAAF ; puis agrégateur local pour le Sénégal (ex. PayDunya / CinetPay pour Wave et Orange Money), à choisir après étude réglementaire | Paiement hébergé par Stripe : aucune donnée bancaire ne transite par nos serveurs (PCI-DSS SAQ A). 3-D Secure, Apple Pay / Google Pay, devises multiples |
| **Fichiers & images** | Stockage objet S3 compatible en UE (Scaleway Object Storage ou Cloudflare R2) + optimisation d'images (AVIF/WebP, tailles responsives) | Séparé des serveurs applicatifs ; versionnage ; coût faible |
| **E-mails transactionnels** | Brevo (société française) ou Resend | Confirmation, expédition, réinitialisation de mot de passe, notifications admin |
| **Statistiques** | Matomo ou Plausible (respectueux RGPD) + Google Search Console ; GA4 seulement si nécessaire, après consentement | CDC §8 : trafic, fiches vues, conversions, ventes, provenance |
| **Hébergement** | Front : Vercel ou Scaleway · API + CMS : Scaleway / Render (conteneurs Docker) · DNS & pare-feu applicatif : Cloudflare | Données en UE, mise à l'échelle, déploiements reproductibles |

**Alternative envisagée et écartée :** Shopify (headless ou thème). Plus rapide à lancer, mais abonnement + commissions, dépendance à la plateforme et intégration incertaine des paiements sénégalais — moins aligné sur l'exigence de propriété et d'évolutivité. Je reste ouvert à la reconsidérer si le budget ou le délai l'imposent.

### 4.2 Séparation des responsabilités

```
                         ┌───────────────────────────────┐
  Clients  ──HTTPS──▶    │  Cloudflare (DNS, WAF, CDN)   │
                         └──────────────┬────────────────┘
                 ┌──────────────────────┼─────────────────────────┐
                 ▼                      ▼                         ▼
     ┌─────────────────────┐ ┌─────────────────────┐ ┌──────────────────────┐
     │ FRONT-OFFICE        │ │ BACK-OFFICE         │ │ BACK-OFFICE          │
     │ Next.js · jaraaf.*  │ │ Commerce (Medusa    │ │ Contenus (Payload)   │
     │ FR / EN · SSR / ISR │ │ Admin) admin.*      │ │ cms.*                │
     └─────┬─────────┬─────┘ └─────────┬───────────┘ └──────────┬───────────┘
           │ API     │ API             │                        │
           ▼         ▼                 ▼                        ▼
   ┌───────────────────┐       ┌──────────────────┐     ┌────────────────┐
   │ API Commerce      │◀─────▶│ PostgreSQL       │     │ PostgreSQL     │
   │ Medusa v2         │       │ (commerce)       │     │ (contenus)     │
   └──┬──────┬──────┬──┘       └──────────────────┘     └────────────────┘
      │      │      │
      ▼      ▼      ▼
  ┌──────┐┌──────┐┌──────────────┐      ┌──────────────────────────────┐
  │Redis ││E-mail││ Paiements    │      │ Stockage fichiers S3 (UE)    │
  │      ││Brevo ││ Stripe (test)│      │ photos, médias, factures PDF │
  └──────┘└──────┘│ + Sénégal ⏳ │      └──────────────────────────────┘
                  └──────────────┘
```

### 4.3 Sécurité

| Sujet | Mesure |
|---|---|
| Authentification | Mots de passe hachés (scrypt/argon2), sessions sécurisées (`HttpOnly`, `Secure`, `SameSite`), **double authentification obligatoire pour l'administration**, réinitialisation par lien à usage unique |
| Rôles | Propriétaire (accès total, CDC §9) · Administrateur · Gestion catalogue & stocks · Préparation commandes · Rédaction contenus · Service client. Principe du moindre privilège |
| Données | Chiffrement en transit (TLS) et au repos (base, stockage), hébergement UE, minimisation, registre des traitements, droit d'accès / suppression, consentement cookies granulaire |
| Formulaires | Validation côté serveur (schémas `zod`), anti-spam Cloudflare Turnstile, limitation de débit |
| Attaques courantes | Requêtes paramétrées (injection SQL), échappement et Content-Security-Policy (XSS), jetons CSRF, en-têtes HSTS / X-Frame-Options, pare-feu applicatif, verrouillage après échecs de connexion, webhooks de paiement à signature vérifiée |
| Paiement | Aucune donnée de carte stockée ; montants recalculés côté serveur ; mode test tant que le compte n'est pas validé |
| Secrets & clés API | Jamais dans le code ; coffre de la plateforme d'hébergement ; clés distinctes test / production ; rotation ; accès journalisé |
| Sauvegardes | Base : quotidienne + restauration à l'instant (7–30 jours) ; fichiers : versionnage ; test de restauration trimestriel documenté |
| Supervision | Journalisation des actions admin, alertes d'erreurs (Sentry), surveillance de disponibilité |
| Propriété | Tous les comptes (domaine, hébergeur, Stripe, Cloudflare, e-mail, dépôt Git) ouverts **au nom de JARAAF**, le prestataire y étant invité avec des droits révocables |

### 4.4 Qualité

- **Performance** : objectif Lighthouse ≥ 90 mobile ; images AVIF/WebP responsives ; polices auto-hébergées.
- **Accessibilité** : WCAG 2.2 AA — contrastes vérifiés (or sur noir ≈ 8,5:1 ; bronze sur ivoire ≈ 5:1), navigation clavier, `prefers-reduced-motion` respecté.
- **SEO** : URL localisées (`/fr/…`, `/en/…`), balises hreflang, données structurées (`Organization`, `Product`, `Article`, `BreadcrumbList`), sitemap, méta éditables dans le back-office, ciblage des expressions du CDC §8.

---

## 5. Arborescence

```
jaraaf.[domaine]   (FR par défaut · /en pour l'anglais)
│
├── Accueil
├── La Maison
│   ├── Histoire
│   ├── Vision du fondateur
│   ├── Inspiration africaine contemporaine
│   └── Valeurs & philosophie de création
├── Nos créations
│   └── GOWE  (récit, description olfactive, famille & notes*, concentration*, contenance*, usage, flacon & coffret)
├── Boutique
│   ├── Catalogue (filtres : collection, famille olfactive, contenance, prix, disponibilité)
│   ├── Fiche produit
│   ├── Panier
│   └── Commande : informations → livraison → paiement → confirmation
├── Journal
│   ├── Histoires & inspirations
│   ├── Coulisses de la création
│   ├── Patrimoine olfactif africain
│   ├── Actualités de la maison
│   └── Article
├── Espace professionnel
│   ├── Distributeurs, parfumeries, concept stores, partenaires
│   └── Demande de collaboration (formulaire)
├── Contact
│   ├── Formulaire (motifs : client, commande, presse, professionnel)
│   └── Service client (FAQ, livraison, retours)
├── Espace client
│   ├── Connexion / création de compte / mot de passe oublié
│   ├── Tableau de bord
│   ├── Commandes & suivi · factures
│   ├── Adresses
│   └── Informations personnelles & préférences (newsletter, suppression du compte)
└── Informations légales
    ├── Mentions légales · CGV · Confidentialité · Cookies
    └── Livraison & retours · Rétractation & garanties

Back-office (sous-domaines séparés, 2FA)
├── Commerce  : tableau de bord ventes · commandes · produits & photos · prix · stocks
│               · clients · codes promo · livraisons & zones · taxes · régions & devises
└── Contenus  : pages · Journal · médias · navigation · textes FR/EN · SEO
                · demandes contact & partenariat · utilisateurs & rôles
```

\* affiché après validation de la formule définitive (CDC §4).

---

## 6. Direction artistique

### 6.1 Concept : « La chambre noire de la mémoire »

Un souvenir surgit d'abord dans l'ombre, puis se précise dans la lumière. Le site suit ce mouvement : il s'ouvre dans un **noir profond chaud** — celui des visuels GOWE, où l'or du bouchon et la fumée d'encens accrochent la lumière — puis alterne avec des respirations **ivoire et sable**, comme la lumière du visuel éditorial. Chaque section est un « chapitre » numéroté, à la manière d'un livre de famille.

Pas de folklore (CDC §1) : l'Afrique contemporaine apparaît par l'**architecture** (arches, pierre, lumière rasante), la **matière** (bois, terre, encens) et une **géométrie** reprise des bas-reliefs triangulaires présents sur le coffret et les visuels, utilisée à très faible intensité.

### 6.2 Palette

| Nom | Hex | Usage |
|---|---|---|
| Noir profond | `#0E0C0A` | Fond principal, sections immersives |
| Noir fumé | `#1A1612` | Surfaces, cartes sur fond noir |
| Or champagne | `#C6A76E` | Logo, titres d'accent, liens, filets |
| Or clair | `#E3CDA0` | Survols, reflets |
| Bronze subtil | `#7A5A36` | Texte d'accent sur fond clair (contraste AA) |
| Ivoire | `#F4EEE3` | Texte sur noir, fonds éditoriaux |
| Beige sable | `#E4D6C0` | Fonds secondaires, séparateurs |

Règle : **l'or reste rare** (< 5 % de la surface). Jamais d'or en aplat de bouton plein sur grande surface ; boutons filaires ou ivoire.

### 6.3 Typographie

- **Titres** : *Cormorant Garamond* (Light / Regular, italique) — empattements fins et contrastés, registre de la parfumerie de tradition.
- **Texte & navigation** : *Jost* (300–500), géométrique, héritier du Futura — l'« architectural » du brief.
- Petites capitales espacées (tracking 0,24–0,32 em) pour étiquettes et navigation, à l'image de l'étiquette « GOWE » du flacon.
- Le mot-symbole « Jaraaf » du logo n'est **jamais** recomposé dans une autre police : il est utilisé tel que fourni.

### 6.4 Logo

Le logo fourni (emblème + mot-symbole) est utilisé **sans aucune modification de forme**, uniquement détouré et décliné en **or champagne** (sur noir) et **noir** (sur ivoire), comme sur le coffret et la bannière fournis. En-tête : emblème seul ou logo complet selon la place disponible ; zone de protection = hauteur du carré central de l'emblème.

### 6.5 Grille, motifs, mouvement

- Grille 12 colonnes, marges larges (jusqu'à 8 vw), beaucoup de vide : le produit respire.
- Filets or de 1 px, arches (rappel des arches des visuels) pour les cadres d'image.
- Motif géométrique triangulaire en SVG, opacité 3–6 %, uniquement en arrière-plan de 2–3 sections.
- Animations : apparitions lentes (900 ms, courbe douce), zoom très lent sur la bannière, voile de fumée discret, filets qui se tracent. Toutes désactivées si l'utilisateur a demandé moins de mouvement.
- Photographie : lumière rasante, clair-obscur, grain léger ; jamais de détourage sur fond blanc pur.

---

## 7. Maquette de la page d'accueil

Ouvrir `maquette/index.html` dans un navigateur (redimensionner la fenêtre pour la version mobile). Le bouton **« Annotations »** en bas à gauche surligne les contenus à confirmer.

| # | Section | Intention |
|---|---|---|
| 0 | En-tête | Transparent sur la bannière, se densifie au défilement. Navigation, FR/EN, compte, panier. Menu plein écran sur mobile |
| 1 | Bannière immersive | Visuel « bannière accueil », logo or, signature « Les parfums de la mémoire », accès GOWE et boutique |
| 2 | Manifeste | La promesse de la maison en une phrase, tirée du CDC |
| 3 | Chapitre I — La Maison | Souvenirs d'enfance, transmission, encens (CDC §1) + visuel univers olfactif |
| 4 | Chapitre II — GOWE | « Une mémoire que l'on porte » ; fiche synthétique avec les champs à confirmer ; visuel flacon & coffret |
| 5 | Interlude éditorial | Visuel éditorial plein cadre : « une Afrique contemporaine » |
| 6 | Chapitre III — La Boutique | Accès direct boutique, carte produit GOWE, engagements de service |
| 7 | Chapitre IV — Journal | Les quatre rubriques du CDC, présentées « à paraître » (aucun faux article) |
| 8 | Espace professionnel | Appel aux distributeurs, parfumeries, concept stores |
| 9 | Lettre de la maison | Inscription newsletter avec consentement explicite (relation durable, CDC §12) |
| 10 | Pied de page | Navigation, légal, langue/devise (France · EUR), réseaux sociaux |
| — | Bandeau cookies | « Refuser » aussi visible qu'« Accepter » (RGPD) |

### 7.1 Mise à jour : alignement sur le prototype Figma « JARAF »

La page d'accueil reprend désormais la structure du prototype (écran « Accueil — FR ») tout en gardant le fond sombre et les photos actuels : bandeau d'annonce, en-tête (Espace pro, Contact, FR/EN, recherche, compte, panier), bannière, manifeste, bloc produit GOWE (notes tête / cœur / fond, prix, ajout au panier), « Entrer dans la Maison » (3 cartes), « Récits de la Maison », bande d'engagements, lettre de la Maison et pied de page à 4 colonnes. La fenêtre de recherche du prototype est également intégrée.

Les données du prototype marquées « fictives » (prix 210 € / 145 €, notes olfactives, livraison offerte dès 150 €, échantillon offert, moyens de paiement, articles du Journal) **ne sont pas publiées** : elles restent « À confirmer » et sont citées dans les annotations, en attente de validation par JARAAF.

Ce que la maquette **ne fait pas** volontairement : aucun formulaire n'envoie de données, aucun paiement, aucun prix affiché.

---

## 8. Validation demandée

1. **Direction artistique** — palette, typographies, ton « chambre noire / lumière ».
2. **Page d'accueil** — ordre et contenu des sections.
3. **Architecture technique** — Medusa + Payload + Next.js, ou préférence pour une solution hébergée type Shopify.
4. **Informations manquantes** (§3), en priorité : données GOWE, photos HD, logo vectoriel.

Après votre validation, Phase 2 : développement de toutes les pages publiques (FR/EN) sur cette base.
