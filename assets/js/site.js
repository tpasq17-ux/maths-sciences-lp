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
    '<a href="' + R + 'sciences/index.html">Sciences</a></nav>';
  body.insertBefore(h, body.firstChild);
  var f = document.createElement("footer");
  f.className = "site";
  f.textContent = "Ressources en libre accès, sans inscription. Licence CC BY-SA 4.0.";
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
      '<a class="bouton telecharger" href="' + lien + '" download="' + fichier + '" data-id="' + c.id + '">⬇ Télécharger</a>' +
      '<span class="nb-dl" data-id="' + c.id + '" title="Nombre de téléchargements"></span></div></article>';
  }
  function grille(cs) { return '<div class="grille">' + cs.map(carte).join("") + "</div>"; }

  // ---- Compteur de téléchargements (service gratuit Abacus, sans compte ni cookie) ----
  var ABACUS = "https://abacus.jasoncameron.dev", NS = "msl-lp-7f3k2";
  var file = [], enCours = false, observateur = null;
  function afficher(id, n) {
    document.querySelectorAll('.nb-dl[data-id="' + id + '"]').forEach(function (el) {
      el.textContent = n + " téléchargement" + (n > 1 ? "s" : "");
    });
  }
  function memo(id, n) { try { sessionStorage.setItem("dl-" + id, JSON.stringify({ n: n, t: Date.now() })); } catch (e) {} }
  function enMemoire(id) {
    try { var x = JSON.parse(sessionStorage.getItem("dl-" + id)); if (x && Date.now() - x.t < 600000) return x.n; } catch (e) {}
    return null;
  }
  // Lecture progressive (au plus 2 requêtes par seconde) pour rester sous la limite du service
  function suivant() {
    if (!file.length) { enCours = false; return; }
    enCours = true;
    var id = file.shift();
    fetch(ABACUS + "/get/" + NS + "/" + id, { cache: "no-store" }).then(function (r) {
      return r.status === 404 ? { value: 0 } : r.ok ? r.json() : null;
    }).then(function (d) { if (d) { memo(id, d.value); afficher(id, d.value); } })
      .catch(function () {}).then(function () { setTimeout(suivant, 500); });
  }
  function demander(id) {
    var n = enMemoire(id);
    if (n !== null) { afficher(id, n); return; }
    if (file.indexOf(id) < 0) file.push(id);
    if (!enCours) suivant();
  }
  function compteurs(racine) {
    var els = racine.querySelectorAll(".nb-dl");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { demander(el.dataset.id); }); return; }
    if (!observateur) observateur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) { if (e.isIntersecting) { observateur.unobserve(e.target); demander(e.target.dataset.id); } });
    }, { rootMargin: "200px" });
    els.forEach(function (el) { observateur.observe(el); });
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a.telecharger");
    if (!a) return;
    var id = a.dataset.id;
    fetch(ABACUS + "/hit/" + NS + "/" + id, { keepalive: true, cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d) { memo(id, d.value); afficher(id, d.value); } }).catch(function () {});
  });

  var zone = document.getElementById("liste");
  if (!zone) return;

  if (page === "maths" || page === "sciences") {
    var sommaire = document.getElementById("sommaire");
    var texte = "";
    var rech = document.getElementById("recherche");
    var passe = function (c) {
      if (!texte) return true;
      var t = sansAccent(c.titre + " " + c.resume + " " + titreChap[c.chapitre]);
      return texte.split(/\s+/).every(function (mot) { return t.indexOf(mot) >= 0; });
    };
    var rendu = function () {
      var chs = C.matieres[page].chapitres.map(function (ch) {
        return { ch: ch, cs: C.contenus.filter(function (c) { return c.chapitre === ch.id && passe(c); }) };
      }).filter(function (x) { return x.cs.length; });
      if (sommaire) sommaire.innerHTML = chs.map(function (x) {
        return '<a href="#' + x.ch.id + '">' + esc(x.ch.titre) + " (" + x.cs.length + ")</a>";
      }).join("");
      zone.innerHTML = chs.length ? chs.map(function (x) {
        var html = '<section class="chapitre" id="' + x.ch.id + '"><h2>' + esc(x.ch.titre) + "</h2>";
        var web = x.cs.filter(function (c) { return !c.mobile; });
        RUBRIQUES.forEach(function (r) {
          var cs = web.filter(function (c) { return c.types[0] === r.type; });
          if (cs.length) html += '<h3 class="sous">' + r.titre + "</h3>" + grille(cs);
        });
        var mob = x.cs.filter(function (c) { return c.mobile; });
        if (mob.length) html += '<div class="bloc-mobile"><h3 class="sous">📱 Versions optimisées pour mobile</h3>' + grille(mob) + "</div>";
        return html + "</section>";
      }).join("") : '<p class="vide">Aucune ressource.</p>';
      compteurs(zone);
    };
    if (rech) rech.addEventListener("input", function () { texte = sansAccent(rech.value.trim()); rendu(); });
    rendu();
    if (location.hash) { var cible = document.getElementById(location.hash.slice(1)); if (cible) cible.scrollIntoView(); }
  } else if (page === "accueil") {
    Object.keys(C.matieres).forEach(function (m) {
      var el = document.getElementById("n-" + m);
      if (el) el.textContent = C.contenus.filter(function (c) { return matiereDe[c.chapitre] === m; }).length +
        " ressources · " + C.matieres[m].chapitres.filter(function (ch) {
          return C.contenus.some(function (c) { return c.chapitre === ch.id; });
        }).length + " chapitres";
    });
    var VITRINE = {
      maths: ["trigonometrie-cours", "probabilites-jeux-de-hasard", "derivee-pentes-vitesses"],
      sciences: ["terre-soleil-lune-3d", "couleurs-animation-manuelle", "alternateur"]
    };
    Object.keys(VITRINE).forEach(function (k) {
      var el = document.getElementById("mosaique-" + k);
      if (el) el.innerHTML = VITRINE[k].map(function (id) { return '<img src="vignettes/' + id + '.jpg" alt="" loading="lazy">'; }).join("");
    });
    var pool = C.contenus.slice(), choix = [];
    while (choix.length < 6 && pool.length) choix.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    zone.innerHTML = grille(choix);
    compteurs(zone);
  }
})();
