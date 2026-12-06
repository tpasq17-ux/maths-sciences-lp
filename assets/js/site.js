/*
 * Affichage commun : en-tête, pied de page, listes de ressources, filtres.
 * Chaque page HTML indique sur <body> :
 *   data-racine : chemin vers la racine du site ("", "../", "../../../")
 *   data-page   : "accueil" | "maths" | "sciences" | "transversal" | "types" | "contenu"
 */
(function () {
  var C = window.CATALOGUE;
  var body = document.body;
  var R = body.dataset.racine || "";
  var page = body.dataset.page;
  var TYPES = C.types;
  var ORDRE_TYPES = Object.keys(TYPES);

  var matiereDe = {}, titreChap = {};
  Object.keys(C.matieres).forEach(function (m) {
    C.matieres[m].chapitres.forEach(function (ch) { matiereDe[ch.id] = m; titreChap[ch.id] = ch.titre; });
  });
  function chapitresDe(c) { return [c.chapitre].concat(c.liens || []); }
  function matieresDe(c) {
    var ms = [];
    chapitresDe(c).forEach(function (id) { if (ms.indexOf(matiereDe[id]) < 0) ms.push(matiereDe[id]); });
    return ms;
  }
  function estTransversal(c) { return matieresDe(c).length > 1; }
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function sansAccent(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }

  // En-tête et pied
  var h = document.createElement("header");
  h.className = "site";
  h.innerHTML =
    '<nav><a class="logo" href="' + R + 'index.html">Maths-Sciences LP</a>' +
    '<a href="' + R + 'maths/index.html">Maths</a>' +
    '<a href="' + R + 'sciences/index.html">Physique-chimie</a>' +
    '<a href="' + R + 'transversal/index.html">Transversal</a>' +
    '<a href="' + R + 'types/index.html">Par type</a></nav>';
  body.insertBefore(h, body.firstChild);
  var f = document.createElement("footer");
  f.className = "site";
  f.textContent = "Ressources en libre accès, sans inscription. Licence CC BY-SA 4.0.";
  body.appendChild(f);

  function carte(c) {
    var badges = c.types.map(function (t) { return '<span class="badge ' + t + '">' + TYPES[t] + "</span>"; }).join("");
    if (c.mobile) badges += '<span class="badge mobile">📱 Version mobile</span>';
    if (estTransversal(c)) badges += '<span class="badge transversal">Transversal</span>';
    var lien = R + c.url;
    var fichier = c.url.split("/").pop();
    return '<article class="carte">' +
      '<a class="vignette" href="' + lien + '" tabindex="-1" aria-hidden="true"><img src="' + R + "vignettes/" + c.id +
      '.jpg" alt="" loading="lazy" width="480" height="300" onerror="this.style.visibility=\'hidden\'"></a>' +
      '<div class="corps"><div class="badges">' + badges + '</div><h3><a href="' + lien + '">' + esc(c.titre) + "</a></h3><p>" + esc(c.resume) + "</p></div>" +
      '<div class="actions"><a class="bouton principal" href="' + lien + '">Ouvrir</a>' +
      '<a class="bouton" href="' + lien + '" download="' + fichier + '">⬇ Télécharger</a></div></article>';
  }
  function grille(cs) {
    return cs.length ? '<div class="grille">' + cs.map(carte).join("") + "</div>" : '<p class="vide">Aucune ressource.</p>';
  }

  // ---- Filtres : type, version mobile, recherche, regroupement ----
  var params = new URLSearchParams(location.search);
  var filtre = { type: params.get("type"), mobile: params.get("mobile") === "1", texte: "", groupe: "chapitre" };
  if (filtre.type && !TYPES[filtre.type]) filtre.type = null;

  function passe(c) {
    if (filtre.type && c.types.indexOf(filtre.type) < 0) return false;
    if (filtre.mobile && !c.mobile) return false;
    if (filtre.texte) {
      var t = sansAccent(c.titre + " " + c.resume + " " + chapitresDe(c).map(function (id) { return titreChap[id]; }).join(" "));
      return filtre.texte.split(/\s+/).every(function (mot) { return t.indexOf(mot) >= 0; });
    }
    return true;
  }

  function barre(zone, rendu, avecGroupe) {
    var b = document.createElement("div");
    b.className = "outils";
    var html = '<input type="search" id="recherche" placeholder="Rechercher (ex. : oscilloscope, pH, dérivée)" aria-label="Rechercher">' +
      '<div class="filtres" role="group" aria-label="Type de ressource"><span class="etiquette">Type :</span>' +
      '<button data-type="">Tous</button>' +
      ORDRE_TYPES.map(function (t) { return '<button data-type="' + t + '">' + TYPES[t] + "</button>"; }).join("") +
      '<button id="mob">📱 Version mobile</button></div>';
    if (avecGroupe) {
      html += '<div class="filtres" role="group" aria-label="Classer"><span class="etiquette">Classer par :</span>' +
        '<button data-groupe="chapitre">Chapitre</button><button data-groupe="type">Type de ressource</button></div>';
    }
    html += '<p class="compte" id="compte"></p>';
    b.innerHTML = html;
    zone.parentNode.insertBefore(b, zone);

    function etat() {
      b.querySelectorAll("[data-type]").forEach(function (o) { o.setAttribute("aria-pressed", String((o.dataset.type || null) === filtre.type)); });
      b.querySelectorAll("[data-groupe]").forEach(function (o) { o.setAttribute("aria-pressed", String(o.dataset.groupe === filtre.groupe)); });
      b.querySelector("#mob").setAttribute("aria-pressed", String(filtre.mobile));
    }
    b.addEventListener("click", function (ev) {
      var o = ev.target.closest("button");
      if (!o) return;
      if ("type" in o.dataset) filtre.type = o.dataset.type || null;
      else if (o.dataset.groupe) filtre.groupe = o.dataset.groupe;
      else if (o.id === "mob") filtre.mobile = !filtre.mobile;
      etat(); rendu();
    });
    b.querySelector("#recherche").addEventListener("input", function (ev) {
      filtre.texte = sansAccent(ev.target.value.trim()); rendu();
    });
    etat();
  }

  function compte(n) {
    var el = document.getElementById("compte");
    if (el) el.textContent = n + " ressource" + (n > 1 ? "s" : "");
  }

  function parType(cs, contenuSection) {
    return ORDRE_TYPES.map(function (t) {
      var x = cs.filter(function (c) { return c.types.indexOf(t) >= 0; });
      if (!x.length) return "";
      return '<section class="chapitre" id="type-' + t + '"><h2>' + TYPES[t] + ' <span class="nb">' + x.length + "</span></h2>" +
        (contenuSection ? contenuSection(x) : grille(x)) + "</section>";
    }).join("") || '<p class="vide">Aucune ressource.</p>';
  }

  var zone = document.getElementById("liste");
  if (!zone) return;

  if (page === "maths" || page === "sciences") {
    var sommaire = document.getElementById("sommaire");
    var rendu = function () {
      var cs = C.contenus.filter(function (c) { return matieresDe(c).indexOf(page) >= 0 && passe(c); });
      compte(cs.length);
      if (filtre.groupe === "type") { zone.innerHTML = parType(cs); if (sommaire) sommaire.hidden = true; return; }
      var chs = C.matieres[page].chapitres.map(function (ch) {
        return { ch: ch, cs: cs.filter(function (c) { return chapitresDe(c).indexOf(ch.id) >= 0; }) };
      }).filter(function (x) { return x.cs.length; });
      if (sommaire) {
        sommaire.hidden = false;
        sommaire.innerHTML = chs.map(function (x) { return '<a href="#' + x.ch.id + '">' + esc(x.ch.titre) + " (" + x.cs.length + ")</a>"; }).join("");
      }
      zone.innerHTML = chs.length ? chs.map(function (x) {
        var web = x.cs.filter(function (c) { return !c.mobile; }), mob = x.cs.filter(function (c) { return c.mobile; });
        return '<section class="chapitre" id="' + x.ch.id + '"><h2>' + esc(x.ch.titre) + "</h2>" +
          (web.length || !mob.length ? grille(web) : "") +
          (mob.length ? '<h3 class="sous">📱 Versions mobiles</h3>' + grille(mob) : "") + "</section>";
      }).join("") : '<p class="vide">Aucune ressource.</p>';
    };
    barre(zone, rendu, true);
    rendu();
    if (location.hash) { var cible = document.getElementById(location.hash.slice(1)); if (cible) cible.scrollIntoView(); }
  } else if (page === "transversal") {
    var rendu2 = function () {
      var cs = C.contenus.filter(function (c) { return estTransversal(c) && passe(c); });
      compte(cs.length);
      zone.innerHTML = grille(cs);
    };
    barre(zone, rendu2, false);
    rendu2();
  } else if (page === "types") {
    var rendu3 = function () {
      var cs = C.contenus.filter(passe);
      compte(cs.length);
      zone.innerHTML = parType(cs, function (x) {
        return Object.keys(C.matieres).map(function (m) {
          var y = x.filter(function (c) { return matiereDe[c.chapitre] === m; });
          return y.length ? '<h3 class="sous">' + C.matieres[m].nom + "</h3>" + grille(y) : "";
        }).join("");
      });
    };
    barre(zone, rendu3, false);
    rendu3();
  } else if (page === "accueil") {
    Object.keys(C.matieres).forEach(function (m) {
      var el = document.getElementById("n-" + m);
      if (el) el.textContent = C.contenus.filter(function (c) { return matieresDe(c).indexOf(m) >= 0; }).length +
        " ressources · " + C.matieres[m].chapitres.length + " chapitres";
    });
    // Mosaïque de vignettes dans les cartes matières
    var VITRINE = {
      maths: ["trigonometrie-cours", "probabilites-jeux-de-hasard", "derivee-pentes-vitesses"],
      sciences: ["terre-soleil-lune-3d", "couleurs-animation-manuelle", "alternateur"],
      transversal: ["grandeurs-unites-prefixes", "conversion-unites", "conversion-unites-mobile"]
    };
    Object.keys(VITRINE).forEach(function (k) {
      var el = document.getElementById("mosaique-" + k);
      if (el) el.innerHTML = VITRINE[k].map(function (id) { return '<img src="vignettes/' + id + '.jpg" alt="" loading="lazy">'; }).join("");
    });
    // À découvrir : 6 ressources tirées au hasard à chaque visite
    var dec = document.getElementById("decouvrir");
    if (dec) {
      var pool = C.contenus.slice(), choix = [];
      while (choix.length < 6 && pool.length) choix.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      dec.innerHTML = grille(choix);
    }
    var nt = document.getElementById("n-transversal");
    if (nt) nt.textContent = C.contenus.filter(estTransversal).length + " ressources";
    zone.innerHTML = '<div class="grille">' + ORDRE_TYPES.map(function (t) {
      var n = C.contenus.filter(function (c) { return c.types.indexOf(t) >= 0; }).length;
      return '<a class="carte" href="types/index.html?type=' + t + '"><div class="badges"><span class="badge ' + t + '">' +
        TYPES[t] + "</span></div><h3>" + n + " ressources</h3></a>";
    }).join("") +
      '<a class="carte" href="types/index.html?mobile=1"><div class="badges"><span class="badge mobile">📱 Version mobile</span></div><h3>' +
      C.contenus.filter(function (c) { return c.mobile; }).length + " ressources</h3></a></div>";
  }
})();
