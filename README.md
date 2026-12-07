# Odyssée — Explorateur de pays

## 1. Présentation du projet

**Odyssée** est une application web développée avec React qui permet aux utilisateurs d'explorer les pays du monde, de consulter leurs informations et de découvrir les différentes régions et continents.

L'application utilise l'API **REST Countries** pour récupérer les données des pays.

## 2. Cahier des charges

### Objectif du projet

Développer une application web interactive permettant de rechercher, filtrer et consulter les informations des pays du monde.

## 3. Groupes et sujet

### Groupe

- Kahide BOHUI
- Aliou DIARRA
- Serkan YIGIT

### Sujet retenu

**Explorateur de pays**

### API utilisées : 3 clés gratuites nécessaires

| API | Variable dans `.env` | Rôle |
| --- | --- | --- |
| [REST Countries v5](https://restcountries.com) | `VITE_RESTCOUNTRIES_KEY` | Données des pays : nom, capitale, population, langues, monnaies, voisins… |
| [Unsplash](https://unsplash.com/developers) | `VITE_UNSPLASH_KEY` | Photo de paysage de chaque pays (cherchée en premier) |
| [Pixabay](https://pixabay.com/api/docs/) | `VITE_PIXABAY_KEY` | Photo de secours si Unsplash ne trouve rien |
| [Banque mondiale](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392) | aucune (API libre) | Chiffres de la comparaison : PIB, espérance de vie, Internet, chômage, CO₂… |

> REST Countries refuse les appels venant d'un site non autorisé : ajouter `localhost` (et l'adresse du site en ligne) dans les « allowed origins » de la clé, sur le tableau de bord REST Countries.

### Fonctionnalités envisagées

- Recherche d'un pays par son nom.
- Filtrage des pays par continent.
- Consultation de la fiche détaillée d'un pays.
- Ajout de pays aux favoris, conservés après rechargement (`localStorage`).
- Comparaison de deux pays côte à côte.

## 4. Maquette des pages

RAS

## 5. Arborescence du projet

```text
odyssee/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── home/
│   │   │   ├── Hero.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── ContinentFilter.jsx
│   │   │   ├── CountryGrid.jsx
│   │   │   ├── CountryCard.jsx
│   │   │   ├── CountryModal.jsx
│   │   │   ├── FavoriteButton.jsx
│   │   │   └── QuoteSection.jsx
│   │   │
│   │   ├── country/
│   │   │   └── CountryMap.jsx
│   │   │
│   │   └── auth/
│   │       ├── LoginForm.jsx
│   │       ├── SignupForm.jsx
│   │       └── InputField.jsx
│   │
│   ├── context/
│   │   ├── favoritesStore.js
│   │   └── FavoritesContext.jsx
│   │
│   ├── data/
│   │   └── PhotosPays.js
│   │
│   ├── hooks/
│   │   ├── useFetch.js
│   │   ├── useCountries.js
│   │   ├── useCountry.js
│   │   ├── useCountryStats.js
│   │   ├── useCountryFilter.js
│   │   ├── useCountryPhoto.js
│   │   └── useFavorites.js
│   │
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── CountriesPage.jsx
│   │   ├── CountryDetailPage.jsx
│   │   ├── FavoritesPage.jsx
│   │   ├── ComparePage.jsx
│   │   └── NotFoundPage.jsx
│   │
│   ├── utils/
│   │   └── format.js
│   │
│   ├── styles/
│   │   ├── variables.css
│   │   └── global.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 6. Rôle des principaux dossiers et fichiers

| Dossier / Fichier    | Responsabilité                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------- |
| `public/`            | Contient les ressources statiques accessibles directement, sans traitement par Vite.                    |
| `src/`               | Contient le code source principal de l'application.                                                     |
| `assets/`            | Stocke les ressources visuelles du projet (images, illustrations, etc.).                                |
| `components/`        | Regroupe les composants réutilisables de l'interface.                                                   |
| `components/layout/` | Contient les éléments communs aux différentes pages : navigation et pied de page.                       |
| `components/home/`   | Regroupe les composants propres à la page d'accueil : recherche, filtres, cartes et affichage des pays. |
| `components/country/`| Contient la carte simplifiée affichée sur la fiche d'un pays.                                           |
| `components/auth/`   | Contient les composants des formulaires de connexion et d'inscription.                                  |
| `data/`              | Centralise les données relatives aux pays lorsque des données locales sont nécessaires.                 |
| `hooks/`             | Regroupe la logique React réutilisable : récupération des données, filtres et favoris.                  |
| `pages/`             | Contient les différentes pages accessibles par les routes de l'application.                             |
| `styles/`            | Centralise les feuilles de style CSS et les variables graphiques.                                       |

### Rôle des principaux fichiers

| Fichier                 | Responsabilité                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------------- |
| `App.jsx`               | Configure les routes et organise les pages de l'application.                                 |
| `main.jsx`              | Point d'entrée de l'application React.                                                       |
| `useFetch.js`           | Gère la récupération des données depuis l'API ainsi que les états de chargement et d'erreur. |
| `useCountryFilter.js`   | Gère la recherche et le filtrage des pays.                                                   |
| `FavoritesContext.jsx`  | Partage la liste des favoris dans toute l'application et l'enregistre dans `localStorage`.   |
| `useFavorites.js`       | Donne accès aux favoris (`favoris`, `estFavori`, `basculerFavori`, `viderFavoris`).          |
| `useCountry.js`         | Charge la fiche complète d'un pays (par son code) et la liste de ses voisins.                |
| `useCountryStats.js`    | Récupère les indicateurs de la Banque mondiale d'un pays (PIB, espérance de vie…).           |
| `HomePage.jsx`          | Affiche la page d'accueil et la liste des pays.                                              |
| `CountryDetailPage.jsx` | Fiche d'un pays (`/pays/:code`) : chiffres clés, carte d'identité, voisins, liens.           |
| `FavoritesPage.jsx`     | Liste des favoris (`/favoris`), message quand il n'y en a aucun, suggestions de pays.        |
| `ComparePage.jsx`       | Compare deux pays (`/comparer?a=FR&b=JP`) : tableau côte à côte, points communs, graphiques. |
| `FavoriteButton.jsx`    | Bouton cœur pour ajouter / retirer un pays des favoris (sur les cartes et la fiche).         |
| `CountryModal.jsx`      | Petite fiche qui s'ouvre au clic sur une carte (repères clés), avec un lien vers la fiche.   |
| `CountryMap.jsx`        | Carte du pays, de ses voisins et de sa capitale (dessinée avec d3-geo, sans clé d'API).      |
| `format.js`             | Met en forme les nombres, superficies et fuseaux horaires en français.                       |
| `NotFoundPage.jsx`      | Affiche une page d'erreur lorsque l'utilisateur accède à une route inexistante.              |
| `Navigation.jsx`        | Affiche le menu de navigation entre les pages.                                               |
| `Footer.jsx`            | Affiche le pied de page de l'application.                                                    |

## 7. Technologies utilisées

- **React** : création de l'interface utilisateur.
- **Vite** : environnement de développement et outil de construction.
- **React Router** : gestion de la navigation entre les pages.
- **JavaScript** : développement des fonctionnalités.
- **CSS** : mise en forme et design de l'application.
- **REST Countries API** : récupération des informations sur les pays.
- **d3-geo, topojson-client et world-atlas** : dessin de la carte du pays sur sa fiche (fond Natural Earth, chargé seulement quand on ouvre une fiche).
- **Git et GitHub** : gestion des versions et travail collaboratif.
- **Vercel ou Netlify** : hébergement de l'application.

## 8. Installation et lancement du projet

### Prérequis

- Node.js
- npm
- Git

### Installation

Cloner le dépôt :

```bash
git clone URL_DU_DEPOT
```

Accéder au dossier du projet :

```bash
cd odyssee
```

Créer le fichier `.env` à partir de `.env.example` et y mettre les 3 clés (voir « API utilisées »). Ce fichier n'est jamais envoyé sur GitHub.

Installer les dépendances :

```bash
npm install
```

Lancer le serveur de développement :

```bash
npm run dev
```

## 9. Déploiement

**Plateforme de déploiement :** RAS

**Lien de la version en ligne :** RAS
