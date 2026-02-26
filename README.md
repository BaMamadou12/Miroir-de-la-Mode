# Miroir de la Mode — Guide Complet

## Stack Technique
- **Frontend** : React + Vite → Vercel (gratuit)
- **Backend** : Node.js + Express → Render (gratuit)
- **Base de données** : PostgreSQL → Supabase (gratuit)
- **Photos** : Cloudinary (gratuit 25GB)
- **Emails** : Resend (gratuit 3000/mois)

---

## ÉTAPE 1 — Créer les comptes (tout gratuit)

### 1.1 Supabase (PostgreSQL)
1. Aller sur https://supabase.com → Sign up
2. Créer un nouveau projet (ex: "miroir-de-la-mode")
3. Aller dans **SQL Editor** → coller le contenu de `supabase/schema.sql` → Run
4. Aller dans **Settings → API** → copier :
   - `Project URL` → c'est votre `SUPABASE_URL`
   - `anon public key` → c'est votre `VITE_SUPABASE_ANON_KEY`
   - `service_role key` → c'est votre `SUPABASE_SERVICE_KEY`

### 1.2 Cloudinary (Photos)
1. Aller sur https://cloudinary.com → Sign up gratuit
2. Dashboard → copier :
   - `Cloud name`
   - `API Key`
   - `API Secret`

### 1.3 Resend (Emails)
1. Aller sur https://resend.com → Sign up gratuit
2. API Keys → Create API Key → copier la clé
3. Domains → Ajouter votre domaine (ou utiliser le domaine gratuit de Resend)

---

## ÉTAPE 2 — Configurer les variables d'environnement

### Backend (.env dans le dossier backend/)
```
cp .env.example .env
```
Remplissez avec vos vraies valeurs :
```
PORT=4000
SUPABASE_URL=https://XXXX.supabase.co
SUPABASE_SERVICE_KEY=eyJ...
CLOUDINARY_CLOUD_NAME=votre_cloud
CLOUDINARY_API_KEY=123456
CLOUDINARY_API_SECRET=xxxxx
RESEND_API_KEY=re_xxxxx
ADMIN_EMAIL=zizou2002zizou@gmail.com
```

### Frontend (.env dans le dossier frontend/)
```
VITE_SUPABASE_URL=https://XXXX.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
VITE_API_URL=http://localhost:4000/api
```

---

## ÉTAPE 3 — Lancer en local (développement)

### Terminal 1 — Backend
```bash
cd backend
npm install
npm run dev
# → API disponible sur http://localhost:4000
```

### Terminal 2 — Frontend
```bash
cd frontend
npm install
npm run dev
# → Site disponible sur http://localhost:5173
```

---

## ÉTAPE 4 — Mettre en ligne

### 4.1 Backend sur Render
1. Pusher le code sur GitHub
2. Aller sur https://render.com → New Web Service
3. Connecter votre repo GitHub → dossier `backend/`
4. Remplir les variables d'environnement dans Render
5. Deploy → Render vous donne une URL comme `https://miroir-api.onrender.com`

### 4.2 Frontend sur Vercel
1. Aller sur https://vercel.com → New Project
2. Connecter votre repo GitHub → dossier `frontend/`
3. Ajouter les variables d'environnement :
   - `VITE_API_URL` = `https://miroir-api.onrender.com/api`
   - `VITE_SUPABASE_URL` = votre URL Supabase
   - `VITE_SUPABASE_ANON_KEY` = votre clé anon
4. Deploy → Site en ligne sur `miroir-de-la-mode.vercel.app`

### 4.3 Connecter votre domaine (optionnel)
1. Acheter `miroirdelamode.com` sur Namecheap (~10$/an)
2. Vercel → Settings → Domains → Ajouter votre domaine
3. Configurer les DNS chez Namecheap :
   ```
   Type  Nom  Valeur
   A      @    76.76.21.21
   CNAME  www  cname.vercel-dns.com
   ```

---

## Structure du projet

```
miroir-de-la-mode/
├── frontend/                  ← React (Vercel)
│   ├── src/
│   │   ├── App.jsx            ← Application complète
│   │   ├── main.jsx           ← Point d'entrée
│   │   └── lib/
│   │       └── api.js         ← Client API
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/                   ← Node.js (Render)
│   ├── server.js              ← Serveur Express
│   ├── lib/
│   │   └── supabase.js        ← Client Supabase
│   ├── routes/
│   │   ├── articles.js        ← CRUD articles
│   │   ├── commandes.js       ← Commandes + emails
│   │   └── upload.js          ← Upload Cloudinary
│   └── package.json
│
├── supabase/
│   └── schema.sql             ← Tables PostgreSQL
│
├── .env.example               ← Variables à configurer
└── README.md
```

---

## Routes API

### Articles
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /api/articles | Tous les articles |
| GET | /api/articles?categorie=boubou | Filtrer par catégorie |
| GET | /api/articles/:id | Un article |
| POST | /api/articles | Créer un article |
| PUT | /api/articles/:id | Modifier un article |
| DELETE | /api/articles/:id | Supprimer un article |

### Commandes
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /api/commandes | Toutes les commandes |
| POST | /api/commandes | Créer une commande + email admin |
| PATCH | /api/commandes/:id/statut | Changer le statut |
| DELETE | /api/commandes/:id | Supprimer |

### Upload
| Méthode | Route | Description |
|---------|-------|-------------|
| POST | /api/upload/article | Upload photo vers Cloudinary |

---

## Coûts

| Service | Plan | Prix |
|---------|------|------|
| Vercel | Hobby | Gratuit |
| Render | Free | Gratuit |
| Supabase | Free | Gratuit |
| Cloudinary | Free | Gratuit (25GB) |
| Resend | Free | Gratuit (3000 emails/mois) |
| Domaine .com | - | ~10$/an |
| **TOTAL** | | **~10$/an** |
