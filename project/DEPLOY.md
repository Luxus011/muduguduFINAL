# 🚀 Guide de Déploiement — MuduguduConnect sur Render

## Prérequis

Avant de déployer, vous avez besoin d'une **base de données MySQL externe**.
Render ne fournit pas MySQL gratuitement, mais ces services sont gratuits ou bon marché :

| Service | Gratuit | Lien |
|---|---|---|
| **PlanetScale** | ✅ Oui (hobby plan) | https://planetscale.com |
| **Railway** | ✅ Oui (limité) | https://railway.app |
| **Aiven** | ✅ Essai gratuit | https://aiven.io |

---

## Étape 1 — Créer la base de données MySQL

### Avec PlanetScale (recommandé)
1. Créez un compte sur https://planetscale.com
2. Créez une nouvelle database : `muduguduconnect`
3. Cliquez **"Connect"** → choisissez **"Node.js"**
4. Copiez la **connection string** qui ressemble à :
   ```
   mysql://user:password@host.us-east-1.psdb.cloud/muduguduconnect?ssl={"rejectUnauthorized":true}
   ```

### Avec Railway
1. Créez un compte sur https://railway.app
2. Nouveau projet → **"Provision MySQL"**
3. Allez dans **Variables** → copiez `MYSQL_URL`

---

## Étape 2 — Déployer sur Render

1. **Poussez le code sur GitHub** (sans le dossier `node_modules` et sans le `.env`)

2. Allez sur https://render.com → **"New Web Service"**

3. Connectez votre repo GitHub

4. Render détecte automatiquement le `render.yaml`. Confirmez :
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
   - **Environment** : `Node`

5. Dans **"Environment Variables"**, ajoutez :

   | Variable | Valeur |
   |---|---|
   | `DATABASE_URL` | Votre connection string MySQL |
   | `NODE_ENV` | `production` |
   | `JWT_SECRET` | Un string aléatoire long (ex: 64 caractères) |
   | `EMAIL_HOST` | `smtp.gmail.com` |
   | `EMAIL_PORT` | `587` |
   | `EMAIL_USER` | Votre email Gmail |
   | `EMAIL_PASS` | Votre mot de passe d'application Gmail |
   | `EMAIL_FROM` | `MuduguduConnect <no-reply@muduguduconnect.rw>` |

6. Cliquez **"Create Web Service"**

7. Render va builder et démarrer l'app. Attendez ~2 minutes.

8. Votre app sera accessible à : `https://muduguduconnect.onrender.com`

---

## ⚠️ Points importants

### `sync({ force: true })` a été désactivé
L'ancienne version détruisait toutes les tables à chaque redémarrage !
Maintenant on utilise `alter: true` qui met à jour le schéma sans perdre les données.

### Photos uploadées
Render a un **filesystem éphémère** — les fichiers uploadés sur le disque sont perdus au redémarrage.
Pour l'instant, les uploads fonctionnent via mémoire en production.
Pour une solution permanente, intégrez **Cloudinary** (gratuit) :
- https://cloudinary.com
- Installez : `npm install cloudinary multer-storage-cloudinary`

### Plan gratuit Render
- Le service "dort" après 15 min d'inactivité
- Le premier appel après le sommeil prend ~30 secondes
- Pour éviter ça, utilisez un plan payant ou un service de ping externe

---

## Développement local

```bash
# 1. Installez les dépendances
npm install

# 2. Copiez et configurez l'environnement
cp .env.example .env
# Éditez .env avec vos valeurs locales

# 3. Lancez en mode dev
npm run dev
```

L'app sera disponible sur http://localhost:3000

---

## Variables d'environnement complètes

Voir `.env.example` pour la liste complète avec explications.
