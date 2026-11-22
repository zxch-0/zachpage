# Zach — site personnel personnalisable

Site vitrine / portfolio **ultra moderne** (animations de curseur, aurores, verre dépoli,
révélations au scroll, onglets animés) avec un **Studio d'administration** intégré :
images dans les blocs, onglets illimités, couleurs, polices, curseur… le tout réservé
au propriétaire via **Discord OAuth**.

Déployable en un clic sur **Render** avec la Blueprint fournie (`render.yaml`).

---

## 1. Déploiement sur Render

1. Pousse ce dépôt sur GitHub.
2. Sur [Render](https://dashboard.render.com) → **New** → **Blueprint** → choisis le dépôt.
3. Render lit `render.yaml` et crée :
   - un service web Node (`zachpage`)
   - une base **PostgreSQL** (`zachpage-db`) reliée automatiquement (`DATABASE_URL`)
4. Renseigne les variables demandées (`sync: false`) :

| Variable | Rôle |
| --- | --- |
| `DISCORD_CLIENT_ID` | ID de l'application Discord |
| `DISCORD_CLIENT_SECRET` | Secret de l'application Discord |
| `OWNER_DISCORD_ID` | **Ton** ID Discord (seul compte autorisé) |
| `APP_URL` | (optionnel) `https://ton-site.onrender.com` — déduit automatiquement sinon |

`AUTH_SECRET` est généré automatiquement par la Blueprint.

### Côté Discord (2 minutes)

1. [discord.com/developers/applications](https://discord.com/developers/applications) → **New Application**.
2. Onglet **OAuth2** → copie **Client ID** et **Client Secret**.
3. Dans **Redirects**, ajoute exactement :
   ```
   https://TON-SITE.onrender.com/api/auth/discord/callback
   ```
   (et `http://localhost:3000/api/auth/discord/callback` pour le local)
4. Ton ID Discord : profil → clic droit → **Copier l'identifiant**
   (active le *Mode développeur* dans les paramètres Discord si l'option est absente).

### Base de données

Les tables sont créées **automatiquement** au premier accès (aucune migration à lancer).
Le stockage des images se fait dans PostgreSQL (table `Upload`) : aucune configuration
de disque ou de S3 nécessaire.

---

## 2. Utilisation du Studio

Le site est public. Le bouton **Connexion** (en haut à droite) lance Discord OAuth.

- Si l'ID Discord correspond à `OWNER_DISCORD_ID` → accès au **Studio** (`/admin`) et le bouton
  d'édition apparaît sur le site.
- Sinon → retour à la page publique : les onglets d'édition restent invisibles et l'API
  refuse toute écriture (**403**).

Dans le Studio :

| Onglet | Contenu |
| --- | --- |
| **Identité** | palettes express, couleurs (accent, fond, surfaces, textes), police, style de curseur, aurores, grain, arrondis, angle du dégradé |
| **Accueil & menu** | logo, liens du menu, badge, titres, portrait, boutons, chiffres clés, SEO, pied de page |
| **Onglets & blocs** | création/suppression/réordonnancement d'onglets, type de contenu (blocs, galerie, texte, parcours, liens), blocs avec **image** (upload ou URL), texte, lien, colonnes |

Un **aperçu en direct** est affiché à droite. `Ctrl/⌘ + S` enregistre.
Les images sont envoyées par glisser-déposer, jusqu'à 8 Mo (PNG, JPG, WEBP, GIF, SVG, AVIF).

---

## 3. Développement local

```bash
cp .env.example .env      # puis remplis les valeurs
npm install
docker compose up -d      # PostgreSQL local (ou une base Render)
npm run dev               # http://localhost:3000
```

Sans `DATABASE_URL`, le site s'affiche avec le contenu par défaut (l'enregistrement
et les uploads sont alors indisponibles).

---

## 4. Architecture

```
src/app/
  layout.js              polices + variables CSS du thème (zéro flash)
  page.js                page publique
  login/                 page de connexion Discord
  admin/                 Studio (protégé, redirect si non-propriétaire)
  api/content            GET contenu public / PUT réservé au propriétaire
  api/uploads[/id]       images en base (POST réservé / GET public)
  api/auth/discord       OAuth2 Discord (state signé, cookie httpOnly)
  api/auth/logout        déconnexion
  api/health             health check Render
components/              curseur, révélations, héros, onglets, galerie, Studio
src/lib/content.js       modèle de contenu + sanitisation stricte (XSS)
src/lib/auth.js          sessions HMAC signées, vérification d'identité
src/lib/db.js            accès PostgreSQL (driver `pg`, sans binaire natif)
```

### Sécurité

- Session = cookie `httpOnly`, `SameSite=Lax`, signé HMAC-SHA256 (`AUTH_SECRET`), 30 jours.
- Le propriétaire est vérifié **côté serveur** à chaque écriture (jamais côté client).
- `state` OAuth aléatoire + cookie court pour éviter le CSRF.
- Toutes les données entrantes sont **sanitisées** (`sanitizeContent`) : couleurs hexadécimales,
  URLs limitées à `http(s)`, `mailto`, `tel`, `#ancre` ou chemins locaux, longueurs bornées.
- Uploads limités en type et en taille, servis avec `X-Content-Type-Options: nosniff`.

### Accessibilité & performance

- `prefers-reduced-motion` respecté (animations et curseur désactivés).
- Curseur custom uniquement sur pointeur fin (jamais sur mobile).
- Zéro dépendance UI : CSS + React, ~100 kB de JS au premier chargement.
- Fallback automatique sur le contenu par défaut si la base est indisponible.
