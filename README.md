# Odyssée — Explorateur de pays

## 1. Présentation du projet

**Odyssée** est une application web développée avec React qui permet d’explorer les pays du monde, de consulter leurs informations et de découvrir les différentes régions et continents.

L’application récupère les données des pays auprès de [REST Countries v5](https://api.restcountries.com/countries/v5).

## 2. Cahier des charges

Développer une application web interactive permettant de rechercher des pays, de les filtrer par continent, de consulter leurs fiches et de les comparer.

## 3. Groupe et sujet

### Groupe

- Kahide BOHUI
- Aliou DIARRA
- Serkan YIGIT

### Sujet retenu

**Explorateur de pays**

### API utilisées

| API | Variable dans `.env` | Rôle |
| --- | --- | --- |
| [REST Countries v5](https://api.restcountries.com/countries/v5) | `VITE_RESTCOUNTRIES_KEY` | Données des pays, notamment nom, capitale, population, langues, monnaies et voisins. |
| [Unsplash](https://unsplash.com/developers) | `VITE_UNSPLASH_KEY` (facultative) | Première source de photos de paysages. |
| [Pixabay](https://pixabay.com/api/docs/) | `VITE_PIXABAY_KEY` (facultative) | Source de photos de secours. |
| [Banque mondiale](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392) | Aucune | Indicateurs de comparaison, dont le PIB, l’espérance de vie et le chômage. |

Dans **Allowed origins** de la clé REST Countries, ajoutez `localhost` pour le développement et `odyssee-delta.vercel.app` pour la production. Saisissez les noms d’hôte sans protocole ni chemin, séparés par des virgules.

### Fonctionnalités

- Rechercher un pays par son nom ou sa capitale.
- Filtrer les pays par continent.
- Consulter la fiche détaillée d’un pays et sa carte.
- Ajouter des pays aux favoris, conservés dans le navigateur avec `localStorage`.
- Comparer deux pays côte à côte.
- Afficher une nouvelle citation de voyage au hasard.

## 4. Maquette des pages

[Consulter la maquette Odyssée sur Figma](https://www.figma.com/design/nx0y83tpWk1GfV2pYhXI96/Sans-titre?node-id=15-3&t=2M6pjGuUV7mwQ0mt-0)

### Bannière d’accueil

![Maquette de la bannière d’accueil avec un globe stylisé](./docs/maquettes/accueil-banniere.webp)

### Accueil complet

![Maquette de l’accueil avec la grille des destinations et la citation de voyage](./docs/maquettes/accueil-complet.webp)

### Fiche pays et comparaison

![Maquettes de la fiche de la France et de la comparaison France–Côte d’Ivoire](./docs/maquettes/fiche-et-comparaison.webp)

### Page 404

![Maquette de la page 404 avec une carte et un bouton de retour à l’accueil](./docs/maquettes/page-404.webp)

## 5. Arborescence du projet

```text
odyssee/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── api/
│   │   └── countries.js
│   ├── assets/
│   │   ├── hero.png
│   │   ├── illustration-404.png
│   │   ├── logo.jpeg
│   │   ├── logo.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginForm.css
│   │   │   └── LoginForm.jsx
│   │   ├── country/
│   │   │   ├── CountryMap.css
│   │   │   └── CountryMap.jsx
│   │   ├── home/
│   │   │   ├── ContinentFilter.css
│   │   │   ├── ContinentFilter.jsx
│   │   │   ├── CountryCard.css
│   │   │   ├── CountryCard.jsx
│   │   │   ├── CountryGrid.css
│   │   │   ├── CountryGrid.jsx
│   │   │   ├── CountryModal.css
│   │   │   ├── CountryModal.jsx
│   │   │   ├── FavoriteButton.css
│   │   │   ├── FavoriteButton.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── QuoteSection.jsx
│   │   │   ├── SearchBar.css
│   │   │   └── SearchBar.jsx
│   │   └── layout/
│   │       ├── Footer.jsx
│   │       ├── Layout.jsx
│   │       ├── Logo.jsx
│   │       └── Navigation.jsx
│   ├── context/
│   │   ├── FavoritesContext.jsx
│   │   └── favoritesStore.js
│   ├── data/
│   │   ├── PhotosPays.js
│   │   └── quotes.js
│   ├── hooks/
│   │   ├── useCountries.js
│   │   ├── useCountry.js
│   │   ├── useCountryFilter.js
│   │   ├── useCountryPhoto.js
│   │   ├── useCountryStats.js
│   │   ├── useFavorites.js
│   │   └── useFetch.js
│   ├── pages/
│   │   ├── ComparePage.css
│   │   ├── ComparePage.jsx
│   │   ├── CountriesPage.css
│   │   ├── CountriesPage.jsx
│   │   ├── CountryDetailPage.css
│   │   ├── CountryDetailPage.jsx
│   │   ├── FavoritesPage.css
│   │   ├── FavoritesPage.jsx
│   │   ├── HomePage.jsx
│   │   └── NotFoundPage.jsx
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   ├── utils/
│   │   └── format.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── vercel.json
└── vite.config.js
```

## 6. Rôle des principaux dossiers et fichiers

| Dossier | Responsabilité |
| --- | --- |
| `public/` | Ressources statiques servies directement, sans transformation par Vite. |
| `src/` | Code source de l’application. |
| `src/api/` | Configuration de l’API REST Countries. |
| `src/assets/` | Images, logos et illustrations. |
| `src/components/layout/` | Mise en page commune, navigation et pied de page. |
| `src/components/home/` | Bandeau d’accueil, recherche, filtres, cartes pays, aperçu et citations. |
| `src/components/country/` | Carte géographique de la fiche pays. |
| `src/components/auth/` | Interface de connexion et d’inscription. |
| `src/context/` | État partagé des favoris et accès au stockage local. |
| `src/data/` | Données locales, dont les photos de pays et les citations. |
| `src/hooks/` | Logique React réutilisable pour les données, les photos, les filtres et les favoris. |
| `src/pages/` | Écrans associés aux routes de l’application. |
| `src/utils/` | Fonctions utilitaires, dont le formatage des données en français. |
| `src/styles/` | Styles globaux et variables CSS. |

### Principaux fichiers

| Fichier | Responsabilité |
| --- | --- |
| `main.jsx` | Démarre React et initialise le routeur et le contexte des favoris. |
| `App.jsx` | Déclare les routes et vérifie la présence d’une session pour les pages protégées. |
| `Layout.jsx` | Affiche la navigation, le contenu de la route et le pied de page. |
| `LoginForm.jsx` | Gère le formulaire et la session de démonstration stockée dans `sessionStorage`. |
| `useFetch.js` | Exécute les requêtes et expose les données, le chargement ou l’erreur. |
| `useCountries.js` | Récupère la liste paginée des pays. |
| `useCountry.js` | Charge la fiche d’un pays et la liste de ses voisins. |
| `useCountryStats.js` | Récupère les indicateurs de la Banque mondiale. |
| `useCountryPhoto.js` | Recherche et met en cache les photos des pays. |
| `useCountryFilter.js` | Gère la recherche et le filtrage des pays. |
| `FavoritesContext.jsx` | Partage les favoris dans l’application et les conserve dans `localStorage`. |
| `useFavorites.js` | Donne accès à la liste et aux actions sur les favoris. |
| `HomePage.jsx` | Affiche l’accueil avec les destinations et la section de citations. |
| `CountriesPage.jsx` | Affiche la liste des pays, les filtres et la recherche. |
| `CountryDetailPage.jsx` | Affiche la fiche détaillée d’un pays sur `/pays/:code`. |
| `FavoritesPage.jsx` | Affiche les pays favoris et propose des destinations quand la liste est vide. |
| `ComparePage.jsx` | Compare deux pays, par exemple sur `/comparer?a=FR&b=JP`. |
| `FavoriteButton.jsx` | Ajoute ou retire un pays des favoris. |
| `CountryModal.jsx` | Affiche un aperçu du pays avec un lien vers sa fiche. |
| `CountryMap.jsx` | Dessine la carte du pays, de ses voisins et de sa capitale. |
| `QuoteSection.jsx` | Affiche une citation de voyage et permet d’en choisir une autre au hasard. |
| `format.js` | Met en forme les nombres, superficies et fuseaux horaires. |
| `NotFoundPage.jsx` | Affiche la page 404 quand aucune route ne correspond. |
| `Navigation.jsx` | Affiche le menu de navigation. |
| `Footer.jsx` | Affiche le pied de page. |
| `vercel.json` | Configure la réécriture vers `index.html` pour les accès directs aux routes React. |

## 7. Technologies utilisées

- **React, JavaScript et CSS** pour l’interface et ses interactions.
- **Vite** pour le développement et la compilation.
- **React Router** pour la navigation.
- **REST Countries v5** pour les données des pays.
- **d3-geo, topojson-client et world-atlas** pour les cartes géographiques.
- **Git et GitHub** pour la gestion de versions et le travail en groupe.
- **Vercel** pour l’hébergement.

## 8. Installation et lancement du projet

### Prérequis

- Node.js
- npm
- Git

### Installation

Clonez le dépôt et installez les dépendances.

```bash
git clone https://github.com/DevAppOf/odyssee.git
cd odyssee
npm install
```

Copiez `.env.example` vers `.env`, puis renseignez `VITE_RESTCOUNTRIES_KEY`. Les clés Unsplash et Pixabay servent à activer la recherche de photos. Gardez le fichier `.env` hors du dépôt Git.

Lancez le serveur de développement.

```bash
npm run dev
```

## 9. Déploiement

| Information | Lien |
| --- | --- |
| Plateforme de déploiement | [Vercel](https://vercel.com/) |
| Version en ligne | [Odyssée](https://odyssee-delta.vercel.app/) |
