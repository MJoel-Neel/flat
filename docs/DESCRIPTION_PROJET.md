# Description du projet

## Présentation

**MJ FLAT** est un site vitrine d'une agence fictive de design et de développement web.
Il tient sur une seule page et présente l'agence : ses services, son histoire, ses tarifs, son équipe, une FAQ et ses liens de contact.

## Objectif

- Servir de **projet de démonstration** pour montrer une intégration front-end soignée : propre, rapide, accessible et adaptée à tous les écrans.
- Rester **simple** : pas de framework, pas de build, pas de base de données. Tout est lisible et modifiable à la main.

## Fonctionnalités

| Fonctionnalité | Détail |
|---|---|
| Thème clair / sombre | Bouton dans l'en-tête. Sans choix, le site suit le thème du système. Le choix est mémorisé dans le navigateur. |
| Navigation | En-tête fixe, liens vers chaque section, lien actif mis en évidence, défilement fluide. |
| Menu mobile | Bouton « burger » sous 860 px, fermeture par Échap ou clic sur un lien. |
| Sections | Accueil, partenaires, services, à propos (chiffres), tarifs (3 offres), équipe, FAQ, appel à l'action, contact. |
| FAQ | Questions déroulantes, sans JavaScript (`<details>`). |
| Contact | Carte avec liens vers GitHub et LinkedIn (ouverture dans un nouvel onglet). Il n'y a **pas de formulaire** : le projet est fictif et ne collecte aucune donnée. |
| Animations | Apparition douce au défilement ; désactivée si l'utilisateur demande moins d'animations. |
| Retour en haut | Bouton qui apparaît après un défilement. |
| Pages légales | `terms.html` et `privacy.html` : textes types à remplacer. |

## Finitions

- **SEO** : titre et description, balises Open Graph et Twitter, adresse canonique, données structurées (organisation, site, FAQ), `robots.txt`, `sitemap.xml`, image de partage 1200×630.
- **Favicon** temporaire (le logo sur fond bleu) : SVG, ICO, PNG, icône Apple et `site.webmanifest`.
- **Accessibilité** : lien d'évitement, structure de titres, libellés pour les lecteurs d'écran, focus visible, contrastes vérifiés dans les deux thèmes.
- **Sécurité** : politique de sécurité du contenu (CSP) dans chaque page, liens externes en `noopener noreferrer`, aucune ressource externe.
- **Performance** : images optimisées (SVG allégés, photo en WebP), chargement différé des images, une seule feuille de style, un seul script.

## Différences avec le template d'origine

Le design s'inspire du template « Flat » (voir *Crédits*). Cette version diffère par :

- le nom de marque **MJ FLAT** et son logo ;
- le **thème clair / sombre** ;
- une palette bleue unique avec des variables CSS, et la police Inter ;
- une page unique et responsive (le template d'origine était découpé en fragments) ;
- une section **FAQ**, un appel à l'action et un bloc de contact par liens (à la place du formulaire) ;
- des avatars d'équipe génériques, des textes de services réécrits ;
- des icônes en SVG intégrées, sans bibliothèque externe.

## Crédits

- Inspiration : template gratuit « Flat » de **UIdeck**, distribué par **ThemeWagon** — <https://preview.themewagon.com/Flat/>. Le template d'origine précise que la suppression de ses crédits demande la version payante : vérifiez ses conditions avant une publication réelle.
- Icônes : Font Awesome Free (CC BY 4.0).
- Police : Inter (SIL OFL 1.1).

## État du projet

Projet fictif, terminé dans son périmètre. Éléments factices à remplacer pour un usage réel : lien LinkedIn, adresse du site, textes, tarifs, équipe, chiffres, photo « À propos », réseaux sociaux de l'équipe, pages légales.
