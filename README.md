# Maths-Sciences LP : prototype de site

Site statique (HTML, CSS, JavaScript, sans base de données ni compte) de cours, exerciseurs et animations pour le lycée professionnel.
Il s'ouvre directement en double-cliquant sur `index.html`, sans installation, et peut être mis en ligne gratuitement.

## Arborescence

```
index.html                  Accueil : choix de la matière + contenus disponibles
maths/index.html            Maths, contenus classés par chapitre
sciences/index.html         Sciences, contenus classés par chapitre
mobile/index.html           Versions optimisées pour mobile, par matière puis par chapitre
ressources/<matière>/<chapitre>/*.html   Les ressources de thierry, une page HTML chacune
vignettes/<id>.jpg          Vignette de chaque ressource (capture de son écran d'accueil, 480 × 300)
assets/css/style.css        Mise en forme commune (adaptée téléphone, impression)
assets/js/catalogue.js      LA liste des chapitres et contenus (seul fichier à modifier pour classer)
assets/js/site.js           Affichage des menus, cartes et filtres
```

## Classement

- Deux catégories : Maths et Sciences. Pas de classement par niveau scolaire.
- Dans chaque catégorie, les chapitres (probabilités, trigonométrie... électricité, mécanique, lumière et ondes...).
- Trois entrées : Maths, Sciences et Versions optimisées mobile (les ressources marquées `mobile: true`, rangées à part, par matière puis par chapitre).
- Dans chaque chapitre : « Cours », « Exerciseurs », « Simulations et animations ».
  Une ressource est rangée selon le premier type indiqué dans `types`.
- Chaque ressource a une vignette et deux boutons : « Ouvrir » et « Télécharger » (le fichier HTML, utilisable hors ligne).

## Ajouter une ressource

1. Déposer le fichier HTML dans `ressources/<matière>/<chapitre>/` (nom sans espace ni accent, de préférence).
2. Ajouter une entrée dans la liste `contenus` de `assets/js/catalogue.js` en copiant une entrée existante :
   `titre`, `types` (un ou plusieurs parmi "cours", "exerciseur", "simulation"), `chapitre`, `mobile` (true/false), `url` (chemin du fichier), `resume`.
3. Ajouter sa vignette dans `vignettes/<id>.jpg` (capture d'écran, 480 × 300 pixels). Sans vignette, la carte s'affiche quand même.
4. La ressource apparaît automatiquement dans son chapitre, dans la bonne rubrique.

Ajouter un chapitre : une ligne dans `matieres.maths.chapitres` ou `matieres.sciences.chapitres`.

## Mise en ligne gratuite (GitHub Pages)

1. Créer un compte GitHub, puis un dépôt public (par exemple `maths-sciences-lp`).
2. Déposer tout le contenu de ce dossier dans le dépôt (bouton « Add file › Upload files »).
3. Dans le dépôt : Settings › Pages › Source « Deploy from a branch », branche `main`, dossier `/ (root)`.
4. Le site est accessible à l'adresse `https://<compte>.github.io/maths-sciences-lp/`, en libre accès.

Alternatives équivalentes : la Forge des communs numériques éducatifs (forge.apps.education.fr, pages GitLab réservées aux agents de l'Éducation nationale), Netlify ou Cloudflare Pages (glisser-déposer le dossier).

## Licence

© 2026 Thierry Pasquier. Ressources et code du site sont mis à disposition sous licence [Creative Commons Attribution - Partage dans les Mêmes Conditions 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) : vous pouvez les partager et les adapter, à condition de créditer l'auteur et de diffuser vos adaptations sous la même licence. Texte complet dans le fichier [LICENSE](LICENSE).
