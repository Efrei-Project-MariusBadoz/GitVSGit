# GitVsGit

Comparateur de dépôts GitHub et d'utilisateurs. Entrez deux noms de dépôts ou deux noms de comptes et obtenez un dashboard comparatif avec graphiques et alertes.

## Fonctionnalités principales

- **Comparaison de deux dépôts GitHub en temps réel** (étoiles, forks, contributeurs, langages, etc.)
- **Comparaison de deux comptes utilisateurs GitHub** (followers, dépôts, bio, etc.)
- **Bascule Dépôts / Comptes** intuitive dans un formulaire moderne avec fond transparent
- **Graphique des commits par mois sur 1 an** (Recharts)
- **Statistiques des Issues** (temps d'ouverture des tickets)
- **Historique des duels persistant localement** (fichier JSON)
- **Possibilité de rejouer ou de supprimer un duel de l'historique**
- **Mobile first (Responsive Design)** : design optimisé de mobile à desktop.

## Technologies

- **Frontend** : React + TypeScript + Vite + Recharts + CSS natif
- **Backend** : Node.js + Express + TypeScript
- **Données** : API publique GitHub (pas de clé requise)
- **Historique** : Fichier JSON local (`backend/data/history.json`)

## Installation

### 1. Cloner le projet

```bash
git clone <url-du-depot>
cd Projetweb
```

### 2. Installer les dépendances

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```


### 3. Lancer l'application

Ouvrir deux terminaux :

```bash
# Terminal 1 : Backend
cd backend
npm run dev

# Terminal 2 : Frontend
cd frontend
npm run dev
```

Frontend : http://localhost:5173
Backend : http://localhost:3001

## Structure du projet

```
Projetweb/
  backend/
    src/
      server.ts                    # Point d'entrée du serveur
      routes/
        compareRoutes.ts           # POST /api/compare, POST /api/compare-users, GET /api/history, DELETE /api/history/:id
      services/
        githubDataService.ts       # 4 appels GitHub en parallèle par dépôt ou 1 appel par compte utilisateur
        historyService.ts          # Lecture/écriture/suppression de l'historique JSON
    data/
      history.json                 # Historique local des duels
    .env.example
    package.json
    tsconfig.json
  frontend/
    src/
      main.tsx
      App.tsx                      # Composant principal (gestion des états & modes)
      index.css                    # Système de conception CSS (thème foncé, responsive)
      components/
        CompareForm.tsx            # Formulaire de comparaison (onglets Dépôts/Comptes)
        Dashboard.tsx              # Conteneur dynamique (rend les repos ou les users)
        RepoInfoCard.tsx           # Carte d'infos d'un dépôt (étoiles, forks, langage...)
        UserInfoCard.tsx           # Carte d'infos d'un profil (bio, abonnés...)
        CommitsChart.tsx           # Graphique commits (Recharts BarChart)
        IssuesStat.tsx             # Comparaison temps de fermeture issues
        HistoryPanel.tsx           # Panneau historique avec boutons Jouer/Supprimer
    index.html
    package.json
    tsconfig.json
    vite.config.ts
  README.md
```

## Endpoints de l'API backend

| Méthode | Route                  | Rôle                                                            |
|---------|------------------------|-----------------------------------------------------------------|
| `POST`  | `/api/compare`         | Compare deux dépôts GitHub (body : `{ repo1, repo2 }`)          |
| `POST`  | `/api/compare-users`   | Compare deux comptes GitHub (body : `{ user1, user2 }`)         |
| `GET`   | `/api/history`         | Renvoie la liste complète de l'historique des duels             |
| `DELETE`| `/api/history/:id`     | Supprime une entrée d'historique ciblée par son identifiant     |
