# Mini Forum - Frontend

Application frontend du projet **Mini Forum** développée avec **React**.
Cette interface permet aux utilisateurs d'interagir avec le forum à travers une expérience moderne, rapide et responsive.

Le frontend communique avec une API REST développée avec **Laravel** afin de gérer les données utilisateurs, les publications et les différentes fonctionnalités du forum.

---

## 🚀 Fonctionnalités

* Inscription et connexion des utilisateurs
* Authentification utilisateur
* Affichage des publications
* Création de publications
* Modification et suppression des publications
* Gestion du profil utilisateur
* Navigation entre les pages
* Interface responsive adaptée aux mobiles et ordinateurs

---

## 🛠️ Technologies utilisées

* React.js
* Vite
* JavaScript
* React Router
* Axios
* Tailwind CSS
* HTML5
* CSS3

---

## 📂 Structure du projet

```
frontend/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── services/
│   ├── routes/
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── package.json
└── README.md
```

---

## ⚙️ Installation

### Cloner le projet

```bash
git clone https://github.com/Yassine2124/mini_forum_FRONT.git
```

Accéder au dossier :

```bash
cd mini_forum_FRONT
```

Installer les dépendances :

```bash
npm install
```

---

## 🔐 Configuration des variables d'environnement

Créer un fichier `.env` à la racine du projet :

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Modifier cette valeur selon l'adresse de votre API Laravel.

---

## ▶️ Lancer le projet en développement

```bash
npm run dev
```

L'application sera disponible sur :

```
http://localhost:5173
```

---

## 📦 Générer la version production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier :

```
dist/
```

---

## 🔗 Communication avec le backend

Le frontend consomme une API REST Laravel.

Backend :

```
Laravel API
```

Frontend :

```
React + Vite
```

---

## 🎯 Objectifs du projet

Ce projet a permis de mettre en pratique :

* Le développement d'une application frontend moderne avec React
* La consommation d'une API REST
* La gestion des composants
* La navigation côté client
* La création d'interfaces avec Tailwind CSS
* L'organisation d'un projet React professionnel

---

## 🔮 Améliorations futures

* Notifications en temps réel
* Chat entre utilisateurs
* Mode sombre
* Amélioration UX/UI
* Pagination des publications
* Déploiement en production

---

## 👨‍💻 Auteur

**Yassine Diallo**

Développeur Full Stack passionné par les technologies web modernes.

---

## 📄 Licence

Ce projet est distribué sous licence MIT.
