# Navigateur Hypermédia

Navigateur web de bureau réalisé avec **Electron** et **JavaScript**, dans le cadre du Master **Technologies de l'Hypermédia** à l'Université Paris 8.

**Auteure :** Hakima Lakab

![Page d'accueil du Navigateur Hypermédia](capture.png)

## Présentation

Le Navigateur Hypermédia est un navigateur complet. On y retrouve les fonctions habituelles (onglets, favoris, historique) et des outils pour mieux lire, annoter et analyser les pages visitées.

La page d'accueil affiche un tableau de bord : pages visitées, favoris, pages annotées, temps de navigation du jour, pages surveillées et profils de filtrage collaboratif.

## Fonctionnalités

### Navigation
- Onglets multiples (Ctrl+T)
- Boutons Précédent, Suivant, Actualiser et Accueil
- Barre d'adresse avec suggestions de recherche
- Recherche vocale avec le micro
- Indicateur de sécurité de la page
- Recherche d'un mot dans la page

### Organisation
- Favoris rangés par dossiers (Ctrl+D, liste avec Ctrl+B)
- Historique (Ctrl+H)
- Carte des pages visitées
- Import et export des données

### Lecture et analyse
- Notes et annotations sur les pages (Ctrl+Maj+A)
- Mode lecture
- Lecture de la page à voix haute
- Écran partagé : deux pages côte à côte
- Analyse de la page et vérification des liens
- Recherche d'un mot sur plusieurs pages
- Surveillance des changements d'une page, avec notification
- Rapport exportable en PDF
- Statistiques de navigation

### Confort et personnalisation
- Blocage des publicités
- Filtrage collaboratif par profils
- Thème sombre

## Technologies

- Electron 31
- JavaScript, HTML, CSS
- Node.js
- electron-builder (version portable pour Windows)

## Installation

Il faut avoir [Node.js](https://nodejs.org/) installé.

```bash
git clone https://github.com/lakabhakima45-cmd/navigateur-hypermedia.git
cd navigateur-hypermedia
npm install
npm start
```

Pour créer une version portable pour Windows :

```bash
npm run build
```

Le fichier est créé dans le dossier `dist`.

## Structure du projet

| Fichier | Rôle |
|---|---|
| `main.js` | Processus principal d'Electron : fenêtre, données, notifications, blocage des publicités, export PDF |
| `preload.js` | Pont sécurisé entre l'interface et le processus principal |
| `renderer.js` | Toute la logique de l'interface : onglets, favoris, historique, annotations, outils |
| `index.html` | Structure de l'interface |
| `styles.css` | Mise en forme |

## Licence

MIT
