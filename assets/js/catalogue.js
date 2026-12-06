/*
 * Catalogue du site : liste des chapitres et des ressources.
 * Pour ajouter une ressource : déposer le fichier dans ressources/<matière>/<chapitre>/
 * puis ajouter une entrée à la liste "contenus" (copier une entrée existante).
 *  types  : un ou plusieurs parmi "cours", "exerciseur", "simulation"
 *  liens  : autres chapitres concernés (une autre matière -> ressource transversale)
 *  mobile : true pour une version conçue pour le téléphone
 */
window.CATALOGUE = {
 "types": {
  "cours": "Cours",
  "exerciseur": "Exerciseur",
  "simulation": "Simulation / animation"
 },
 "matieres": {
  "maths": {
   "nom": "Mathématiques",
   "chapitres": [
    {
     "id": "m-automatismes",
     "titre": "Automatismes et calcul"
    },
    {
     "id": "m-proportionnalite",
     "titre": "Proportionnalité et pourcentages"
    },
    {
     "id": "m-fonctions",
     "titre": "Fonctions et variations"
    },
    {
     "id": "m-derivee",
     "titre": "Dérivée"
    },
    {
     "id": "m-logarithmes",
     "titre": "Logarithmes et exponentielles"
    },
    {
     "id": "m-statistiques",
     "titre": "Statistiques"
    },
    {
     "id": "m-probabilites",
     "titre": "Probabilités"
    },
    {
     "id": "m-trigonometrie",
     "titre": "Trigonométrie"
    },
    {
     "id": "m-vecteurs",
     "titre": "Vecteurs"
    }
   ]
  },
  "sciences": {
   "nom": "Physique-chimie",
   "chapitres": [
    {
     "id": "s-grandeurs",
     "titre": "Grandeurs, unités et mesures"
    },
    {
     "id": "s-electricite",
     "titre": "Électricité"
    },
    {
     "id": "s-mouvement",
     "titre": "Décrire le mouvement"
    },
    {
     "id": "s-forces",
     "titre": "Forces et équilibre"
    },
    {
     "id": "s-fluides",
     "titre": "Pression et fluides"
    },
    {
     "id": "s-thermique",
     "titre": "Température et thermique"
    },
    {
     "id": "s-matiere",
     "titre": "Structure de la matière"
    },
    {
     "id": "s-solutions",
     "titre": "Solutions, pH et réactions chimiques"
    },
    {
     "id": "s-acoustique",
     "titre": "Son et acoustique"
    },
    {
     "id": "s-lumiere",
     "titre": "Lumière, couleurs et ondes"
    },
    {
     "id": "s-univers",
     "titre": "Terre et Univers"
    }
   ]
  }
 },
 "contenus": [
  {
   "id": "pourcentages-exo",
   "titre": "Exerciseur : calculer avec les pourcentages",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-proportionnalite",
   "liens": [],
   "mobile": true,
   "url": "contenus/maths/pourcentages/index.html",
   "resume": "Taux, hausse, baisse, coefficient multiplicateur, correction immédiate."
  },
  {
   "id": "loi-ohm-anim",
   "titre": "Simulation : la loi d'Ohm",
   "types": [
    "simulation"
   ],
   "chapitre": "s-electricite",
   "liens": [
    "m-proportionnalite",
    "m-fonctions"
   ],
   "mobile": true,
   "url": "contenus/sciences/loi-ohm/index.html",
   "resume": "Faire varier U et R, relever les mesures, tracer U = f(I)."
  },
  {
   "id": "automatismes-exerciseur-mobile",
   "titre": "Automatismes en maths : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-automatismes",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/automatismes/automatismes-exerciseur-mobile.html",
   "resume": "Questions flash d'automatismes, tirées au hasard."
  },
  {
   "id": "variations-exerciseur-mobile",
   "titre": "Variations de fonctions : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/fonctions/variations-exerciseur-mobile.html",
   "resume": "Sens de variation, tableau, extremums."
  },
  {
   "id": "variations-en-situation-mobile",
   "titre": "Variations en situation : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/fonctions/variations-en-situation-mobile.html",
   "resume": "Étudier des variations dans des situations concrètes."
  },
  {
   "id": "variation-fonctions-cours",
   "titre": "Variation des fonctions : cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-fonctions",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/fonctions/variation-fonctions-cours.html",
   "resume": "Lire une courbe, sens de variation, tableau de variations, maximum et minimum."
  },
  {
   "id": "variation-fonctions-exercices",
   "titre": "Variation des fonctions : exercices interactifs",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/fonctions/variation-fonctions-exercices.html",
   "resume": "Valeurs renouvelées à chaque clic."
  },
  {
   "id": "derivee-cours",
   "titre": "Fonction dérivée et étude des variations : cours interactif",
   "types": [
    "cours"
   ],
   "chapitre": "m-derivee",
   "liens": [
    "m-fonctions"
   ],
   "mobile": false,
   "url": "ressources/maths/derivee/derivee-cours.html",
   "resume": "Nombre dérivé, tangente, signe de la dérivée, curseurs à manipuler."
  },
  {
   "id": "derivee-exercices",
   "titre": "Fonction dérivée : exercices interactifs",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-derivee",
   "liens": [
    "m-fonctions"
   ],
   "mobile": false,
   "url": "ressources/maths/derivee/derivee-exercices.html",
   "resume": "Exercices à valeurs variables avec rappel de cours."
  },
  {
   "id": "derivee-bases-mobile",
   "titre": "Dérivée : les bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-derivee",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/derivee/derivee-bases-mobile.html",
   "resume": "Exerciseur sur les bases de la dérivée."
  },
  {
   "id": "derivee-complet-mobile",
   "titre": "Dérivée : tangentes et optimisation",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-derivee",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/derivee/derivee-complet-mobile.html",
   "resume": "Exerciseur complet : tangentes et optimisation."
  },
  {
   "id": "derivee-pentes-vitesses",
   "titre": "La dérivée : pentes, vitesses, optimisation",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "m-derivee",
   "liens": [
    "s-mouvement"
   ],
   "mobile": false,
   "url": "ressources/maths/derivee/derivee-pentes-vitesses.html",
   "resume": "Mesures en direct, exerciseur et rappel de cours."
  },
  {
   "id": "logarithmes-essentiel",
   "titre": "Logarithmes et exponentielles, l'essentiel",
   "types": [
    "cours"
   ],
   "chapitre": "m-logarithmes",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/logarithmes/logarithmes-essentiel.html",
   "resume": "L'essentiel du cours sur une page."
  },
  {
   "id": "logarithmes-exercices",
   "titre": "Exercices d'application : logarithmes",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logarithmes",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/logarithmes/logarithmes-exercices.html",
   "resume": "Exercices d'application directe avec rappel."
  },
  {
   "id": "statistique-sans-calculatrice-mobile",
   "titre": "Statistique sans calculatrice : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-statistiques",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/statistiques/statistique-sans-calculatrice-mobile.html",
   "resume": "Moyenne, médiane, étendue... de tête."
  },
  {
   "id": "probabilites-cours",
   "titre": "Cours de probabilités",
   "types": [
    "cours"
   ],
   "chapitre": "m-probabilites",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/probabilites/probabilites-cours.html",
   "resume": "Tableaux croisés, arbres pondérés, probabilités conditionnelles, indépendance."
  },
  {
   "id": "probabilites-exercices",
   "titre": "Exercices de probabilités",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/probabilites/probabilites-exercices.html",
   "resume": "Sept séries à valeurs tirées au hasard."
  },
  {
   "id": "probabilites-exerciseur-mobile",
   "titre": "Probabilités : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/probabilites/probabilites-exerciseur-mobile.html",
   "resume": "Exerciseur de probabilités."
  },
  {
   "id": "probabilites-arbres-tableaux-mobile",
   "titre": "Probabilités : arbres et tableaux (bases)",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/probabilites/probabilites-arbres-tableaux-mobile.html",
   "resume": "Arbres et tableaux, niveau de base."
  },
  {
   "id": "probabilites-conditionnelles-mobile",
   "titre": "Probabilités : conditionnelles et indépendance",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/probabilites/probabilites-conditionnelles-mobile.html",
   "resume": "Probabilités conditionnelles et indépendance."
  },
  {
   "id": "probabilites-jeux-de-hasard",
   "titre": "Probabilités : jeux de hasard",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/probabilites/probabilites-jeux-de-hasard.html",
   "resume": "Roue, roulette, dés, cartes... tirages simulés pour vérifier ses réponses."
  },
  {
   "id": "trigonometrie-cours",
   "titre": "Cours de trigonométrie",
   "types": [
    "cours"
   ],
   "chapitre": "m-trigonometrie",
   "liens": [
    "s-electricite"
   ],
   "mobile": false,
   "url": "ressources/maths/trigonometrie/trigonometrie-cours.html",
   "resume": "Du cercle trigonométrique à la grandeur sinusoïdale, figures à manipuler."
  },
  {
   "id": "trigonometrie-exercices",
   "titre": "Exercices de trigonométrie",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/trigonometrie/trigonometrie-exercices.html",
   "resume": "Neuf séries à valeurs tirées au hasard."
  },
  {
   "id": "trigonometrie-synthese",
   "titre": "Trigonométrie : synthèse du cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-trigonometrie",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/trigonometrie/trigonometrie-synthese.html",
   "resume": "L'essentiel : cercle trigonométrique, radians, sinus et cosinus."
  },
  {
   "id": "trigonometrie-exercices-application",
   "titre": "Trigonométrie : exercices d'application",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/trigonometrie/trigonometrie-exercices-application.html",
   "resume": "Exercices d'application directe à valeurs variables."
  },
  {
   "id": "trigonometrie-exerciseur-mobile",
   "titre": "Trigonométrie : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/trigonometrie/trigonometrie-exerciseur-mobile.html",
   "resume": "Exerciseur de trigonométrie."
  },
  {
   "id": "trigonometrie-essentiel-mobile",
   "titre": "Trigo essentiel : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/trigonometrie/trigonometrie-essentiel-mobile.html",
   "resume": "Les incontournables."
  },
  {
   "id": "trigonometrie-progressif-mobile",
   "titre": "Trigonométrie : l'exerciseur progressif",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/trigonometrie/trigonometrie-progressif-mobile.html",
   "resume": "Difficulté croissante."
  },
  {
   "id": "trigonometrie-avance-mobile",
   "titre": "Trigo avancé : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "liens": [],
   "mobile": true,
   "url": "ressources/maths/trigonometrie/trigonometrie-avance-mobile.html",
   "resume": "Niveau avancé."
  },
  {
   "id": "resolution-graphique-sinus-mobile",
   "titre": "Résoudre sin(ωt + φ) = a : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "liens": [
    "s-electricite"
   ],
   "mobile": true,
   "url": "ressources/maths/trigonometrie/resolution-graphique-sinus-mobile.html",
   "resume": "Résolution graphique d'équations avec un sinus."
  },
  {
   "id": "vecteurs-synthese",
   "titre": "Vecteurs du plan : synthèse du cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-vecteurs",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/vecteurs/vecteurs-synthese.html",
   "resume": "Représentants, vecteurs égaux, somme, coordonnées."
  },
  {
   "id": "vecteurs-exercices",
   "titre": "Vecteurs du plan : exercices interactifs",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-vecteurs",
   "liens": [],
   "mobile": false,
   "url": "ressources/maths/vecteurs/vecteurs-exercices.html",
   "resume": "Exercices d'application directe à valeurs variables."
  },
  {
   "id": "vecteurs-deplacements-forces",
   "titre": "Les vecteurs : déplacements, vitesses, forces, champs",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "m-vecteurs",
   "liens": [
    "s-forces",
    "s-mouvement"
   ],
   "mobile": false,
   "url": "ressources/maths/vecteurs/vecteurs-deplacements-forces.html",
   "resume": "Mesures en direct, exerciseur et rappel de cours."
  },
  {
   "id": "grandeurs-unites-prefixes",
   "titre": "Grandeurs, unités et préfixes : le cours animé",
   "types": [
    "cours"
   ],
   "chapitre": "s-grandeurs",
   "liens": [
    "m-automatismes"
   ],
   "mobile": false,
   "url": "ressources/sciences/grandeurs/grandeurs-unites-prefixes.html",
   "resume": "Unités du SI et préfixes, en animations pas à pas."
  },
  {
   "id": "conversion-unites",
   "titre": "La conversion d'unités : cours et exerciseur",
   "types": [
    "cours",
    "exerciseur"
   ],
   "chapitre": "s-grandeurs",
   "liens": [
    "m-automatismes"
   ],
   "mobile": false,
   "url": "ressources/sciences/grandeurs/conversion-unites.html",
   "resume": "Cours pas à pas, questions tirées au hasard."
  },
  {
   "id": "conversion-unites-mobile",
   "titre": "La conversion d'unités",
   "types": [
    "cours",
    "exerciseur"
   ],
   "chapitre": "s-grandeurs",
   "liens": [
    "m-automatismes"
   ],
   "mobile": true,
   "url": "ressources/sciences/grandeurs/conversion-unites-mobile.html",
   "resume": "Version téléphone du cours-exerciseur."
  },
  {
   "id": "voyage-des-electrons",
   "titre": "Le voyage des électrons",
   "types": [
    "simulation"
   ],
   "chapitre": "s-electricite",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/electricite/voyage-des-electrons.html",
   "resume": "Tension et intensité représentées par le mouvement des électrons."
  },
  {
   "id": "voyage-des-electrons-questionnaire",
   "titre": "Le voyage des électrons, avec questionnaire",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/electricite/voyage-des-electrons-questionnaire.html",
   "resume": "La même animation, suivie d'un questionnaire."
  },
  {
   "id": "tension-alternative-cours",
   "titre": "La tension alternative : cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "liens": [
    "m-trigonometrie"
   ],
   "mobile": false,
   "url": "ressources/sciences/electricite/tension-alternative-cours.html",
   "resume": "Tension continue ou alternative, lecture à l'oscilloscope."
  },
  {
   "id": "tension-alternative-exercices",
   "titre": "Entraînement : la tension alternative",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "liens": [
    "m-trigonometrie"
   ],
   "mobile": false,
   "url": "ressources/sciences/electricite/tension-alternative-exercices.html",
   "resume": "Nouvelles valeurs à chaque exercice."
  },
  {
   "id": "valeur-efficace",
   "titre": "Pourquoi la valeur efficace ?",
   "types": [
    "cours",
    "simulation"
   ],
   "chapitre": "s-electricite",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/electricite/valeur-efficace.html",
   "resume": "Caractériser une tension alternative par une seule valeur."
  },
  {
   "id": "gbf-oscilloscope",
   "titre": "GBF et oscilloscope",
   "types": [
    "simulation"
   ],
   "chapitre": "s-electricite",
   "liens": [
    "m-trigonometrie"
   ],
   "mobile": false,
   "url": "ressources/sciences/electricite/gbf-oscilloscope.html",
   "resume": "Régler le GBF et lire la tension à l'oscilloscope."
  },
  {
   "id": "oscilloscope-exerciseur",
   "titre": "Exerciseur : lire une tension à l'oscilloscope",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/electricite/oscilloscope-exerciseur.html",
   "resume": "Période, fréquence, amplitude à lire sur l'écran."
  },
  {
   "id": "alternateur",
   "titre": "Alternateur en mouvement",
   "types": [
    "simulation"
   ],
   "chapitre": "s-electricite",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/electricite/alternateur.html",
   "resume": "Un aimant tourne devant deux bobines : naissance d'une tension alternative."
  },
  {
   "id": "reseau-electrique",
   "titre": "Le réseau électrique français, de la centrale à la prise",
   "types": [
    "simulation"
   ],
   "chapitre": "s-electricite",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/electricite/reseau-electrique.html",
   "resume": "Schéma, vue illustrée, intérêt de la haute tension, visite guidée."
  },
  {
   "id": "decrire-mouvement-cours",
   "titre": "Décrire le mouvement : cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-mouvement",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/mouvement/decrire-mouvement-cours.html",
   "resume": "Système, référentiel, trajectoire, vitesse, rotation."
  },
  {
   "id": "decrire-mouvement-exercices",
   "titre": "Décrire le mouvement : exercices",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mouvement",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/mouvement/decrire-mouvement-exercices.html",
   "resume": "Douze exercices, valeurs renouvelées, indices."
  },
  {
   "id": "referentiel",
   "titre": "Le référentiel",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mouvement",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/mouvement/referentiel.html",
   "resume": "Immobile ou en mouvement ? Tout dépend du référentiel."
  },
  {
   "id": "trois-mouvements",
   "titre": "Les trois mouvements",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mouvement",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/mouvement/trois-mouvements.html",
   "resume": "Rectiligne uniforme, uniformément accéléré, circulaire uniforme."
  },
  {
   "id": "mesurer-100-metres",
   "titre": "Mesurer sur 100 mètres (version A)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mouvement",
   "liens": [
    "m-proportionnalite"
   ],
   "mobile": false,
   "url": "ressources/sciences/mouvement/mesurer-100-metres.html",
   "resume": "On arrête le chronomètre quand on veut."
  },
  {
   "id": "mesurer-100-metres-b",
   "titre": "Mesurer sur 100 mètres (version B)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mouvement",
   "liens": [
    "m-proportionnalite"
   ],
   "mobile": false,
   "url": "ressources/sciences/mouvement/mesurer-100-metres-b.html",
   "resume": "On lance le chronomètre et on observe."
  },
  {
   "id": "frequence-rotation",
   "titre": "Mesurer une fréquence de rotation (version A)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mouvement",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/mouvement/frequence-rotation.html",
   "resume": "Compter les tours au chronomètre."
  },
  {
   "id": "frequence-rotation-b",
   "titre": "Mesurer une fréquence de rotation (version B)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mouvement",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/mouvement/frequence-rotation-b.html",
   "resume": "Variante de la même activité."
  },
  {
   "id": "forces-poids-cours",
   "titre": "Les forces, le poids, équilibres à 2 et 3 forces : cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-forces",
   "liens": [
    "m-vecteurs"
   ],
   "mobile": false,
   "url": "ressources/sciences/forces/forces-poids-cours.html",
   "resume": "Force, action-réaction, poids, équilibres."
  },
  {
   "id": "forces-poids-exercices",
   "titre": "Exercices : les forces et le poids",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-forces",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/forces/forces-poids-exercices.html",
   "resume": "Énoncés tirés au hasard."
  },
  {
   "id": "pesanteur-3d",
   "titre": "La pesanteur en 3D",
   "types": [
    "simulation"
   ],
   "chapitre": "s-forces",
   "liens": [
    "s-univers"
   ],
   "mobile": false,
   "url": "ressources/sciences/forces/pesanteur-3d.html",
   "resume": "Le poids sur Terre, dans la chute, dans l'espace et sur les astres."
  },
  {
   "id": "labo-3-forces",
   "titre": "Laboratoire : équilibre à 3 forces (version A)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-forces",
   "liens": [
    "m-vecteurs"
   ],
   "mobile": false,
   "url": "ressources/sciences/forces/labo-3-forces.html",
   "resume": "Table à dynamomètres avec lecture numérique."
  },
  {
   "id": "labo-3-forces-b",
   "titre": "Laboratoire : équilibre à 3 forces (version B)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-forces",
   "liens": [
    "m-vecteurs"
   ],
   "mobile": false,
   "url": "ressources/sciences/forces/labo-3-forces-b.html",
   "resume": "Cadrans agrandis au survol."
  },
  {
   "id": "labo-3-forces-c",
   "titre": "Laboratoire : équilibre à 3 forces (version C)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-forces",
   "liens": [
    "m-vecteurs"
   ],
   "mobile": false,
   "url": "ressources/sciences/forces/labo-3-forces-c.html",
   "resume": "Seules les indications des dynamomètres et du rapporteur."
  },
  {
   "id": "pression-profondeur",
   "titre": "Pression et profondeur : le sous-marin",
   "types": [
    "simulation"
   ],
   "chapitre": "s-fluides",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/fluides/pression-profondeur.html",
   "resume": "P = P₀ + ρgh en plongée."
  },
  {
   "id": "pression-atmosphere",
   "titre": "Pression et température dans l'atmosphère",
   "types": [
    "simulation"
   ],
   "chapitre": "s-fluides",
   "liens": [
    "s-thermique"
   ],
   "mobile": false,
   "url": "ressources/sciences/fluides/pression-atmosphere.html",
   "resume": "Monter en altitude à travers les couches de l'atmosphère."
  },
  {
   "id": "dynamique-fluides",
   "titre": "Dynamique des fluides : débit, conservation, Bernoulli",
   "types": [
    "simulation"
   ],
   "chapitre": "s-fluides",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/fluides/dynamique-fluides.html",
   "resume": "Trois animations sur le débit et la relation de Bernoulli."
  },
  {
   "id": "gaz-parfait",
   "titre": "Gaz parfait : PV = nRT",
   "types": [
    "simulation"
   ],
   "chapitre": "s-fluides",
   "liens": [
    "s-thermique"
   ],
   "mobile": false,
   "url": "ressources/sciences/fluides/gaz-parfait.html",
   "resume": "Faire varier P, V, n et T."
  },
  {
   "id": "changements-etat",
   "titre": "Changements d'état et chaleurs latentes",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-thermique",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/thermique/changements-etat.html",
   "resume": "Mesures en direct, exerciseur et rappel de cours."
  },
  {
   "id": "echelle-temperatures",
   "titre": "La température, du zéro absolu aux extrêmes",
   "types": [
    "cours"
   ],
   "chapitre": "s-thermique",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/thermique/echelle-temperatures.html",
   "resume": "Parcourir l'échelle des températures en animations."
  },
  {
   "id": "histoire-atome",
   "titre": "L'atome, de Démocrite à aujourd'hui",
   "types": [
    "cours"
   ],
   "chapitre": "s-matiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/matiere/histoire-atome.html",
   "resume": "Histoire des modèles de l'atome en animations."
  },
  {
   "id": "atomes-ions-molecules",
   "titre": "Atomes, ions, molécules",
   "types": [
    "simulation"
   ],
   "chapitre": "s-matiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/matiere/atomes-ions-molecules.html",
   "resume": "De l'atome à l'ion, mise en commun d'électrons."
  },
  {
   "id": "modele-atomique-3d",
   "titre": "Modèle atomique 3D",
   "types": [
    "simulation"
   ],
   "chapitre": "s-matiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/matiere/modele-atomique-3d.html",
   "resume": "Noyau et nuage électronique de chaque élément, en 3D."
  },
  {
   "id": "tableau-periodique",
   "titre": "Tableau périodique interactif",
   "types": [
    "cours"
   ],
   "chapitre": "s-matiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/matiere/tableau-periodique.html",
   "resume": "Nature et état physique de chaque élément."
  },
  {
   "id": "datation-isotopique",
   "titre": "La datation isotopique",
   "types": [
    "cours",
    "simulation"
   ],
   "chapitre": "s-matiere",
   "liens": [
    "m-logarithmes"
   ],
   "mobile": false,
   "url": "ressources/sciences/matiere/datation-isotopique.html",
   "resume": "La radioactivité comme horloge."
  },
  {
   "id": "caracteriser-solution",
   "titre": "Caractériser une solution : cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/solutions/caracteriser-solution.html",
   "resume": "Verrerie, pictogrammes, atomes, ions, concentration."
  },
  {
   "id": "caracteriser-solution-entrainement",
   "titre": "Caractériser une solution : entraînement",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/solutions/caracteriser-solution-entrainement.html",
   "resume": "Six exercices à valeurs variables."
  },
  {
   "id": "dosage-ph",
   "titre": "Dosage pH-métrique",
   "types": [
    "simulation"
   ],
   "chapitre": "s-solutions",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/solutions/dosage-ph.html",
   "resume": "TP virtuel : titrer un liquide courant."
  },
  {
   "id": "ph-piscine",
   "titre": "pH de la piscine",
   "types": [
    "simulation"
   ],
   "chapitre": "s-solutions",
   "liens": [
    "m-logarithmes"
   ],
   "mobile": false,
   "url": "ressources/sciences/solutions/ph-piscine.html",
   "resume": "Pourquoi on raisonne avec le pH."
  },
  {
   "id": "tests-ions-simple",
   "titre": "Tests de reconnaissance d'ions (version simple)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-solutions",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/solutions/tests-ions-simple.html",
   "resume": "Identifier les ions de quatre solutions mystère."
  },
  {
   "id": "tests-ions",
   "titre": "Tests de reconnaissance d'ions (version complète)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-solutions",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/solutions/tests-ions.html",
   "resume": "Identifier les ions de quatre solutions mystère."
  },
  {
   "id": "equations-combustion",
   "titre": "Équilibrer les équations de combustion",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/solutions/equations-combustion.html",
   "resume": "Les molécules se dessinent selon les coefficients."
  },
  {
   "id": "equations-combustion-mobile",
   "titre": "Équilibrer les équations de combustion",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "liens": [],
   "mobile": true,
   "url": "ressources/sciences/solutions/equations-combustion-mobile.html",
   "resume": "Version téléphone."
  },
  {
   "id": "raffinage-petrole",
   "titre": "Le raffinage du pétrole",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "liens": [
    "s-thermique"
   ],
   "mobile": false,
   "url": "ressources/sciences/solutions/raffinage-petrole.html",
   "resume": "Colonne de distillation fractionnée, animation et exercices."
  },
  {
   "id": "acoustique-cours",
   "titre": "Acoustique : cours interactif",
   "types": [
    "cours"
   ],
   "chapitre": "s-acoustique",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/acoustique/acoustique-cours.html",
   "resume": "Hauteur, niveau sonore, période et fréquence, oreille, isolation."
  },
  {
   "id": "acoustique-exercices",
   "titre": "Acoustique : exercices interactifs",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-acoustique",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/acoustique/acoustique-exercices.html",
   "resume": "Valeurs différentes à chaque essai."
  },
  {
   "id": "son-hauteur-timbre-intensite",
   "titre": "Le son : hauteur, timbre et intensité",
   "types": [
    "cours"
   ],
   "chapitre": "s-acoustique",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/acoustique/son-hauteur-timbre-intensite.html",
   "resume": "Cours animé, sons synthétisés par le navigateur."
  },
  {
   "id": "son-decibels",
   "titre": "Le son et les décibels",
   "types": [
    "cours",
    "simulation"
   ],
   "chapitre": "s-acoustique",
   "liens": [
    "m-logarithmes"
   ],
   "mobile": false,
   "url": "ressources/sciences/acoustique/son-decibels.html",
   "resume": "Pourquoi une échelle logarithmique pour le son."
  },
  {
   "id": "atelier-timbres",
   "titre": "Atelier des timbres",
   "types": [
    "simulation"
   ],
   "chapitre": "s-acoustique",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/acoustique/atelier-timbres.html",
   "resume": "Écouter et visualiser fréquence et timbre."
  },
  {
   "id": "banc-isolation-phonique",
   "titre": "Banc d'isolation phonique",
   "types": [
    "simulation"
   ],
   "chapitre": "s-acoustique",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/acoustique/banc-isolation-phonique.html",
   "resume": "Buzzer, caisson et sonomètre."
  },
  {
   "id": "sonometre-isolation",
   "titre": "Sonomètre d'isolation",
   "types": [
    "simulation"
   ],
   "chapitre": "s-acoustique",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/acoustique/sonometre-isolation.html",
   "resume": "Matériau, épaisseur et balayage en fréquence."
  },
  {
   "id": "mesurer-avec-ondes",
   "titre": "Mesurer avec des ondes : écho, sonar, échographie, radar",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-acoustique",
   "liens": [
    "s-lumiere"
   ],
   "mobile": false,
   "url": "ressources/sciences/acoustique/mesurer-avec-ondes.html",
   "resume": "Émettre, mesurer la durée de l'écho, calculer une distance."
  },
  {
   "id": "mesurer-avec-ondes-mobile",
   "titre": "Mesurer avec des ondes",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-acoustique",
   "liens": [
    "s-lumiere"
   ],
   "mobile": true,
   "url": "ressources/sciences/acoustique/mesurer-avec-ondes-mobile.html",
   "resume": "Version téléphone."
  },
  {
   "id": "couleurs-cours",
   "titre": "Couleurs et lumière : cours interactif",
   "types": [
    "cours"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/couleurs-cours.html",
   "resume": "Prisme, longueur d'onde, spectres, synthèses additive et soustractive."
  },
  {
   "id": "couleurs-exercices",
   "titre": "Couleurs et lumière : exercices interactifs",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/couleurs-exercices.html",
   "resume": "14 exercices, valeurs renouvelées."
  },
  {
   "id": "couleurs-animation",
   "titre": "Couleurs et lumière : animation guidée",
   "types": [
    "simulation"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/couleurs-animation.html",
   "resume": "Synthèses, filtres, objets éclairés, en pas à pas."
  },
  {
   "id": "couleurs-animation-manuelle",
   "titre": "Couleurs et lumière : version manuelle",
   "types": [
    "simulation"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/couleurs-animation-manuelle.html",
   "resume": "À toi de régler sources et filtres."
  },
  {
   "id": "reflexion-refraction-cours",
   "titre": "Réflexion et réfraction : cours interactif",
   "types": [
    "cours"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/reflexion-refraction-cours.html",
   "resume": "Propagation, réflexion, réfraction, réflexion totale, quiz."
  },
  {
   "id": "reflexion-refraction-exercices",
   "titre": "Réflexion et réfraction : exercices interactifs",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/reflexion-refraction-exercices.html",
   "resume": "16 exercices."
  },
  {
   "id": "simulation-reflexion",
   "titre": "Simulation : loi de la réflexion",
   "types": [
    "simulation"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/simulation-reflexion.html",
   "resume": "Laser et angle d'incidence réglables."
  },
  {
   "id": "simulation-refraction",
   "titre": "Simulation : loi de la réfraction",
   "types": [
    "simulation"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/simulation-refraction.html",
   "resume": "Matériau fictif, indice et angle réglables."
  },
  {
   "id": "ondes-em-cours",
   "titre": "Les ondes électromagnétiques : le cours animé (version A)",
   "types": [
    "cours"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/ondes-em-cours.html",
   "resume": "Cours animé en étapes."
  },
  {
   "id": "ondes-em-cours-b",
   "titre": "Les ondes électromagnétiques : le cours animé (version EB)",
   "types": [
    "cours"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/ondes-em-cours-b.html",
   "resume": "Variante avec consigne d'introduction."
  },
  {
   "id": "ondes-em-mesures",
   "titre": "Les ondes électromagnétiques : mesurer et classer",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/lumiere/ondes-em-mesures.html",
   "resume": "Mesurer longueur d'onde et période, classer les ondes."
  },
  {
   "id": "echelles-univers-3d",
   "titre": "Échelles de l'Univers, du Système solaire au Groupe local",
   "types": [
    "simulation"
   ],
   "chapitre": "s-univers",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/univers/echelles-univers-3d.html",
   "resume": "Animation 3D du Système solaire et au-delà."
  },
  {
   "id": "terre-soleil-lune-3d",
   "titre": "La Terre, le Soleil et la Lune",
   "types": [
    "simulation"
   ],
   "chapitre": "s-univers",
   "liens": [],
   "mobile": false,
   "url": "ressources/sciences/univers/terre-soleil-lune-3d.html",
   "resume": "Animation 3D, date et heure réglables."
  },
  {
   "id": "echelle-richter",
   "titre": "L'échelle de Richter",
   "types": [
    "simulation"
   ],
   "chapitre": "s-univers",
   "liens": [
    "m-logarithmes"
   ],
   "mobile": false,
   "url": "ressources/sciences/univers/echelle-richter.html",
   "resume": "Une magnitude de plus : dix fois plus d'amplitude."
  }
 ]
};
