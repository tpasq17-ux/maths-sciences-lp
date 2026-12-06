# Maths-Sciences LP : prototype de site

Site statique (HTML, CSS, JavaScript, sans base de données ni compte) de cours, exerciseurs et animations pour le lycée professionnel.
Il s'ouvre directement en double-cliquant sur `index.html`, sans installation, et peut être mis en ligne gratuitement.

## Arborescence

```
index.html                  Accueil : choix de la matière + contenus disponibles
maths/index.html            Maths, contenus classés par chapitre
sciences/index.html         Physique-chimie, contenus classés par chapitre
transversal/index.html      Ressources rattachées aux deux matières (calculé automatiquement)
types/index.html            Toutes les ressources regroupées par type (cours, exerciseur, simulation, version mobile)
ressources/<matière>/<chapitre>/*.html   Les ressources de thierry, une page HTML chacune
vignettes/<id>.jpg          Vignette de chaque ressource (capture de son écran d'accueil, 480 × 300)
assets/css/style.css        Mise en forme commune (adaptée téléphone, impression)
assets/js/catalogue.js      LA liste des chapitres et contenus (seul fichier à modifier pour classer)
assets/js/site.js           Affichage des menus, cartes et filtres
```

## Classement

- Par matière puis par chapitre, sans niveau scolaire. Maths et physique-chimie sont séparées ; seules les ressources sur les unités de mesure sont communes (page « Transversal »).
- Dans chaque chapitre, les versions mobiles sont regroupées à part, sous les autres ressources.
- Chaque ressource a une vignette et deux boutons : « Ouvrir » et « Télécharger » (le fichier HTML, utilisable hors ligne).
- Par type de ressource : Cours, Exerciseur, Simulation / animation. Une ressource peut avoir plusieurs types (ex. cours + exerciseur). La mention « Version mobile » s'ajoute aux ressources conçues pour le téléphone.
- Sur les pages Maths et Physique-chimie : recherche, filtre par type, filtre « Version mobile », et bouton « Classer par : Chapitre / Type de ressource ».

## Ajouter une ressource

1. Déposer le fichier HTML dans `ressources/<matière>/<chapitre>/` (nom sans espace ni accent, de préférence).
2. Ajouter une entrée dans la liste `contenus` de `assets/js/catalogue.js` en copiant une entrée existante :
   `titre`, `types` (un ou plusieurs parmi "cours", "exerciseur", "simulation"), `chapitre`, `liens` (laisser `[]` ; à remplir seulement pour une ressource commune aux deux matières), `mobile` (true/false), `url` (chemin du fichier), `resume`.
3. Ajouter sa vignette dans `vignettes/<id>.jpg` (capture d'écran, 480 × 300 pixels). Sans vignette, la carte s'affiche quand même.
4. La ressource apparaît automatiquement dans son chapitre, dans « Transversal » si elle touche les deux matières, et dans les classements par type.

Ajouter un chapitre : une ligne dans `matieres.maths.chapitres` ou `matieres.sciences.chapitres`.

## Mise en ligne gratuite (GitHub Pages)

1. Créer un compte GitHub, puis un dépôt public (par exemple `maths-sciences-lp`).
2. Déposer tout le contenu de ce dossier dans le dépôt (bouton « Add file › Upload files »).
3. Dans le dépôt : Settings › Pages › Source « Deploy from a branch », branche `main`, dossier `/ (root)`.
4. Le site est accessible à l'adresse `https://<compte>.github.io/maths-sciences-lp/`, en libre accès.

Alternatives équivalentes : la Forge des communs numériques éducatifs (forge.apps.education.fr, pages GitLab réservées aux agents de l'Éducation nationale), Netlify ou Cloudflare Pages (glisser-déposer le dossier).

## Licence

Contenus proposés sous CC BY-SA 4.0 (modifiable dans `assets/js/site.js`).
