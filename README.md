# Portfolio — Touria Chiguer

Portfolio moderne développé avec React + Vite.

## 🚀 Démarrage rapide

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build pour production
npm run build

# Prévisualiser le build
npm run preview
```

## 🌐 Déploiement

### Vercel (recommandé — gratuit)
1. Pousser le projet sur GitHub
2. Aller sur [vercel.com](https://vercel.com) → "New Project"
3. Importer votre repo GitHub
4. Framework: **Vite** (détecté automatiquement)
5. Cliquer "Deploy" ✅

### Netlify (alternatif — gratuit)
1. Pousser sur GitHub
2. Aller sur [netlify.com](https://netlify.com) → "Add new site"
3. Connecter GitHub → Choisir le repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Cliquer "Deploy site" ✅

### GitHub Pages
```bash
npm install --save-dev gh-pages
```
Ajouter dans `package.json`:
```json
"homepage": "https://touria-chi.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
Puis: `npm run deploy`

## 📧 Formulaire de contact

Pour activer l'envoi d'emails, intégrez l'un de ces services gratuits :
- **EmailJS** : [emailjs.com](https://emailjs.com) — simple, gratuit jusqu'à 200 emails/mois
- **Formspree** : [formspree.io](https://formspree.io) — ajouter `action="https://formspree.io/f/VOTRE_ID"` sur le `<form>`

## 🛠 Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    └── App.jsx      ← Tout le portfolio est ici
```
