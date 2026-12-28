# Portfolio d’organisation humanitaire — Gonaïves, Haïti

Site web portfolio sobre, responsive, accessible et vérifiable, conçu pour présenter les actions concrètes d’une organisation humanitaire basée à **Gonaïves, Haïti** auprès des personnes dans le besoin et des personnes victimes de catastrophes naturelles.

## Principes de transparence

- Aucune donnée manquante n’est inventée : nom de l’organisation, e-mail, logo, photos, chiffres, témoignages, partenaires et réalisations restent explicitement marqués « À compléter » ou masqués tant qu’ils ne sont pas confirmés.
- Seules les informations transmises et confirmées sont affichées publiquement (**Marius Gueston, coordonnateur**, **Gonaïves, Haïti**, **(+509) 44216499 / 4165232**).
- Le second numéro (`4165232`) est affiché tel que fourni sans lien `tel:` actif jusqu’à confirmation du format haïtien complet à 8 chiffres.
- Aucun faux formulaire d’envoi de message, aucun bouton de don et aucun compteur fictif n’est présent.

## Installation et lancement en local

Prérequis : Node.js 18+ et npm.

```bash
npm install
npm run dev
```

Pour vérifier les types TypeScript et compiler la version de production :

```bash
npm run lint
npm run build
```

Le build de production est généré dans le dossier `dist/`.

## Mettre à jour les contenus du site

Toutes les données sont centralisées et typées dans le dossier `src/data/` :

1. **Informations de l’organisation, logo et réseaux sociaux** : `src/data/organization.ts`
   - Renseignez `name`, `acronym`, `email`, `foundedYear`, `legalStatus`, `approachDetails`, `streetAddress`, `hours`.
   - Pour le **logo** : déposez votre fichier dans `public/assets/logo.svg` (ou `.png`), puis renseignez :
     ```ts
     logo: {
       src: '/assets/logo.svg',
       alt: 'Logo officiel de [Nom]',
       authorized: true,
     }
     ```
   - Pour les **réseaux sociaux** : ajoutez uniquement les liens officiels vérifiés avec `verified: true`.

2. **Ajouter une réalisation réelle** : `src/data/actions.ts`
   - Ajoutez un objet dans `publishedActions` avec `status: 'publiee'`.
   - Déposez vos photos autorisées dans `public/assets/actions/` et renseignez `authorized: true` avec un texte alternatif (`alt`) descriptif.
   - Les filtres par catégorie s’affichent automatiquement dès qu’au moins deux catégories distinctes sont présentes dans `publishedActions`.
   - Les gabarits `templateExampleActions` ne sont jamais affichés comme de vraies réalisations.

3. **Sections facultatives (Équipe, Partenaires, Actualités)** : `src/data/optionalSections.ts`
   - Ces sections restent automatiquement masquées tant qu’elles sont vides.
   - Ajoutez uniquement des entrées confirmées avec `publicationAuthorized: true`.

4. **Métadonnées SEO de base** : `index.html` et `src/utils/seo.ts`
   - Mettez à jour le nom officiel dans `index.html` (balises `<title>`, `og:title`, `JSON-LD`) une fois le nom de l’organisation confirmé.

## Activer un véritable formulaire de contact

Le site n’inclut actuellement aucun envoi fictif. Pour activer un formulaire fonctionnel une fois l’adresse e-mail officielle confirmée :

### Option A — Endpoint serveur Express (`/api/contact`)
1. Créez un serveur `server.ts` (ou une fonction serverless) exposant `POST /api/contact`.
2. Stockez les identifiants privés (ex. clé API Resend/Brevo ou SMTP) uniquement dans les variables d’environnement serveur (jamais dans le code client).
3. Ajoutez :
   - validation stricte des champs (`nom`, `contact`, `message`) ;
   - un champ piège invisible anti-robot (*honeypot*) ;
   - une limitation du nombre de soumissions par adresse IP (*rate limiting*) ;
   - un message d’erreur clair si l’envoi échoue.

### Option B — Service tiers de formulaire (sans backend)
- Connectez le formulaire à un service tel que **Formspree** configuré sur l’adresse e-mail officielle de l’organisation.

## Déploiement

Le projet génère une application statique moderne (`dist/`). Il peut être déployé sur :
- **Cloudflare Pages**, **Netlify** ou **Vercel** : commande de build `npm run build`, dossier de sortie `dist`. Configurez la redirection SPA (`/* -> /index.html` avec code `200`) afin que les URL directes (`/a-propos`, `/actions`, `/actions/...`, `/contact`) fonctionnent au rechargement.
- **Google AI Studio / Cloud Run** : compatible directement avec la configuration Vite existante.
