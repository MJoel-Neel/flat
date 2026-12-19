# Architecture

Site **statique** : des fichiers HTML, CSS et JavaScript servis tels quels. Pas de build, pas de serveur applicatif, pas de base de données.

## Arborescence

```
.
├── index.html            Page unique (toutes les sections + icônes SVG intégrées)
├── terms.html            Conditions d'utilisation (texte type)
├── privacy.html          Politique de confidentialité (texte type)
├── css/style.css         Feuille de style unique
├── js/main.js            Script unique, sans dépendance
├── images/               Illustrations, logo, image de partage
├── fonts/                Police Inter (woff2) et sa licence
├── favicon.svg / .ico    Favicons
├── favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
├── site.webmanifest      Nom et icônes pour « installer » le site
├── robots.txt            Consignes pour les moteurs de recherche
├── sitemap.xml           Liste des pages
├── package.json          Script `npm start` (aucune dépendance)
├── .gitignore
├── .vscode/settings.json Port de l'extension Live Server
├── README.md
└── docs/                 Documentation et captures d'écran
```

## `index.html`

- Une balise `<main>` contenant les sections, chacune avec un `id` (`home`, `services`, `about`, `pricing`, `team`, `faq`, `contact`) qui sert d'ancre au menu.
- Les icônes sont dans un bloc `<svg class="sprite">` en début de `<body>`, puis appelées avec `<use href="#i-nom">`. Ce choix évite toute bibliothèque externe et fonctionne aussi quand on ouvre le fichier directement.
- L'en-tête `<head>` regroupe le SEO (description, Open Graph, adresse canonique, données structurées JSON-LD) et la politique de sécurité du contenu (CSP).

## `css/style.css`

Organisé en 10 parties (indiquées en haut du fichier) : variables, base, boutons, navigation, hero, services, à propos, tarifs, équipe/FAQ, contact/pied de page.

**Thème clair / sombre** : les couleurs sont des variables CSS (`--bg`, `--text`, `--surface`, `--border`, `--link`…) définies dans `:root`. Le thème sombre redéfinit ces variables :

1. si `<html data-theme="dark">` est présent (choix de l'utilisateur) ;
2. sinon, si le système demande le sombre (`prefers-color-scheme: dark`) et que `data-theme="light"` n'est pas posé.

Pour changer une couleur, modifiez la variable : tout le site suit.

**Responsive** : approche fluide (`clamp()`, grilles). Les ruptures principales sont à 960, 900, 860, 560 et 480 px.

**Sans JavaScript** : le contenu reste visible (menu affiché, pas d'animation). Le script ajoute la classe `js` sur `<html>`, qui active le menu replié et les animations.

## `js/main.js`

| Fonction | Rôle |
|---|---|
| (au chargement) | Ajoute la classe `js` et applique le thème mémorisé avant l'affichage, pour éviter un flash. |
| `initTheme` | Bouton clair/sombre ; enregistre le choix dans `localStorage` (clé `theme`). |
| `initMenu` | Menu mobile, avec `aria-expanded`, fermeture par Échap ou clic. |
| `initActiveLink` | Marque le lien du menu correspondant à la section visible. |
| `initBackToTop` | Affiche le bouton après 600 px de défilement. |
| `initReveal` | Animations d'apparition (désactivées si « réduire les animations »). |
| `initYear` | Année du copyright. |

## Images et polices

- `images/logo-mark.svg` : logo (la marque est écrite en texte HTML à côté, donc elle suit le thème).
- `images/about-img.webp` avec repli `about-img.jpg`.
- `images/team-*.svg` : avatars génériques à remplacer par de vraies photos.
- `images/og-image.png` : aperçu pour les réseaux sociaux (1200×630).
- `fonts/inter-latin-wght-normal.woff2` : police Inter variable (alphabet latin).

## Sécurité

Chaque page porte une CSP qui n'autorise que les fichiers du site (`default-src 'none'` puis `self` pour images, police, styles et scripts) et interdit l'envoi de formulaires. Si vous ajoutez un service externe (statistiques, formulaire…), il faudra l'autoriser dans cette CSP.

## Pour aller plus loin

Si le site grandit, on peut séparer l'en-tête et le pied de page en gabarits (outil de génération statique) ; ce n'est pas utile à cette taille.
