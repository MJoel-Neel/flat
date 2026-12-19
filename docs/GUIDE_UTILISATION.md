LinkedIn | `index.html` (liens vers les pages d'accueil des réseaux, par défaut) |
| Photos d'équipe | `images/team-1.svg` … `team-4.svg` (gardez les mêmes noms, ou changez l'`src`) |
| Photo « À propos » | `images/about-img.webp` **et** `images/about-img.jpg` |
| Textes légaux | `terms.html`, `privacy.html` |

### Couleurs

Ouvrez `css/style.css` et modifiez les variables au début : `--blue`, `--blue-strong` (boutons), puis le bloc du thème sombre pour les couleurs de fond et de texte.

### Adresse du site (SEO)

L'adresse `https://mjoel-neel.github.io/flat/` est un exemple, présent dans `index.html`, `terms.html`, `privacy.html`, `robots.txt` et `sitemap.xml`. Remplacez-la par la vôtre :

- avec VS Code : *Rechercher / Remplacer dans les fichiers* (Ctrl+Maj+H) ;
- sous Linux / macOS :

```bash
grep -rlE "mjoel-neel.github.io/flat/" --include=*.html --include=*.xml --include=*.txt . \
  | xargs sed -i 's#https://mjoel-neel.github.io/flat/#https://VOTRE-SITE/#g'
```

Pensez aussi à mettre à jour la date `lastmod` du `sitemap.xml`, et à regénérer `images/og-image.png` si vous changez le titre.

### Favicon (temporaire, à remplacer)

La favicon actuelle est le logo sur fond bleu. Pour utiliser la vôtre, remplacez ces fichiers à la racine en gardant les mêmes noms :

| Fichier | Taille |
|---|---|
| `favicon.svg` | vectoriel |
| `favicon.ico` | 48×48 (ou 16/32/48) |
| `favicon-32.png` | 32×32 |
| `apple-touch-icon.png` | 180×180 |
| `icon-192.png`, `icon-512.png` | 192×192 et 512×512 |

Puis videz le cache du navigateur (Ctrl+F5) : les favicons sont mises en cache longtemps.

### Logo

La marque est composée de `images/logo-mark.svg` et du texte « MJ FLAT » écrit dans `index.html`, `terms.html` et `privacy.html` (classe `brand-name`).

### Ajouter un vrai formulaire de contact (facultatif)

Ce projet n'en a pas, car il est fictif. Si vous en voulez un :
1. utilisez un service de formulaires (Formspree, Web3Forms…) ;
2. ajoutez le formulaire dans `#contact` ;
3. autorisez le service dans la CSP de `index.html` (`connect-src` et `form-action`) ;
4. mettez à jour `privacy.html` : vous collectez alors des données personnelles.

## 5. Mise en ligne (GitHub Pages)

1. Dans le dépôt GitHub : *Settings → Pages*.
2. Source : branche `main`, dossier `/ (root)`.
3. Le site est publié à l'adresse `https://<votre-compte>.github.io/<dépôt>/`.
4. Mettez à jour l'adresse du site (voir plus haut).

N'importe quel hébergement de fichiers statiques convient (Netlify, Cloudflare Pages, votre hébergeur…).

## 6. Vérifications manuelles conseillées après une modification

- Ouvrir la page en thème clair **et** sombre.
- Réduire la fenêtre à ~320 px de large : pas de défilement horizontal.
- Parcourir la page au clavier (Tab) : le focus reste visible.
- Cliquer chaque lien du menu et du pied de page.

## 7. Dépannage

| Problème | Cause probable / solution |
|---|---|
| La favicon ne change pas | Cache du navigateur : Ctrl+F5, ou fenêtre privée. |
| Le thème ne se souvient pas du choix | Navigation privée, ou stockage du navigateur bloqué : le site suit alors le thème du système. |
| Une ressource externe est bloquée | La CSP n'autorise que les fichiers du site : ajoutez le domaine voulu dans la balise `Content-Security-Policy`. |
| `npm start` échoue | Node.js n'est pas installé : utilisez Python ou ouvrez `index.html`. |
