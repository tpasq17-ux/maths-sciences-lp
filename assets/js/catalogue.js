/*
 * Catalogue du site : liste des chapitres et des ressources.
 * Pour ajouter une ressource : déposer le fichier dans ressources/<matière>/<chapitre>/
 * puis ajouter une entrée à la liste "contenus" (copier une entrée existante).
 *  types  : un ou plusieurs parmi "cours", "exerciseur", "simulation" (le premier décide de la rubrique)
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
     "titre": "Automatismes, calcul et premier degré"
    },
    {
     "id": "m-logique",
     "titre": "Vocabulaire ensembliste et logique"
    },
    {
     "id": "m-algorithmique",
     "titre": "Algorithmique et programmation"
    },
    {
     "id": "m-proportionnalite",
     "titre": "Proportionnalité et calculs commerciaux et financiers"
    },
    {
     "id": "m-suites",
     "titre": "Suites numériques"
    },
    {
     "id": "m-fonctions",
     "titre": "Fonctions et variations"
    },
    {
     "id": "m-polynomes",
     "titre": "Polynômes"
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
     "id": "m-integrales",
     "titre": "Calcul intégral"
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
     "id": "m-geometrie",
     "titre": "Géométrie"
    },
    {
     "id": "m-trigonometrie",
     "titre": "Trigonométrie"
    },
    {
     "id": "m-vecteurs",
     "titre": "Vecteurs et produit scalaire"
    },
    {
     "id": "m-complexes",
     "titre": "Nombres complexes"
    }
   ]
  },
  "sciences": {
   "nom": "Sciences",
   "chapitres": [
    {
     "id": "s-grandeurs",
     "titre": "Grandeurs, unités et mesures"
    },
    {
     "id": "s-securite",
     "titre": "Sécurité"
    },
    {
     "id": "s-electricite",
     "titre": "Électricité et magnétisme"
    },
    {
     "id": "s-mecanique",
     "titre": "Mécanique : mouvement et forces"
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
     "titre": "Chimie : solutions, réactions, pH"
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
   "id": "automatismes-exerciseur-mobile",
   "titre": "Automatismes en maths : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-automatismes",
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
   "mobile": false,
   "url": "ressources/maths/probabilites/probabilites-jeux-de-hasard.html",
   "resume": "Roue, roulette, dés, cartes... tirages simulés pour vérifier ses réponses."
  },
  {
   "id": "trigonometrie-cours-interactif",
   "titre": "Trigonométrie : cours interactif",
   "types": [
    "cours"
   ],
   "chapitre": "m-trigonometrie",
   "mobile": false,
   "url": "ressources/maths/trigonometrie/trigonometrie-cours-interactif.html",
   "resume": "Cercle trigonométrique, radians, cosinus et sinus, valeurs remarquables."
  },
  {
   "id": "trigonometrie-exercices-interactifs",
   "titre": "Trigonométrie : exercices interactifs",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "mobile": false,
   "url": "ressources/maths/trigonometrie/trigonometrie-exercices-interactifs.html",
   "resume": "Exercices à valeurs variables avec correction."
  },
  {
   "id": "cercle-trigonometrique-animations",
   "titre": "Le cercle trigonométrique : animations",
   "types": [
    "simulation"
   ],
   "chapitre": "m-trigonometrie",
   "mobile": false,
   "url": "ressources/maths/trigonometrie/cercle-trigonometrique-animations.html",
   "resume": "Animations du cercle trigonométrique : enroulement, radians, cosinus et sinus."
  },
  {
   "id": "trigonometrie-situations-concretes",
   "titre": "Trigonométrie : situations concrètes",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "mobile": false,
   "url": "ressources/maths/trigonometrie/trigonometrie-situations-concretes.html",
   "resume": "Figures réglables : on cache une grandeur et on la retrouve avec cos, sin ou tan."
  },
  {
   "id": "vecteurs-situations-concretes",
   "titre": "Vecteurs : situations concrètes",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "m-vecteurs",
   "mobile": false,
   "url": "ressources/maths/vecteurs/vecteurs-situations-concretes.html",
   "resume": "Figures réglables sur quadrillage : on cache une grandeur et on la retrouve."
  },
  {
   "id": "suites-arithmetiques-situations-concretes",
   "titre": "Suites arithmétiques : situations concrètes",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "m-suites",
   "mobile": false,
   "url": "ressources/maths/suites/suites-arithmetiques-situations-concretes.html",
   "resume": "Situations animées : on cache un terme, la raison ou le rang et on le retrouve."
  },
  {
   "id": "grandes-mesures-histoire",
   "titre": "Les grandes mesures de l'histoire",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "m-geometrie",
   "mobile": false,
   "url": "ressources/maths/geometrie/grandes-mesures-histoire.html",
   "resume": "Ératosthène, Thalès et la pyramide… : relever les mesures sur l'animation puis trouver le résultat."
  },
  {
   "id": "puissance-energie-maison",
   "titre": "Puissance et énergie à la maison",
   "types": [
    "simulation"
   ],
   "chapitre": "s-electricite",
   "mobile": false,
   "url": "ressources/sciences/electricite/puissance-energie-maison.html",
   "resume": "Appareils d'une maison en régime continu : puissance, intensité, énergie consommée."
  },
  {
   "id": "puissance-energie-maison-exerciseur",
   "titre": "Puissance et énergie à la maison : exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": false,
   "url": "ressources/sciences/electricite/puissance-energie-maison-exerciseur.html",
   "resume": "Mesures en direct, exercices à valeurs aléatoires avec correction et rappel de cours."
  },
  {
   "id": "distance-arret-vehicule",
   "titre": "Distance d'arrêt d'un véhicule",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "m-polynomes",
   "mobile": false,
   "url": "ressources/maths/polynomes/distance-arret-vehicule.html",
   "resume": "Animation de freinage : mesurer distances de réaction et de freinage sur la règle."
  },
  {
   "id": "gps-satellites-3d",
   "titre": "Le GPS : mesurer sa position grâce aux satellites (3D)",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-univers",
   "mobile": false,
   "url": "ressources/sciences/univers/gps-satellites-3d.html",
   "resume": "Figure 3D : durée du trajet du signal, trilatération, horloge du récepteur, constellation, relativité."
  },
  {
   "id": "gps-3d-simplifie",
   "titre": "Le GPS en 3D : version simplifiée",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-univers",
   "mobile": false,
   "url": "ressources/sciences/univers/gps-3d-simplifie.html",
   "resume": "Version simplifiée de la figure 3D du GPS : on cache une grandeur et on la retrouve."
  },
  {
   "id": "venturi-coanda",
   "titre": "Venturi et Coandă",
   "types": [
    "simulation",
    "cours"
   ],
   "chapitre": "s-fluides",
   "mobile": false,
   "url": "ressources/sciences/fluides/venturi-coanda.html",
   "resume": "Effets Venturi et Coandă : schémas animés et réglables (pistolet à peinture, Pitot, aile d'avion…)."
  },
  {
   "id": "problemes-de-reflexion",
   "titre": "Problèmes de réflexion",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logique",
   "mobile": false,
   "url": "ressources/maths/logique/problemes-de-reflexion.html",
   "resume": "Énigmes et problèmes de logique, avec solution à afficher."
  },
  {
   "id": "chimie-solution-situations-concretes",
   "titre": "La chimie en solution : situations concrètes",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": false,
   "url": "ressources/sciences/solutions/chimie-solution-situations-concretes.html",
   "resume": "Atomes et ions, solutions conductrices, tests d'ions, pH, dilution, dosage, concentration : on cache une grandeur et on la retrouve."
  },
  {
   "id": "mouvement-situations-concretes",
   "titre": "Le mouvement : situations concrètes",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/mouvement-situations-concretes.html",
   "resume": "Référentiel, vitesse moyenne, fréquence de rotation, poulies et courroie : on cache une grandeur et on la retrouve."
  },
  {
   "id": "son-situations-concretes",
   "titre": "Le son : situations concrètes",
   "types": [
    "simulation",
    "exerciseur"
   ],
   "chapitre": "s-acoustique",
   "mobile": false,
   "url": "ressources/sciences/acoustique/son-situations-concretes.html",
   "resume": "Oscilloscope, timbre, domaine audible, niveau sonore, isolation, ultrasons : on cache une grandeur et on la retrouve."
  },
  {
   "id": "trigonometrie-synthese",
   "titre": "Trigonométrie : synthèse du cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-trigonometrie",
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
   "mobile": true,
   "url": "ressources/maths/trigonometrie/trigonometrie-exerciseur-mobile.html",
   "resume": "Exerciseur de trigonométrie."
  },
  {
   "id": "resolution-graphique-sinus-mobile",
   "titre": "Résoudre sin(ωt + φ) = a : l'exerciseur",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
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
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/decrire-mouvement-cours.html",
   "resume": "Système, référentiel, trajectoire, vitesse, rotation."
  },
  {
   "id": "decrire-mouvement-exercices",
   "titre": "Décrire le mouvement : exercices",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/decrire-mouvement-exercices.html",
   "resume": "Douze exercices, valeurs renouvelées, indices."
  },
  {
   "id": "referentiel",
   "titre": "Le référentiel",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/referentiel.html",
   "resume": "Immobile ou en mouvement ? Tout dépend du référentiel."
  },
  {
   "id": "trois-mouvements",
   "titre": "Les trois mouvements",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/trois-mouvements.html",
   "resume": "Rectiligne uniforme, uniformément accéléré, circulaire uniforme."
  },
  {
   "id": "mesurer-100-metres",
   "titre": "Mesurer sur 100 mètres (version A)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/mesurer-100-metres.html",
   "resume": "On arrête le chronomètre quand on veut."
  },
  {
   "id": "mesurer-100-metres-b",
   "titre": "Mesurer sur 100 mètres (version B)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/mesurer-100-metres-b.html",
   "resume": "On lance le chronomètre et on observe."
  },
  {
   "id": "frequence-rotation",
   "titre": "Mesurer une fréquence de rotation (version A)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/frequence-rotation.html",
   "resume": "Compter les tours au chronomètre."
  },
  {
   "id": "frequence-rotation-b",
   "titre": "Mesurer une fréquence de rotation (version B)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/frequence-rotation-b.html",
   "resume": "Variante de la même activité."
  },
  {
   "id": "forces-poids-cours",
   "titre": "Les forces, le poids, équilibres à 2 et 3 forces : cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/forces-poids-cours.html",
   "resume": "Force, action-réaction, poids, équilibres."
  },
  {
   "id": "forces-poids-exercices",
   "titre": "Exercices : les forces et le poids",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/forces-poids-exercices.html",
   "resume": "Énoncés tirés au hasard."
  },
  {
   "id": "pesanteur-3d",
   "titre": "La pesanteur en 3D",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/pesanteur-3d.html",
   "resume": "Le poids sur Terre, dans la chute, dans l'espace et sur les astres."
  },
  {
   "id": "labo-3-forces",
   "titre": "Laboratoire : équilibre à 3 forces (version A)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/labo-3-forces.html",
   "resume": "Table à dynamomètres avec lecture numérique."
  },
  {
   "id": "labo-3-forces-b",
   "titre": "Laboratoire : équilibre à 3 forces (version B)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/labo-3-forces-b.html",
   "resume": "Cadrans agrandis au survol."
  },
  {
   "id": "labo-3-forces-c",
   "titre": "Laboratoire : équilibre à 3 forces (version C)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-mecanique",
   "mobile": false,
   "url": "ressources/sciences/mecanique/labo-3-forces-c.html",
   "resume": "Seules les indications des dynamomètres et du rapporteur."
  },
  {
   "id": "pression-profondeur",
   "titre": "Pression et profondeur : le sous-marin",
   "types": [
    "simulation"
   ],
   "chapitre": "s-fluides",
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
   "chapitre": "m-logarithmes",
   "mobile": false,
   "url": "ressources/maths/logarithmes/datation-isotopique.html",
   "resume": "La radioactivité comme horloge."
  },
  {
   "id": "caracteriser-solution",
   "titre": "Caractériser une solution : cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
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
   "chapitre": "m-logarithmes",
   "mobile": false,
   "url": "ressources/maths/logarithmes/ph-piscine.html",
   "resume": "Pourquoi on raisonne avec le pH."
  },
  {
   "id": "tests-ions-simple",
   "titre": "Tests de reconnaissance d'ions (version simple)",
   "types": [
    "simulation"
   ],
   "chapitre": "s-solutions",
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
   "chapitre": "m-logarithmes",
   "mobile": false,
   "url": "ressources/maths/logarithmes/son-decibels.html",
   "resume": "Pourquoi une échelle logarithmique pour le son."
  },
  {
   "id": "atelier-timbres",
   "titre": "Atelier des timbres",
   "types": [
    "simulation"
   ],
   "chapitre": "s-acoustique",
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
   "chapitre": "m-logarithmes",
   "mobile": false,
   "url": "ressources/maths/logarithmes/echelle-richter.html",
   "resume": "Une magnitude de plus : dix fois plus d'amplitude."
  },
  {
   "id": "seconde-algorithmique-programmation-cours-mobile",
   "titre": "Algorithmique et programmation (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-algorithmique",
   "mobile": true,
   "url": "ressources/maths/algorithmique/seconde-algorithmique-programmation-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-algorithmique-programmation-bases-mobile",
   "titre": "Algorithmique et programmation (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-algorithmique",
   "mobile": true,
   "url": "ressources/maths/algorithmique/seconde-algorithmique-programmation-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-algorithmique-programmation-complet-mobile",
   "titre": "Algorithmique et programmation (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-algorithmique",
   "mobile": true,
   "url": "ressources/maths/algorithmique/seconde-algorithmique-programmation-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-calculs-commerciaux-financiers-cours-mobile",
   "titre": "Calculs commerciaux et financiers (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-proportionnalite",
   "mobile": true,
   "url": "ressources/maths/proportionnalite/seconde-calculs-commerciaux-financiers-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-calculs-commerciaux-financiers-bases-mobile",
   "titre": "Calculs commerciaux et financiers (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-proportionnalite",
   "mobile": true,
   "url": "ressources/maths/proportionnalite/seconde-calculs-commerciaux-financiers-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-calculs-commerciaux-financiers-complet-mobile",
   "titre": "Calculs commerciaux et financiers (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-proportionnalite",
   "mobile": true,
   "url": "ressources/maths/proportionnalite/seconde-calculs-commerciaux-financiers-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-ensembles-logique-cours-mobile",
   "titre": "Vocabulaire ensembliste et logique (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-logique",
   "mobile": true,
   "url": "ressources/maths/logique/seconde-ensembles-logique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-ensembles-logique-bases-mobile",
   "titre": "Vocabulaire ensembliste et logique (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logique",
   "mobile": true,
   "url": "ressources/maths/logique/seconde-ensembles-logique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-ensembles-logique-complet-mobile",
   "titre": "Vocabulaire ensembliste et logique (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logique",
   "mobile": true,
   "url": "ressources/maths/logique/seconde-ensembles-logique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-fonction-carre-cours-mobile",
   "titre": "Fonction carré (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/seconde-fonction-carre-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-fonction-carre-bases-mobile",
   "titre": "Fonction carré (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/seconde-fonction-carre-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-fonction-carre-complet-mobile",
   "titre": "Fonction carré (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/seconde-fonction-carre-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-fonctions-affines-cours-mobile",
   "titre": "Fonctions affines et systèmes (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/seconde-fonctions-affines-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-fonctions-affines-bases-mobile",
   "titre": "Fonctions affines et systèmes (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/seconde-fonctions-affines-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-fonctions-affines-complet-mobile",
   "titre": "Fonctions affines et systèmes (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/seconde-fonctions-affines-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-fonctions-lecture-variations-cours-mobile",
   "titre": "Fonctions : lecture, variations et extremums (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/seconde-fonctions-lecture-variations-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-fonctions-lecture-variations-bases-mobile",
   "titre": "Fonctions : lecture, variations et extremums (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/seconde-fonctions-lecture-variations-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-fonctions-lecture-variations-complet-mobile",
   "titre": "Fonctions : lecture, variations et extremums (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/seconde-fonctions-lecture-variations-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-geometrie-cours-mobile",
   "titre": "Géométrie (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-geometrie",
   "mobile": true,
   "url": "ressources/maths/geometrie/seconde-geometrie-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-geometrie-bases-mobile",
   "titre": "Géométrie (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-geometrie",
   "mobile": true,
   "url": "ressources/maths/geometrie/seconde-geometrie-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-geometrie-complet-mobile",
   "titre": "Géométrie (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-geometrie",
   "mobile": true,
   "url": "ressources/maths/geometrie/seconde-geometrie-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-pc-acoustique-cours-mobile",
   "titre": "Acoustique : signal sonore (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-acoustique",
   "mobile": true,
   "url": "ressources/sciences/acoustique/seconde-pc-acoustique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-pc-acoustique-bases-mobile",
   "titre": "Acoustique : signal sonore (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-acoustique",
   "mobile": true,
   "url": "ressources/sciences/acoustique/seconde-pc-acoustique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-pc-acoustique-complet-mobile",
   "titre": "Acoustique : signal sonore (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-acoustique",
   "mobile": true,
   "url": "ressources/sciences/acoustique/seconde-pc-acoustique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-pc-chimie-cours-mobile",
   "titre": "Chimie : caractériser une solution (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/seconde-pc-chimie-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-pc-chimie-bases-mobile",
   "titre": "Chimie : caractériser une solution (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/seconde-pc-chimie-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-pc-chimie-complet-mobile",
   "titre": "Chimie : caractériser une solution (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/seconde-pc-chimie-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-pc-electricite-cours-mobile",
   "titre": "Électricité : signal électrique (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/seconde-pc-electricite-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-pc-electricite-bases-mobile",
   "titre": "Électricité : signal électrique (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/seconde-pc-electricite-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-pc-electricite-complet-mobile",
   "titre": "Électricité : signal électrique (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/seconde-pc-electricite-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-pc-mecanique-cours-mobile",
   "titre": "Mécanique : décrire le mouvement (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/seconde-pc-mecanique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-pc-mecanique-bases-mobile",
   "titre": "Mécanique : décrire le mouvement (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/seconde-pc-mecanique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-pc-mecanique-complet-mobile",
   "titre": "Mécanique : décrire le mouvement (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/seconde-pc-mecanique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-pc-optique-cours-mobile",
   "titre": "Optique : signal lumineux (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/seconde-pc-optique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-pc-optique-bases-mobile",
   "titre": "Optique : signal lumineux (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/seconde-pc-optique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-pc-optique-complet-mobile",
   "titre": "Optique : signal lumineux (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/seconde-pc-optique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-pc-securite-cours-mobile",
   "titre": "Sécurité (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-securite",
   "mobile": true,
   "url": "ressources/sciences/securite/seconde-pc-securite-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-pc-securite-bases-mobile",
   "titre": "Sécurité (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-securite",
   "mobile": true,
   "url": "ressources/sciences/securite/seconde-pc-securite-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-pc-securite-complet-mobile",
   "titre": "Sécurité (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-securite",
   "mobile": true,
   "url": "ressources/sciences/securite/seconde-pc-securite-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-pc-thermique-cours-mobile",
   "titre": "Thermique : échanges d'énergie (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-thermique",
   "mobile": true,
   "url": "ressources/sciences/thermique/seconde-pc-thermique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-pc-thermique-bases-mobile",
   "titre": "Thermique : échanges d'énergie (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-thermique",
   "mobile": true,
   "url": "ressources/sciences/thermique/seconde-pc-thermique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-pc-thermique-complet-mobile",
   "titre": "Thermique : échanges d'énergie (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-thermique",
   "mobile": true,
   "url": "ressources/sciences/thermique/seconde-pc-thermique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-premier-degre-cours-mobile",
   "titre": "Résolution d'un problème du premier degré (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-automatismes",
   "mobile": true,
   "url": "ressources/maths/automatismes/seconde-premier-degre-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-premier-degre-bases-mobile",
   "titre": "Résolution d'un problème du premier degré (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-automatismes",
   "mobile": true,
   "url": "ressources/maths/automatismes/seconde-premier-degre-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-premier-degre-complet-mobile",
   "titre": "Résolution d'un problème du premier degré (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-automatismes",
   "mobile": true,
   "url": "ressources/maths/automatismes/seconde-premier-degre-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-probabilites-cours-mobile",
   "titre": "Fluctuation d'une fréquence et probabilités (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-probabilites",
   "mobile": true,
   "url": "ressources/maths/probabilites/seconde-probabilites-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-probabilites-bases-mobile",
   "titre": "Fluctuation d'une fréquence et probabilités (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "mobile": true,
   "url": "ressources/maths/probabilites/seconde-probabilites-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-probabilites-complet-mobile",
   "titre": "Fluctuation d'une fréquence et probabilités (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "mobile": true,
   "url": "ressources/maths/probabilites/seconde-probabilites-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "seconde-statistique-cours-mobile",
   "titre": "Statistique à une variable (2de) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-statistiques",
   "mobile": true,
   "url": "ressources/maths/statistiques/seconde-statistique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "seconde-statistique-bases-mobile",
   "titre": "Statistique à une variable (2de) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-statistiques",
   "mobile": true,
   "url": "ressources/maths/statistiques/seconde-statistique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "seconde-statistique-complet-mobile",
   "titre": "Statistique à une variable (2de) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-statistiques",
   "mobile": true,
   "url": "ressources/maths/statistiques/seconde-statistique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-algorithmique-programmation-cours-mobile",
   "titre": "Algorithmique et programmation (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-algorithmique",
   "mobile": true,
   "url": "ressources/maths/algorithmique/premiere-algorithmique-programmation-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-algorithmique-programmation-bases-mobile",
   "titre": "Algorithmique et programmation (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-algorithmique",
   "mobile": true,
   "url": "ressources/maths/algorithmique/premiere-algorithmique-programmation-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-algorithmique-programmation-complet-mobile",
   "titre": "Algorithmique et programmation (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-algorithmique",
   "mobile": true,
   "url": "ressources/maths/algorithmique/premiere-algorithmique-programmation-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-calculs-commerciaux-financiers-cours-mobile",
   "titre": "Calculs commerciaux et financiers (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-proportionnalite",
   "mobile": true,
   "url": "ressources/maths/proportionnalite/premiere-calculs-commerciaux-financiers-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-calculs-commerciaux-financiers-bases-mobile",
   "titre": "Calculs commerciaux et financiers (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-proportionnalite",
   "mobile": true,
   "url": "ressources/maths/proportionnalite/premiere-calculs-commerciaux-financiers-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-calculs-commerciaux-financiers-complet-mobile",
   "titre": "Calculs commerciaux et financiers (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-proportionnalite",
   "mobile": true,
   "url": "ressources/maths/proportionnalite/premiere-calculs-commerciaux-financiers-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-derivation-cours-mobile",
   "titre": "Dérivation et étude des variations (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-derivee",
   "mobile": true,
   "url": "ressources/maths/derivee/premiere-derivation-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-derivation-bases-mobile",
   "titre": "Dérivation et étude des variations (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-derivee",
   "mobile": true,
   "url": "ressources/maths/derivee/premiere-derivation-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-derivation-complet-mobile",
   "titre": "Dérivation et étude des variations (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-derivee",
   "mobile": true,
   "url": "ressources/maths/derivee/premiere-derivation-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-ensembles-logique-cours-mobile",
   "titre": "Vocabulaire ensembliste et logique (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-logique",
   "mobile": true,
   "url": "ressources/maths/logique/premiere-ensembles-logique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-ensembles-logique-bases-mobile",
   "titre": "Vocabulaire ensembliste et logique (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logique",
   "mobile": true,
   "url": "ressources/maths/logique/premiere-ensembles-logique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-ensembles-logique-complet-mobile",
   "titre": "Vocabulaire ensembliste et logique (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logique",
   "mobile": true,
   "url": "ressources/maths/logique/premiere-ensembles-logique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-geometrie-espace-cours-mobile",
   "titre": "Géométrie dans l'espace (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-geometrie",
   "mobile": true,
   "url": "ressources/maths/geometrie/premiere-geometrie-espace-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-geometrie-espace-bases-mobile",
   "titre": "Géométrie dans l'espace (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-geometrie",
   "mobile": true,
   "url": "ressources/maths/geometrie/premiere-geometrie-espace-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-geometrie-espace-complet-mobile",
   "titre": "Géométrie dans l'espace (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-geometrie",
   "mobile": true,
   "url": "ressources/maths/geometrie/premiere-geometrie-espace-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-acceleration-vitesse-cours-mobile",
   "titre": "Accélération et vitesse en ligne droite (groupements 1, 2, 4 et 6) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/premiere-pc-acceleration-vitesse-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-acceleration-vitesse-bases-mobile",
   "titre": "Accélération et vitesse en ligne droite (groupements 1, 2, 4 et 6) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/premiere-pc-acceleration-vitesse-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-acceleration-vitesse-complet-mobile",
   "titre": "Accélération et vitesse en ligne droite (groupements 1, 2, 4 et 6) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/premiere-pc-acceleration-vitesse-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-champ-magnetique-cours-mobile",
   "titre": "Champ magnétique (groupement 2) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-champ-magnetique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-champ-magnetique-bases-mobile",
   "titre": "Champ magnétique (groupement 2) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-champ-magnetique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-champ-magnetique-complet-mobile",
   "titre": "Champ magnétique (groupement 2) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-champ-magnetique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-combustion-hydrocarbures-cours-mobile",
   "titre": "Combustion du carbone et des hydrocarbures (groupements 1 à 6) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/premiere-pc-combustion-hydrocarbures-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-combustion-hydrocarbures-bases-mobile",
   "titre": "Combustion du carbone et des hydrocarbures (groupements 1 à 6) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/premiere-pc-combustion-hydrocarbures-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-combustion-hydrocarbures-complet-mobile",
   "titre": "Combustion du carbone et des hydrocarbures (groupements 1 à 6) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/premiere-pc-combustion-hydrocarbures-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-energie-puissance-electrique-cours-mobile",
   "titre": "Énergie et puissance électrique (groupements 1 à 6) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-energie-puissance-electrique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-energie-puissance-electrique-bases-mobile",
   "titre": "Énergie et puissance électrique (groupements 1 à 6) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-energie-puissance-electrique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-energie-puissance-electrique-complet-mobile",
   "titre": "Énergie et puissance électrique (groupements 1 à 6) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-energie-puissance-electrique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-lentilles-vision-cours-mobile",
   "titre": "Lentilles et vision (groupements 4 et 6) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/premiere-pc-lentilles-vision-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-lentilles-vision-bases-mobile",
   "titre": "Lentilles et vision (groupements 4 et 6) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/premiere-pc-lentilles-vision-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-lentilles-vision-complet-mobile",
   "titre": "Lentilles et vision (groupements 4 et 6) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/premiere-pc-lentilles-vision-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-matiere-oxydoreduction-cours-mobile",
   "titre": "Matière, ions et oxydoréduction (groupement 5) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/premiere-pc-matiere-oxydoreduction-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-matiere-oxydoreduction-bases-mobile",
   "titre": "Matière, ions et oxydoréduction (groupement 5) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/premiere-pc-matiere-oxydoreduction-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-matiere-oxydoreduction-complet-mobile",
   "titre": "Matière, ions et oxydoréduction (groupement 5) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/premiere-pc-matiere-oxydoreduction-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-mesures-incertitudes-cours-mobile",
   "titre": "Mesures et incertitudes (transversal) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-grandeurs",
   "mobile": true,
   "url": "ressources/sciences/grandeurs/premiere-pc-mesures-incertitudes-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-mesures-incertitudes-bases-mobile",
   "titre": "Mesures et incertitudes (transversal) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-grandeurs",
   "mobile": true,
   "url": "ressources/sciences/grandeurs/premiere-pc-mesures-incertitudes-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-mesures-incertitudes-complet-mobile",
   "titre": "Mesures et incertitudes (transversal) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-grandeurs",
   "mobile": true,
   "url": "ressources/sciences/grandeurs/premiere-pc-mesures-incertitudes-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-moment-force-equilibre-cours-mobile",
   "titre": "Moment d'une force et équilibre (groupements 1 et 3) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/premiere-pc-moment-force-equilibre-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-moment-force-equilibre-bases-mobile",
   "titre": "Moment d'une force et équilibre (groupements 1 et 3) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/premiere-pc-moment-force-equilibre-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-moment-force-equilibre-complet-mobile",
   "titre": "Moment d'une force et équilibre (groupements 1 et 3) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/premiere-pc-moment-force-equilibre-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-ondes-electromagnetiques-cours-mobile",
   "titre": "Ondes électromagnétiques (groupements 1 à 6) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/premiere-pc-ondes-electromagnetiques-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-ondes-electromagnetiques-bases-mobile",
   "titre": "Ondes électromagnétiques (groupements 1 à 6) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/premiere-pc-ondes-electromagnetiques-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-ondes-electromagnetiques-complet-mobile",
   "titre": "Ondes électromagnétiques (groupements 1 à 6) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/premiere-pc-ondes-electromagnetiques-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-poussee-archimede-cours-mobile",
   "titre": "Force d'Archimède et flottabilité (groupement 1) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-fluides",
   "mobile": true,
   "url": "ressources/sciences/fluides/premiere-pc-poussee-archimede-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-poussee-archimede-bases-mobile",
   "titre": "Force d'Archimède et flottabilité (groupement 1) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-fluides",
   "mobile": true,
   "url": "ressources/sciences/fluides/premiere-pc-poussee-archimede-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-poussee-archimede-complet-mobile",
   "titre": "Force d'Archimède et flottabilité (groupement 1) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-fluides",
   "mobile": true,
   "url": "ressources/sciences/fluides/premiere-pc-poussee-archimede-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-pression-force-pressante-cours-mobile",
   "titre": "Pression et force pressante (groupements 1 à 6) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-fluides",
   "mobile": true,
   "url": "ressources/sciences/fluides/premiere-pc-pression-force-pressante-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-pression-force-pressante-bases-mobile",
   "titre": "Pression et force pressante (groupements 1 à 6) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-fluides",
   "mobile": true,
   "url": "ressources/sciences/fluides/premiere-pc-pression-force-pressante-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-pression-force-pressante-complet-mobile",
   "titre": "Pression et force pressante (groupements 1 à 6) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-fluides",
   "mobile": true,
   "url": "ressources/sciences/fluides/premiere-pc-pression-force-pressante-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-puissance-active-sinusoidal-cours-mobile",
   "titre": "Puissance active en régime sinusoïdal (groupements 2 et 3) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-puissance-active-sinusoidal-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-puissance-active-sinusoidal-bases-mobile",
   "titre": "Puissance active en régime sinusoïdal (groupements 2 et 3) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-puissance-active-sinusoidal-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-puissance-active-sinusoidal-complet-mobile",
   "titre": "Puissance active en régime sinusoïdal (groupements 2 et 3) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-puissance-active-sinusoidal-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-signal-sonore-cours-mobile",
   "titre": "Propagation d'un signal sonore (groupements 3 et 6) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-acoustique",
   "mobile": true,
   "url": "ressources/sciences/acoustique/premiere-pc-signal-sonore-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-signal-sonore-bases-mobile",
   "titre": "Propagation d'un signal sonore (groupements 3 et 6) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-acoustique",
   "mobile": true,
   "url": "ressources/sciences/acoustique/premiere-pc-signal-sonore-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-signal-sonore-complet-mobile",
   "titre": "Propagation d'un signal sonore (groupements 3 et 6) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-acoustique",
   "mobile": true,
   "url": "ressources/sciences/acoustique/premiere-pc-signal-sonore-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-solution-aqueuse-concentration-cours-mobile",
   "titre": "Solution aqueuse : quantité de matière et concentration (groupements 1 à 6) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/premiere-pc-solution-aqueuse-concentration-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-solution-aqueuse-concentration-bases-mobile",
   "titre": "Solution aqueuse : quantité de matière et concentration (groupements 1 à 6) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/premiere-pc-solution-aqueuse-concentration-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-solution-aqueuse-concentration-complet-mobile",
   "titre": "Solution aqueuse : quantité de matière et concentration (groupements 1 à 6) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/premiere-pc-solution-aqueuse-concentration-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-sources-lumineuses-cours-mobile",
   "titre": "Sources lumineuses (groupements 4 et 6) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/premiere-pc-sources-lumineuses-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-sources-lumineuses-bases-mobile",
   "titre": "Sources lumineuses (groupements 4 et 6) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/premiere-pc-sources-lumineuses-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-sources-lumineuses-complet-mobile",
   "titre": "Sources lumineuses (groupements 4 et 6) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/premiere-pc-sources-lumineuses-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-transferts-thermiques-cours-mobile",
   "titre": "Transferts thermiques et isolation (groupements 1 à 4) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-thermique",
   "mobile": true,
   "url": "ressources/sciences/thermique/premiere-pc-transferts-thermiques-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-transferts-thermiques-bases-mobile",
   "titre": "Transferts thermiques et isolation (groupements 1 à 4) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-thermique",
   "mobile": true,
   "url": "ressources/sciences/thermique/premiere-pc-transferts-thermiques-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-transferts-thermiques-complet-mobile",
   "titre": "Transferts thermiques et isolation (groupements 1 à 4) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-thermique",
   "mobile": true,
   "url": "ressources/sciences/thermique/premiere-pc-transferts-thermiques-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-pc-transport-energie-electrique-cours-mobile",
   "titre": "Transport de l'énergie électrique (groupements 1 et 2) (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-transport-energie-electrique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-pc-transport-energie-electrique-bases-mobile",
   "titre": "Transport de l'énergie électrique (groupements 1 et 2) (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-transport-energie-electrique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-pc-transport-energie-electrique-complet-mobile",
   "titre": "Transport de l'énergie électrique (groupements 1 et 2) (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/premiere-pc-transport-energie-electrique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-polynomes-degre-2-cours-mobile",
   "titre": "Fonctions polynômes de degré 2 (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-polynomes",
   "mobile": true,
   "url": "ressources/maths/polynomes/premiere-polynomes-degre-2-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-polynomes-degre-2-bases-mobile",
   "titre": "Fonctions polynômes de degré 2 (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-polynomes",
   "mobile": true,
   "url": "ressources/maths/polynomes/premiere-polynomes-degre-2-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-polynomes-degre-2-complet-mobile",
   "titre": "Fonctions polynômes de degré 2 (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-polynomes",
   "mobile": true,
   "url": "ressources/maths/polynomes/premiere-polynomes-degre-2-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-probabilites-cours-mobile",
   "titre": "Probabilités (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-probabilites",
   "mobile": true,
   "url": "ressources/maths/probabilites/premiere-probabilites-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-probabilites-bases-mobile",
   "titre": "Probabilités (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "mobile": true,
   "url": "ressources/maths/probabilites/premiere-probabilites-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-probabilites-complet-mobile",
   "titre": "Probabilités (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "mobile": true,
   "url": "ressources/maths/probabilites/premiere-probabilites-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-resolution-graphique-cours-mobile",
   "titre": "Résolution graphique d'équations et d'inéquations (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/premiere-resolution-graphique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-resolution-graphique-bases-mobile",
   "titre": "Résolution graphique d'équations et d'inéquations (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/premiere-resolution-graphique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-resolution-graphique-complet-mobile",
   "titre": "Résolution graphique d'équations et d'inéquations (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-fonctions",
   "mobile": true,
   "url": "ressources/maths/fonctions/premiere-resolution-graphique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-statistique-2-variables-cours-mobile",
   "titre": "Statistique à deux variables (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-statistiques",
   "mobile": true,
   "url": "ressources/maths/statistiques/premiere-statistique-2-variables-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-statistique-2-variables-bases-mobile",
   "titre": "Statistique à deux variables (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-statistiques",
   "mobile": true,
   "url": "ressources/maths/statistiques/premiere-statistique-2-variables-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-statistique-2-variables-complet-mobile",
   "titre": "Statistique à deux variables (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-statistiques",
   "mobile": true,
   "url": "ressources/maths/statistiques/premiere-statistique-2-variables-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-suites-arithmetiques-cours-mobile",
   "titre": "Suites arithmétiques (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-suites",
   "mobile": true,
   "url": "ressources/maths/suites/premiere-suites-arithmetiques-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-suites-arithmetiques-bases-mobile",
   "titre": "Suites arithmétiques (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-suites",
   "mobile": true,
   "url": "ressources/maths/suites/premiere-suites-arithmetiques-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-suites-arithmetiques-complet-mobile",
   "titre": "Suites arithmétiques (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-suites",
   "mobile": true,
   "url": "ressources/maths/suites/premiere-suites-arithmetiques-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-trigonometrie-cours-mobile",
   "titre": "Trigonométrie (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-trigonometrie",
   "mobile": true,
   "url": "ressources/maths/trigonometrie/premiere-trigonometrie-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-trigonometrie-bases-mobile",
   "titre": "Trigonométrie (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "mobile": true,
   "url": "ressources/maths/trigonometrie/premiere-trigonometrie-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-trigonometrie-complet-mobile",
   "titre": "Trigonométrie (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "mobile": true,
   "url": "ressources/maths/trigonometrie/premiere-trigonometrie-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "premiere-vecteurs-cours-mobile",
   "titre": "Vecteurs du plan (1re) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-vecteurs",
   "mobile": true,
   "url": "ressources/maths/vecteurs/premiere-vecteurs-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "premiere-vecteurs-bases-mobile",
   "titre": "Vecteurs du plan (1re) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-vecteurs",
   "mobile": true,
   "url": "ressources/maths/vecteurs/premiere-vecteurs-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "premiere-vecteurs-complet-mobile",
   "titre": "Vecteurs du plan (1re) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-vecteurs",
   "mobile": true,
   "url": "ressources/maths/vecteurs/premiere-vecteurs-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-algorithmique-programmation-cours-mobile",
   "titre": "Algorithmique et programmation (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-algorithmique",
   "mobile": true,
   "url": "ressources/maths/algorithmique/terminale-algorithmique-programmation-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-algorithmique-programmation-bases-mobile",
   "titre": "Algorithmique et programmation (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-algorithmique",
   "mobile": true,
   "url": "ressources/maths/algorithmique/terminale-algorithmique-programmation-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-algorithmique-programmation-complet-mobile",
   "titre": "Algorithmique et programmation (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-algorithmique",
   "mobile": true,
   "url": "ressources/maths/algorithmique/terminale-algorithmique-programmation-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-calcul-integral-cours-mobile",
   "titre": "Calcul intégral (poursuite d'études) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-integrales",
   "mobile": true,
   "url": "ressources/maths/integrales/terminale-calcul-integral-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-calcul-integral-bases-mobile",
   "titre": "Calcul intégral (poursuite d'études) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-integrales",
   "mobile": true,
   "url": "ressources/maths/integrales/terminale-calcul-integral-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-calcul-integral-complet-mobile",
   "titre": "Calcul intégral (poursuite d'études) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-integrales",
   "mobile": true,
   "url": "ressources/maths/integrales/terminale-calcul-integral-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-calculs-commerciaux-financiers-cours-mobile",
   "titre": "Calculs commerciaux et financiers (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-proportionnalite",
   "mobile": true,
   "url": "ressources/maths/proportionnalite/terminale-calculs-commerciaux-financiers-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-calculs-commerciaux-financiers-bases-mobile",
   "titre": "Calculs commerciaux et financiers (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-proportionnalite",
   "mobile": true,
   "url": "ressources/maths/proportionnalite/terminale-calculs-commerciaux-financiers-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-calculs-commerciaux-financiers-complet-mobile",
   "titre": "Calculs commerciaux et financiers (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-proportionnalite",
   "mobile": true,
   "url": "ressources/maths/proportionnalite/terminale-calculs-commerciaux-financiers-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-ensembles-logique-cours-mobile",
   "titre": "Vocabulaire ensembliste et logique (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-logique",
   "mobile": true,
   "url": "ressources/maths/logique/terminale-ensembles-logique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-ensembles-logique-bases-mobile",
   "titre": "Vocabulaire ensembliste et logique (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logique",
   "mobile": true,
   "url": "ressources/maths/logique/terminale-ensembles-logique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-ensembles-logique-complet-mobile",
   "titre": "Vocabulaire ensembliste et logique (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logique",
   "mobile": true,
   "url": "ressources/maths/logique/terminale-ensembles-logique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-exponentielles-logarithme-decimal-cours-mobile",
   "titre": "Fonctions exponentielles et logarithme décimal (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-logarithmes",
   "mobile": true,
   "url": "ressources/maths/logarithmes/terminale-exponentielles-logarithme-decimal-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-exponentielles-logarithme-decimal-bases-mobile",
   "titre": "Fonctions exponentielles et logarithme décimal (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logarithmes",
   "mobile": true,
   "url": "ressources/maths/logarithmes/terminale-exponentielles-logarithme-decimal-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-exponentielles-logarithme-decimal-complet-mobile",
   "titre": "Fonctions exponentielles et logarithme décimal (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logarithmes",
   "mobile": true,
   "url": "ressources/maths/logarithmes/terminale-exponentielles-logarithme-decimal-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-logarithme-neperien-cours-mobile",
   "titre": "Logarithme népérien (poursuite d'études) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-logarithmes",
   "mobile": true,
   "url": "ressources/maths/logarithmes/terminale-logarithme-neperien-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-logarithme-neperien-bases-mobile",
   "titre": "Logarithme népérien (poursuite d'études) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logarithmes",
   "mobile": true,
   "url": "ressources/maths/logarithmes/terminale-logarithme-neperien-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-logarithme-neperien-complet-mobile",
   "titre": "Logarithme népérien (poursuite d'études) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-logarithmes",
   "mobile": true,
   "url": "ressources/maths/logarithmes/terminale-logarithme-neperien-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-nombres-complexes-cours-mobile",
   "titre": "Nombres complexes (poursuite d'études) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-complexes",
   "mobile": true,
   "url": "ressources/maths/complexes/terminale-nombres-complexes-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-nombres-complexes-bases-mobile",
   "titre": "Nombres complexes (poursuite d'études) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-complexes",
   "mobile": true,
   "url": "ressources/maths/complexes/terminale-nombres-complexes-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-nombres-complexes-complet-mobile",
   "titre": "Nombres complexes (poursuite d'études) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-complexes",
   "mobile": true,
   "url": "ressources/maths/complexes/terminale-nombres-complexes-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-avancement-vitesse-reaction-cours-mobile",
   "titre": "Avancement, réactif limitant et vitesse de réaction (poursuite d'études, groupements 5 et 6) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-avancement-vitesse-reaction-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-avancement-vitesse-reaction-bases-mobile",
   "titre": "Avancement, réactif limitant et vitesse de réaction (poursuite d'études, groupements 5 et 6) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-avancement-vitesse-reaction-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-avancement-vitesse-reaction-complet-mobile",
   "titre": "Avancement, réactif limitant et vitesse de réaction (poursuite d'études, groupements 5 et 6) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-avancement-vitesse-reaction-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-chimie-organique-plastiques-cours-mobile",
   "titre": "Chimie organique, plastiques et détergents (groupements 5 et 6) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-chimie-organique-plastiques-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-chimie-organique-plastiques-bases-mobile",
   "titre": "Chimie organique, plastiques et détergents (groupements 5 et 6) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-chimie-organique-plastiques-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-chimie-organique-plastiques-complet-mobile",
   "titre": "Chimie organique, plastiques et détergents (groupements 5 et 6) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-chimie-organique-plastiques-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-fluides-pression-debit-cours-mobile",
   "titre": "Pression, Pascal, Archimède et débit (groupements 1, 3, 5 et 6) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-fluides",
   "mobile": true,
   "url": "ressources/sciences/fluides/terminale-pc-fluides-pression-debit-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-fluides-pression-debit-bases-mobile",
   "titre": "Pression, Pascal, Archimède et débit (groupements 1, 3, 5 et 6) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-fluides",
   "mobile": true,
   "url": "ressources/sciences/fluides/terminale-pc-fluides-pression-debit-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-fluides-pression-debit-complet-mobile",
   "titre": "Pression, Pascal, Archimède et débit (groupements 1, 3, 5 et 6) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-fluides",
   "mobile": true,
   "url": "ressources/sciences/fluides/terminale-pc-fluides-pression-debit-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-induction-electromagnetique-cours-mobile",
   "titre": "Induction électromagnétique (groupement 2) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-induction-electromagnetique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-induction-electromagnetique-bases-mobile",
   "titre": "Induction électromagnétique (groupement 2) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-induction-electromagnetique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-induction-electromagnetique-complet-mobile",
   "titre": "Induction électromagnétique (groupement 2) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-induction-electromagnetique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-information-image-lumiere-cours-mobile",
   "titre": "Transmettre l'information : ondes, image, lumière (groupements 2 à 6) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/terminale-pc-information-image-lumiere-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-information-image-lumiere-bases-mobile",
   "titre": "Transmettre l'information : ondes, image, lumière (groupements 2 à 6) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/terminale-pc-information-image-lumiere-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-information-image-lumiere-complet-mobile",
   "titre": "Transmettre l'information : ondes, image, lumière (groupements 2 à 6) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/terminale-pc-information-image-lumiere-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-moteurs-electriques-cours-mobile",
   "titre": "Moteurs électriques (groupements 1 et 2) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-moteurs-electriques-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-moteurs-electriques-bases-mobile",
   "titre": "Moteurs électriques (groupements 1 et 2) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-moteurs-electriques-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-moteurs-electriques-complet-mobile",
   "titre": "Moteurs électriques (groupements 1 et 2) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-moteurs-electriques-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-oxydoreduction-corrosion-cours-mobile",
   "titre": "Oxydoréduction et corrosion (groupements 1 à 6) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-oxydoreduction-corrosion-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-oxydoreduction-corrosion-bases-mobile",
   "titre": "Oxydoréduction et corrosion (groupements 1 à 6) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-oxydoreduction-corrosion-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-oxydoreduction-corrosion-complet-mobile",
   "titre": "Oxydoréduction et corrosion (groupements 1 à 6) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-oxydoreduction-corrosion-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-piles-accumulateurs-cours-mobile",
   "titre": "Piles et accumulateurs (groupements 1 à 6) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-piles-accumulateurs-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-piles-accumulateurs-bases-mobile",
   "titre": "Piles et accumulateurs (groupements 1 à 6) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-piles-accumulateurs-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-piles-accumulateurs-complet-mobile",
   "titre": "Piles et accumulateurs (groupements 1 à 6) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-piles-accumulateurs-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-puissance-facteur-puissance-cours-mobile",
   "titre": "Puissance consommée et facteur de puissance (groupements 1 et 4) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-puissance-facteur-puissance-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-puissance-facteur-puissance-bases-mobile",
   "titre": "Puissance consommée et facteur de puissance (groupements 1 et 4) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-puissance-facteur-puissance-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-puissance-facteur-puissance-complet-mobile",
   "titre": "Puissance consommée et facteur de puissance (groupements 1 et 4) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-puissance-facteur-puissance-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-rayonnement-effet-de-serre-cours-mobile",
   "titre": "Rayonnement thermique et effet de serre (groupements 1 à 6) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/terminale-pc-rayonnement-effet-de-serre-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-rayonnement-effet-de-serre-bases-mobile",
   "titre": "Rayonnement thermique et effet de serre (groupements 1 à 6) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/terminale-pc-rayonnement-effet-de-serre-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-rayonnement-effet-de-serre-complet-mobile",
   "titre": "Rayonnement thermique et effet de serre (groupements 1 à 6) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-lumiere",
   "mobile": true,
   "url": "ressources/sciences/lumiere/terminale-pc-rayonnement-effet-de-serre-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-redressement-onduleur-cours-mobile",
   "titre": "Du courant alternatif au continu : redressement et onduleur (groupements 1 et 2) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-redressement-onduleur-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-redressement-onduleur-bases-mobile",
   "titre": "Du courant alternatif au continu : redressement et onduleur (groupements 1 et 2) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-redressement-onduleur-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-redressement-onduleur-complet-mobile",
   "titre": "Du courant alternatif au continu : redressement et onduleur (groupements 1 et 2) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-redressement-onduleur-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-reseau-triphase-cours-mobile",
   "titre": "Réseau triphasé (groupement 2) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-reseau-triphase-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-reseau-triphase-bases-mobile",
   "titre": "Réseau triphasé (groupement 2) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-reseau-triphase-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-reseau-triphase-complet-mobile",
   "titre": "Réseau triphasé (groupement 2) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-reseau-triphase-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-son-niveau-attenuation-cours-mobile",
   "titre": "Le son : propagation, niveau sonore, atténuation (groupements 1 à 4) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-acoustique",
   "mobile": true,
   "url": "ressources/sciences/acoustique/terminale-pc-son-niveau-attenuation-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-son-niveau-attenuation-bases-mobile",
   "titre": "Le son : propagation, niveau sonore, atténuation (groupements 1 à 4) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-acoustique",
   "mobile": true,
   "url": "ressources/sciences/acoustique/terminale-pc-son-niveau-attenuation-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-son-niveau-attenuation-complet-mobile",
   "titre": "Le son : propagation, niveau sonore, atténuation (groupements 1 à 4) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-acoustique",
   "mobile": true,
   "url": "ressources/sciences/acoustique/terminale-pc-son-niveau-attenuation-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-transferts-thermiques-cours-mobile",
   "titre": "Transferts thermiques et conductance (groupements 5 et 6) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-thermique",
   "mobile": true,
   "url": "ressources/sciences/thermique/terminale-pc-transferts-thermiques-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-transferts-thermiques-bases-mobile",
   "titre": "Transferts thermiques et conductance (groupements 5 et 6) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-thermique",
   "mobile": true,
   "url": "ressources/sciences/thermique/terminale-pc-transferts-thermiques-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-transferts-thermiques-complet-mobile",
   "titre": "Transferts thermiques et conductance (groupements 5 et 6) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-thermique",
   "mobile": true,
   "url": "ressources/sciences/thermique/terminale-pc-transferts-thermiques-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-transport-energie-electrique-cours-mobile",
   "titre": "Transport de l'énergie électrique (groupements 3 et 6) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-transport-energie-electrique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-transport-energie-electrique-bases-mobile",
   "titre": "Transport de l'énergie électrique (groupements 3 et 6) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-transport-energie-electrique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-transport-energie-electrique-complet-mobile",
   "titre": "Transport de l'énergie électrique (groupements 3 et 6) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-electricite",
   "mobile": true,
   "url": "ressources/sciences/electricite/terminale-pc-transport-energie-electrique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-vitesse-acceleration-cours-mobile",
   "titre": "Mouvement : vitesse et accélération (groupement 3) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/terminale-pc-vitesse-acceleration-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-vitesse-acceleration-bases-mobile",
   "titre": "Mouvement : vitesse et accélération (groupement 3) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/terminale-pc-vitesse-acceleration-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-vitesse-acceleration-complet-mobile",
   "titre": "Mouvement : vitesse et accélération (groupement 3) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-mecanique",
   "mobile": true,
   "url": "ressources/sciences/mecanique/terminale-pc-vitesse-acceleration-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-pc-ph-acido-basique-cours-mobile",
   "titre": "Solutions acido-basiques et pH (groupements 3 à 6) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-ph-acido-basique-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-pc-ph-acido-basique-bases-mobile",
   "titre": "Solutions acido-basiques et pH (groupements 3 à 6) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-ph-acido-basique-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-pc-ph-acido-basique-complet-mobile",
   "titre": "Solutions acido-basiques et pH (groupements 3 à 6) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "s-solutions",
   "mobile": true,
   "url": "ressources/sciences/solutions/terminale-pc-ph-acido-basique-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-polynomes-degre-3-cours-mobile",
   "titre": "Fonctions polynômes de degré 3 (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-polynomes",
   "mobile": true,
   "url": "ressources/maths/polynomes/terminale-polynomes-degre-3-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-polynomes-degre-3-bases-mobile",
   "titre": "Fonctions polynômes de degré 3 (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-polynomes",
   "mobile": true,
   "url": "ressources/maths/polynomes/terminale-polynomes-degre-3-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-polynomes-degre-3-complet-mobile",
   "titre": "Fonctions polynômes de degré 3 (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-polynomes",
   "mobile": true,
   "url": "ressources/maths/polynomes/terminale-polynomes-degre-3-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-probabilites-arbres-cours-mobile",
   "titre": "Probabilités : arbres pondérés (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-probabilites",
   "mobile": true,
   "url": "ressources/maths/probabilites/terminale-probabilites-arbres-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-probabilites-arbres-bases-mobile",
   "titre": "Probabilités : arbres pondérés (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "mobile": true,
   "url": "ressources/maths/probabilites/terminale-probabilites-arbres-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-probabilites-arbres-complet-mobile",
   "titre": "Probabilités : arbres pondérés (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-probabilites",
   "mobile": true,
   "url": "ressources/maths/probabilites/terminale-probabilites-arbres-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-produit-scalaire-cours-mobile",
   "titre": "Produit scalaire dans le plan (poursuite d'études) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-vecteurs",
   "mobile": true,
   "url": "ressources/maths/vecteurs/terminale-produit-scalaire-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-produit-scalaire-bases-mobile",
   "titre": "Produit scalaire dans le plan (poursuite d'études) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-vecteurs",
   "mobile": true,
   "url": "ressources/maths/vecteurs/terminale-produit-scalaire-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-produit-scalaire-complet-mobile",
   "titre": "Produit scalaire dans le plan (poursuite d'études) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-vecteurs",
   "mobile": true,
   "url": "ressources/maths/vecteurs/terminale-produit-scalaire-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-statistiques-2-variables-cours-mobile",
   "titre": "Statistiques à deux variables : ajustements (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-statistiques",
   "mobile": true,
   "url": "ressources/maths/statistiques/terminale-statistiques-2-variables-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-statistiques-2-variables-bases-mobile",
   "titre": "Statistiques à deux variables : ajustements (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-statistiques",
   "mobile": true,
   "url": "ressources/maths/statistiques/terminale-statistiques-2-variables-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-statistiques-2-variables-complet-mobile",
   "titre": "Statistiques à deux variables : ajustements (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-statistiques",
   "mobile": true,
   "url": "ressources/maths/statistiques/terminale-statistiques-2-variables-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-suites-geometriques-cours-mobile",
   "titre": "Suites géométriques (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-suites",
   "mobile": true,
   "url": "ressources/maths/suites/terminale-suites-geometriques-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-suites-geometriques-bases-mobile",
   "titre": "Suites géométriques (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-suites",
   "mobile": true,
   "url": "ressources/maths/suites/terminale-suites-geometriques-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-suites-geometriques-complet-mobile",
   "titre": "Suites géométriques (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-suites",
   "mobile": true,
   "url": "ressources/maths/suites/terminale-suites-geometriques-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-trigonometrie-equations-cours-mobile",
   "titre": "Trigonométrie (groupement A) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-trigonometrie",
   "mobile": true,
   "url": "ressources/maths/trigonometrie/terminale-trigonometrie-equations-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-trigonometrie-equations-bases-mobile",
   "titre": "Trigonométrie (groupement A) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "mobile": true,
   "url": "ressources/maths/trigonometrie/terminale-trigonometrie-equations-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-trigonometrie-equations-complet-mobile",
   "titre": "Trigonométrie (groupement A) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-trigonometrie",
   "mobile": true,
   "url": "ressources/maths/trigonometrie/terminale-trigonometrie-equations-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  },
  {
   "id": "terminale-vecteurs-espace-cours-mobile",
   "titre": "Vecteurs dans l'espace (groupement B) (Tle) – Cours",
   "types": [
    "cours"
   ],
   "chapitre": "m-vecteurs",
   "mobile": true,
   "url": "ressources/maths/vecteurs/terminale-vecteurs-espace-cours-mobile.html",
   "resume": "Cours à lire sur téléphone."
  },
  {
   "id": "terminale-vecteurs-espace-bases-mobile",
   "titre": "Vecteurs dans l'espace (groupement B) (Tle) – Bases",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-vecteurs",
   "mobile": true,
   "url": "ressources/maths/vecteurs/terminale-vecteurs-espace-bases-mobile.html",
   "resume": "Exerciseur : l'essentiel."
  },
  {
   "id": "terminale-vecteurs-espace-complet-mobile",
   "titre": "Vecteurs dans l'espace (groupement B) (Tle) – Complet",
   "types": [
    "exerciseur"
   ],
   "chapitre": "m-vecteurs",
   "mobile": true,
   "url": "ressources/maths/vecteurs/terminale-vecteurs-espace-complet-mobile.html",
   "resume": "Exerciseur : parcours complet."
  }
 ]
};
