# MJ FLAT

Site vitrine d'une agence de design et de développement web, avec **thème clair / sombre**.
C'est un **projet de démonstration fictif** (les offres, l'équipe et les chiffres sont inventés).

![Aperçu du site en thème clair](docs/apercu-clair.png)

## Ce que contient le site

- Une page unique : accueil, services, à propos, tarifs, équipe, FAQ, contact.
- Un bouton **clair / sombre** dans l'en-tête (le choix est mémorisé).
- Un menu adapté aux téléphones, des animations légères, un bouton « retour en haut ».
- Un bloc de contact avec les liens GitHub et LinkedIn.
- Deux pages légales : `terms.html` et `privacy.html`.

Aucune dépendance : seulement HTML, CSS et JavaScript. Les icônes et la police sont dans le dépôt, le site n'appelle aucun serveur extérieur.

## Lancer le projet

**Le plus simple :** ouvrez le fichier `index.html` dans votre navigateur.

**Avec un petit serveur local** (recommandé) :

```bash
# Option 1 : Node.js (rien à installer dans le projet)
npm start

# Option 2 : Python
python3 -m http.server 5501
# puis ouvrez http://localhost:5501
```

Avec VS Code, l'extension *Live Server* fonctionne aussi (port 5501 déjà configuré).

## Personnaliser

Les éléments à remplacer sont listés dans [`docs/GUIDE_UTILISATION.md`](docs/GUIDE_UTILISATION.md) :
adresse du site, lien LinkedIn, favicon, textes, offres, équipe.

## Documentation

| Fichier | Contenu |
|---|---|
| [`docs/GUIDE_UTILISATION.md`](docs/GUIDE_UTILISATION.md) | Installation, lancement, personnalisation, mise en ligne |
| [`docs/DESCRIPTION_PROJET.md`](docs/DESCRIPTION_PROJET.md) | Présentation, objectif, fonctionnalités, crédits |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Organisation des fichiers et fonctionnement technique |

## Crédits et licences

- Design **inspiré** du template gratuit « Flat » de UIdeck, distribué par ThemeWagon : <https://preview.themewagon.com/Flat/>.
  Cette version a son propre code, ses couleurs, son thème clair/sombre et d'autres différences visuelles. Vérifiez les conditions du template d'origine avant toute publication.
- Icônes : [Font Awesome Free](https://fontawesome.com/license/free) (CC BY 4.0).
- Police : [Inter](https://rsms.me/inter/) (licence SIL OFL 1.1).
- Illustrations et photo : celles du dépôt d'origine ; à remplacer pour un usage réel.

Réalisé par [MJ](https://github.com/MJoel-Neel).
