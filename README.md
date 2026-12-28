# glitch.bio — Your Digital Identity, Amplified

> Une plateforme de bio pages nouvelle génération, inspirée de guns.lol mais en mieux.  
> Design sombre/gaming, effets visuels avancés, musique, customisation totale.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss)
![Cloudflare](https://img.shields.io/badge/Cloudflare-Pages-orange?logo=cloudflare)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)

---

## 🏗️ Architecture

```
glitch.bio/
├── src/
│   ├── app/
│   │   ├── (marketing)/          # Landing page & pages publiques
│   │   ├── (auth)/               # Login & Register
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (dashboard)/          # Dashboard utilisateur
│   │   │   └── dashboard/
│   │   ├── (profile)/            # Profils publics /:username
│   │   │   └── [username]/
│   │   └── api/                  # API routes (à venir)
│   ├── components/
│   │   ├── ui/                   # Composants UI (Button, Card, Input...)
│   │   ├── effects/              # Effets visuels (Particles, Aurora, Stars...)
│   │   ├── layout/               # Navbar, Footer
│   │   └── landing/              # Sections de la landing
│   └── lib/
│       ├── db/                   # Base de données (Cloudflare D1)
│       ├── auth/                 # Authentification
│       ├── utils.ts              # Utilitaires
│       └── constants.ts          # Constantes de l'app
├── public/                       # Assets statiques
├── wrangler.toml                 # Config Cloudflare
└── open-next.config.ts           # OpenNext adapter
```

## 🚀 Stack Technique

| Couche | Technologie |
|--------|-------------|
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS v4, CSS custom properties |
| Animations | Framer Motion, Canvas API |
| Backend | Next.js API Routes (via OpenNext) |
| Base de données | Cloudflare D1 (SQLite edge) |
| Cache/Sessions | Cloudflare KV |
| Stockage fichiers | Cloudflare R2 |
| Déploiement | Cloudflare Pages |

---

## 📦 GUIDE DE DÉPLOIEMENT COMPLET (Cloudflare)

### Étape 0 : Prérequis

Avant de commencer, assure-toi d'avoir :

1. **Un compte Cloudflare** → [Sign up ici](https://dash.cloudflare.com/sign-up)
   - Gratuits, pas de carte bancaire nécessaire
2. **Node.js 18+** installé sur ta machine
   - Vérifie avec `node --version`
   - Si pas installé → [Télécharger Node.js](https://nodejs.org/)
3. **Git** installé
   - Vérifie avec `git --version`
4. **Un repo GitHub** avec ce code poussé dessus

---

### Étape 1 : Installer Wrangler (CLI Cloudflare)

Wrangler est l'outil en ligne de commande de Cloudflare. Il te permet de gérer tout depuis ton terminal.

```bash
# Installer wrangler globalement
npm install -g wrangler

# Se connecter à ton compte Cloudflare
wrangler login
```

Ça va ouvrir une page dans ton navigateur. Clique sur **"Allow"** pour autoriser Wrangler.

Vérifie que c'est connecté :
```bash
wrangler whoami
```

---

### Étape 2 : Installer les dépendances du projet

```bash
cd zachpage
npm install
```

---

### Étape 3 : Tester en local

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.  
Tu devrais voir la landing page de glitch.bio avec les effets visuels.

---

### Étape 4 : Créer les services Cloudflare

#### 4a. Créer la base de données D1

```bash
wrangler d1 create glitch-bio-db
```

Cloudflare va te retourner un `database_id`. **Note-le**, tu en auras besoin.

Ensuite, mets à jour `wrangler.toml` :

```toml
[[d1_databases]]
binding = "DB"
database_name = "glitch-bio-db"
database_id = "COPIE_LE_ID_ICI"
```

Initialise les tables :
```bash
wrangler d1 execute glitch-bio-db --file=./migrations/0001_init.sql
```

#### 4b. Créer le KV Namespace (sessions)

```bash
wrangler kv namespace create "SESSIONS"
```

Copie l'`id` retourné et mets à jour `wrangler.toml` :

```toml
[[kv_namespaces]]
binding = "SESSIONS"
id = "COPIE_L_ID_ICI"
```

#### 4c. Créer le bucket R2 (stockage fichiers)

```bash
wrangler r2 bucket create glitch-bio-storage
```

Mets à jour `wrangler.toml` :

```toml
[[r2_buckets]]
binding = "STORAGE"
bucket_name = "glitch-bio-storage"
```

---

### Étape 5 : Déployer sur Cloudflare Pages

#### Option A : Déploiement automatique via GitHub (RECOMMANDÉ)

1. Va sur [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Clique sur **"Workers & Pages"** dans le menu de gauche
3. Clique sur **"Create"** → **"Pages"** → **"Connect to Git"**
4. Connecte ton compte GitHub et sélectionne le repo `zachpage`
5. Configure le build :

| Champ | Valeur |
|-------|--------|
| **Framework preset** | `Next.js` |
| **Build command** | `npm run build` |
| **Build output directory** | `.next` |
| **Root directory** | `/` (laisse par défaut) |
| **Node.js version** | `20` |

6. Clique sur **"Save and Deploy"**

À chaque push sur `main`, le site se redéploie automatiquement ! 🎉

#### Option B : Déploiement manuel depuis le terminal

```bash
# Installer le package OpenNext pour Cloudflare
npm install @opennextjs/cloudflare

# Build
npm run build

# Déployer
npx wrangler pages deploy .vercel/output/static --project-name=glitch-bio
```

---

### Étape 6 : Configurer un domaine personnalisé (optionnel)

Si tu as un nom de domaine (ex: `glitch.bio`) :

1. **Dans Cloudflare Dashboard** → "Workers & Pages" → ton projet
2. Onglet **"Custom domains"**
3. Clique sur **"Set up a custom domain"**
4. Entre ton domaine (ex: `glitch.bio`)
5. Cloudflare va te guider pour configurer les DNS

**Si ton domaine n'est PAS chez Cloudflare :**
- Ajoute un enregistrement CNAME pointant vers `glitch-bio.pages.dev`
- Active le proxy Cloudflare (nuage orange)

**Si ton domaine EST déjà chez Cloudflare :**
- Tout se fait automatiquement !

---

### Étape 7 : Variables d'environnement

Dans Cloudflare Dashboard → ton projet → Settings → Environment variables, ajoute :

| Variable | Valeur |
|----------|--------|
| `NEXT_PUBLIC_APP_URL` | `https://glitch.bio` (ou ton domaine) |

---

## 🗄️ Base de données

Le fichier `migrations/0001_init.sql` contient le schéma initial. Pour l'appliquer :

```bash
wrangler d1 execute glitch-bio-db --file=./migrations/0001_init.sql
```

### Tables principales

| Table | Description |
|-------|-------------|
| `users` | Comptes utilisateurs |
| `profiles` | Données de profil (bio, avatar, etc.) |
| `links` | Liens sociaux de chaque profil |
| `effects` | Effets visuels actifs par profil |
| `views` | Compteur de vues par profil |
| `sessions` | Sessions utilisateur |

---

## 🎨 Effets visuels disponibles

| Effet | Gratuit | Description |
|-------|---------|-------------|
| Particles | ✅ | Particules flottantes connectées |
| Aurora | ✅ | Aurore boréale animée |
| Stars | ✅ | Champ d'étoiles scintillantes |
| Snow | ✅ | Chute de neige douce |
| Matrix | 💎 | Pluie digitale style Matrix |
| Fireflies | 💎 | Lucioles lumineuses |
| Rain | 💎 | Gouttes de pluie |
| Fireworks | 💎 | Feu d'artifice |

💎 = Premium ($4.99/mo)

---

## 📋 Roadmap

- [x] Phase 1 : Landing page + Design system + Auth UI
- [ ] Phase 2 : Backend API + Base de données D1
- [ ] Phase 3 : Dashboard complet (édition profil, liens, effets)
- [ ] Phase 4 : Profils publics avec effets en temps réel
- [ ] Phase 5 : Système d'authentification réel
- [ ] Phase 6 : Upload d'images vers R2
- [ ] Phase 7 : Musique de fond (Spotify/SoundCloud embed)
- [ ] Phase 8 : Analytics avancés
- [ ] Phase 9 : Domains personnalisés
- [ ] Phase 10 : Système de paiement (Stripe)

---

## 🛠️ Développement local

```bash
# Installer les dépendances
npm install

# Lancer le dev server
npm run dev

# Build pour production
npm run build

# Linter
npm run lint
```

---

## 📁 Structure des fichiers importants

```
zachpage/
├── DEPLOYMENT.md          # Ce fichier (guide de déploiement)
├── wrangler.toml          # Configuration Cloudflare
├── open-next.config.ts    # OpenNext adapter pour Cloudflare
├── next.config.ts         # Configuration Next.js
├── tailwind.config.ts     # (Tailwind v4 utilise globals.css)
├── migrations/
│   └── 0001_init.sql     # Schéma de base de données
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── globals.css           # Design system complet
│   │   ├── layout.tsx            # Root layout
│   │   ├── (auth)/login/         # Page de login
│   │   ├── (auth)/register/      # Page d'inscription
│   │   ├── (dashboard)/dashboard/ # Dashboard
│   │   └── (profile)/[username]/  # Profils publics
│   ├── components/
│   │   ├── effects/              # Effets canvas (Particles, Aurora, Stars)
│   │   ├── ui/                   # Button, Card, Input, Animated
│   │   └── layout/               # Navbar, Footer
│   └── lib/
│       ├── constants.ts          # Constantes (effets, plateformes sociales)
│       └── utils.ts              # Fonctions utilitaires
└── package.json
```

---

## 🔐 Sécurité

- Passwords hashés avec bcrypt (à implémenter dans Phase 5)
- Sessions JWT stockées dans Cloudflare KV
- Rate limiting sur les API routes
- CSP headers via Cloudflare
- Protection CSRF sur les formulaires
- Sanitization des inputs utilisateur

---

## 📄 License

Projet privé — Tous droits réservés.

---

*Crafted with obsession. — glitch.bio*
