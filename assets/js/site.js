/* Maths-Sciences LP, version 25 */
/*
 * Affichage commun : en-tête, pied de page, listes de ressources.
 * Chaque page HTML indique sur <body> :
 *   data-racine : chemin vers la racine du site ("" ou "../")
 *   data-page   : "accueil" | "maths" | "sciences"
 *
 * Organisation : matière > chapitre > rubriques (Cours, Exerciseurs, Simulations et animations,
 * puis Versions mobiles à part). Une ressource est rangée dans la rubrique de son premier type.
 */
(function () {
  var C = window.CATALOGUE;
  var body = document.body;
  var R = body.dataset.racine || "";
  var page = body.dataset.page;
  var TYPES = C.types;
  var RUBRIQUES = [
    { type: "cours", titre: "Cours" },
    { type: "exerciseur", titre: "Exerciseurs" },
    { type: "simulation", titre: "Simulations et animations" }
  ];

  var matiereDe = {}, titreChap = {};
  Object.keys(C.matieres).forEach(function (m) {
    C.matieres[m].chapitres.forEach(function (ch) { matiereDe[ch.id] = m; titreChap[ch.id] = ch.titre; });
  });
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function sansAccent(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }

  // En-tête et pied
  var h = document.createElement("header");
  h.className = "site";
  h.innerHTML =
    '<nav><a class="logo" href="' + R + 'index.html">Maths-Sciences LP</a>' +
    '<a href="' + R + 'maths/index.html">Maths</a>' +
    '<a href="' + R + 'sciences/index.html">Sciences</a>' +
    '<a href="' + R + 'mobile/index.html">📱 Mobile</a></nav>';
  body.insertBefore(h, body.firstChild);
  var f = document.createElement("footer");
  f.className = "site";
  f.appendChild(document.createTextNode("Ressources en libre accès, sans inscription. © Thierry Pasquier, "));
  var lic = document.createElement("a");
  lic.href = "https://creativecommons.org/licenses/by-sa/4.0/deed.fr";
  lic.rel = "license";
  lic.target = "_blank";
  lic.textContent = "licence CC BY-SA 4.0";
  f.appendChild(lic);
  f.appendChild(document.createTextNode(". "));
  // Adresse de contact assemblée à l'affichage, pour la cacher aux robots qui collectent les e-mails
  var mel = ["thierry.pasquier", "ac-poitiers.fr"].join(String.fromCharCode(64));
  var contact = document.createElement("a");
  contact.href = "mailto:" + mel + "?subject=" + encodeURIComponent("Site Maths-Sciences LP");
  contact.textContent = "Contact : " + mel;
  f.appendChild(contact);
  body.appendChild(f);

  function carte(c) {
    var badges = c.types.map(function (t) { return '<span class="badge ' + t + '">' + TYPES[t] + "</span>"; }).join("");
    if (c.mobile) badges += '<span class="badge mobile">📱 Version mobile</span>';
    var lien = R + c.url;
    var fichier = c.url.split("/").pop();
    return '<article class="carte">' +
      '<a class="vignette" href="' + lien + '" tabindex="-1" aria-hidden="true"><img src="' + R + "vignettes/" + c.id +
      '.jpg" alt="" loading="lazy" width="480" height="300" onerror="this.style.visibility=\'hidden\'"></a>' +
      '<div class="corps"><div class="badges">' + badges + '</div><h3><a href="' + lien + '">' + esc(c.titre) + "</a></h3><p>" + esc(c.resume) + "</p></div>" +
      '<div class="actions"><a class="bouton principal" href="' + lien + '">Ouvrir</a>' +
      '<a class="bouton telecharger" href="' + lien + '" download="' + fichier + '">⬇ Télécharger</a></div></article>';
  }
  function grille(cs) { return '<div class="grille">' + cs.map(carte).join("") + "</div>"; }

  // ---- Compteur global de téléchargements (service gratuit Abacus, sans compte ni cookie) ----
  var COMPTEUR = "https://abacus.jasoncameron.dev/%s/msl-lp-7f3k2/total";
  function afficherTotal(n) {
    var el = document.getElementById("total-dl");
    if (el) el.textContent = n.toLocaleString("fr-FR") + " téléchargement" + (n > 1 ? "s" : "") + " depuis l'ouverture du site";
  }
  document.addEventListener("click", function (ev) {
    if (!(ev.target.closest && ev.target.closest("a.telecharger"))) return;
    fetch(COMPTEUR.replace("%s", "hit"), { keepalive: true, cache: "no-store" }).catch(function () {});
  });
  if (document.getElementById("total-dl")) {
    fetch(COMPTEUR.replace("%s", "get"), { cache: "no-store" })
      .then(function (r) { return r.status === 404 ? { value: 0 } : r.ok ? r.json() : null; })
      .then(function (d) { if (d) afficherTotal(d.value); }).catch(function () {});
  }

  var zone = document.getElementById("liste");
  if (!zone) return;

  // Pages Maths et Sciences : ressources « ordinateur » ; page Mobile : versions optimisées pour mobile,
  // classées par matière puis par chapitre.
  if (page === "maths" || page === "sciences" || page === "mobile") {
    var sommaire = document.getElementById("sommaire");
    var texte = "";
    var rech = document.getElementById("recherche");
    var veutMobile = page === "mobile";
    var matieres = veutMobile ? Object.keys(C.matieres) : [page];
    var passe = function (c) {
      if (!!c.mobile !== veutMobile) return false;
      if (!texte) return true;
      var t = sansAccent(c.titre + " " + c.resume + " " + titreChap[c.chapitre]);
      return texte.split(/\s+/).every(function (mot) { return t.indexOf(mot) >= 0; });
    };
    var section = function (x) {
      var html = '<section class="chapitre" id="' + x.ch.id + '"><h2>' + esc(x.ch.titre) + "</h2>";
      RUBRIQUES.forEach(function (r) {
        var cs = x.cs.filter(function (c) { return c.types[0] === r.type; });
        if (cs.length) html += '<h3 class="sous">' + r.titre + "</h3>" + grille(cs);
      });
      return html + "</section>";
    };
    var rendu = function () {
      var htmlSom = "", htmlListe = "";
      matieres.forEach(function (m) {
        var chs = C.matieres[m].chapitres.map(function (ch) {
          return { ch: ch, cs: C.contenus.filter(function (c) { return c.chapitre === ch.id && passe(c); }) };
        }).filter(function (x) { return x.cs.length; });
        if (!chs.length) return;
        var liens = chs.map(function (x) { return '<a href="#' + x.ch.id + '">' + esc(x.ch.titre) + " (" + x.cs.length + ")</a>"; }).join("");
        if (veutMobile) {
          htmlSom += '<div class="som-matiere"><strong><a href="#mat-' + m + '">' + C.matieres[m].nom + "</a> :</strong> " + liens + "</div>";
          htmlListe += '<h2 class="titre-matiere" id="mat-' + m + '">' + C.matieres[m].nom + "</h2>";
        } else htmlSom += liens;
        htmlListe += chs.map(section).join("");
      });
      if (sommaire) sommaire.innerHTML = htmlSom;
      zone.innerHTML = htmlListe || '<p class="vide">Aucune ressource.</p>';
    };
    if (rech) rech.addEventListener("input", function () { texte = sansAccent(rech.value.trim()); rendu(); });
    rendu();
    if (location.hash) { var cible = document.getElementById(location.hash.slice(1)); if (cible) cible.scrollIntoView(); }
  } else if (page === "accueil") {
    var compter = function (id, cs) {
      var el = document.getElementById(id);
      if (!el) return;
      var nch = {}; cs.forEach(function (c) { nch[c.chapitre] = 1; });
      el.textContent = cs.length + " ressources · " + Object.keys(nch).length + " chapitres";
    };
    Object.keys(C.matieres).forEach(function (m) {
      compter("n-" + m, C.contenus.filter(function (c) { return matiereDe[c.chapitre] === m && !c.mobile; }));
    });
    compter("n-mobile", C.contenus.filter(function (c) { return c.mobile; }));
    var VITRINE = {
      maths: ["trigonometrie-cours-interactif", "probabilites-jeux-de-hasard", "derivee-pentes-vitesses"],
      sciences: ["terre-soleil-lune-3d", "couleurs-animation-manuelle", "alternateur"],
      mobile: ["trigonometrie-exerciseur-mobile", "terminale-pc-induction-electromagnetique-cours-mobile", "seconde-fonctions-affines-complet-mobile"]
    };
    Object.keys(VITRINE).forEach(function (k) {
      var el = document.getElementById("mosaique-" + k);
      if (el) el.innerHTML = VITRINE[k].map(function (id) { return '<img src="vignettes/' + id + '.jpg" alt="" loading="lazy">'; }).join("");
    });
    var pool = C.contenus.slice(), choix = [];
    while (choix.length < 6 && pool.length) choix.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    zone.innerHTML = grille(choix);
  }
})();
