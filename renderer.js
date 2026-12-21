// Navigateur Hypermédia - logique de l'interface
'use strict';

// ---------------------------------------------------------------------------
// Icônes et petites fonctions utiles
// ---------------------------------------------------------------------------

const ICONES = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  gauche: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  droite: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  recharger: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  stop: '<path d="M18 6L6 18M6 6l12 12"/>',
  maison: '<path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
  loupe: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  cadenas: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  alerte: '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5v.01"/>',
  etoile: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  crayon: '<path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M13.5 8.5l3 3"/>',
  analyse: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  carte: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="10" cy="18" r="2.5"/><path d="M8.3 7l7.4.8M7 8.3l2 7.3M16.6 10l-5 6.4"/>',
  horloge: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  signets: '<path d="M6 4h12v17l-6-4-6 4z"/>',
  cloche: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  menu: '<circle cx="12" cy="5.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="18.5" r="1.2"/>',
  fermer: '<path d="M18 6L6 18M6 6l12 12"/>',
  haut: '<path d="M6 15l6-6 6 6"/>',
  bas: '<path d="M6 9l6 6 6-6"/>',
  poubelle: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  lune: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  externe: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
  reglages: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.2 6l2.6 1.5M17.2 16.5l2.6 1.5M4.2 18l2.6-1.5M17.2 7.5L19.8 6"/>',
  agrandir: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  telecharger: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  televerser: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
  oeil: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  surligneur: '<path d="M9 15l-4 4h6l1.5-1.5"/><path d="M8.5 13.5l7-7 3 3-7 7z"/>',
  lien: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  calques: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  livre: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
  masque: '<path d="M3 10c3-1 6-1 9 1 3-2 6-2 9-1-.5 5-3 7-5.5 7-1.6 0-2.6-1-3.5-2-.9 1-1.9 2-3.5 2C5.9 17 3.5 15 3 10z"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  graphique: '<path d="M4 20h16"/><rect x="5" y="11" width="3" height="7"/><rect x="10.5" y="6" width="3" height="12"/><rect x="16" y="9" width="3" height="9"/>',
  document: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  ampoule: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  micro: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  colonnes: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M12 4.5v15"/>',
  'haut-parleur': '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  bouclier: '<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
  rapport: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 17v-3M12 17v-6M15 17v-4"/>',
  personnes: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14.5 14.5c3 0 6.5 1.5 6.5 5"/>',
};
const svg = (nom) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[nom] || ''}</svg>`;
const remplirIcones = (racine = document) => {
  racine.querySelectorAll('[data-icone]').forEach((e) => {
    if (!e.querySelector('svg')) e.insertAdjacentHTML('afterbegin', svg(e.dataset.icone));
  });
};

const $ = (sel, racine = document) => racine.querySelector(sel);
const $$ = (sel, racine = document) => [...racine.querySelectorAll(sel)];
const echap = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function cleUrl(url) {               // même page avec ou sans #ancre
  try { const u = new URL(url); u.hash = ''; return u.href; } catch { return url; }
}
function domaine(url) {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return url; }
}
function couleurDomaine(texte) {
  let h = 0;
  for (const c of texte) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `hsl(${h}, 55%, 58%)`;
}
function icone(favicon, url, taille = 16) {
  const repli = `<span class="favicon-vide">${svg('globe')}</span>`;
  if (!favicon) return repli;
  return `<img class="favicon" style="width:${taille}px;height:${taille}px" src="${echap(favicon)}" alt="" onerror="this.replaceWith(this.nextElementSibling.content.cloneNode(true))"><template>${repli}</template>`;
}
const etoilesTexte = (n) => (n ? '★'.repeat(n) + '☆'.repeat(5 - n) : '');
const heure = (t) => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const debutJour = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
function nomJour(t) {
  const jour = debutJour(t), auj = debutJour(Date.now());
  if (jour === auj) return "Aujourd'hui";
  if (jour === auj - 86400000) return 'Hier';
  return new Date(t).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
function depuis(t) {
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return "à l'instant";
  if (s < 3600) return `il y a ${Math.round(s / 60)} min`;
  if (s < 86400) return `il y a ${Math.round(s / 3600)} h`;
  return `il y a ${Math.round(s / 86400)} j`;
}
const badgeNiveau = (n) => (n === undefined || n === null ? '' : `<span class="niveau n${Math.min(n, 3)}" title="Niveau ${n} : ${n === 0 ? 'adresse saisie ou favori' : n + ' clic(s) depuis la page de départ'}">N${n}</span>`);
function toast(message) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), 2600);
}
function empreinte(texte) {           // pour savoir si une page surveillée a changé
  let h = 5381;
  for (let i = 0; i < texte.length; i++) h = ((h << 5) + h + texte.charCodeAt(i)) | 0;
  return (h >>> 0).toString(16);
}

// ---------------------------------------------------------------------------
// Données (enregistrées sur le disque par main.js)
// ---------------------------------------------------------------------------

const donneesVides = () => ({
  version: 2,
  reglages: { theme: 'sombre', moteur: 'google', nom: '', barreFavoris: true, restaurerSession: true, bloquerPubs: true, similaires: true },
  historique: [],     // {url, titre, favicon, date, niveau}
  pages: {},          // url -> {url, titre, favicon, visites, premiere, derniere, niveau, liens}
  navigations: {},    // "de -> vers" -> {de, vers, n}
  favoris: [],        // {url, titre, favicon, dossier, date}
  annotations: {},    // url -> {note, etoiles, etiquettes, surlignages, maj}
  etatLiens: {},      // url -> {code, ok, erreur, date}
  surveillance: {},   // url -> {url, titre, intervalle, empreinte, extrait, derniere, etat, nouveau, changements}
  textes: {},         // url -> texte de la page, pour la recherche plein texte
  tempsJour: {},      // "2026-11-01" -> {total, sites: {domaine: secondes}}
  heures: Array(24).fill(0),   // secondes passées par heure de la journée
  session: null,      // onglets ouverts, pour les rouvrir au démarrage
  recoIgnorees: [],   // pages que je ne veux plus voir dans les recommandations
});

let D = donneesVides();
let minuteurSauvegarde = null;

async function chargerDonnees() {
  const lu = window.api ? await window.api.lireDonnees() : null;
  if (lu) D = { ...donneesVides(), ...lu, reglages: { ...donneesVides().reglages, ...(lu.reglages || {}) } };
}
function sauver() {
  clearTimeout(minuteurSauvegarde);
  minuteurSauvegarde = setTimeout(() => window.api && window.api.ecrireDonnees(D), 500);
}
function annotation(url) {
  const cle = cleUrl(url);
  if (!D.annotations[cle]) D.annotations[cle] = { note: '', etoiles: 0, etiquettes: [], surlignages: [], maj: Date.now() };
  return D.annotations[cle];
}
const annotationExiste = (a) => !!(a && (a.note || a.etoiles || a.etiquettes.length || a.surlignages.length));

const MOTEURS = {
  google: { nom: 'Google', url: 'https://www.google.com/search?q=' },
  duckduckgo: { nom: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
  bing: { nom: 'Bing', url: 'https://www.bing.com/search?q=' },
  qwant: { nom: 'Qwant', url: 'https://www.qwant.com/?q=' },
  wikipedia: { nom: 'Wikipédia', url: 'https://fr.wikipedia.org/w/index.php?search=' },
};

const PAGES_INTERNES = {
  'navigateur://accueil': { titre: 'Nouvel onglet', icone: 'maison' },
  'navigateur://historique': { titre: 'Historique', icone: 'horloge' },
  'navigateur://favoris': { titre: 'Favoris', icone: 'signets' },
  'navigateur://annotations': { titre: 'Annotations', icone: 'crayon' },
  'navigateur://surveillance': { titre: 'Pages surveillées', icone: 'cloche' },
  'navigateur://carte': { titre: 'Carte des pages', icone: 'carte' },
  'navigateur://parametres': { titre: 'Paramètres', icone: 'reglages' },
  'navigateur://statistiques': { titre: 'Temps passé', icone: 'graphique' },
  'navigateur://recherche': { titre: 'Rechercher dans mes pages', icone: 'document' },
  'navigateur://recommandations': { titre: 'Pages recommandées', icone: 'ampoule' },
  'navigateur://filtrage': { titre: 'Filtrage collaboratif', icone: 'personnes' },
};
const estInterne = (url) => url.startsWith('navigateur://');

// ---------------------------------------------------------------------------
// Onglets
// ---------------------------------------------------------------------------

let onglets = [];
let ongletActif = null;
let compteur = 0;

function creerOnglet(url = 'navigateur://accueil', { actif = true, depuis = null, prive = false } = {}) {
  const parent = depuis ? D.pages[cleUrl(depuis)] : null;
  const ongletParent = depuis ? onglets.find((o) => cleUrl(o.url) === cleUrl(depuis)) : null;
  const onglet = {
    id: ++compteur, url, titre: 'Nouvel onglet', favicon: null, chargement: false, zoom: 1,
    derniereUrl: depuis,
    niveau: parent ? parent.niveau : null,      // niveau de la page d'où vient l'onglet
    origine: depuis ? null : 'saisie',           // ouvert à la main = niveau 0
    prive: prive || !!(ongletParent && ongletParent.prive),
    parcours: ongletParent ? [...ongletParent.parcours] : [],
  };
  onglets.push(onglet);
  preparerVue(onglet, url);
  if (actif) activerOnglet(onglet.id); else rendreOnglets();
  sauverSession();
  return onglet;
}

function preparerVue(onglet, url) {
  if (onglet.vue) onglet.vue.remove();
  onglet.interne = estInterne(url);
  onglet.url = url;
  if (onglet.interne) {
    onglet.vue = document.createElement('div');
    onglet.vue.className = 'page-interne vue-cachee';
    onglet.vue.addEventListener('mousedown', () => { if (partage && onglet.id !== ongletActif) activerOnglet(onglet.id); }, true);
    onglet.titre = (PAGES_INTERNES[url] || PAGES_INTERNES['navigateur://accueil']).titre;
    onglet.favicon = null;
  } else {
    const vue = document.createElement('webview');
    vue.setAttribute('src', url);
    vue.setAttribute('allowpopups', '');
    vue.setAttribute('partition', onglet.prive ? 'prive' : 'persist:navigateur');   // sans 'persist:', rien n'est gardé
    vue.className = 'vue-cachee';
    brancherVue(onglet, vue);
    onglet.vue = vue;
  }
  $('#vues').appendChild(onglet.vue);
}

const trouverOnglet = (id) => onglets.find((o) => o.id === id);
const ongletCourant = () => trouverOnglet(ongletActif);

// Écran partagé : partage = { g: onglet de gauche, d: onglet de droite } ou null
let partage = null;

function disposerVues() {
  $('#vues').classList.toggle('partage', !!partage);
  for (const o of onglets) {
    const gauche = partage && o.id === partage.g;
    const droite = partage && o.id === partage.d;
    o.vue.classList.toggle('vue-cachee', !(o.id === ongletActif || gauche || droite));
    o.vue.classList.toggle('cote-gauche', !!gauche);
    o.vue.classList.toggle('cote-droit', !!droite);
    o.vue.classList.toggle('vue-active', !!partage && o.id === ongletActif);
  }
  $('#btn-partage').classList.toggle('actif', !!partage);
}

function activerOnglet(id) {
  // en écran partagé, un onglet choisi en dehors des deux côtés remplace le côté actif
  if (partage && id !== partage.g && id !== partage.d) {
    if (ongletActif === partage.d) partage.d = id; else partage.g = id;
  }
  ongletActif = id;
  disposerVues();
  const o = ongletCourant();
  if (o.interne) rendrePageInterne(o);
  rendreOnglets();
  mettreAJourBarre();
  fermerBulleFavori();
  fermerLecteur();
  if (panneauOuvert()) rendrePanneau();
  majSimilaires();
}

function fermerOnglet(id) {
  const i = onglets.findIndex((o) => o.id === id);
  if (i < 0) return;
  onglets[i].vue.remove();
  onglets.splice(i, 1);
  let finPartage = false;
  if (partage && (partage.g === id || partage.d === id)) {   // un côté fermé : on garde l'autre seul
    const reste = partage.g === id ? partage.d : partage.g;
    partage = null;
    finPartage = true;
    if (ongletActif === id) ongletActif = reste;
  }
  sauverSession();
  if (!onglets.length) { creerOnglet(); return; }
  if (ongletActif === id) activerOnglet(onglets[Math.min(i, onglets.length - 1)].id);
  else if (finPartage) activerOnglet(ongletActif);
  else rendreOnglets();
}

// origine 'saisie' (adresse tapée, favori, accueil) = niveau 0
// Quand on passe d'une page interne à une page web (ou l'inverse), la vue est remplacée
// et son historique est perdu : on garde donc la page d'avant (precedent) et celle
// d'après (suivant) pour que les boutons Précédent et Suivant marchent quand même.
function naviguer(onglet, url, origine = 'saisie') {
  const parPile = origine === 'pile';
  onglet.origine = parPile ? 'retour' : origine;
  if (estInterne(url) || onglet.interne) {
    if (!parPile && onglet.url !== url) { onglet.precedent = onglet.url; onglet.suivant = null; }
    preparerVue(onglet, url);
    activerOnglet(onglet.id);
  } else {
    onglet.vue.loadURL(url);
  }
}

function rendreOnglets() {
  $('#onglets').innerHTML = onglets.map((o) => {
    const ic = o.chargement ? '<span class="chargement"></span>'
      : o.prive ? `<span class="favicon-vide">${svg('masque')}</span>`
      : o.interne ? `<span class="favicon-vide">${svg((PAGES_INTERNES[o.url] || {}).icone || 'maison')}</span>`
        : icone(o.favicon, o.url);
    const enPartage = partage && (o.id === partage.g || o.id === partage.d);
    return `<div class="onglet ${o.id === ongletActif ? 'actif' : ''} ${o.prive ? 'prive' : ''} ${enPartage ? 'en-partage' : ''}" data-id="${o.id}" title="${echap(o.titre)}">
      ${ic}<span class="titre">${echap(o.titre)}</span>
      <button class="fermer" data-fermer="${o.id}" title="Fermer l'onglet">${svg('fermer')}</button>
    </div>`;
  }).join('');
}

$('#onglets').addEventListener('click', (e) => {
  const f = e.target.closest('[data-fermer]');
  if (f) { fermerOnglet(+f.dataset.fermer); return; }
  const o = e.target.closest('.onglet');
  if (o) activerOnglet(+o.dataset.id);
});
$('#onglets').addEventListener('auxclick', (e) => {
  const o = e.target.closest('.onglet');
  if (o && e.button === 1) fermerOnglet(+o.dataset.id);
});

// ---------------------------------------------------------------------------
// Pages web : événements des <webview>
// ---------------------------------------------------------------------------

const SCRIPT_LIENS = `(() => {
  const s = new Set();
  for (const a of document.querySelectorAll('a[href]')) {
    try { const u = new URL(a.href, location.href);
      if (u.protocol === 'http:' || u.protocol === 'https:') { u.hash = ''; s.add(u.href); } } catch (e) {}
    if (s.size >= 400) break;
  }
  return [...s];
})()`;

const SCRIPT_TEXTE = `(document.body ? document.body.innerText : '').replace(/\\s+/g, ' ').slice(0, 15000)`;

const SCRIPT_ANALYSE = `(() => {
  const texte = document.body ? document.body.innerText : '';
  const mots = (texte.match(/\\S+/g) || []).length;
  let internes = 0, externes = 0;
  for (const a of document.querySelectorAll('a[href]')) {
    try { const u = new URL(a.href); if (!/^https?:$/.test(u.protocol)) continue;
      if (u.hostname === location.hostname) internes++; else externes++; } catch (e) {}
  }
  const titres = [...document.querySelectorAll('h1, h2, h3')].map(h => ({ n: +h.tagName[1], t: h.innerText.trim().slice(0, 120) })).filter(h => h.t).slice(0, 40);
  const meta = document.querySelector('meta[name="description"]');
  return { titre: document.title, langue: document.documentElement.lang || '?',
    description: meta ? meta.content.slice(0, 300) : '', mots, lecture: Math.max(1, Math.round(mots / 230)),
    internes, externes, images: document.images.length, formulaires: document.forms.length,
    poids: document.documentElement.outerHTML.length, titres };
})()`;

function scriptSurligner(id, couleur) {
  return `(() => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return null;
    const texte = sel.toString().trim();
    if (!texte) return null;
    const r = sel.getRangeAt(0);
    const m = document.createElement('mark');
    m.dataset.annotation = ${JSON.stringify(id)};
    m.style.cssText = 'background:${couleur};color:inherit;border-radius:2px;padding:0 1px;';
    try { r.surroundContents(m); } catch (e) { m.appendChild(r.extractContents()); r.insertNode(m); }
    sel.removeAllRanges();
    return texte.slice(0, 1000);
  })()`;
}
function scriptReappliquer(surlignages) {
  return `(() => {
    const liste = ${JSON.stringify(surlignages.map((s) => ({ id: s.id, texte: s.texte, couleur: s.couleur })))};
    for (const s of liste) {
      if (document.querySelector('mark[data-annotation="' + s.id + '"]')) continue;
      const sel = window.getSelection(); sel.removeAllRanges();
      const debut = document.createRange(); debut.setStart(document.body, 0); debut.collapse(true); sel.addRange(debut);
      if (!window.find(s.texte, false, false, false, false, false, false)) continue;
      const r = sel.getRangeAt(0);
      const m = document.createElement('mark');
      m.dataset.annotation = s.id;
      m.style.cssText = 'background:' + s.couleur + ';color:inherit;border-radius:2px;padding:0 1px;';
      try { r.surroundContents(m); } catch (e) { m.appendChild(r.extractContents()); r.insertNode(m); }
    }
    window.getSelection().removeAllRanges(); window.scrollTo(0, 0);
  })()`;
}
const scriptAllerA = (id) => `(() => { const m = document.querySelector('mark[data-annotation="${id}"]');
  if (!m) return false; m.scrollIntoView({ behavior: 'smooth', block: 'center' });
  m.animate([{ outline: '3px solid #1a73e8' }, { outline: '3px solid transparent' }], { duration: 1200 }); return true; })()`;
const scriptRetirer = (id) => `(() => { const m = document.querySelector('mark[data-annotation="${id}"]');
  if (m) m.replaceWith(...m.childNodes); })()`;

function brancherVue(onglet, vue) {
  vue.addEventListener('did-start-loading', () => { onglet.chargement = true; majChargement(onglet); });
  vue.addEventListener('did-stop-loading', () => { onglet.chargement = false; majChargement(onglet); });

  vue.addEventListener('did-navigate', (e) => {
    if (onglet.origine !== 'retour') onglet.suivant = null;   // nouvelle page : plus de "suivant"
    onglet.url = e.url;
    enregistrerVisite(onglet, e.url);
    if (onglet.id === ongletActif) { mettreAJourBarre(); majSimilaires(); }
  });
  vue.addEventListener('dom-ready', () => { if (onglet.id === ongletActif) mettreAJourBarre(); });
  vue.addEventListener('context-menu', (e) => ouvrirMenuContextuel(onglet, e.params));
  vue.addEventListener('focus', () => {
    fermerMenuContextuel();
    if (partage && onglet.id !== ongletActif) activerOnglet(onglet.id);
  });
  vue.addEventListener('did-navigate-in-page', (e) => {
    if (!e.isMainFrame) return;
    onglet.url = e.url;
    if (onglet.id === ongletActif) mettreAJourBarre();
  });
  vue.addEventListener('page-title-updated', (e) => {
    onglet.titre = e.title;
    const cle = cleUrl(onglet.url);
    if (D.pages[cle] && !onglet.prive) D.pages[cle].titre = e.title;
    const etape = onglet.parcours[onglet.parcours.length - 1];
    if (etape && etape.url === cle) etape.titre = e.title;
    if (onglet.id === ongletActif) rendreParcours();
    if (onglet.prive) { rendreOnglets(); return; }
    const h = D.historique[D.historique.length - 1];
    if (h && h.url === cle) h.titre = e.title;
    sauver();
    rendreOnglets();
  });
  vue.addEventListener('page-favicon-updated', (e) => {
    onglet.favicon = e.favicons[0];
    if (onglet.prive) { rendreOnglets(); return; }
    const cle = cleUrl(onglet.url);
    if (D.pages[cle]) D.pages[cle].favicon = onglet.favicon;
    const h = D.historique[D.historique.length - 1];
    if (h && h.url === cle) h.favicon = onglet.favicon;
    sauver();
    rendreOnglets();
  });
  vue.addEventListener('did-finish-load', async () => {
    const cle = cleUrl(onglet.url);
    try {
      if (!onglet.prive && D.pages[cle]) {
        D.pages[cle].liens = await vue.executeJavaScript(SCRIPT_LIENS);
        D.textes[cle] = await vue.executeJavaScript(SCRIPT_TEXTE);
        limiterTextes();
        sauver();
      }
      const a = D.annotations[cle];
      if (a && a.surlignages.length) await vue.executeJavaScript(scriptReappliquer(a.surlignages));
    } catch { /* page sans accès au contenu (PDF, erreur...) */ }
    if (onglet.id === ongletActif && panneauOuvert() && ['annoter', 'analyser'].includes(modePanneau)) rendrePanneau();
    if (onglet.id === ongletActif) majSimilaires();
  });
  vue.addEventListener('did-fail-load', (e) => {
    if (e.isMainFrame && e.errorCode !== -3) toast(`Impossible d'afficher la page (${e.errorDescription || e.errorCode})`);
  });
  vue.addEventListener('found-in-page', (e) => {
    const r = e.result;
    $('#recherche-compte').textContent = r.matches ? `${r.activeMatchOrdinal}/${r.matches}` : '0/0';
  });
}

function majChargement(onglet) {
  rendreOnglets();
  if (onglet.id !== ongletActif) return;
  const p = $('#progression');
  if (onglet.chargement) { p.className = ''; void p.offsetWidth; p.className = 'actif'; }
  else p.className = 'fini';
  mettreAJourBarre();
}

// Chaque visite : historique + niveau + chemin parcouru (pour la carte)
function enregistrerVisite(onglet, url) {
  const cle = cleUrl(url);
  const maintenant = Date.now();
  const precedente = onglet.derniereUrl && !estInterne(onglet.derniereUrl) ? cleUrl(onglet.derniereUrl) : null;

  let niveau;
  if (precedente === cle) niveau = onglet.niveau ?? 0;                     // rechargement
  else if (onglet.origine === 'saisie' || onglet.niveau === null || onglet.niveau === undefined) niveau = 0;
  else if (onglet.origine === 'retour') niveau = D.pages[cle] ? D.pages[cle].niveau : onglet.niveau;
  else niveau = onglet.niveau + 1;                                          // lien cliqué dans la page
  onglet.niveau = niveau;
  onglet.origine = null;

  // fil du parcours : on garde les étapes jusqu'au niveau précédent, puis on ajoute la page
  if (precedente !== cle) {
    onglet.parcours = niveau === 0 ? [] : onglet.parcours.slice(0, niveau);
    onglet.parcours.push({ url: cle, titre: onglet.titre, niveau });
  }
  if (onglet.id === ongletActif) rendreParcours();
  sauverSession();
  if (onglet.prive) { onglet.derniereUrl = cle; return; }   // navigation privée : on ne garde rien

  const page = D.pages[cle] || (D.pages[cle] = { url: cle, titre: onglet.titre, favicon: onglet.favicon, visites: 0, premiere: maintenant, niveau, liens: [] });
  page.visites++;
  page.derniere = maintenant;
  page.niveau = Math.min(page.niveau ?? niveau, niveau);

  const dernier = D.historique[D.historique.length - 1];
  if (!dernier || dernier.url !== cle) {
    D.historique.push({ url: cle, titre: onglet.titre, favicon: onglet.favicon, date: maintenant, niveau });
    if (D.historique.length > 5000) D.historique.splice(0, D.historique.length - 5000);
  }
  if (precedente && precedente !== cle) {
    const k = `${precedente} -> ${cle}`;
    D.navigations[k] = D.navigations[k] || { de: precedente, vers: cle, n: 0 };
    D.navigations[k].n++;
  }
  onglet.derniereUrl = cle;
  sauver();
}

// ---------------------------------------------------------------------------
// Barre d'adresse
// ---------------------------------------------------------------------------

function versUrl(texte) {
  texte = texte.trim();
  if (!texte) return null;
  if (estInterne(texte)) return texte;
  if (/^(https?|file):\/\//i.test(texte)) return texte;
  if (/^localhost(:\d+)?(\/|$)/.test(texte)) return 'http://' + texte;
  if (!/\s/.test(texte) && /^[^\s]+\.[a-z]{2,}(:\d+)?(\/.*)?$/i.test(texte)) return 'https://' + texte;
  return MOTEURS[D.reglages.moteur].url + encodeURIComponent(texte);
}
const essai = (f) => { try { return f(); } catch { return false; } };

function mettreAJourBarre() {
  const o = ongletCourant();
  if (!o) return;
  const champ = $('#adresse');
  if (document.activeElement !== champ) champ.value = o.url === 'navigateur://accueil' ? '' : o.url;
  $('#btn-precedent').disabled = !peutReculer(o);
  $('#btn-suivant').disabled = !peutAvancer(o);
  $('#btn-recharger').innerHTML = svg(o.chargement ? 'stop' : 'recharger');
  $('#btn-recharger').title = o.chargement ? 'Arrêter le chargement' : 'Actualiser (F5)';

  const securite = $('#indicateur-securite');
  const https = o.url.startsWith('https://');
  securite.innerHTML = svg(o.interne ? 'loupe' : https ? 'cadenas' : 'alerte');
  securite.title = o.interne ? '' : https ? 'Connexion sécurisée' : 'Connexion non sécurisée';

  const cle = cleUrl(o.url);
  const estFavori = D.favoris.some((f) => f.url === cle);
  $('#btn-favori').classList.toggle('actif', estFavori);
  $('#btn-favori').title = o.prive ? 'Pas de favoris en navigation privée'
    : estFavori ? 'Modifier ce favori (Ctrl+D)' : 'Ajouter aux favoris (Ctrl+D)';
  $('#btn-surveiller').classList.toggle('actif', !!D.surveillance[cle]);
  $('#btn-annoter').classList.toggle('actif', annotationExiste(D.annotations[cle]));
  $('#niveau-zoom').textContent = `${Math.round((o.zoom || 1) * 100)} %`;
  $('#btn-lecture').disabled = o.interne;
  $('#btn-favori').disabled = o.interne || o.prive;
  $('#btn-surveiller').disabled = o.interne || o.prive;
  rendreParcours();
  document.title = 'Navigateur Hypermédia';       // la fenêtre garde toujours le nom du navigateur
}

$('#formulaire-adresse').addEventListener('submit', (e) => {
  e.preventDefault();
  const url = versUrl($('#adresse').value);
  fermerSuggestions();
  if (!url) return;
  $('#adresse').blur();
  naviguer(ongletCourant(), url);
});
$('#adresse').addEventListener('focus', (e) => e.target.select());

const peutReculer = (o) => !!o && ((!o.interne && essai(() => o.vue.canGoBack())) || !!o.precedent);
const peutAvancer = (o) => !!o && ((!o.interne && essai(() => o.vue.canGoForward())) || !!o.suivant);

function reculer() {
  const o = ongletCourant();
  if (!o) return;
  if (!o.interne && essai(() => o.vue.canGoBack())) { o.origine = 'retour'; o.vue.goBack(); return; }
  if (o.precedent) {
    const cible = o.precedent;
    o.suivant = o.url;
    o.precedent = null;
    naviguer(o, cible, 'pile');
  }
}
function avancer() {
  const o = ongletCourant();
  if (!o) return;
  if (!o.interne && essai(() => o.vue.canGoForward())) { o.origine = 'retour'; o.vue.goForward(); return; }
  if (o.suivant) {
    const cible = o.suivant;
    o.precedent = o.url;
    o.suivant = null;
    naviguer(o, cible, 'pile');
  }
}
$('#btn-precedent').onclick = reculer;
$('#btn-suivant').onclick = avancer;
$('#btn-recharger').onclick = () => {
  const o = ongletCourant();
  if (o.interne) rendrePageInterne(o);
  else if (o.chargement) o.vue.stop(); else o.vue.reload();
};
$('#btn-accueil').onclick = () => naviguer(ongletCourant(), 'navigateur://accueil');
$('#btn-nouvel-onglet').onclick = () => creerOnglet();
$('#btn-carte').onclick = () => ouvrirInterne('navigateur://carte');

function ouvrirInterne(url) {
  const existant = onglets.find((o) => o.url === url);
  if (existant) activerOnglet(existant.id); else creerOnglet(url);
}

// Suggestions pendant la saisie (comme Google) : propositions du moteur de recherche
// + pages déjà visitées ou en favori. Marche dans la barre d'adresse et sur l'accueil.
function brancherSuggestions(champ, liste, aller) {
  let tape = '';          // ce que la personne a vraiment tapé
  let numero = 0;         // pour ignorer les réponses qui arrivent trop tard
  let minuteur = null;

  const fermer = () => { liste.classList.remove('visible'); liste.innerHTML = ''; };
  const elements = () => $$('.suggestion', liste);

  function afficher(q, enLigne) {
    const ql = q.toLowerCase();
    const vus = new Set();
    const pages = [...D.favoris, ...[...D.historique].reverse()]
      .filter((p) => (p.titre || '').toLowerCase().includes(ql) || p.url.toLowerCase().includes(ql))
      .filter((p) => !vus.has(p.url) && vus.add(p.url))
      .slice(0, 4);
    const moteur = MOTEURS[D.reglages.moteur];
    // la partie déjà tapée en normal, la suite en gras
    const graisser = (t) => t.toLowerCase().startsWith(ql) ? `${echap(t.slice(0, q.length))}<b>${echap(t.slice(q.length))}</b>` : echap(t);
    const recherches = [q, ...enLigne.filter((t) => t.toLowerCase() !== ql)].slice(0, 7);
    liste.innerHTML = recherches.map((t, i) => `
      <div class="suggestion" data-url="${echap(moteur.url + encodeURIComponent(t))}" data-texte="${echap(t)}">
        ${svg('loupe')}<span class="s-titre">${graisser(t)}</span>${i === 0 ? `<span class="s-url">Recherche ${echap(moteur.nom)}</span>` : ''}</div>`).join('')
      + pages.map((p) => `
      <div class="suggestion" data-url="${echap(p.url)}" data-texte="${echap(p.url)}">
        ${D.favoris.some((f) => f.url === p.url) ? svg('signets') : svg('horloge')}
        <span class="s-titre">${echap(p.titre || p.url)}</span><span class="s-url">${echap(domaine(p.url))}</span></div>`).join('');
    liste.classList.add('visible');
  }

  champ.addEventListener('input', () => {
    tape = champ.value;
    const q = tape.trim();
    clearTimeout(minuteur);
    if (!q) { fermer(); return; }
    afficher(q, []);                                   // tout de suite : l'historique
    const n = ++numero;
    minuteur = setTimeout(async () => {                // puis les propositions du moteur
      const enLigne = window.api && window.api.suggestions ? await window.api.suggestions(q) : [];
      if (n === numero && champ.value.trim() === q && document.activeElement === champ) afficher(q, enLigne);
    }, 120);
  });

  champ.addEventListener('keydown', (e) => {
    const items = elements();
    if (e.key === 'Escape') { if (liste.classList.contains('visible')) { champ.value = tape; fermer(); e.stopPropagation(); } return; }
    if (e.key === 'Enter') {
      const choisie = $('.suggestion.choisie', liste);
      if (choisie) { e.preventDefault(); fermer(); aller(choisie.dataset.url); }
      else fermer();
      return;
    }
    if (!items.length || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const i = items.findIndex((x) => x.classList.contains('choisie'));
    items.forEach((x) => x.classList.remove('choisie'));
    const j = e.key === 'ArrowDown' ? (i + 1 > items.length - 1 ? -1 : i + 1) : (i === -1 ? items.length - 1 : i - 1);
    if (j === -1) { champ.value = tape; return; }      // retour à ce qui était tapé
    items[j].classList.add('choisie');
    champ.value = items[j].dataset.texte;              // le texte choisi s'écrit dans la barre
  });

  liste.addEventListener('mousedown', (e) => {
    const s = e.target.closest('.suggestion');
    if (!s) return;
    e.preventDefault();
    fermer();
    champ.value = s.dataset.texte;
    aller(s.dataset.url);
  });
  champ.addEventListener('blur', () => setTimeout(fermer, 150));
  return fermer;
}

$('#adresse').addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { $('#adresse').blur(); mettreAJourBarre(); }
});
const fermerSuggestions = brancherSuggestions($('#adresse'), $('#suggestions'), (url) => {
  $('#adresse').blur();
  naviguer(ongletCourant(), url);
});

// ---------------------------------------------------------------------------
// Fil du parcours : le chemin suivi pour arriver à la page
// ---------------------------------------------------------------------------

function rendreParcours() {
  const o = ongletCourant();
  const fil = $('#fil-parcours');
  if (!o || o.interne || o.parcours.length < 1) { fil.classList.add('cache'); return; }
  fil.classList.remove('cache');
  fil.innerHTML = (o.prive ? `<span class="prive-etiquette">${svg('masque')}Navigation privée</span>` : '')
    + `<span class="fil-titre">Parcours</span>`
    + o.parcours.map((e, i) => `${i ? svg('chevron') : ''}<button class="etape ${i === o.parcours.length - 1 ? 'courante' : ''}" data-i="${i}" title="${echap(e.url)}">
        ${badgeNiveau(e.niveau)}<span>${echap((e.titre || domaine(e.url)).slice(0, 40))}</span></button>`).join('');
}
$('#fil-parcours').addEventListener('click', (e) => {
  const b = e.target.closest('.etape');
  if (!b) return;
  const o = ongletCourant();
  const etape = o.parcours[+b.dataset.i];
  if (etape && cleUrl(o.url) !== etape.url) naviguer(o, etape.url, 'retour');
});

// ---------------------------------------------------------------------------
// Session : les onglets se rouvrent au démarrage
// ---------------------------------------------------------------------------

function sauverSession() {
  const ouverts = onglets.filter((o) => !o.prive);
  D.session = { onglets: ouverts.map((o) => o.url), actif: Math.max(0, ouverts.findIndex((o) => o.id === ongletActif)) };
  sauver();
}

// ---------------------------------------------------------------------------
// Temps passé : on compte les secondes sur la page affichée
// ---------------------------------------------------------------------------

const aujourdHui = () => new Date().toISOString().slice(0, 10);
let derniereSauvegardeTemps = Date.now();
setInterval(() => {
  const o = ongletCourant();
  if (!o || o.interne || o.prive || document.hidden || !document.hasFocus()) return;
  const cle = cleUrl(o.url);
  if (!D.pages[cle]) return;
  D.pages[cle].temps = (D.pages[cle].temps || 0) + 1;
  const j = (D.tempsJour[aujourdHui()] ||= { total: 0, sites: {} });
  j.total++;
  j.sites[domaine(cle)] = (j.sites[domaine(cle)] || 0) + 1;
  D.heures[new Date().getHours()]++;
  if (Date.now() - derniereSauvegardeTemps > 15000) { derniereSauvegardeTemps = Date.now(); sauver(); }
}, 1000);

function duree(s) {
  if (s < 60) return `${s} s`;
  if (s < 3600) return `${Math.round(s / 60)} min`;
  return `${Math.floor(s / 3600)} h ${String(Math.round((s % 3600) / 60)).padStart(2, '0')}`;
}

function limiterTextes() {             // on garde le texte des 300 dernières pages vues
  const urls = Object.keys(D.textes);
  if (urls.length <= 300) return;
  urls.sort((a, b) => ((D.pages[a] || {}).derniere || 0) - ((D.pages[b] || {}).derniere || 0));
  for (const u of urls.slice(0, urls.length - 300)) delete D.textes[u];
}

// ---------------------------------------------------------------------------
// Mode lecture : le texte de la page sans menus ni publicités
// ---------------------------------------------------------------------------

const SCRIPT_LECTURE = `(() => {
  const candidats = [...document.querySelectorAll('article, main, [role="main"], .content, #content, .post, .article, div, section')];
  let racine = document.body, meilleur = 0;
  for (const c of candidats) {
    const score = [...c.querySelectorAll(':scope > p, :scope > div > p')].reduce((n, p) => n + p.innerText.length, 0);
    if (score > meilleur) { meilleur = score; racine = c; }
  }
  const blocs = [];
  for (const el of racine.querySelectorAll('h1, h2, h3, p, li, blockquote, pre, img')) {
    if (el.closest('nav, footer, aside, form, table')) continue;
    if (el.tagName === 'IMG') { if (el.naturalWidth > 200 && el.src) blocs.push({ t: 'img', v: el.src }); continue; }
    const v = el.innerText.trim();
    if (v.length > (el.tagName === 'P' ? 30 : 2)) blocs.push({ t: el.tagName.toLowerCase(), v });
    if (blocs.length > 600) break;
  }
  const h1 = document.querySelector('h1');
  return { titre: h1 ? h1.innerText.trim() : document.title, site: location.hostname, blocs };
})()`;

let taillePoliceLecture = 19;

async function ouvrirLecteur() {
  const o = ongletCourant();
  if (o.interne) return;
  const lecteur = $('#lecteur');
  if (!lecteur.classList.contains('cache')) { fermerLecteur(); return; }
  let r;
  try { r = await o.vue.executeJavaScript(SCRIPT_LECTURE); } catch { r = null; }
  if (!r || r.blocs.filter((b) => b.t === 'p').length < 2) { toast('Le mode lecture ne trouve pas de texte sur cette page'); return; }
  const mots = r.blocs.reduce((n, b) => n + (b.t === 'img' ? 0 : b.v.split(/\s+/).length), 0);
  lecteur.innerHTML = `
    <div class="lecteur-barre">
      <span>${svg('livre')}Mode lecture · ${Math.max(1, Math.round(mots / 230))} min</span>
      <button class="icone petite" id="police-moins" title="Texte plus petit">A-</button>
      <button class="icone petite" id="police-plus" title="Texte plus grand">A+</button>
      <button class="icone petite" id="lecteur-fermer" title="Quitter le mode lecture">${svg('fermer')}</button>
    </div>
    <article class="lecteur-texte" style="font-size:${taillePoliceLecture}px">
      <p class="lecteur-site">${echap(r.site)}</p>
      <h1>${echap(r.titre)}</h1>
      ${r.blocs.map((b) => b.t === 'img' ? `<img src="${echap(b.v)}" alt="">`
        : b.t === 'li' ? `<p class="puce-lecture">• ${echap(b.v)}</p>`
        : `<${b.t}>${echap(b.v)}</${b.t}>`).join('')}
    </article>`;
  lecteur.classList.remove('cache');
  $('#btn-lecture').classList.add('actif');
  const changer = (d) => { taillePoliceLecture = Math.min(30, Math.max(14, taillePoliceLecture + d)); $('.lecteur-texte', lecteur).style.fontSize = `${taillePoliceLecture}px`; };
  $('#police-moins').onclick = () => changer(-2);
  $('#police-plus').onclick = () => changer(2);
  $('#lecteur-fermer').onclick = fermerLecteur;
}
function fermerLecteur() {
  $('#lecteur').classList.add('cache');
  $('#lecteur').innerHTML = '';
  $('#btn-lecture').classList.remove('actif');
}
$('#btn-lecture').onclick = ouvrirLecteur;

// ---------------------------------------------------------------------------
// Capture d'écran de la page
// ---------------------------------------------------------------------------

async function capturerPage() {
  const o = ongletCourant();
  if (o.interne) { toast('La capture marche sur les pages web'); return; }
  const image = await o.vue.capturePage();
  const nom = `capture-${domaine(o.url)}-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.png`;
  const chemin = await window.api.enregistrerImage(nom, image.toDataURL());
  if (chemin) toast('Capture enregistrée');
}

// ---------------------------------------------------------------------------
// Favoris : l'étoile ouvre une petite fenêtre dans la même page
// ---------------------------------------------------------------------------

let favoriEnCours = null;

// Tout ce qui affiche les favoris est mis à jour en une fois
function rafraichirFavoris() {
  sauver();
  rendreBarreFavoris();
  mettreAJourBarre();
  if (panneauOuvert() && modePanneau === 'favoris') rendrePanneau();
  const o = ongletCourant();
  if (o && o.url === 'navigateur://favoris') rendrePageInterne(o);
}

// Ajoute la page affichée aux favoris. Renvoie le favori, ou null si ce n'est pas possible.
function ajouterFavori(o = ongletCourant()) {
  if (!o || o.interne) { toast('Ouvre une page web pour l\'ajouter aux favoris'); return null; }
  if (o.prive) { toast('Les favoris ne sont pas enregistrés en navigation privée'); return null; }
  const cle = cleUrl(o.url);
  let fav = D.favoris.find((f) => f.url === cle);
  if (!fav) {
    fav = { url: cle, titre: o.titre || domaine(cle), favicon: o.favicon, dossier: '', date: Date.now() };
    D.favoris.push(fav);
    rafraichirFavoris();
    toast('Ajouté aux favoris');
  }
  return fav;
}

function ouvrirBulleFavori() {
  const o = ongletCourant();
  const dejaLa = o && !o.interne && D.favoris.some((f) => f.url === cleUrl(o.url));
  const fav = ajouterFavori(o);
  if (!fav) return;
  const nouveau = !dejaLa;
  favoriEnCours = fav;
  $('#bulle-titre').textContent = nouveau ? 'Favori ajouté' : 'Modifier le favori';
  $('#bulle-nom').value = fav.titre;
  $('#bulle-dossier').value = fav.dossier || '';
  $('#liste-dossiers').innerHTML = [...new Set(D.favoris.map((f) => f.dossier).filter(Boolean))].map((d) => `<option value="${echap(d)}">`).join('');
  const r = $('#btn-favori').getBoundingClientRect();
  const bulle = $('#bulle-favori');
  bulle.style.top = `${r.bottom + 8}px`;
  bulle.style.right = `${Math.max(8, window.innerWidth - r.right - 10)}px`;
  bulle.classList.remove('cache');
  $('#bulle-nom').focus();
  $('#bulle-nom').select();
}
function fermerBulleFavori() {
  if (favoriEnCours) {
    favoriEnCours.titre = $('#bulle-nom').value.trim() || favoriEnCours.titre;
    favoriEnCours.dossier = $('#bulle-dossier').value.trim();
    rafraichirFavoris();
  }
  favoriEnCours = null;
  $('#bulle-favori').classList.add('cache');
}
$('#btn-favori').onclick = (e) => {
  e.stopPropagation();
  if ($('#bulle-favori').classList.contains('cache')) ouvrirBulleFavori(); else fermerBulleFavori();
};
$('#bulle-ok').onclick = fermerBulleFavori;
$('#bulle-retirer').onclick = () => {
  if (favoriEnCours) D.favoris = D.favoris.filter((f) => f !== favoriEnCours);
  favoriEnCours = null;
  $('#bulle-favori').classList.add('cache');
  rafraichirFavoris();
  toast('Favori retiré');
};
$('#bulle-favori').addEventListener('keydown', (e) => { if (e.key === 'Enter') fermerBulleFavori(); if (e.key === 'Escape') fermerBulleFavori(); });
document.addEventListener('mousedown', (e) => {
  if (!$('#bulle-favori').classList.contains('cache') && !e.target.closest('#bulle-favori, #btn-favori')) fermerBulleFavori();
});

function rendreBarreFavoris() {
  const barre = $('#barre-favoris');
  barre.classList.toggle('cache', !D.reglages.barreFavoris);
  barre.innerHTML = D.favoris.filter((f) => !f.dossier || f.dossier === 'Barre des favoris').map((f) =>
    `<button class="fav-barre" data-url="${echap(f.url)}" title="${echap(f.titre)}\n${echap(f.url)}">${icone(f.favicon, f.url)}<span>${echap(f.titre)}</span></button>`).join('');
}
$('#barre-favoris').addEventListener('click', (e) => {
  const b = e.target.closest('.fav-barre');
  if (b) naviguer(ongletCourant(), b.dataset.url);
});
$('#barre-favoris').addEventListener('auxclick', (e) => {
  const b = e.target.closest('.fav-barre');
  if (b && e.button === 1) creerOnglet(b.dataset.url, { actif: false });
});

// ---------------------------------------------------------------------------
// Panneau de droite : notes, analyse, favoris, historique
// ---------------------------------------------------------------------------

let modePanneau = 'annoter';
let couleurSurlignage = '#fff475';
const COULEURS = { Jaune: '#fff475', Vert: '#ccff90', Rose: '#fdcfe8', Bleu: '#aecbfa', Orange: '#fbbc04' };
const panneauOuvert = () => !$('#panneau').classList.contains('cache');

function ouvrirPanneau(mode) {
  if (panneauOuvert() && modePanneau === mode) { $('#panneau').classList.add('cache'); return; }
  modePanneau = mode;
  $('#panneau').classList.remove('cache');
  rendrePanneau();
}
$('#btn-annoter').onclick = () => ouvrirPanneau('annoter');
$('#btn-analyser').onclick = () => ouvrirPanneau('analyser');
$('#btn-liste-favoris').onclick = () => ouvrirPanneau('favoris');
$('#btn-historique').onclick = () => ouvrirPanneau('historique');
$('#btn-fermer-panneau').onclick = () => $('#panneau').classList.add('cache');
$$('.panneau-onglets button').forEach((b) => { b.onclick = () => { modePanneau = b.dataset.panneau; rendrePanneau(); }; });

function rendrePanneau() {
  const o = ongletCourant();
  const zone = $('#panneau-contenu');
  $$('.panneau-onglets button').forEach((b) => b.classList.toggle('actif', b.dataset.panneau === modePanneau));
  zone.onclick = null;
  if (modePanneau === 'favoris') { panneauFavoris(zone); return; }
  if (modePanneau === 'historique') { panneauHistorique(zone); return; }
  if (!o || o.interne) {
    zone.innerHTML = `<div class="vide">${svg('globe')}<br>Ouvre une page web pour ${modePanneau === 'annoter' ? "l'annoter" : "l'analyser"}.</div>`;
    return;
  }
  if (modePanneau === 'annoter') panneauAnnoter(o, zone); else panneauAnalyser(o, zone);
}

function panneauAnnoter(o, zone) {
  const a = annotation(o.url);
  zone.innerHTML = `
    <p class="p-titre">${echap(o.titre)}</p>
    <div class="p-url">${echap(o.url)}</div>

    <div class="p-section">
      <div class="p-label">Ma note</div>
      <div class="etoiles" id="etoiles">
        ${[1, 2, 3, 4, 5].map((n) => `<button data-n="${n}" class="${n <= a.etoiles ? 'pleine' : ''}" title="${n} sur 5">${svg('etoile')}</button>`).join('')}
      </div>
    </div>

    <div class="p-section">
      <div class="p-label">Étiquettes</div>
      <div class="etiquettes" id="etiquettes">
        ${a.etiquettes.map((t, i) => `<span class="etiquette">${echap(t)}<button data-i="${i}" title="Retirer">×</button></span>`).join('')}
      </div>
      <input class="champ" id="nouvelle-etiquette" placeholder="Ajouter une étiquette et appuyer sur Entrée">
    </div>

    <div class="p-section">
      <div class="p-label">Notes <span class="sauve droite" id="sauve">Enregistré</span></div>
      <textarea class="champ" id="note" placeholder="Ce que je retiens de cette page...">${echap(a.note)}</textarea>
    </div>

    <div class="p-section">
      <div class="p-label">Surligner un passage</div>
      <p class="aide">Sélectionne du texte dans la page, choisis une couleur puis clique sur Surligner.</p>
      <div class="couleurs">
        ${Object.entries(COULEURS).map(([nom, c]) => `<button class="pastille ${c === couleurSurlignage ? 'choisie' : ''}" data-c="${c}" title="${nom}" style="background:${c}"></button>`).join('')}
        <button class="bouton principal petit" id="btn-surligner" style="margin-left:auto">${svg('surligneur')}Surligner</button>
      </div>
    </div>

    <div class="p-section">
      <div class="p-label">Passages surlignés (${a.surlignages.length})</div>
      ${a.surlignages.length ? a.surlignages.map((s) => `
        <div class="surlignage" style="border-color:${s.couleur}">
          <div class="s-texte">${echap(s.texte.length > 240 ? s.texte.slice(0, 240) + '...' : s.texte)}</div>
          <div class="s-actions">
            <input class="champ" data-commentaire="${s.id}" value="${echap(s.commentaire || '')}" placeholder="Commentaire">
            <button class="icone petite" data-aller="${s.id}" title="Voir dans la page">${svg('oeil')}</button>
            <button class="icone petite" data-retirer="${s.id}" title="Supprimer">${svg('poubelle')}</button>
          </div>
        </div>`).join('') : '<p class="aide">Aucun passage pour l\'instant.</p>'}
    </div>`;

  const enregistrer = () => {
    a.maj = Date.now();
    sauver();
    mettreAJourBarre();
    const s = $('#sauve');
    if (s) { s.classList.add('visible'); setTimeout(() => s.classList.remove('visible'), 1200); }
  };
  $('#etoiles').onclick = (e) => {
    const b = e.target.closest('[data-n]');
    if (!b) return;
    a.etoiles = a.etoiles === +b.dataset.n ? 0 : +b.dataset.n;
    enregistrer();
    panneauAnnoter(o, zone);
  };
  $('#note').oninput = (e) => { a.note = e.target.value; enregistrer(); };
  $('#nouvelle-etiquette').onkeydown = (e) => {
    if (e.key !== 'Enter') return;
    const t = e.target.value.trim().replace(/^#/, '');
    if (t && !a.etiquettes.includes(t)) { a.etiquettes.push(t); enregistrer(); panneauAnnoter(o, zone); $('#nouvelle-etiquette').focus(); }
  };
  $('#etiquettes').onclick = (e) => {
    const b = e.target.closest('[data-i]');
    if (b) { a.etiquettes.splice(+b.dataset.i, 1); enregistrer(); panneauAnnoter(o, zone); }
  };
  $$('.pastille', zone).forEach((p) => { p.onclick = () => { couleurSurlignage = p.dataset.c; panneauAnnoter(o, zone); }; });
  $('#btn-surligner').onclick = async () => {
    const id = 's' + Date.now().toString(36);
    let texte = null;
    try { texte = await o.vue.executeJavaScript(scriptSurligner(id, couleurSurlignage)); } catch { /* page protégée */ }
    if (!texte) { toast("Sélectionne d'abord un passage dans la page"); return; }
    a.surlignages.push({ id, texte, couleur: couleurSurlignage, commentaire: '', date: Date.now() });
    enregistrer();
    panneauAnnoter(o, zone);
  };
  zone.onclick = async (e) => {
    const aller = e.target.closest('[data-aller]');
    const retirer = e.target.closest('[data-retirer]');
    if (aller) {
      const vu = await o.vue.executeJavaScript(scriptAllerA(aller.dataset.aller)).catch(() => false);
      if (!vu) toast('Passage introuvable, la page a peut-être changé');
    }
    if (retirer) {
      a.surlignages = a.surlignages.filter((s) => s.id !== retirer.dataset.retirer);
      o.vue.executeJavaScript(scriptRetirer(retirer.dataset.retirer)).catch(() => {});
      enregistrer();
      panneauAnnoter(o, zone);
    }
  };
  $$('[data-commentaire]', zone).forEach((champ) => {
    champ.oninput = () => {
      const s = a.surlignages.find((x) => x.id === champ.dataset.commentaire);
      if (s) { s.commentaire = champ.value; enregistrer(); }
    };
  });
}

async function panneauAnalyser(o, zone) {
  zone.innerHTML = '<div class="vide"><span class="chargement" style="display:inline-block;width:22px;height:22px"></span><br><br>Analyse en cours...</div>';
  let r;
  try { r = await o.vue.executeJavaScript(SCRIPT_ANALYSE); } catch { r = null; }
  if (!r) { zone.innerHTML = `<div class="vide">${svg('alerte')}<br>Cette page ne peut pas être analysée.</div>`; return; }
  const cle = cleUrl(o.url);
  const page = D.pages[cle] || {};
  const liens = page.liens || [];
  const ok = liens.filter((l) => D.etatLiens[l] && D.etatLiens[l].ok).length;
  const rompus = liens.filter((l) => D.etatLiens[l] && !D.etatLiens[l].ok);
  zone.innerHTML = `
    <p class="p-titre">${echap(r.titre || o.titre)}</p>
    <div class="p-url">${echap(o.url)}</div>
    ${r.description ? `<div class="p-section"><div class="p-label">Description</div><div style="font-size:13px;line-height:1.5">${echap(r.description)}</div></div>` : ''}
    <div class="p-section">
      <div class="p-label">Contenu</div>
      <div class="mesures">
        <div class="mesure"><b>${r.mots.toLocaleString('fr-FR')}</b><span>mots</span></div>
        <div class="mesure"><b>${r.lecture} min</b><span>de lecture</span></div>
        <div class="mesure"><b>${r.internes}</b><span>liens internes</span></div>
        <div class="mesure"><b>${r.externes}</b><span>liens externes</span></div>
        <div class="mesure"><b>${r.images}</b><span>images</span></div>
        <div class="mesure"><b>${Math.round(r.poids / 1024)} Ko</b><span>code HTML</span></div>
        <div class="mesure"><b>${echap(r.langue)}</b><span>langue</span></div>
        <div class="mesure"><b>${o.url.startsWith('https://') ? 'Oui' : 'Non'}</b><span>HTTPS</span></div>
      </div>
    </div>
    <div class="p-section">
      <div class="p-label">Visites</div>
      <div class="mesures">
        <div class="mesure"><b>${page.visites || 0}</b><span>visite(s)</span></div>
        <div class="mesure"><b>${page.niveau ?? '-'}</b><span>niveau</span></div>
      </div>
    </div>
    <div class="p-section">
      <div class="p-label">Liens de la page</div>
      <div class="mesures">
        <div class="mesure"><b style="color:var(--ok)">${ok}</b><span>fonctionnels</span></div>
        <div class="mesure"><b style="color:var(--rompu)">${rompus.length}</b><span>rompus</span></div>
      </div>
      <div style="margin-top:10px;display:flex;align-items:center;gap:10px">
        <button class="bouton petit" id="btn-verifier-page" ${liens.length ? '' : 'disabled'}>${svg('lien')}Vérifier les ${liens.length} liens</button>
        <span id="progres-page" style="font-size:12px;color:var(--texte-doux)"></span>
      </div>
      ${rompus.slice(0, 15).map((l) => `<div style="font-size:12px;margin-top:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><span class="code rompu">${D.etatLiens[l].code || 'X'}</span> ${echap(l)}</div>`).join('')}
    </div>
    ${r.titres.length ? `<div class="p-section"><div class="p-label">Plan de la page</div><div class="plan">
      ${r.titres.map((t) => `<div style="padding-left:${(t.n - 1) * 14}px;${t.n === 1 ? 'font-weight:600' : ''}">${echap(t.t)}</div>`).join('')}</div></div>` : ''}`;
  const b = $('#btn-verifier-page');
  if (b) b.onclick = async () => {
    b.disabled = true;
    await verifierLiens(liens, (p) => { const e = $('#progres-page'); if (e) e.textContent = `${p.fait} / ${p.total}`; });
    if (modePanneau === 'analyser') panneauAnalyser(o, zone);
  };
}

function panneauFavoris(zone) {
  const dossiers = {};
  for (const f of D.favoris) (dossiers[f.dossier || 'Barre des favoris'] ||= []).push(f);
  const o = ongletCourant();
  const cle = o && !o.interne ? cleUrl(o.url) : null;
  const dejaFavori = cle && D.favoris.some((f) => f.url === cle);
  zone.innerHTML = `
    <button class="bouton principal ajout-favori" id="ajouter-favori" ${!cle || o.prive || dejaFavori ? 'disabled' : ''}>
      ${svg('etoile')}${dejaFavori ? 'Cette page est dans les favoris' : 'Ajouter cette page aux favoris'}</button>
    <div class="p-label">Favoris (${D.favoris.length}) <button class="bouton petit droite" id="tous-favoris">Tout afficher</button></div>
    ${D.favoris.length ? `<div class="liste-panneau">${Object.entries(dossiers).map(([d, liste]) => `
      <div class="dossier">${echap(d)}</div>
      ${liste.map((f) => `<div class="ligne" data-url="${echap(f.url)}" title="${echap(f.url)}">${icone(f.favicon, f.url)}
        <span class="l-titre">${echap(f.titre)}</span>
        <button class="icone petite supprimer" data-retirer="${echap(f.url)}" title="Retirer" style="margin-left:auto">${svg('poubelle')}</button></div>`).join('')}`).join('')}</div>`
      : `<div class="vide">${svg('signets')}<br>Aucun favori. Clique sur l'étoile dans la barre d'adresse pour en ajouter.</div>`}`;
  $('#tous-favoris').onclick = () => ouvrirInterne('navigateur://favoris');
  $('#ajouter-favori').onclick = () => ajouterFavori();
  zone.onclick = (e) => {
    const r = e.target.closest('[data-retirer]');
    if (r) { D.favoris = D.favoris.filter((f) => f.url !== r.dataset.retirer); rafraichirFavoris(); toast('Favori retiré'); return; }
    const l = e.target.closest('[data-url]');
    if (l) ouvrirDepuisListe(l.dataset.url, e);
  };
}

function panneauHistorique(zone) {
  const liste = [...D.historique].reverse().slice(0, 60);
  let jour = '';
  zone.innerHTML = `
    <div class="p-label">Récemment <button class="bouton petit droite" id="tout-historique">Historique complet</button></div>
    <div class="liste-panneau">${liste.map((h) => {
      const j = nomJour(h.date);
      const titre = j !== jour ? `<div class="dossier">${j}</div>` : '';
      jour = j;
      return `${titre}<div class="ligne" data-url="${echap(h.url)}" title="${echap(h.url)}">
        <span class="heure">${heure(h.date)}</span>${icone(h.favicon, h.url)}<span class="l-titre">${echap(h.titre || h.url)}</span>
        <span style="margin-left:auto">${badgeNiveau(h.niveau)}</span></div>`;
    }).join('') || `<div class="vide">${svg('horloge')}<br>L'historique est vide.</div>`}</div>`;
  $('#tout-historique').onclick = () => ouvrirInterne('navigateur://historique');
  zone.onclick = (e) => {
    const l = e.target.closest('[data-url]');
    if (l) ouvrirDepuisListe(l.dataset.url, e);
  };
}

function ouvrirDepuisListe(url, e) {      // Ctrl+clic ou clic molette : nouvel onglet
  if (e && (e.ctrlKey || e.metaKey || e.button === 1)) creerOnglet(url, { actif: false });
  else {
    const o = ongletCourant();
    if (o.interne && o.url !== 'navigateur://accueil') creerOnglet(url);
    else naviguer(o, url);
  }
}

// ---------------------------------------------------------------------------
// Vérification des liens
// ---------------------------------------------------------------------------

let suiviProgres = null;
if (window.api) window.api.surProgresLiens((p) => suiviProgres && suiviProgres(p));

async function verifierLiens(urls, surProgres) {
  if (!window.api || !urls.length) return [];
  suiviProgres = surProgres;
  const resultats = await window.api.verifierLiens(urls);
  for (const r of resultats) D.etatLiens[r.url] = { code: r.code, ok: r.ok, erreur: r.erreur, date: r.date };
  sauver();
  suiviProgres = null;
  const rompus = resultats.filter((r) => !r.ok).length;
  toast(`${resultats.length} liens vérifiés, ${rompus} rompu(s)`);
  return resultats;
}

// ---------------------------------------------------------------------------
// Surveillance des pages
// ---------------------------------------------------------------------------

const INTERVALLES = { 15: 'toutes les 15 min', 60: 'toutes les heures', 360: 'toutes les 6 h', 1440: 'une fois par jour' };

function basculerSurveillance(url, titre) {
  const cle = cleUrl(url);
  if (D.surveillance[cle]) {
    delete D.surveillance[cle];
    toast('Page retirée de la surveillance');
  } else {
    D.surveillance[cle] = { url: cle, titre: titre || cle, intervalle: 60, empreinte: null, extrait: '', derniere: 0, etat: 'attente', nouveau: false, changements: [] };
    toast('Page surveillée : tu seras prévenue si elle change');
    verifierSurveillance(cle);
  }
  sauver();
  mettreAJourBarre();
}
$('#btn-surveiller').onclick = () => {
  const o = ongletCourant();
  if (!o.interne) basculerSurveillance(o.url, o.titre);
};

// compare le texte de la page avec la dernière version connue
function resumerChangement(avant, apres) {
  const motsAvant = avant ? avant.split(' ').length : 0;
  const motsApres = apres.split(' ').length;
  let i = 0;
  while (i < avant.length && i < apres.length && avant[i] === apres[i]) i++;
  const extrait = apres.slice(Math.max(0, i - 40), i + 120).trim();
  const diff = motsApres - motsAvant;
  return { mots: diff, extrait: extrait ? '...' + extrait + '...' : '' };
}

async function verifierSurveillance(cle) {
  const s = D.surveillance[cle];
  if (!s || !window.api) return;
  s.etat = 'verification';
  rafraichirPageSurveillance();
  const r = await window.api.texteDePage(cle);
  if (!D.surveillance[cle]) return;
  s.derniere = Date.now();
  if (!r.ok) {
    s.etat = 'erreur';
    s.erreur = r.erreur || `code ${r.code}`;
  } else {
    const e = empreinte(r.texte);
    if (r.titre && (!s.titre || s.titre === cle)) s.titre = r.titre;
    if (s.empreinte && s.empreinte !== e) {
      const c = resumerChangement(s.texte || '', r.texte);
      s.changements.unshift({ date: Date.now(), mots: c.mots, extrait: c.extrait });
      s.changements = s.changements.slice(0, 20);
      s.etat = 'modifiee';
      s.nouveau = true;
      window.api.notifier('Page modifiée', s.titre);
      toast(`La page « ${s.titre} » a changé`);
    } else if (s.etat !== 'modifiee') {
      s.etat = 'stable';
    }
    s.empreinte = e;
    s.texte = r.texte.slice(0, 20000);
    s.erreur = null;
  }
  sauver();
  rafraichirPageSurveillance();
}

function rafraichirPageSurveillance() {
  const o = ongletCourant();
  if (o && o.url === 'navigateur://surveillance') pageSurveillance(o.vue);
}

// toutes les minutes : on revérifie les pages dont l'intervalle est écoulé
setInterval(() => {
  for (const s of Object.values(D.surveillance)) {
    if (s.etat !== 'verification' && Date.now() - s.derniere >= s.intervalle * 60000) verifierSurveillance(s.url);
  }
}, 60000);

// ---------------------------------------------------------------------------
// Pages internes
// ---------------------------------------------------------------------------

function rendrePageInterne(o) {
  const pages = {
    'navigateur://accueil': pageAccueil,
    'navigateur://historique': pageHistorique,
    'navigateur://favoris': pageFavoris,
    'navigateur://annotations': pageAnnotations,
    'navigateur://surveillance': pageSurveillance,
    'navigateur://carte': pageCarte,
    'navigateur://parametres': pageParametres,
    'navigateur://statistiques': pageStatistiques,
    'navigateur://recherche': pageRecherche,
    'navigateur://recommandations': pageRecommandations,
    'navigateur://filtrage': pageFiltrage,
  };
  (pages[o.url] || pageAccueil)(o.vue);
  remplirIcones(o.vue);
}
const titrePage = (icone, texte) => `<h1>${svg(icone)}${echap(texte)}</h1>`;

// logo du navigateur : des pages reliées entre elles, comme sur la carte
const LOGO = `<svg class="logo-image" viewBox="0 0 48 48" aria-hidden="true">
  <circle cx="24" cy="24" r="22" fill="var(--accent)"/>
  <path d="M15 17l18 3M15 17l6 15M33 20l-12 12" stroke="var(--fond)" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <circle cx="15" cy="17" r="4" fill="var(--fond)"/><circle cx="33" cy="20" r="4" fill="var(--fond)"/><circle cx="21" cy="32" r="4" fill="var(--fond)"/>
</svg>`;

function pageAccueil(v) {
  const h = new Date().getHours();
  const salut = h < 5 ? 'Bonne nuit' : h < 18 ? 'Bonjour' : 'Bonsoir';
  const nom = D.reglages.nom ? ` ${echap(D.reglages.nom)}` : '';
  const tuiles = (D.favoris.length ? D.favoris : Object.values(D.pages).sort((a, b) => b.visites - a.visites)).slice(0, 8);
  const nbAnnot = Object.values(D.annotations).filter(annotationExiste).length;
  const nbModif = Object.values(D.surveillance).filter((s) => s.nouveau).length;
  const recos = calculerRecommandations(4);
  v.innerHTML = `
    <div class="interne accueil">
      <div class="logo">${LOGO}<span>Navigateur <b>Hypermédia</b></span></div>
      <p class="bonjour">${salut}${nom}, nous sommes le ${new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <form class="recherche-accueil" id="recherche-accueil">
        ${svg('loupe')}
        <input id="champ-accueil" placeholder="Rechercher sur ${MOTEURS[D.reglages.moteur].nom} ou saisir une adresse">
        <button type="button" class="icone petite micro" id="micro-accueil" title="Rechercher avec la voix">${svg('micro')}</button>
        <div class="liste-suggestions" id="suggestions-accueil"></div>
      </form>
      ${tuiles.length ? `<div class="tuiles">${tuiles.map((p) => `
        <div class="tuile" data-url="${echap(p.url)}" title="${echap(p.titre)}">
          <div class="rond">${p.favicon ? `<img src="${echap(p.favicon)}" alt="" onerror="this.remove()">` : svg('globe')}</div>
          <span>${echap(p.titre || domaine(p.url))}</span>
        </div>`).join('')}</div>` : ''}
      ${recos.length ? `<div class="accueil-reco">
        <div class="accueil-reco-titre">${svg('ampoule')}Recommandé pour toi
          <button class="bouton petit" data-interne="navigateur://recommandations">Tout voir</button></div>
        <div class="liste-reco">${recos.map(carteRecommandation).join('')}</div>
      </div>` : ''}
      <div class="chiffres">
        <div class="chiffre" data-interne="navigateur://carte"><b>${Object.keys(D.pages).length}</b><span>pages visitées</span></div>
        <div class="chiffre" data-interne="navigateur://favoris"><b>${D.favoris.length}</b><span>favoris</span></div>
        <div class="chiffre" data-interne="navigateur://annotations"><b>${nbAnnot}</b><span>pages annotées</span></div>
        <div class="chiffre" data-interne="navigateur://statistiques"><b>${duree((D.tempsJour[aujourdHui()] || {}).total || 0)}</b><span>de navigation aujourd'hui</span></div>
        <div class="chiffre" data-interne="navigateur://recherche"><b>${Object.keys(D.textes).length}</b><span>pages où chercher un mot</span></div>
        <div class="chiffre" data-interne="navigateur://surveillance"><b>${Object.keys(D.surveillance).length}</b><span>${nbModif ? `surveillées, ${nbModif} modifiée(s)` : 'pages surveillées'}</span></div>
        <div class="chiffre" data-interne="navigateur://filtrage"><b>${cfProfils().length}</b><span>profils pour le filtrage collaboratif</span></div>
      </div>
    </div>`;
  brancherSuggestions($('#champ-accueil', v), $('#suggestions-accueil', v), (url) => naviguer(ongletCourant(), url));
  $('#micro-accueil', v).onclick = (e) => rechercheVocale($('#champ-accueil', v), e.currentTarget, () => $('#recherche-accueil', v).requestSubmit());
  $('#recherche-accueil', v).onsubmit = (e) => {
    e.preventDefault();
    const url = versUrl($('#champ-accueil', v).value);
    if (url) naviguer(ongletCourant(), url);
  };
  v.onclick = (e) => {
    const ign = e.target.closest('[data-ignorer]');
    if (ign) {
      D.recoIgnorees = [...(D.recoIgnorees || []), ign.dataset.ignorer].slice(-500);
      sauver();
      toast('Cette page ne sera plus proposée');
      pageAccueil(v);
      return;
    }
    const t = e.target.closest('[data-url]');
    if (t) ouvrirDepuisListe(t.dataset.url, e);
    const c = e.target.closest('[data-interne]');
    if (c) ouvrirInterne(c.dataset.interne);
  };
  setTimeout(() => { const c = $('#champ-accueil', v); if (c && ongletCourant().vue === v) c.focus(); }, 50);
}

// ---------------------------------------------------------------------------
// Contenus similaires : sous la barre d'adresse, des recherches et des pages
// proches de ce que je regarde en ce moment
// ---------------------------------------------------------------------------

// les petits mots qui ne disent rien du sujet de la page
const MOTS_VIDES = new Set(('avec dans pour plus mais tout tous toutes cette cela ceci elle elles nous vous leur leurs sont sont '
  + 'etre avoir fait faire comme aussi entre sans sous chez depuis donc alors encore tres bien peut quand quel quelle '
  + 'quels quelles autre autres meme deja apres avant votre notre ainsi selon lors dont wikipedia accueil page pages '
  + 'site menu recherche rechercher connexion compte article articles lire voir plus modifier aide that this with from '
  + 'have your will which their there about more what when home search help sign').split(' '));

// on garde les mots importants d'un texte et le nombre de fois où ils apparaissent
function motsCles(texte) {
  const compte = new Map();
  const propre = (texte || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  for (const mot of propre.match(/[a-z]{4,}/g) || []) {
    if (MOTS_VIDES.has(mot)) continue;
    compte.set(mot, (compte.get(mot) || 0) + 1);
  }
  return compte;
}

// ressemblance entre deux pages : 0 = rien en commun, 1 = les mêmes mots
function ressemblance(a, b) {
  let produit = 0, na = 0, nb = 0;
  for (const [m, n] of a) { na += n * n; if (b.has(m)) produit += n * b.get(m); }
  for (const n of b.values()) nb += n * n;
  return na && nb ? produit / Math.sqrt(na * nb) : 0;
}

// les mots d'une page enregistrée (le titre compte plus que le texte)
const cacheMots = new Map();
function motsDePage(url) {
  const p = D.pages[url];
  const texte = D.textes[url] || '';
  const cle = `${(p && p.titre) || ''}|${texte.length}`;
  const memo = cacheMots.get(url);
  if (memo && memo.cle === cle) return memo.mots;
  const titre = (p && p.titre) || '';
  const mots = motsCles(`${titre} ${titre} ${titre} ${texte}`);
  cacheMots.set(url, { cle, mots });
  return mots;
}

function pagesSimilaires(motsRef, exclure, max = 5) {
  return Object.values(D.pages)
    .filter((p) => p.url !== exclure && !/[?&](q|query|search_query|search)=/.test(p.url))
    .map((p) => ({ p, score: ressemblance(motsRef, motsDePage(p.url)) }))
    .filter((x) => x.score > 0.12)
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map((x) => x.p);
}

// si la page est une page de résultats d'un moteur, on récupère ce qui a été cherché
function rechercheDansUrl(url) {
  try {
    const u = new URL(url);
    const moteurs = /(google\.|bing\.com|duckduckgo\.com|qwant\.com|ecosia\.org|yahoo\.|youtube\.com|wikipedia\.org)/;
    if (!moteurs.test(u.hostname)) return null;
    const q = u.searchParams.get('q') || u.searchParams.get('search_query') || u.searchParams.get('search') || u.searchParams.get('p');
    return q && q.trim() ? q.trim() : null;
  } catch { return null; }
}

const similairesFermes = new Set();     // pages où j'ai fermé la barre
let numeroSimilaires = 0;

async function majSimilaires() {
  const barre = $('#barre-similaires');
  const o = ongletCourant();
  const n = ++numeroSimilaires;
  const cacher = () => { barre.classList.add('cache'); barre.innerHTML = ''; };
  if (!o || o.interne || o.prive || !D.reglages.similaires || similairesFermes.has(cleUrl(o.url))) { cacher(); return; }

  const cle = cleUrl(o.url);
  const recherche = rechercheDansUrl(o.url);
  let recherches = [];
  let motsRef;
  if (recherche) {
    // une recherche : recherches proches + pages déjà vues sur le sujet
    const enLigne = window.api && window.api.suggestions ? await window.api.suggestions(recherche + ' ') : [];
    recherches = enLigne.filter((t) => t.toLowerCase() !== recherche.toLowerCase()).slice(0, 5);
    motsRef = motsCles(recherche);
  } else {
    // une page normale : pages qui parlent des mêmes choses
    motsRef = motsCles(`${o.titre} ${o.titre} ${o.titre} ${D.textes[cle] || ''}`);
  }
  if (n !== numeroSimilaires || ongletCourant() !== o) return;   // on a changé de page entre-temps
  const pages = pagesSimilaires(motsRef, cle, recherche ? 4 : 6);
  if (!recherches.length && !pages.length) { cacher(); return; }

  const moteur = MOTEURS[D.reglages.moteur];
  barre.innerHTML = `<span class="sim-titre">${svg('ampoule')}${recherche ? 'Recherches similaires' : 'Pages similaires'}</span>`
    + recherches.map((t) => `<button class="sim" data-url="${echap(moteur.url + encodeURIComponent(t))}" title="Rechercher « ${echap(t)} »">${svg('loupe')}<span>${echap(t)}</span></button>`).join('')
    + (recherches.length && pages.length ? '<span class="sim-separateur">Déjà vues :</span>' : '')
    + pages.map((p) => `<button class="sim" data-url="${echap(p.url)}" title="${echap(p.titre)}\n${echap(p.url)}">${icone(p.favicon, p.url, 14)}<span>${echap((p.titre || domaine(p.url)).slice(0, 45))}</span></button>`).join('')
    + `<button class="icone petite sim-fermer" title="Masquer pour cette page">${svg('fermer')}</button>`;
  barre.classList.remove('cache');
}

$('#barre-similaires').addEventListener('click', (e) => {
  if (e.target.closest('.sim-fermer')) { similairesFermes.add(cleUrl(ongletCourant().url)); majSimilaires(); return; }
  const b = e.target.closest('.sim');
  if (!b) return;
  if (e.ctrlKey || e.metaKey) creerOnglet(b.dataset.url, { actif: false, depuis: ongletCourant().url });
  else naviguer(ongletCourant(), b.dataset.url, 'lien');
});
$('#barre-similaires').addEventListener('auxclick', (e) => {
  const b = e.target.closest('.sim');
  if (b && e.button === 1) creerOnglet(b.dataset.url, { actif: false, depuis: ongletCourant().url });
});

// ---------------------------------------------------------------------------
// Recommandations : des pages à lire, choisies à partir de ce que j'ai déjà fait
// ---------------------------------------------------------------------------
// Cinq raisons possibles, chacune donne des points à la page :
//   1. un lien trouvé dans une page que j'ai notée 4 ou 5 étoiles
//   2. un lien cité par plusieurs pages que j'ai visitées
//   3. une page déjà vue qui parle d'un mot que j'utilise comme étiquette
//   4. une page d'un site que je visite souvent, pas revue depuis longtemps
//   5. le filtrage collaboratif : une page aimée par les profils qui me ressemblent

// les liens qui ne sont pas des pages à lire (connexion, mentions légales...)
const LIENS_INUTILES = /(login|signin|signup|connexion|inscription|logout|account|compte|cookie|privacy|confidentialit|mentions|legal|cgu|conditions|contact|panier|cart|share|partage|javascript:|\/search\?|google\.[a-z.]+\/search|Special:|Sp%C3%A9cial:|Aide:|Help:|Portail:|Fichier:|File:|\.(jpg|jpeg|png|gif|svg|pdf|zip)(\?|$))/i;

// un titre lisible à partir de l'adresse, pour une page jamais ouverte
function titreDepuisUrl(url) {
  try {
    const u = new URL(url);
    const morceaux = u.pathname.split('/').filter(Boolean);
    let fin = morceaux.length ? decodeURIComponent(morceaux[morceaux.length - 1]) : '';
    fin = fin.replace(/\.(html?|php|aspx?)$/i, '').replace(/[-_+]+/g, ' ').trim();
    if (!fin || /^\d+$/.test(fin)) return u.hostname.replace(/^www\./, '');
    return fin.charAt(0).toUpperCase() + fin.slice(1);
  } catch { return url; }
}

const ilYA = (t) => {
  const jours = Math.floor((Date.now() - t) / 86400000);
  return jours <= 1 ? 'hier' : `il y a ${jours} jours`;
};

function calculerRecommandations(max = 12) {
  const ignorees = new Set(D.recoIgnorees || []);
  const favoris = new Set(D.favoris.map((f) => f.url));
  const candidats = new Map();      // url -> { url, titre, score, raisons[] }

  const ajouter = (url, points, raison, titre) => {
    if (ignorees.has(url)) return;
    const c = candidats.get(url) || { url, titre: titre || titreDepuisUrl(url), score: 0, raisons: [] };
    c.score += points;
    if (!c.raisons.includes(raison)) c.raisons.push(raison);
    candidats.set(url, c);
  };
  const lienValable = (lien, depuis) => lien !== depuis && !D.pages[lien] && !LIENS_INUTILES.test(lien)
    && (() => { try { return new URL(lien).pathname.length > 1; } catch { return false; } })();

  // 1. les liens des pages bien notées
  for (const [url, a] of Object.entries(D.annotations)) {
    if (!a.etoiles || a.etoiles < 4 || !D.pages[url]) continue;
    const titre = D.pages[url].titre || domaine(url);
    const liens = (D.pages[url].liens || []).filter((l) => lienValable(l, url));
    // on préfère les liens du même site (souvent les pages liées au sujet)
    liens.sort((x, y) => (domaine(y) === domaine(url)) - (domaine(x) === domaine(url)));
    for (const l of liens.slice(0, 8)) ajouter(l, a.etoiles, `Lien de « ${titre.slice(0, 50)} », notée ${a.etoiles} étoiles`);
  }

  // 2. les liens cités par plusieurs pages visitées
  const citations = new Map();
  for (const p of Object.values(D.pages)) {
    for (const l of new Set(p.liens || [])) {
      if (!lienValable(l, p.url)) continue;
      citations.set(l, (citations.get(l) || 0) + 1);
    }
  }
  for (const [l, n] of citations) if (n >= 2) ajouter(l, n * 1.5, `Cité par ${n} pages que tu as visitées`);

  // 3. les pages qui parlent de mes étiquettes
  const etiquettes = {};
  for (const [url, a] of Object.entries(D.annotations)) for (const e of a.etiquettes) (etiquettes[e.toLowerCase()] ||= new Set()).add(url);
  for (const [mot, pagesEtiquetees] of Object.entries(etiquettes)) {
    if (mot.length < 3) continue;
    for (const [url, texte] of Object.entries(D.textes)) {
      if (pagesEtiquetees.has(url) || favoris.has(url) || !D.pages[url]) continue;
      const fois = (texte.toLowerCase().match(new RegExp(mot.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
      if (fois >= 2) ajouter(url, 2 + Math.min(fois, 6) * 0.3, `Parle de « ${mot} », une de tes étiquettes`, D.pages[url].titre);
    }
  }

  // 4. les pages de mes sites préférés, pas revues depuis 3 jours
  const visitesParSite = {};
  for (const p of Object.values(D.pages)) visitesParSite[domaine(p.url)] = (visitesParSite[domaine(p.url)] || 0) + p.visites;
  const sitesPreferes = Object.entries(visitesParSite).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([s]) => s);
  for (const p of Object.values(D.pages)) {
    if (!sitesPreferes.includes(domaine(p.url)) || favoris.has(p.url) || !p.derniere) continue;
    if (Date.now() - p.derniere < 3 * 86400000 || /google\.[a-z.]+\/search/.test(p.url)) continue;
    ajouter(p.url, 1 + Math.min(p.visites, 5) * 0.3, `Sur ${domaine(p.url)}, un site que tu visites souvent, vue ${ilYA(p.derniere)}`, p.titre);
  }

  // 5. le filtrage collaboratif (voir la page « Filtrage collaboratif »)
  try {
    for (const r of cfRecommandations('moi').slice(0, 10)) {
      if (r.valeur >= 3.5) ajouter(r.url, r.valeur * 1.2, `Filtrage collaboratif : note prédite ${cfF(r.valeur, 1)}/5, ${cfNomProfil(r.meilleur.usager)} a les mêmes goûts que toi`, cfTitre(r.url));
    }
  } catch { /* pas encore de communauté */ }

  return [...candidats.values()]
    .sort((a, b) => b.score - a.score)
    .slice(0, max);
}

function carteRecommandation(r) {
  const deja = !!D.pages[r.url];
  return `<div class="reco" data-url="${echap(r.url)}" title="${echap(r.url)}">
    ${icone(deja ? D.pages[r.url].favicon : null, r.url)}
    <div class="reco-texte">
      <div class="reco-titre">${echap(r.titre)}</div>
      <div class="reco-site">${echap(domaine(r.url))}${deja ? '' : ' · jamais ouverte'}</div>
      <div class="reco-raison">${svg('ampoule')}${echap(r.raisons[0])}${r.raisons.length > 1 ? ` (et ${r.raisons.length - 1} autre${r.raisons.length > 2 ? 's' : ''} raison${r.raisons.length > 2 ? 's' : ''})` : ''}</div>
    </div>
    <button class="icone petite reco-ignorer" data-ignorer="${echap(r.url)}" title="Ne plus proposer cette page">${svg('fermer')}</button>
  </div>`;
}

// clics sur une liste de recommandations (accueil ou page complète)
function brancherRecommandations(zone, apres) {
  zone.addEventListener('click', (e) => {
    const ign = e.target.closest('[data-ignorer]');
    if (ign) {
      e.stopPropagation();
      D.recoIgnorees = [...(D.recoIgnorees || []), ign.dataset.ignorer].slice(-500);
      sauver();
      toast('Cette page ne sera plus proposée');
      apres();
      return;
    }
    const r = e.target.closest('.reco');
    if (r) { e.stopPropagation(); ouvrirDepuisListe(r.dataset.url, e); }
  });
}

function pageRecommandations(v) {
  const liste = calculerRecommandations(40);
  v.innerHTML = `
    <div class="interne" style="max-width:860px">
      ${titrePage('ampoule', 'Pages recommandées')}
      <p class="sous-titre">Ces pages sont choisies à partir de ta navigation : les liens des pages que tu as bien notées,
        les liens cités par plusieurs de tes pages, les pages qui parlent de tes étiquettes et tes sites préférés.
        Plus tu notes et étiquettes de pages, meilleures sont les recommandations.</p>
      <div class="filtres"><button class="bouton petit principal" data-interne="navigateur://filtrage">${svg('personnes')}Filtrage collaboratif : les pages aimées par les personnes qui ont les mêmes goûts que toi</button></div>
      ${liste.length ? `<div class="filtres"><span class="compte">${liste.length} page(s)</span>
          ${(D.recoIgnorees || []).length ? `<button class="bouton petit droite" id="reco-remettre">Remettre les pages retirées (${D.recoIgnorees.length})</button>` : ''}</div>
        <div class="liste-reco">${liste.map(carteRecommandation).join('')}</div>`
      : `<div class="vide">${svg('ampoule')}<br>Pas encore de recommandation.<br>
          Note des pages avec des étoiles et ajoute des étiquettes dans le panneau Notes : les recommandations apparaîtront ici.</div>`}
    </div>`;
  const remettre = $('#reco-remettre', v);
  if (remettre) remettre.onclick = () => { D.recoIgnorees = []; sauver(); pageRecommandations(v); };
  if (!v.dataset.recoBranche) { v.dataset.recoBranche = '1'; brancherRecommandations(v, () => pageRecommandations(v)); }
  const versFiltrage = $('[data-interne="navigateur://filtrage"]', v);
  if (versFiltrage) versFiltrage.onclick = (e) => { e.stopPropagation(); ouvrirInterne('navigateur://filtrage'); };
}

// --- Historique : par date ou par niveau ---
const filtresHistorique = { texte: '', periode: 'tout', date: '', niveau: 'tous', vue: 'date' };

function pageHistorique(v) {
  const f = filtresHistorique;
  const auj = debutJour(Date.now());
  const debutPeriode = { aujourdhui: auj, hier: auj - 86400000, semaine: auj - 6 * 86400000, mois: auj - 29 * 86400000 }[f.periode];
  const q = f.texte.toLowerCase();
  const liste = D.historique.map((h, index) => ({ ...h, index })).reverse().filter((h) => {
    if (q && !(h.titre || '').toLowerCase().includes(q) && !h.url.toLowerCase().includes(q)) return false;
    if (f.periode === 'hier' && (h.date < debutPeriode || h.date >= auj)) return false;
    if (debutPeriode && f.periode !== 'hier' && h.date < debutPeriode) return false;
    if (f.periode === 'date' && f.date && debutJour(h.date) !== debutJour(new Date(f.date + 'T00:00').getTime())) return false;
    const n = h.niveau ?? 0;
    if (f.niveau !== 'tous' && (f.niveau === '3' ? n < 3 : n !== +f.niveau)) return false;
    return true;
  }).slice(0, 800);

  const ligne = (h, avecHeure = true) => `<div class="ligne" data-url="${echap(h.url)}" title="${echap(h.url)}">
      ${avecHeure ? `<span class="heure">${heure(h.date)}</span>` : ''}${icone(h.favicon || (D.pages[h.url] || {}).favicon, h.url)}
      <span class="l-titre">${echap(h.titre || h.url)}</span>
      ${badgeNiveau(h.niveau ?? 0)}
      ${(D.annotations[h.url] || {}).etoiles ? `<span class="etoiles-mini">${etoilesTexte(D.annotations[h.url].etoiles)}</span>` : ''}
      <span class="l-url">${echap(domaine(h.url))}</span>
      <button class="icone petite supprimer" data-supprimer="${h.index}" title="Supprimer de l'historique">${svg('poubelle')}</button>
    </div>`;

  let contenu = '';
  if (f.vue === 'date') {
    let jour = '';
    contenu = liste.map((h) => {
      const j = nomJour(h.date);
      const entete = j !== jour ? `<div class="jour">${j}</div>` : '';
      jour = j;
      return entete + ligne(h);
    }).join('');
  } else {
    const groupes = {};
    for (const h of liste) (groupes[Math.min(h.niveau ?? 0, 3)] ||= []).push(h);
    const noms = { 0: 'Niveau 0 - adresses saisies, favoris, accueil', 1: 'Niveau 1 - un clic depuis la page de départ', 2: 'Niveau 2 - deux clics', 3: 'Niveau 3 et plus' };
    contenu = Object.keys(groupes).sort().map((n) => `<div class="jour">${noms[n]} (${groupes[n].length})</div>${groupes[n].map((h) => ligne(h)).join('')}`).join('');
  }

  v.innerHTML = `
    <div class="interne">
      ${titrePage('horloge', 'Historique')}
      <p class="sous-titre">${D.historique.length} visites enregistrées. Le niveau indique combien de liens ont été suivis depuis la page de départ.</p>
      <div class="filtres">
        <input class="champ" id="h-texte" placeholder="Rechercher dans l'historique" value="${echap(f.texte)}">
        <select class="champ" id="h-periode">
          <option value="tout">Toutes les dates</option>
          <option value="aujourdhui">Aujourd'hui</option>
          <option value="hier">Hier</option>
          <option value="semaine">7 derniers jours</option>
          <option value="mois">30 derniers jours</option>
          <option value="date">Choisir une date</option>
        </select>
        <input class="champ ${f.periode === 'date' ? '' : 'cache'}" type="date" id="h-date" value="${f.date}">
        <select class="champ" id="h-niveau">
          <option value="tous">Tous les niveaux</option>
          <option value="0">Niveau 0</option>
          <option value="1">Niveau 1</option>
          <option value="2">Niveau 2</option>
          <option value="3">Niveau 3 et plus</option>
        </select>
        <div class="puces-choix">
          <button data-vue="date" class="${f.vue === 'date' ? 'actif' : ''}">Par date</button>
          <button data-vue="niveau" class="${f.vue === 'niveau' ? 'actif' : ''}">Par niveau</button>
        </div>
        <button class="bouton danger petit" id="h-effacer" style="margin-left:auto">${svg('poubelle')}Effacer l'historique</button>
      </div>
      <p class="aide">${liste.length} résultat(s)</p>
      ${contenu || `<div class="vide">${svg('horloge')}<br>Aucune page ne correspond.</div>`}
    </div>`;
  $('#h-periode', v).value = f.periode;
  $('#h-niveau', v).value = f.niveau;
  const champ = $('#h-texte', v);
  champ.oninput = () => { f.texte = champ.value; pageHistorique(v); const c = $('#h-texte', v); c.focus(); c.setSelectionRange(c.value.length, c.value.length); };
  $('#h-periode', v).onchange = (e) => { f.periode = e.target.value; if (f.periode === 'date' && !f.date) f.date = new Date().toISOString().slice(0, 10); pageHistorique(v); };
  $('#h-date', v).onchange = (e) => { f.date = e.target.value; pageHistorique(v); };
  $('#h-niveau', v).onchange = (e) => { f.niveau = e.target.value; pageHistorique(v); };
  $$('[data-vue]', v).forEach((b) => { b.onclick = () => { f.vue = b.dataset.vue; pageHistorique(v); }; });
  $('#h-effacer', v).onclick = () => {
    if (!confirm("Effacer tout l'historique ? Les favoris et les annotations sont conservés.")) return;
    D.historique = [];
    sauver();
    pageHistorique(v);
  };
  v.onclick = (e) => {
    const s = e.target.closest('[data-supprimer]');
    if (s) { D.historique.splice(+s.dataset.supprimer, 1); sauver(); pageHistorique(v); return; }
    const l = e.target.closest('.ligne');
    if (l) ouvrirDepuisListe(l.dataset.url, e);
  };
}

function pageFavoris(v) {
  const dossiers = {};
  for (const f of D.favoris) (dossiers[f.dossier || 'Barre des favoris'] ||= []).push(f);
  v.innerHTML = `
    <div class="interne">
      ${titrePage('signets', 'Favoris')}
      <p class="sous-titre">${D.favoris.length} favori(s). Ajoute une page avec l'étoile de la barre d'adresse ou Ctrl+D.</p>
      ${D.favoris.length ? Object.entries(dossiers).map(([d, liste]) => `
        <h2>${echap(d)}</h2>
        <div class="grille cartes-fav">${liste.map((f) => {
          const a = D.annotations[f.url];
          return `<div class="fiche" data-url="${echap(f.url)}">
            <div class="f-haut">${icone(f.favicon, f.url, 20)}<div style="min-width:0"><div class="f-titre">${echap(f.titre)}</div><div class="f-url">${echap(domaine(f.url))}</div></div></div>
            ${a && a.etoiles ? `<span class="etoiles-mini">${etoilesTexte(a.etoiles)}</span>` : ''}
            ${a && a.note ? `<div class="f-note">${echap(a.note)}</div>` : ''}
            <button class="icone petite supprimer" data-retirer="${echap(f.url)}" title="Retirer">${svg('poubelle')}</button>
          </div>`;
        }).join('')}</div>`).join('') : `<div class="vide">${svg('signets')}<br>Aucun favori pour l'instant.</div>`}
    </div>`;
  v.onclick = (e) => {
    const r = e.target.closest('[data-retirer]');
    if (r) { D.favoris = D.favoris.filter((f) => f.url !== r.dataset.retirer); sauver(); rendreBarreFavoris(); pageFavoris(v); return; }
    const f = e.target.closest('.fiche');
    if (f) ouvrirDepuisListe(f.dataset.url, e);
  };
}

const filtresAnnot = { texte: '', etiquette: '', tri: 'recent' };
function pageAnnotations(v) {
  const f = filtresAnnot;
  const toutes = Object.entries(D.annotations).filter(([, a]) => annotationExiste(a));
  const etiquettes = [...new Set(toutes.flatMap(([, a]) => a.etiquettes))].sort();
  const q = f.texte.toLowerCase();
  const liste = toutes.filter(([url, a]) => {
    const texte = [(D.pages[url] || {}).titre, url, a.note, ...a.surlignages.map((s) => s.texte + ' ' + (s.commentaire || ''))].join(' ').toLowerCase();
    return (!q || texte.includes(q)) && (!f.etiquette || a.etiquettes.includes(f.etiquette));
  }).sort(f.tri === 'note' ? (x, y) => y[1].etoiles - x[1].etoiles : (x, y) => y[1].maj - x[1].maj);
  const notes = toutes.map(([, a]) => a.etoiles).filter(Boolean);
  v.innerHTML = `
    <div class="interne">
      ${titrePage('crayon', 'Annotations')}
      <p class="sous-titre">${toutes.length} page(s) annotée(s), ${toutes.reduce((n, [, a]) => n + a.surlignages.length, 0)} passage(s) surligné(s)${notes.length ? `, note moyenne ${(notes.reduce((a, b) => a + b, 0) / notes.length).toFixed(1)}/5` : ''}</p>
      <div class="filtres">
        <input class="champ" id="a-texte" placeholder="Rechercher dans les notes" value="${echap(f.texte)}">
        <select class="champ" id="a-etiquette"><option value="">Toutes les étiquettes</option>
          ${etiquettes.map((t) => `<option value="${echap(t)}">${echap(t)}</option>`).join('')}</select>
        <select class="champ" id="a-tri"><option value="recent">Les plus récentes</option><option value="note">Les mieux notées</option></select>
        <button class="bouton petit" id="a-export" style="margin-left:auto">${svg('telecharger')}Exporter</button>
      </div>
      ${liste.length ? `<div class="grille cartes-annot">${liste.map(([url, a]) => {
        const p = D.pages[url] || {};
        return `<div class="fiche" data-url="${echap(url)}">
          <div class="f-haut">${icone(p.favicon, url, 20)}<div style="min-width:0"><div class="f-titre">${echap(p.titre || url)}</div><div class="f-url">${echap(domaine(url))}</div></div></div>
          ${a.etoiles ? `<span class="etoiles-mini">${etoilesTexte(a.etoiles)}</span>` : ''}
          ${a.etiquettes.length ? `<div class="etiquettes" style="margin-top:8px">${a.etiquettes.map((t) => `<span class="etiquette">${echap(t)}</span>`).join('')}</div>` : ''}
          ${a.note ? `<div class="f-note">${echap(a.note)}</div>` : ''}
          ${a.surlignages.slice(0, 3).map((s) => `<div class="citation" style="border-color:${s.couleur}">${echap(s.texte.slice(0, 140))}${s.texte.length > 140 ? '...' : ''}</div>`).join('')}
          ${a.surlignages.length > 3 ? `<p class="aide" style="margin-top:6px">et ${a.surlignages.length - 3} autre(s)</p>` : ''}
        </div>`;
      }).join('')}</div>` : `<div class="vide">${svg('crayon')}<br>Aucune annotation. Sur une page, clique sur le crayon pour noter, écrire et surligner.</div>`}
    </div>`;
  $('#a-etiquette', v).value = f.etiquette;
  $('#a-tri', v).value = f.tri;
  $('#a-texte', v).oninput = (e) => { f.texte = e.target.value; pageAnnotations(v); const c = $('#a-texte', v); c.focus(); c.setSelectionRange(c.value.length, c.value.length); };
  $('#a-etiquette', v).onchange = (e) => { f.etiquette = e.target.value; pageAnnotations(v); };
  $('#a-tri', v).onchange = (e) => { f.tri = e.target.value; pageAnnotations(v); };
  $('#a-export', v).onclick = exporterAnnotations;
  v.onclick = (e) => {
    const c = e.target.closest('.fiche');
    if (c) ouvrirDepuisListe(c.dataset.url, e);
  };
}

function exporterAnnotations() {
  const lignes = ['# Mes annotations', `Exporté le ${new Date().toLocaleString('fr-FR')}`, ''];
  for (const [url, a] of Object.entries(D.annotations).filter(([, a]) => annotationExiste(a))) {
    lignes.push(`## ${(D.pages[url] || {}).titre || url}`, url, '');
    if (a.etoiles) lignes.push(`Note : ${a.etoiles}/5`, '');
    if (a.etiquettes.length) lignes.push(`Étiquettes : ${a.etiquettes.join(', ')}`, '');
    if (a.note) lignes.push(a.note, '');
    for (const s of a.surlignages) { lignes.push(`> ${s.texte}`); if (s.commentaire) lignes.push(`Commentaire : ${s.commentaire}`); lignes.push(''); }
  }
  window.api.exporter('annotations.md', lignes.join('\n')).then((ok) => ok && toast('Annotations exportées'));
}

function pageSurveillance(v) {
  const liste = Object.values(D.surveillance).sort((a, b) => (b.nouveau - a.nouveau) || (b.derniere - a.derniere));
  const libelle = { stable: 'Pas de changement', modifiee: 'Modifiée', erreur: 'Erreur', attente: 'En attente', verification: 'Vérification...' };
  v.innerHTML = `
    <div class="interne">
      ${titrePage('cloche', 'Pages surveillées')}
      <p class="sous-titre">Le navigateur revérifie ces pages régulièrement et te prévient quand leur contenu change. Pour surveiller une page, clique sur la cloche dans la barre d'adresse.</p>
      ${liste.length ? `<div class="filtres"><button class="bouton petit" id="s-tout">${svg('recharger')}Tout vérifier maintenant</button></div>
      <div class="bloc">${liste.map((s) => `
        <div class="surveillee">
          <div class="s-info">
            <div class="s-titre" data-ouvrir="${echap(s.url)}" title="${echap(s.url)}">${echap(s.titre)}</div>
            <div class="s-detail">${echap(domaine(s.url))} · ${s.derniere ? `vérifiée ${depuis(s.derniere)}` : 'pas encore vérifiée'}${s.erreur ? ` · ${echap(s.erreur)}` : ''}</div>
            ${s.changements.slice(0, 3).map((c) => `<div class="changement">${new Date(c.date).toLocaleString('fr-FR')} : ${c.mots >= 0 ? '+' : ''}${c.mots} mot(s)${c.extrait ? `<br>${echap(c.extrait)}` : ''}</div>`).join('')}
          </div>
          <span class="etat ${s.etat === 'verification' ? 'attente' : s.etat}">${libelle[s.etat] || s.etat}</span>
          <select class="champ" data-intervalle="${echap(s.url)}" title="Fréquence">
            ${Object.entries(INTERVALLES).map(([m, t]) => `<option value="${m}" ${+m === s.intervalle ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
          ${s.nouveau ? `<button class="bouton petit" data-vu="${echap(s.url)}">Marquer comme vu</button>` : ''}
          <button class="icone petite" data-verifier="${echap(s.url)}" title="Vérifier maintenant">${svg('recharger')}</button>
          <button class="icone petite" data-retirer="${echap(s.url)}" title="Ne plus surveiller">${svg('poubelle')}</button>
        </div>`).join('')}</div>` : `<div class="vide">${svg('cloche')}<br>Aucune page surveillée.</div>`}
    </div>`;
  const tout = $('#s-tout', v);
  if (tout) tout.onclick = () => Object.keys(D.surveillance).forEach(verifierSurveillance);
  $$('[data-intervalle]', v).forEach((sel) => {
    sel.onchange = () => { D.surveillance[sel.dataset.intervalle].intervalle = +sel.value; sauver(); };
  });
  v.onclick = (e) => {
    const t = e.target.closest('[data-ouvrir]');
    if (t) { const s = D.surveillance[t.dataset.ouvrir]; s.nouveau = false; sauver(); creerOnglet(s.url); return; }
    const vu = e.target.closest('[data-vu]');
    if (vu) { const s = D.surveillance[vu.dataset.vu]; s.nouveau = false; s.etat = 'stable'; sauver(); pageSurveillance(v); return; }
    const ver = e.target.closest('[data-verifier]');
    if (ver) { verifierSurveillance(ver.dataset.verifier); return; }
    const r = e.target.closest('[data-retirer]');
    if (r) { delete D.surveillance[r.dataset.retirer]; sauver(); mettreAJourBarre(); pageSurveillance(v); }
  };
}

function pageParametres(v) {
  const r = D.reglages;
  v.innerHTML = `
    <div class="interne" style="max-width:760px">
      ${titrePage('reglages', 'Paramètres')}
      <div class="bloc">
        <div class="reglage"><div class="r-texte"><b>Prénom</b><span>Affiché sur la page d'accueil</span></div>
          <input class="champ" id="r-nom" style="max-width:220px" value="${echap(r.nom)}"></div>
        <div class="reglage"><div class="r-texte"><b>Apparence</b><span>Thème sombre ou clair</span></div>
          <select class="champ" id="r-theme"><option value="sombre">Sombre</option><option value="clair">Clair</option></select></div>
        <div class="reglage"><div class="r-texte"><b>Moteur de recherche</b><span>Utilisé dans la barre d'adresse</span></div>
          <select class="champ" id="r-moteur">${Object.entries(MOTEURS).map(([k, m]) => `<option value="${k}">${m.nom}</option>`).join('')}</select></div>
        <div class="reglage"><div class="r-texte"><b>Rouvrir les onglets</b><span>Retrouver ses onglets au démarrage</span></div>
          <input type="checkbox" class="interrupteur" id="r-session" ${r.restaurerSession ? 'checked' : ''}></div>
        <div class="reglage"><div class="r-texte"><b>Barre des favoris</b><span>Afficher sous la barre d'adresse</span></div>
          <input type="checkbox" class="interrupteur" id="r-barre" ${r.barreFavoris ? 'checked' : ''}></div>
        <div class="reglage"><div class="r-texte"><b>Contenus similaires</b><span>Sous la barre d'adresse, des recherches et des pages proches de celle que tu regardes</span></div>
          <input type="checkbox" class="interrupteur" id="r-similaires" ${r.similaires ? 'checked' : ''}></div>
        <div class="reglage"><div class="r-texte"><b>Bloquer les publicités et les traceurs</b><span id="r-pubs-compte">Les pages se chargent plus vite</span></div>
          <input type="checkbox" class="interrupteur" id="r-pubs" ${r.bloquerPubs ? 'checked' : ''}></div>
      </div>
      <h2>Rapport</h2>
      <div class="bloc">
        <div class="reglage"><div class="r-texte"><b>Rapport de navigation</b><span>Un PDF avec tes chiffres, la carte, les niveaux, les annotations et les favoris</span></div>
          <button class="bouton petit principal" id="r-rapport">${svg('rapport')}Créer le PDF</button></div>
      </div>
      <h2>Données</h2>
      <div class="bloc">
        <div class="reglage"><div class="r-texte"><b>Exporter</b><span>Favoris, historique, annotations, surveillance et carte dans un fichier</span></div>
          <button class="bouton petit" id="r-export">${svg('telecharger')}Exporter</button></div>
        <div class="reglage"><div class="r-texte"><b>Importer</b><span>Restaurer un fichier exporté</span></div>
          <button class="bouton petit" id="r-import">${svg('televerser')}Importer</button></div>
        <div class="reglage"><div class="r-texte"><b>Effacer les données</b><span>Remettre le navigateur à zéro</span></div>
          <button class="bouton petit danger" id="r-effacer">Effacer</button></div>
      </div>
    </div>`;
  $('#r-theme', v).value = r.theme;
  $('#r-moteur', v).value = r.moteur;
  $('#r-nom', v).oninput = (e) => { r.nom = e.target.value.trim(); sauver(); };
  $('#r-theme', v).onchange = (e) => { r.theme = e.target.value; appliquerTheme(); sauver(); };
  $('#r-moteur', v).onchange = (e) => { r.moteur = e.target.value; sauver(); };
  $('#r-session', v).onchange = (e) => { r.restaurerSession = e.target.checked; sauver(); };
  $('#r-barre', v).onchange = (e) => { r.barreFavoris = e.target.checked; rendreBarreFavoris(); sauver(); };
  $('#r-similaires', v).onchange = (e) => { r.similaires = e.target.checked; sauver(); };
  $('#r-pubs', v).onchange = (e) => { r.bloquerPubs = e.target.checked; reglerPubs(); sauver(); };
  $('#r-rapport', v).onclick = creerRapport;
  if (window.api && window.api.comptePubs) window.api.comptePubs().then((n) => {
    const c = $('#r-pubs-compte', v);
    if (c && n) c.textContent = `${n} publicité(s) et traceur(s) bloqué(s) depuis l'ouverture`;
  });
  $('#r-export', v).onclick = () => window.api.exporter(`navigateur-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(D, null, 2))
    .then((ok) => ok && toast('Données exportées'));
  $('#r-import', v).onclick = async () => {
    const lu = await window.api.importer();
    if (!lu) return;
    D = { ...donneesVides(), ...lu };
    sauver(); appliquerTheme(); rendreBarreFavoris(); pageParametres(v); toast('Données importées');
  };
  $('#r-effacer', v).onclick = () => {
    if (!confirm('Effacer toutes les données du navigateur ?')) return;
    D = donneesVides();
    sauver(); appliquerTheme(); rendreBarreFavoris(); pageParametres(v); toast('Données effacées');
  };
}

// --- Temps passé ---
function barres(valeurs, libelles, format) {
  const max = Math.max(1, ...valeurs);
  return `<div class="barres">${valeurs.map((v, i) => `
    <div class="barre" title="${echap(libelles[i])} : ${format(v)}">
      <div class="barre-remplie" style="height:${Math.round((v / max) * 100)}%"></div>
      <span>${echap(libelles[i])}</span>
    </div>`).join('')}</div>`;
}

function pageStatistiques(v) {
  const jours = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    jours.push({ cle: d.toISOString().slice(0, 10), nom: d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }) });
  }
  const totalJour = (c) => (D.tempsJour[c] || {}).total || 0;
  const semaine = jours.slice(7).reduce((n, j) => n + totalJour(j.cle), 0);
  const sites = {};
  for (const j of jours.slice(7)) for (const [d, sec] of Object.entries((D.tempsJour[j.cle] || {}).sites || {})) sites[d] = (sites[d] || 0) + sec;
  const topSites = Object.entries(sites).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const maxSite = topSites.length ? topSites[0][1] : 1;
  const topPages = Object.values(D.pages).filter((p) => p.temps).sort((a, b) => b.temps - a.temps).slice(0, 10);
  v.innerHTML = `
    <div class="interne">
      ${titrePage('graphique', 'Temps passé')}
      <p class="sous-titre">Le temps est compté seulement quand la page est affichée et que la fenêtre est active.</p>
      <div class="puces">
        <div class="puce"><b>${duree(totalJour(aujourdHui()))}</b>aujourd'hui</div>
        <div class="puce"><b>${duree(semaine)}</b>ces 7 derniers jours</div>
        <div class="puce"><b>${duree(Math.round(semaine / 7))}</b>en moyenne par jour</div>
        <div class="puce"><b>${Object.keys(sites).length}</b>sites cette semaine</div>
      </div>
      <h2>Les 14 derniers jours</h2>
      <div class="bloc graphe-bloc">${barres(jours.map((j) => totalJour(j.cle)), jours.map((j) => j.nom), duree)}</div>
      <h2>Selon l'heure de la journée</h2>
      <div class="bloc graphe-bloc">${barres(D.heures, D.heures.map((_, h) => `${h}h`), duree)}</div>
      <div class="deux-colonnes">
        <div>
          <h2>Sites les plus utilisés (7 jours)</h2>
          <div class="bloc">${topSites.map(([d, sec]) => `<div class="ligne-stat"><span class="l-titre">${echap(d)}</span>
            <div class="jauge"><div style="width:${Math.round((sec / maxSite) * 100)}%"></div></div><b>${duree(sec)}</b></div>`).join('') || '<p class="aide" style="padding:12px 0">Pas encore de données.</p>'}</div>
        </div>
        <div>
          <h2>Pages les plus lues</h2>
          <div class="bloc">${topPages.map((p) => `<div class="ligne-stat" data-url="${echap(p.url)}" style="cursor:pointer"><span class="l-titre">${echap(p.titre || p.url)}</span><b>${duree(p.temps)}</b></div>`).join('') || '<p class="aide" style="padding:12px 0">Pas encore de données.</p>'}</div>
        </div>
      </div>
    </div>`;
  v.onclick = (e) => { const l = e.target.closest('[data-url]'); if (l) ouvrirDepuisListe(l.dataset.url, e); };
}

// --- Recherche dans le contenu des pages lues ---
let rechercheTexte = '';
function pageRecherche(v) {
  const q = rechercheTexte.trim();
  let resultats = [];
  if (q.length >= 2) {
    const motif = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    for (const [url, texte] of Object.entries(D.textes)) {
      const trouves = texte.match(motif);
      if (!trouves) continue;
      const i = texte.search(motif);
      const extrait = texte.slice(Math.max(0, i - 90), i + q.length + 140);
      resultats.push({ url, n: trouves.length, extrait, page: D.pages[url] || {} });
    }
    resultats.sort((a, b) => b.n - a.n);
  }
  const surligne = (t) => echap(t).replace(new RegExp(echap(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), (m) => `<mark>${m}</mark>`);
  v.innerHTML = `
    <div class="interne">
      ${titrePage('document', 'Rechercher dans mes pages')}
      <p class="sous-titre">Cherche un mot dans le texte de toutes les pages déjà lues (${Object.keys(D.textes).length} pages en mémoire).</p>
      <div class="filtres"><input class="champ" id="r-texte" placeholder="Mot ou expression, par exemple : torréfaction" value="${echap(q)}" style="max-width:520px"></div>
      ${q.length >= 2 ? `<p class="aide">${resultats.length} page(s) contiennent « ${echap(q)} »</p>` : ''}
      <div class="grille">${resultats.slice(0, 100).map((r) => `
        <div class="fiche" data-url="${echap(r.url)}">
          <div class="f-haut">${icone(r.page.favicon, r.url, 20)}<div style="min-width:0"><div class="f-titre">${echap(r.page.titre || r.url)}</div><div class="f-url">${echap(domaine(r.url))} · ${r.n} fois</div></div></div>
          <div class="f-note" style="color:var(--texte)">...${surligne(r.extrait)}...</div>
        </div>`).join('')}</div>
      ${q.length >= 2 && !resultats.length ? `<div class="vide">${svg('document')}<br>Aucune page ne contient ce mot.</div>` : ''}
    </div>`;
  const champ = $('#r-texte', v);
  champ.oninput = () => { rechercheTexte = champ.value; pageRecherche(v); const c = $('#r-texte', v); c.focus(); c.setSelectionRange(c.value.length, c.value.length); };
  v.onclick = (e) => { const f = e.target.closest('.fiche'); if (f) ouvrirDepuisListe(f.dataset.url, e); };
  setTimeout(() => champ.focus(), 30);
}

// --- Export de la carte pour Gephi (format GEXF) ---
function exporterGexf() {
  const c = calculerCarte();
  const x = (t) => echap(t);
  const noeuds = c.pages.map((p) => `      <node id="${x(p.url)}" label="${x(p.titre || p.url)}">
        <attvalues><attvalue for="0" value="${x(domaine(p.url))}"/><attvalue for="1" value="${p.visites}"/><attvalue for="2" value="${p.niveau ?? 0}"/><attvalue for="3" value="${(D.annotations[p.url] || {}).etoiles || 0}"/></attvalues>
      </node>`).join('\n');
  const aretes = c.aretes.map((e, i) => `      <edge id="${i}" source="${x(e.a)}" target="${x(e.b)}"><attvalues><attvalue for="0" value="${e.nav ? 'parcours' : 'lien'}"/></attvalues></edge>`).join('\n');
  const gexf = `<?xml version="1.0" encoding="UTF-8"?>
<gexf xmlns="http://gexf.net/1.3" version="1.3">
  <meta><creator>Navigateur Hypermédia</creator><description>Carte des pages visitées</description></meta>
  <graph defaultedgetype="undirected">
    <attributes class="node">
      <attribute id="0" title="site" type="string"/><attribute id="1" title="visites" type="integer"/>
      <attribute id="2" title="niveau" type="integer"/><attribute id="3" title="note" type="integer"/>
    </attributes>
    <attributes class="edge"><attribute id="0" title="type" type="string"/></attributes>
    <nodes>
${noeuds}
    </nodes>
    <edges>
${aretes}
    </edges>
  </graph>
</gexf>`;
  window.api.exporter('carte-des-pages.gexf', gexf).then((ok) => ok && toast('Carte exportée pour Gephi'));
}

// ---------------------------------------------------------------------------
// Carte des pages visitées
// ---------------------------------------------------------------------------

function calculerCarte() {
  const pages = Object.values(D.pages).sort((a, b) => b.visites - a.visites).slice(0, 150);
  const visitees = new Set(pages.map((p) => p.url));
  const paires = new Map();
  const ajouter = (a, b, nav) => {
    if (a === b || !visitees.has(a) || !visitees.has(b)) return;
    const k = a < b ? `${a}|${b}` : `${b}|${a}`;
    const e = paires.get(k) || { a, b, nav: false };
    e.nav = e.nav || nav;
    paires.set(k, e);
  };
  for (const n of Object.values(D.navigations)) ajouter(n.de, n.vers, true);
  for (const p of pages) for (const l of p.liens || []) ajouter(p.url, l, false);
  const tousLiens = new Set(Object.values(D.pages).flatMap((p) => p.liens || []));
  let ok = 0, rompus = 0;
  for (const l of tousLiens) { const e = D.etatLiens[l]; if (e) e.ok ? ok++ : rompus++; }
  return {
    pages, aretes: [...paires.values()], tousLiens: [...tousLiens],
    stats: { pages: Object.keys(D.pages).length, entrePages: paires.size, ok, rompus, aVerifier: tousLiens.size - ok - rompus },
  };
}

let grapheActif = null;
let couleurCarte = 'site';
const COULEURS_NIVEAUX = ['#8ab4f8', '#81c995', '#fdd663', '#f28b82'];

function pageCarte(v) {
  if (grapheActif) grapheActif.arreter();
  const c = calculerCarte();
  const s = c.stats;
  const domaines = [...new Set(c.pages.map((p) => domaine(p.url)))].sort();
  const rompus = [];
  for (const p of Object.values(D.pages)) for (const l of p.liens || []) {
    const e = D.etatLiens[l];
    if (e && !e.ok && rompus.length < 100) rompus.push({ page: p, lien: l, e });
  }
  v.innerHTML = `
    <div class="interne" style="max-width:1280px">
      ${titrePage('carte', 'Carte des pages visitées')}
      <p class="sous-titre">Les pages que tu as visitées et les liens qui les relient.</p>
      <div class="puces">
        <div class="puce"><b>${s.pages}</b>pages visitées</div>
        <div class="puce"><b>${s.entrePages}</b>liens entre ces pages</div>
        <div class="puce ok"><b>${s.ok}</b>liens fonctionnels</div>
        <div class="puce rompu"><b>${s.rompus}</b>liens rompus</div>
        <div class="puce attente"><b>${s.aVerifier}</b>liens à vérifier</div>
      </div>
      <div class="filtres">
        <button class="bouton principal" id="btn-verifier-tout" ${s.aVerifier ? '' : 'disabled'}>${svg('lien')}
          ${s.aVerifier ? `Vérifier les liens (${Math.min(s.aVerifier, 300)} sur ${s.aVerifier})` : 'Tous les liens sont vérifiés'}</button>
        <span id="progres-texte" class="aide" style="margin:0"></span>
      </div>
      <div class="barre-progres cache" id="progres-carte" style="margin:-8px 0 16px"><div></div></div>
      <div class="filtres">
        <input class="champ" id="carte-recherche" placeholder="Chercher une page">
        <select class="champ" id="carte-domaine"><option value="">Tous les sites</option>${domaines.map((d) => `<option>${echap(d)}</option>`).join('')}</select>
        <div class="puces-choix">
          <button data-couleur="site" class="${couleurCarte === 'site' ? 'actif' : ''}">Couleur par site</button>
          <button data-couleur="niveau" class="${couleurCarte === 'niveau' ? 'actif' : ''}">Couleur par niveau</button>
        </div>
        <button class="bouton petit" id="carte-recentrer">${svg('agrandir')}Recentrer</button>
        <button class="bouton petit" id="carte-png" style="margin-left:auto">${svg('telecharger')}Image</button>
        <button class="bouton petit" id="carte-gexf">${svg('telecharger')}Gephi (GEXF)</button>
      </div>
      <div class="zone-carte">
        ${c.pages.length ? '<canvas id="canvas-carte"></canvas>' : `<div class="vide" style="padding-top:200px">${svg('carte')}<br>Visite quelques pages, elles apparaîtront ici.</div>`}
        <div class="info-noeud cache" id="info-noeud"></div>
        <div class="legende" id="legende-carte"></div>
      </div>
      ${rompus.length ? `
        <h2>Liens rompus (${s.rompus})</h2>
        <div class="bloc"><table class="tableau">
          <tr><th>Code</th><th>Lien</th><th>Trouvé sur</th></tr>
          ${rompus.map((r) => `<tr><td><span class="code rompu">${r.e.code || 'X'}</span></td>
            <td title="${echap(r.lien)}">${echap(r.lien)}</td><td title="${echap(r.page.url)}">${echap(r.page.titre || r.page.url)}</td></tr>`).join('')}
        </table></div>` : ''}
    </div>`;

  const legende = () => {
    $('#legende-carte', v).innerHTML = couleurCarte === 'niveau'
      ? COULEURS_NIVEAUX.map((c, i) => `<span style="color:${c}">●</span> N${i}${i === 3 ? '+' : ''}`).join('&nbsp;&nbsp;') + '&nbsp;&nbsp;· trait plein : chemin suivi, pointillés : lien dans la page'
      : 'Taille : nombre de visites · contour jaune : page notée · trait plein : chemin suivi, pointillés : lien dans la page';
  };
  legende();

  $('#btn-verifier-tout', v).onclick = async () => {
    const aFaire = c.tousLiens.filter((l) => !D.etatLiens[l]).slice(0, 300);
    $('#btn-verifier-tout', v).disabled = true;
    $('#progres-carte', v).classList.remove('cache');
    await verifierLiens(aFaire, (p) => {
      const b = $('#progres-carte div', v); if (b) b.style.width = `${(p.fait / p.total) * 100}%`;
      const t = $('#progres-texte', v); if (t) t.textContent = `${p.fait} / ${p.total}`;
    });
    if (ongletCourant().vue === v) pageCarte(v);
  };

  $('#carte-gexf', v).onclick = exporterGexf;
  const canvas = $('#canvas-carte', v);
  if (!canvas) return;
  grapheActif = new Graphe(canvas, c.pages, c.aretes, (n) => afficherInfoNoeud(v, n));
  $('#carte-recherche', v).oninput = (e) => grapheActif.filtrer(e.target.value, $('#carte-domaine', v).value);
  $('#carte-domaine', v).onchange = (e) => grapheActif.filtrer($('#carte-recherche', v).value, e.target.value);
  $('#carte-recentrer', v).onclick = () => grapheActif.recentrer();
  $$('[data-couleur]', v).forEach((b) => {
    b.onclick = () => {
      couleurCarte = b.dataset.couleur;
      $$('[data-couleur]', v).forEach((x) => x.classList.toggle('actif', x === b));
      grapheActif.majCouleurs();
      legende();
    };
  });
  $('#carte-png', v).onclick = () => {
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'carte-des-pages.png';
    a.click();
  };
}

function afficherInfoNoeud(v, n) {
  const info = $('#info-noeud', v);
  if (!n) { info.classList.add('cache'); return; }
  const p = D.pages[n.id];
  const a = D.annotations[n.id];
  const liens = p.liens || [];
  const ok = liens.filter((l) => D.etatLiens[l] && D.etatLiens[l].ok).length;
  const ko = liens.filter((l) => D.etatLiens[l] && !D.etatLiens[l].ok).length;
  info.innerHTML = `
    <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px">${icone(p.favicon, p.url, 20)}
      <div style="min-width:0"><div style="font-weight:600;line-height:1.3">${echap(p.titre || p.url)}</div>
      <div style="font-size:12px;color:var(--texte-doux)">${echap(domaine(p.url))}</div></div></div>
    ${a && a.etoiles ? `<div class="etoiles-mini" style="font-size:14px">${etoilesTexte(a.etoiles)}</div>` : ''}
    <div class="mesures" style="margin:10px 0">
      <div class="mesure"><b>${p.visites}</b><span>visite(s)</span></div>
      <div class="mesure"><b>N${p.niveau ?? 0}</b><span>niveau</span></div>
      <div class="mesure"><b style="color:var(--ok)">${ok}</b><span>liens fonctionnels</span></div>
      <div class="mesure"><b style="color:var(--rompu)">${ko}</b><span>liens rompus</span></div>
    </div>
    <p class="aide">Première visite : ${new Date(p.premiere).toLocaleString('fr-FR')}<br>Dernière : ${new Date(p.derniere).toLocaleString('fr-FR')}</p>
    ${a && a.note ? `<p class="aide">${echap(a.note.slice(0, 160))}${a.note.length > 160 ? '...' : ''}</p>` : ''}
    <div style="display:flex;gap:8px">
      <button class="bouton principal petit" id="noeud-ouvrir">Ouvrir</button>
      <button class="bouton petit" id="noeud-annoter">Annoter</button>
      <button class="bouton petit" id="noeud-fermer">Fermer</button>
    </div>`;
  info.classList.remove('cache');
  $('#noeud-ouvrir', info).onclick = () => creerOnglet(p.url);
  $('#noeud-annoter', info).onclick = () => { creerOnglet(p.url); modePanneau = 'annoter'; $('#panneau').classList.remove('cache'); rendrePanneau(); };
  $('#noeud-fermer', info).onclick = () => { info.classList.add('cache'); grapheActif.selection = null; grapheActif.dessiner(); };
}

// Graphe à forces : les pages se repoussent, les liens les rapprochent.
class Graphe {
  constructor(canvas, pages, aretes, surClic) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.surClic = surClic;
    const index = new Map();
    this.noeuds = pages.map((p, i) => {
      const angle = (i / pages.length) * Math.PI * 2;
      const n = {
        id: p.url, titre: p.titre || domaine(p.url), domaine: domaine(p.url), visites: p.visites, niveau: p.niveau ?? 0,
        etoiles: (D.annotations[p.url] || {}).etoiles || 0,
        x: Math.cos(angle) * 220 + Math.random() * 10, y: Math.sin(angle) * 220 + Math.random() * 10, vx: 0, vy: 0,
        r: 10 + Math.min(p.visites, 10) * 1.6, visible: true,
      };
      index.set(p.url, n);
      return n;
    });
    this.majCouleurs(false);
    this.aretes = aretes.map((e) => ({ a: index.get(e.a), b: index.get(e.b), nav: e.nav })).filter((e) => e.a && e.b);
    this.alpha = 1;
    this.survol = null;
    this.selection = null;
    this.actif = true;
    this.redimensionner();
    this.recentrer();
    this.brancher();
    this.observateur = new ResizeObserver(() => { this.redimensionner(); this.dessiner(); });
    this.observateur.observe(canvas);
    this.boucle();
  }

  majCouleurs(redessiner = true) {
    for (const n of this.noeuds) n.couleur = couleurCarte === 'niveau' ? COULEURS_NIVEAUX[Math.min(n.niveau, 3)] : couleurDomaine(n.domaine);
    if (redessiner) this.dessiner();
  }
  arreter() { this.actif = false; this.observateur.disconnect(); }
  redimensionner() {
    const r = this.canvas.getBoundingClientRect();
    this.dpr = window.devicePixelRatio || 1;
    this.l = r.width; this.h = r.height;
    this.canvas.width = r.width * this.dpr;
    this.canvas.height = r.height * this.dpr;
  }
  recentrer() {
    this.t = { x: this.l / 2, y: this.h / 2, k: 1 };
    this.dessiner();
  }
  filtrer(texte, site) {
    const q = texte.trim().toLowerCase();
    for (const n of this.noeuds) n.visible = (!q || n.titre.toLowerCase().includes(q) || n.id.toLowerCase().includes(q)) && (!site || n.domaine === site);
    this.dessiner();
  }

  simuler() {
    const N = this.noeuds, a = this.alpha;
    for (let i = 0; i < N.length; i++) {
      for (let j = i + 1; j < N.length; j++) {
        const p = N[i], q = N[j];
        let dx = q.x - p.x, dy = q.y - p.y;
        const d2 = Math.max(dx * dx + dy * dy, 100);
        const d = Math.sqrt(d2);
        const f = (9000 / d2) * a;
        dx /= d; dy /= d;
        p.vx -= dx * f; p.vy -= dy * f; q.vx += dx * f; q.vy += dy * f;
      }
    }
    for (const e of this.aretes) {
      const dx = e.b.x - e.a.x, dy = e.b.y - e.a.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 1;
      const f = (d - 170) * 0.025 * a;
      e.a.vx += (dx / d) * f; e.a.vy += (dy / d) * f; e.b.vx -= (dx / d) * f; e.b.vy -= (dy / d) * f;
    }
    for (const n of N) {
      if (n === this.tire) { n.vx = n.vy = 0; continue; }
      n.vx -= n.x * 0.006 * a; n.vy -= n.y * 0.006 * a;
      n.vx *= 0.6; n.vy *= 0.6;
      n.x += n.vx; n.y += n.vy;
    }
    this.alpha = Math.max(this.alpha * 0.985, 0);
  }
  boucle() {
    if (!this.actif) return;
    if (this.alpha > 0.005 || this.tire) { this.simuler(); this.dessiner(); }
    requestAnimationFrame(() => this.boucle());
  }

  dessiner() {
    const { ctx, t } = this;
    const style = getComputedStyle(document.body);
    const texte = style.getPropertyValue('--texte').trim();
    const trait = style.getPropertyValue('--texte-doux').trim();
    const fond = style.getPropertyValue('--surface-2').trim();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.l, this.h);
    ctx.translate(t.x, t.y);
    ctx.scale(t.k, t.k);
    const focus = this.selection || this.survol;
    const voisins = new Set();
    if (focus) for (const e of this.aretes) { if (e.a === focus) voisins.add(e.b); if (e.b === focus) voisins.add(e.a); }

    for (const e of this.aretes) {
      const lie = focus && (e.a === focus || e.b === focus);
      ctx.globalAlpha = !(e.a.visible && e.b.visible) ? 0.05 : focus ? (lie ? 0.9 : 0.1) : 0.4;
      ctx.strokeStyle = lie ? focus.couleur : trait;
      ctx.lineWidth = (lie ? 2 : 1.2) / Math.sqrt(t.k);
      ctx.setLineDash(e.nav ? [] : [4, 4]);
      ctx.beginPath(); ctx.moveTo(e.a.x, e.a.y); ctx.lineTo(e.b.x, e.b.y); ctx.stroke();
    }
    ctx.setLineDash([]);
    for (const n of this.noeuds) {
      ctx.globalAlpha = !n.visible || (focus && n !== focus && !voisins.has(n)) ? 0.2 : 1;
      ctx.fillStyle = n.couleur;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = n === focus ? 3 : n.etoiles ? 2.5 : 2;
      ctx.strokeStyle = n === focus ? texte : n.etoiles ? '#f4b400' : fond;
      ctx.stroke();
      if (t.k > 0.55 || n === focus) {
        ctx.fillStyle = texte;
        ctx.font = `${n === focus ? 600 : 400} 12px "Segoe UI", system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(n.titre.length > 28 ? n.titre.slice(0, 27) + '…' : n.titre, n.x, n.y + n.r + 15);
      }
    }
    ctx.globalAlpha = 1;
  }

  monde(e) {
    const r = this.canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left - this.t.x) / this.t.k, y: (e.clientY - r.top - this.t.y) / this.t.k };
  }
  noeudSous(p) {
    for (let i = this.noeuds.length - 1; i >= 0; i--) {
      const n = this.noeuds[i];
      if ((n.x - p.x) ** 2 + (n.y - p.y) ** 2 <= (n.r + 3) ** 2) return n;
    }
    return null;
  }
  brancher() {
    const c = this.canvas;
    let depart = null, deplace = false;
    c.addEventListener('mousedown', (e) => {
      const n = this.noeudSous(this.monde(e));
      depart = { x: e.clientX, y: e.clientY, tx: this.t.x, ty: this.t.y };
      deplace = false;
      if (n) { this.tire = n; this.alpha = Math.max(this.alpha, 0.3); }
      c.classList.add('saisi');
    });
    window.addEventListener('mousemove', (e) => {
      if (!this.actif) return;
      if (depart) {
        if (Math.abs(e.clientX - depart.x) + Math.abs(e.clientY - depart.y) > 3) deplace = true;
        if (this.tire) { const p = this.monde(e); this.tire.x = p.x; this.tire.y = p.y; }
        else { this.t.x = depart.tx + e.clientX - depart.x; this.t.y = depart.ty + e.clientY - depart.y; }
        this.dessiner();
        return;
      }
      if (e.target !== c) return;
      const n = this.noeudSous(this.monde(e));
      if (n !== this.survol) { this.survol = n; c.title = n ? `${n.titre}\n${n.id}` : ''; c.style.cursor = n ? 'pointer' : 'grab'; this.dessiner(); }
    });
    window.addEventListener('mouseup', (e) => {
      if (!depart || !this.actif) return;
      if (!deplace) {
        const n = this.noeudSous(this.monde(e));
        this.selection = n;
        this.surClic(n);
        this.dessiner();
      }
      depart = null;
      this.tire = null;
      c.classList.remove('saisi');
    });
    c.addEventListener('dblclick', (e) => { const n = this.noeudSous(this.monde(e)); if (n) creerOnglet(n.id); });
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      const r = c.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const k = Math.min(3, Math.max(0.2, this.t.k * (e.deltaY < 0 ? 1.12 : 1 / 1.12)));
      this.t.x = mx - ((mx - this.t.x) * k) / this.t.k;
      this.t.y = my - ((my - this.t.y) * k) / this.t.k;
      this.t.k = k;
      this.dessiner();
    }, { passive: false });
  }
}

// ---------------------------------------------------------------------------
// Menu, recherche dans la page, raccourcis, démarrage
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Écran partagé : deux pages côte à côte
// ---------------------------------------------------------------------------

function basculerPartage() {
  if (partage) { quitterPartage(); return; }
  const g = ongletActif;
  let d = onglets.find((o) => o.id !== g);
  if (!d) d = creerOnglet('navigateur://accueil', { actif: false });
  partage = { g, d: d.id };
  activerOnglet(d.id);
  toast('Écran partagé : clique dans une page pour la choisir');
}
function quitterPartage() {
  partage = null;
  activerOnglet(ongletActif);
}
function ouvrirEnPartage(url, depuisUrl) {
  const g = ongletActif;
  const nouvel = creerOnglet(url, { actif: false, depuis: depuisUrl });
  partage = { g, d: nouvel.id };
  activerOnglet(nouvel.id);
}
$('#btn-partage').onclick = basculerPartage;

// ---------------------------------------------------------------------------
// Lecture à voix haute
// ---------------------------------------------------------------------------

let lectureVocale = false;

function arreterVoix() {
  speechSynthesis.cancel();
  lectureVocale = false;
  $('#btn-voix').classList.remove('actif');
  $('#btn-voix').title = 'Lire la page à voix haute';
}

function lireTexte(texte) {
  arreterVoix();
  texte = texte.replace(/\s+/g, ' ').trim();
  if (!texte) { toast('Rien à lire sur cette page'); return; }
  // on découpe en phrases : les textes trop longs coupent la voix
  const morceaux = texte.match(/[^.!?;:]{1,220}[.!?;:]?/g) || [texte];
  const voix = speechSynthesis.getVoices().find((v) => v.lang.startsWith('fr'));
  morceaux.forEach((m, i) => {
    const u = new SpeechSynthesisUtterance(m);
    u.lang = 'fr-FR';
    if (voix) u.voice = voix;
    if (i === morceaux.length - 1) u.onend = arreterVoix;
    speechSynthesis.speak(u);
  });
  lectureVocale = true;
  $('#btn-voix').classList.add('actif');
  $('#btn-voix').title = 'Arrêter la lecture';
}

async function lirePage() {
  if (lectureVocale) { arreterVoix(); return; }
  const o = ongletCourant();
  if (!o || o.interne) { toast('Ouvre une page web pour l\'écouter'); return; }
  let texte = '';
  try {
    texte = await o.vue.executeJavaScript('window.getSelection().toString()');   // la sélection d'abord
    if (!texte.trim()) {
      const r = await o.vue.executeJavaScript(SCRIPT_LECTURE);
      texte = [r.titre, ...r.blocs.filter((b) => b.t !== 'img').map((b) => b.v)].join('. ');
    }
  } catch { /* page protégée */ }
  lireTexte(texte.slice(0, 20000));
}
$('#btn-voix').onclick = lirePage;
speechSynthesis.onvoiceschanged = () => {};   // charge la liste des voix

// ---------------------------------------------------------------------------
// Recherche vocale : on parle, le texte s'écrit, la recherche part toute seule
// ---------------------------------------------------------------------------

let finEcoute = null;

async function rechercheVocale(champ, bouton, valider) {
  if (finEcoute) { finEcoute(); return; }          // deuxième clic = on arrête
  champ.value = '';
  champ.focus();
  bouton.classList.add('ecoute');
  toast('Parle maintenant...');
  let calme = null;
  const surveiller = () => {
    // quand on ne parle plus pendant 2 secondes, on lance la recherche
    clearTimeout(calme);
    calme = setTimeout(() => {
      const texte = champ.value.replace(/[.!?…]+\s*$/, '').trim();
      if (!texte) return;
      champ.value = texte;
      finEcoute();
      valider();
    }, 2000);
  };
  const limite = setTimeout(() => finEcoute && finEcoute(), 30000);
  finEcoute = () => {
    champ.removeEventListener('input', surveiller);
    clearTimeout(calme);
    clearTimeout(limite);
    bouton.classList.remove('ecoute');
    finEcoute = null;
  };
  champ.addEventListener('input', surveiller);
  const ok = window.api && window.api.dicter ? await window.api.dicter() : false;
  if (!ok) toast('Appuie sur les touches Windows + H, puis parle');
}
$('#btn-micro').onclick = (e) => rechercheVocale($('#adresse'), e.currentTarget, () => $('#formulaire-adresse').requestSubmit());

// ---------------------------------------------------------------------------
// Bloqueur de publicités (le blocage se fait dans main.js)
// ---------------------------------------------------------------------------

function reglerPubs() {
  if (window.api && window.api.reglerPubs) window.api.reglerPubs(D.reglages.bloquerPubs);
}

// ---------------------------------------------------------------------------
// Rapport de navigation en PDF (à rendre au professeur)
// ---------------------------------------------------------------------------

// petite carte des pages en SVG, calculée sans affichage
function carteSvg(largeur = 680, hauteur = 420) {
  const { pages, aretes } = calculerCarte();
  const choix = pages.slice(0, 40);
  if (choix.length < 2) return '';
  const index = new Map();
  const N = choix.map((p, i) => {
    const a = (i / choix.length) * Math.PI * 2;
    const n = { p, x: Math.cos(a) * 150, y: Math.sin(a) * 150, vx: 0, vy: 0 };
    index.set(p.url, n);
    return n;
  });
  const E = aretes.map((e) => [index.get(e.a), index.get(e.b), e.nav]).filter((e) => e[0] && e[1]);
  for (let t = 0; t < 300; t++) {
    const alpha = 1 - t / 300;
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
      const dx = N[j].x - N[i].x, dy = N[j].y - N[i].y, d2 = Math.max(dx * dx + dy * dy, 100), d = Math.sqrt(d2);
      const f = (4000 / d2) * alpha;
      N[i].vx -= (dx / d) * f; N[i].vy -= (dy / d) * f; N[j].vx += (dx / d) * f; N[j].vy += (dy / d) * f;
    }
    for (const [a, b] of E) {
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1, f = (d - 90) * 0.03 * alpha;
      a.vx += (dx / d) * f; a.vy += (dy / d) * f; b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
    }
    for (const n of N) { n.vx -= n.x * 0.01 * alpha; n.vy -= n.y * 0.01 * alpha; n.x += n.vx; n.y += n.vy; n.vx *= 0.6; n.vy *= 0.6; }
  }
  const minX = Math.min(...N.map((n) => n.x)), maxX = Math.max(...N.map((n) => n.x));
  const minY = Math.min(...N.map((n) => n.y)), maxY = Math.max(...N.map((n) => n.y));
  const k = Math.min((largeur - 160) / (maxX - minX || 1), (hauteur - 60) / (maxY - minY || 1));
  const ox = (largeur - (maxX - minX) * k) / 2 - 40, oy = (hauteur - (maxY - minY) * k) / 2;   // carte centrée
  const X = (n) => ox + (n.x - minX) * k, Y = (n) => oy + (n.y - minY) * k;
  const couleurs = ['#1a73e8', '#188038', '#e37400', '#d93025'];
  return `<svg viewBox="0 0 ${largeur} ${hauteur}" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Arial" font-size="9">
    ${E.map(([a, b, nav]) => `<line x1="${X(a)}" y1="${Y(a)}" x2="${X(b)}" y2="${Y(b)}" stroke="${nav ? '#5f6368' : '#c4c7c5'}" stroke-width="${nav ? 1.4 : 0.7}"/>`).join('')}
    ${N.map((n) => `<circle cx="${X(n)}" cy="${Y(n)}" r="${4 + Math.min(n.p.visites, 10) * 0.8}" fill="${couleurs[Math.min(n.p.niveau ?? 0, 3)]}"/>
      <text x="${X(n) + 9}" y="${Y(n) + 3}" fill="#202124">${echap((n.p.titre || domaine(n.p.url)).slice(0, 26))}</text>`).join('')}
  </svg>`;
}

function htmlRapport() {
  const pages = Object.values(D.pages);
  const annotees = Object.entries(D.annotations).filter(([, a]) => annotationExiste(a));
  const tempsTotal = Object.values(D.tempsJour).reduce((n, j) => n + j.total, 0);
  const etats = Object.values(D.etatLiens);
  const debut = D.historique.length ? D.historique[0].date : Date.now();
  const niveaux = [0, 0, 0, 0];
  for (const p of pages) niveaux[Math.min(p.niveau ?? 0, 3)]++;
  const sites = {};
  for (const p of pages) sites[domaine(p.url)] = (sites[domaine(p.url)] || 0) + p.visites;
  const topSites = Object.entries(sites).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const topPages = [...pages].sort((a, b) => b.visites - a.visites).slice(0, 15);
  const date = (t) => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const titreDe = (url) => (D.pages[url] || {}).titre || url;
  const dossiers = {};
  for (const f of D.favoris) (dossiers[f.dossier || 'Barre des favoris'] ||= []).push(f);
  const carte = carteSvg();

  const chiffres = [
    [pages.length, 'pages visitées'], [D.historique.length, 'visites'], [duree(tempsTotal), 'de navigation'],
    [D.favoris.length, 'favoris'], [annotees.length, 'pages annotées'],
    [annotees.reduce((n, [, a]) => n + a.surlignages.length, 0), 'passages surlignés'],
    [Object.keys(D.surveillance).length, 'pages surveillées'],
    [`${etats.filter((e) => !e.ok).length} / ${etats.length}`, 'liens rompus / vérifiés'],
  ];

  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Rapport de navigation</title>
<style>
  @page { size: A4; margin: 16mm 14mm; }
  body { font-family: "Segoe UI", Arial, sans-serif; color: #202124; font-size: 10.5pt; line-height: 1.45; margin: 0; }
  h1 { font-size: 22pt; margin: 0 0 4px; font-weight: 600; }
  h1 b { color: #1a73e8; }
  .sous { color: #5f6368; margin-bottom: 18px; }
  h2 { font-size: 13pt; border-bottom: 2px solid #1a73e8; padding-bottom: 4px; margin: 22px 0 10px; page-break-after: avoid; }
  .chiffres { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .chiffre { border: 1px solid #dadce0; border-radius: 8px; padding: 8px 10px; }
  .chiffre b { display: block; font-size: 15pt; }
  .chiffre span { color: #5f6368; font-size: 9pt; }
  table { width: 100%; border-collapse: collapse; font-size: 9.5pt; }
  th, td { text-align: left; padding: 5px 6px; border-bottom: 1px solid #e8eaed; vertical-align: top; }
  th { background: #f1f3f4; font-weight: 600; }
  .url { color: #5f6368; font-size: 8.5pt; word-break: break-all; }
  .page-annotee { border: 1px solid #dadce0; border-radius: 8px; padding: 10px 12px; margin-bottom: 8px; page-break-inside: avoid; }
  .etiquette { display: inline-block; background: #e8f0fe; color: #1967d2; border-radius: 10px; padding: 0 8px; font-size: 8.5pt; margin-right: 4px; }
  blockquote { margin: 6px 0; padding: 2px 10px; border-left: 3px solid #fbbc04; color: #3c4043; }
  .legende span { display: inline-block; margin-right: 14px; font-size: 9pt; }
  .legende i { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 4px; vertical-align: middle; }
  .carte { border: 1px solid #dadce0; border-radius: 8px; padding: 6px; page-break-inside: avoid; }
</style></head><body>
  <h1>Rapport de navigation, <b>Navigateur Hypermédia</b></h1>
  <div class="sous">${D.reglages.nom ? echap(D.reglages.nom) + ' · ' : ''}du ${date(debut)} au ${date(Date.now())}</div>

  <h2>En chiffres</h2>
  <div class="chiffres">${chiffres.map(([n, t]) => `<div class="chiffre"><b>${n}</b><span>${t}</span></div>`).join('')}</div>

  ${carte ? `<h2>Carte des pages visitées</h2>
  <div class="carte">${carte}</div>
  <p class="legende"><span><i style="background:#1a73e8"></i>Niveau 0 (adresse tapée)</span><span><i style="background:#188038"></i>Niveau 1</span>
    <span><i style="background:#e37400"></i>Niveau 2</span><span><i style="background:#d93025"></i>Niveau 3 et plus</span>
    <span>Trait foncé : chemin suivi · trait clair : lien entre pages</span></p>` : ''}

  <h2>Pages par niveau de profondeur</h2>
  <table><tr><th>Niveau</th><th>Signification</th><th>Pages</th></tr>
    ${['Adresse tapée, favori ou accueil', 'Un clic depuis une page de niveau 0', 'Deux clics', 'Trois clics ou plus']
      .map((t, i) => `<tr><td>N${i}${i === 3 ? '+' : ''}</td><td>${t}</td><td>${niveaux[i]}</td></tr>`).join('')}</table>

  <h2>Pages les plus visitées</h2>
  <table><tr><th>Page</th><th>Visites</th><th>Niveau</th><th>Temps</th></tr>
    ${topPages.map((p) => `<tr><td>${echap(p.titre || p.url)}<div class="url">${echap(p.url)}</div></td>
      <td>${p.visites}</td><td>N${p.niveau ?? 0}</td><td>${duree(p.temps || 0)}</td></tr>`).join('')}</table>

  <h2>Sites les plus consultés</h2>
  <table><tr><th>Site</th><th>Visites</th></tr>${topSites.map(([s, n]) => `<tr><td>${echap(s)}</td><td>${n}</td></tr>`).join('')}</table>

  <h2>Annotations</h2>
  ${annotees.length ? annotees.sort((a, b) => b[1].etoiles - a[1].etoiles).map(([url, a]) => `<div class="page-annotee">
    <b>${echap(titreDe(url))}</b>${a.etoiles ? ` · note ${a.etoiles}/5` : ''}<div class="url">${echap(url)}</div>
    ${a.etiquettes.length ? `<div style="margin-top:4px">${a.etiquettes.map((t) => `<span class="etiquette">${echap(t)}</span>`).join('')}</div>` : ''}
    ${a.note ? `<p style="margin:6px 0 0">${echap(a.note).replace(/\n/g, '<br>')}</p>` : ''}
    ${a.surlignages.map((s) => `<blockquote style="border-color:${s.couleur}">${echap(s.texte)}${s.commentaire ? `<br><i>${echap(s.commentaire)}</i>` : ''}</blockquote>`).join('')}
  </div>`).join('') : '<p>Aucune page annotée.</p>'}

  <h2>Favoris</h2>
  ${D.favoris.length ? Object.entries(dossiers).map(([d, l]) => `<p style="margin:8px 0 4px"><b>${echap(d)}</b></p>
    <table>${l.map((f) => `<tr><td>${echap(f.titre)}<div class="url">${echap(f.url)}</div></td></tr>`).join('')}</table>`).join('') : '<p>Aucun favori.</p>'}

  <h2>Pages surveillées</h2>
  ${Object.keys(D.surveillance).length ? `<table><tr><th>Page</th><th>État</th><th>Changements</th></tr>
    ${Object.values(D.surveillance).map((s) => `<tr><td>${echap(s.titre)}<div class="url">${echap(s.url)}</div></td>
      <td>${s.etat === 'modifiee' ? 'Modifiée' : s.etat === 'erreur' ? 'Erreur' : 'Pas de changement'}</td><td>${s.changements.length}</td></tr>`).join('')}</table>`
    : '<p>Aucune page surveillée.</p>'}

  <h2>Dernières visites</h2>
  <table><tr><th>Date</th><th>Page</th><th>Niveau</th></tr>
    ${[...D.historique].reverse().slice(0, 30).map((h) => `<tr><td>${new Date(h.date).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</td>
      <td>${echap(h.titre || h.url)}<div class="url">${echap(h.url)}</div></td><td>N${h.niveau ?? 0}</td></tr>`).join('')}</table>
</body></html>`;
}

async function creerRapport() {
  if (!Object.keys(D.pages).length) { toast('Navigue d\'abord sur quelques pages'); return; }
  toast('Création du rapport...');
  const nom = `rapport-navigation-${new Date().toISOString().slice(0, 10)}.pdf`;
  const chemin = window.api && window.api.rapportPdf
    ? await window.api.rapportPdf(nom, htmlRapport())
    : await window.api.exporter(nom.replace('.pdf', '.html'), htmlRapport());
  if (chemin) toast('Rapport enregistré');
}

// ---------------------------------------------------------------------------
// Menu du clic droit sur une page web
// ---------------------------------------------------------------------------

function copier(texte) {
  if (window.api && window.api.copier) window.api.copier(texte);
  else navigator.clipboard.writeText(texte).catch(() => {});
  toast('Copié');
}

async function surlignerSelection(o) {
  const id = 's' + Date.now().toString(36);
  let texte = null;
  try { texte = await o.vue.executeJavaScript(scriptSurligner(id, couleurSurlignage)); } catch { /* page protégée */ }
  if (!texte) { toast('Sélectionne d\'abord un passage dans la page'); return; }
  const a = annotation(o.url);
  a.surlignages.push({ id, texte, couleur: couleurSurlignage, commentaire: '', date: Date.now() });
  a.maj = Date.now();
  sauver();
  mettreAJourBarre();
  if (panneauOuvert() && modePanneau === 'annoter') rendrePanneau();
  toast('Passage surligné');
}

function ouvrirMenuContextuel(o, p) {
  const menu = $('#menu-contextuel');
  const lien = p.linkURL && /^https?:/i.test(p.linkURL) ? p.linkURL : '';
  const image = p.mediaType === 'image' && p.srcURL ? p.srcURL : '';
  const selection = (p.selectionText || '').trim();
  const court = selection.length > 22 ? selection.slice(0, 22) + '...' : selection;
  const moteur = MOTEURS[D.reglages.moteur];
  const estFavori = D.favoris.some((f) => f.url === cleUrl(o.url));

  // [action, icône, libellé, actif ?]  —  null = séparateur
  const lignes = [];
  if (p.isEditable) {
    lignes.push(['couper', null, 'Couper', p.editFlags.canCut], ['copier-texte', null, 'Copier', p.editFlags.canCopy],
      ['coller', null, 'Coller', p.editFlags.canPaste], ['tout', null, 'Tout sélectionner', true], null);
  }
  if (lien) {
    lignes.push(['lien-onglet', 'plus', 'Ouvrir le lien dans un nouvel onglet', true],
      ['lien-prive', 'masque', 'Ouvrir le lien dans un onglet privé', true],
      ['lien-partage', 'colonnes', 'Ouvrir le lien en écran partagé', true],
      ['lien-copier', 'lien', 'Copier l\'adresse du lien', true], null);
  }
  if (image) {
    lignes.push(['image-onglet', 'externe', 'Ouvrir l\'image dans un nouvel onglet', true],
      ['image-copier', 'lien', 'Copier l\'adresse de l\'image', true], null);
  }
  if (selection && !p.isEditable) {
    lignes.push(['copier-texte', null, 'Copier', true],
      ['surligner', 'surligneur', 'Surligner ce passage', !o.prive],
      ['voix-selection', 'haut-parleur', 'Lire à voix haute', true],
      ['chercher', 'loupe', `Rechercher « ${court} » sur ${moteur.nom}`, true], null);
  }
  lignes.push(['retour', 'gauche', 'Précédent', peutReculer(o)], ['avant', 'droite', 'Suivant', peutAvancer(o)],
    ['recharger', 'recharger', 'Actualiser', true], null,
    ['favori', 'etoile', estFavori ? 'Modifier le favori' : 'Ajouter aux favoris', !o.prive],
    ['annoter', 'crayon', 'Annoter la page', true], ['analyser', 'analyse', 'Analyser la page', true],
    ['lecture', 'livre', 'Mode lecture', true], ['voix', 'haut-parleur', lectureVocale ? 'Arrêter la lecture' : 'Lire la page à voix haute', true],
    ['capture', 'camera', 'Capture d\'écran', true],
    ['adresse', 'lien', 'Copier l\'adresse de la page', true], null,
    ['inspecter', 'code', 'Inspecter', true]);

  menu.innerHTML = lignes.map((l) => l === null ? '<hr>'
    : `<button data-ctx="${l[0]}" ${l[3] ? '' : 'disabled'}>${l[1] ? svg(l[1]) : '<svg viewBox="0 0 24 24"></svg>'}${echap(l[2])}</button>`).join('');

  menu.onclick = (e) => {
    const b = e.target.closest('[data-ctx]');
    if (!b || b.disabled) return;
    fermerMenuContextuel();
    const v = o.vue;
    ({
      couper: () => v.cut(), coller: () => v.paste(), tout: () => v.selectAll(),
      'copier-texte': () => { v.copy(); toast('Copié'); },
      'lien-onglet': () => creerOnglet(lien, { actif: false, depuis: o.url }),
      'lien-prive': () => creerOnglet(lien, { prive: true }),
      'lien-copier': () => copier(lien),
      'lien-partage': () => ouvrirEnPartage(lien, o.url),
      'voix-selection': () => lireTexte(selection),
      'image-onglet': () => creerOnglet(image, { actif: false, depuis: o.url }),
      'image-copier': () => copier(image),
      surligner: () => surlignerSelection(o),
      chercher: () => creerOnglet(moteur.url + encodeURIComponent(selection), { depuis: o.url }),
      retour: reculer, avant: avancer, recharger: () => v.reload(),
      favori: ouvrirBulleFavori,
      annoter: () => ouvrirPanneau('annoter'), analyser: () => ouvrirPanneau('analyser'),
      lecture: ouvrirLecteur, capture: capturerPage, voix: lirePage,
      adresse: () => copier(o.url),
      inspecter: () => v.inspectElement(p.x, p.y),
    })[b.dataset.ctx]();
  };

  // la position reçue est celle dans la page : on ajoute la place de la page dans la fenêtre
  const r = o.vue.getBoundingClientRect();
  menu.classList.remove('cache');
  const x = Math.min(r.left + p.x, window.innerWidth - menu.offsetWidth - 8);
  const y = Math.min(r.top + p.y, window.innerHeight - menu.offsetHeight - 8);
  menu.style.left = `${Math.max(8, x)}px`;
  menu.style.top = `${Math.max(8, y)}px`;
}
function fermerMenuContextuel() { $('#menu-contextuel').classList.add('cache'); }
document.addEventListener('mousedown', (e) => { if (!e.target.closest('#menu-contextuel')) fermerMenuContextuel(); });
window.addEventListener('blur', fermerMenuContextuel);
window.addEventListener('resize', fermerMenuContextuel);

function appliquerTheme() {
  document.body.dataset.theme = D.reglages.theme;
  if (grapheActif && grapheActif.actif) grapheActif.dessiner();
}

$('#btn-menu').onclick = (e) => { e.stopPropagation(); $('#menu').classList.toggle('cache'); };
document.addEventListener('click', (e) => { if (!e.target.closest('#menu')) $('#menu').classList.add('cache'); });

function changerZoom(o, pas) {
  if (!o || o.interne) return;
  o.zoom = pas === null ? 1 : Math.min(3, Math.max(0.3, Math.round((o.zoom + pas) * 10) / 10));
  o.vue.setZoomFactor(o.zoom);
  mettreAJourBarre();
}

function action(nom) {
  const o = ongletCourant();
  const actions = {
    'nouvel-onglet': () => creerOnglet(),
    'onglet-prive': () => creerOnglet('navigateur://accueil', { prive: true }),
    statistiques: () => ouvrirInterne('navigateur://statistiques'),
    recommandations: () => ouvrirInterne('navigateur://recommandations'),
    filtrage: () => ouvrirInterne('navigateur://filtrage'),
    'recherche-pages': () => ouvrirInterne('navigateur://recherche'),
    lecture: () => ouvrirLecteur(),
    capture: () => capturerPage(),
    historique: () => ouvrirInterne('navigateur://historique'),
    favoris: () => ouvrirInterne('navigateur://favoris'),
    annotations: () => ouvrirInterne('navigateur://annotations'),
    surveillance: () => ouvrirInterne('navigateur://surveillance'),
    carte: () => ouvrirInterne('navigateur://carte'),
    parametres: () => ouvrirInterne('navigateur://parametres'),
    rechercher: () => ouvrirRecherche(),
    'zoom-plus': () => changerZoom(o, 0.1),
    'zoom-moins': () => changerZoom(o, -0.1),
    'zoom-reset': () => changerZoom(o, null),
    theme: () => { D.reglages.theme = D.reglages.theme === 'sombre' ? 'clair' : 'sombre'; appliquerTheme(); sauver(); },
    externe: () => { if (!o.interne) window.api.ouvrirExterne(o.url); },
    outils: () => { if (!o.interne) o.vue.openDevTools(); },
    partage: () => basculerPartage(),
    voix: () => lirePage(),
    rapport: () => creerRapport(),
  };
  if (actions[nom]) actions[nom]();
}
$('#menu').addEventListener('click', (e) => {
  const b = e.target.closest('[data-action]');
  if (!b) return;
  action(b.dataset.action);
  if (!b.dataset.action.startsWith('zoom')) $('#menu').classList.add('cache');
});

function ouvrirRecherche() {
  if (ongletCourant().interne) return;
  $('#recherche-page').classList.remove('cache');
  $('#recherche-texte').focus();
  $('#recherche-texte').select();
}
function fermerRecherche() {
  $('#recherche-page').classList.add('cache');
  const o = ongletCourant();
  if (o && !o.interne) o.vue.stopFindInPage('clearSelection');
  $('#recherche-compte').textContent = '';
}
$('#recherche-texte').addEventListener('input', (e) => {
  const o = ongletCourant();
  if (e.target.value) o.vue.findInPage(e.target.value);
  else { o.vue.stopFindInPage('clearSelection'); $('#recherche-compte').textContent = ''; }
});
$('#recherche-texte').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.value) ongletCourant().vue.findInPage(e.target.value, { forward: !e.shiftKey, findNext: true });
  if (e.key === 'Escape') fermerRecherche();
});
$('#recherche-suivant').onclick = () => { const t = $('#recherche-texte').value; if (t) ongletCourant().vue.findInPage(t, { findNext: true }); };
$('#recherche-precedent').onclick = () => { const t = $('#recherche-texte').value; if (t) ongletCourant().vue.findInPage(t, { forward: false, findNext: true }); };
$('#recherche-fermer').onclick = fermerRecherche;

function raccourci({ key, control, shift, alt }) {
  const o = ongletCourant();
  const k = key.length === 1 ? key.toLowerCase() : key;
  if (control && shift && k === 'a') ouvrirPanneau('annoter');
  else if (control && shift && k === 'n') action('onglet-prive');
  else if (control && k === 't') creerOnglet();
  else if (control && k === 'w') fermerOnglet(ongletActif);
  else if (control && k === 'l') { $('#adresse').focus(); $('#adresse').select(); }
  else if (control && k === 'd') ouvrirBulleFavori();
  else if (control && k === 'h') ouvrirPanneau('historique');
  else if (control && k === 'b') ouvrirPanneau('favoris');
  else if (control && k === 'f') ouvrirRecherche();
  else if ((control && k === 'r') || k === 'F5') $('#btn-recharger').click();
  else if (control && (k === '+' || k === '=')) changerZoom(o, 0.1);
  else if (control && k === '-') changerZoom(o, -0.1);
  else if (control && k === '0') changerZoom(o, null);
  else if (control && k === 'Tab') {
    const i = onglets.findIndex((x) => x.id === ongletActif);
    activerOnglet(onglets[(i + (shift ? -1 : 1) + onglets.length) % onglets.length].id);
  }
  else if (alt && k === 'ArrowLeft') reculer();
  else if (alt && k === 'ArrowRight') avancer();
  else if (k === 'F12') action('outils');
  else if (k === 'Escape') { fermerRecherche(); fermerBulleFavori(); fermerLecteur(); fermerMenuContextuel(); $('#menu').classList.add('cache'); }
  else return false;
  return true;
}
document.addEventListener('keydown', (e) => {
  if (raccourci({ key: e.key, control: e.ctrlKey || e.metaKey, shift: e.shiftKey, alt: e.altKey })) e.preventDefault();
});

// ---------------------------------------------------------------------------
// FILTRAGE COLLABORATIF (devoir du 9/11 : système de recommandation)
// ---------------------------------------------------------------------------
// D'après l'article « Systèmes de recommandation » (Kembellec, Chevalier,
// Dudognon, Techniques de l'Ingénieur H7245, 2015) et le cours d'I. Saleh.
//
// Méthode du cours :
//   1. Recueillir l'information : mes notes en étoiles (panneau Notes) = données
//      explicites ; visites et temps passé = données implicites (option)
//   2. Bâtir la matrice usagers / pages
//   3. Extraire les recommandations :
//      étape 1 : ressemblance entre profils = corrélation de Pearson (formule 4)
//      étape 2 : note prédite = moyenne pondérée des voisins (formule 5)
//   4. Faire des propositions (page « Filtrage collaboratif » et page
//      « Pages recommandées », raison n°5)
// Les autres profils forment la « communauté » : profils de démonstration,
// ou notes importées depuis le navigateur d'autres étudiants.

function CF() {
  if (!D.communaute) D.communaute = { profils: [], items: {}, actif: 'moi', domaine: 'tous', implicite: false, k: 10 };
  return D.communaute;
}
const cfNomMoi = () => (D.reglages.nom ? D.reglages.nom : 'Moi');
// pendant l'exemple du résumé, mon propre profil est mis de côté pour retrouver les chiffres exacts
const cfProfils = () => (CF().exemple ? [] : [{ id: 'moi', nom: cfNomMoi() }]).concat(CF().profils);
const cfNomProfil = (id) => (cfProfils().find((p) => p.id === id) || {}).nom || '?';
const cfTitre = (url) => (CF().items[url] || {}).titre || (D.pages[url] || {}).titre || titreDepuisUrl(url);
const cfDomaine = (url) => (CF().items[url] || {}).domaine || domaine(url);
const cfF = (x, d = 2) => (x === null || x === undefined || isNaN(x) ? '—' : Number(x).toFixed(d).replace('.', ','));

// Note implicite déduite des traces : visites et temps passé sur la page
function cfNoteImplicite(p) {
  if (!p || !p.visites) return 0;
  const t = p.temps || 0;
  return 1 + (p.visites >= 2) + (p.visites >= 4) + (t >= 60) + (t >= 300);
}

// Le profil d'un utilisateur = toutes ses notes { url: note }
function cfNotes(id, { cacher = null, detail = false } = {}) {
  const c = CF();
  const res = {};
  if (id === 'moi') {
    if (c.implicite) {
      for (const p of Object.values(D.pages)) { const n = cfNoteImplicite(p); if (n) res[p.url] = detail ? { note: n, implicite: true } : n; }
    }
    for (const [url, a] of Object.entries(D.annotations)) if (a && a.etoiles) res[url] = detail ? { note: a.etoiles, implicite: false } : a.etoiles;
  } else {
    const p = c.profils.find((x) => x.id === id);
    if (p) for (const [url, n] of Object.entries(p.notes || {})) res[url] = detail ? { note: n, implicite: false } : n;
  }
  if (c.domaine !== 'tous') for (const url of Object.keys(res)) if (cfDomaine(url) !== c.domaine) delete res[url];
  if (cacher && cacher.id === id) delete res[cacher.url];
  return res;
}

function cfMoyenne(notes, urls) {
  const l = (urls || Object.keys(notes)).map((u) => notes[u]);
  return l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0;
}

// ÉTAPE 1 — corrélation de Pearson, sur les pages notées par les DEUX profils
// r = Σ (a − moyA)(b − moyB) / √( Σ (a − moyA)² × Σ (b − moyB)² )
function cfPearson(na, nb) {
  const communs = Object.keys(na).filter((u) => u in nb);
  if (communs.length < 2) return { r: 0, communs, valide: false };
  const ma = cfMoyenne(na, communs), mb = cfMoyenne(nb, communs);
  let num = 0, da = 0, db = 0;
  for (const u of communs) {
    const x = na[u] - ma, y = nb[u] - mb;
    num += x * y; da += x * x; db += y * y;
  }
  const den = Math.sqrt(da * db);
  return den ? { r: num / den, communs, valide: true } : { r: 0, communs, valide: false };
}

function cfVoisins(id, options = {}) {
  const mes = cfNotes(id, options);
  return cfProfils().filter((p) => p.id !== id)
    .map((p) => ({ usager: p.id, ...cfPearson(mes, cfNotes(p.id, options)) }))
    .sort((a, b) => (b.valide - a.valide) || (b.r - a.r));
}

// ÉTAPE 2 — prédiction de la note de « id » pour la page « url »
// Pred = ma moyenne + Σ r × (note du voisin − moyenne du voisin) / Σ |r|
// sur les k voisins les plus proches (r > 0) qui ont noté la page
function cfPredire(id, url, options = {}) {
  const mes = cfNotes(id, options);
  if (!Object.keys(mes).length) return null;                     // démarrage à froid
  const maMoyenne = cfMoyenne(mes);
  const voisins = (options.voisins || cfVoisins(id, options))
    .filter((v) => v.valide && v.r > 0)
    .map((v) => ({ ...v, notes: cfNotes(v.usager, options) }))
    .filter((v) => url in v.notes)
    .slice(0, CF().k || 10);
  if (!voisins.length) return null;
  let num = 0, den = 0;
  const details = voisins.map((v) => {
    const moy = cfMoyenne(v.notes);
    const ecart = v.notes[url] - moy;
    num += v.r * ecart;
    den += Math.abs(v.r);
    return { usager: v.usager, r: v.r, note: v.notes[url], moyenne: moy, ecart, produit: v.r * ecart };
  });
  const brute = maMoyenne + num / den;
  const meilleur = [...details].sort((a, b) => b.produit - a.produit)[0];
  return { valeur: Math.min(5, Math.max(1, brute)), brute, maMoyenne, num, den, details, meilleur };
}

function cfRecommandations(id) {
  const mes = cfNotes(id);
  const ignorees = new Set(id === 'moi' ? (D.recoIgnorees || []) : []);
  const voisins = cfVoisins(id);
  const candidats = new Set();
  for (const p of cfProfils()) if (p.id !== id) Object.keys(cfNotes(p.id)).forEach((u) => candidats.add(u));
  const liste = [];
  for (const url of candidats) {
    if (url in mes || ignorees.has(url)) continue;
    const pred = cfPredire(id, url, { voisins });
    if (pred) liste.push({ url, ...pred });
  }
  return liste.sort((a, b) => b.valeur - a.valeur);
}

// Démarrage à froid : les pages les mieux notées par tout le monde
function cfPopulaires(id) {
  const mes = cfNotes(id);
  const stats = {};
  for (const p of cfProfils()) {
    if (p.id === id) continue;
    for (const [u, n] of Object.entries(cfNotes(p.id))) { (stats[u] ||= { s: 0, nb: 0 }); stats[u].s += n; stats[u].nb++; }
  }
  return Object.entries(stats).filter(([u]) => !(u in mes))
    .map(([url, s]) => ({ url, moyenne: s.s / s.nb, nb: s.nb }))
    .sort((a, b) => (b.moyenne - a.moyenne) || (b.nb - a.nb));
}

// Évaluation : MAE (on cache chaque note connue, on la prédit, on compare)
function cfMae() {
  const essais = [];
  for (const p of cfProfils()) {
    for (const [url, vraie] of Object.entries(cfNotes(p.id))) {
      const pred = cfPredire(p.id, url, { cacher: { id: p.id, url } });
      if (pred) essais.push({ usager: p.id, url, vraie, predite: pred.valeur, erreur: Math.abs(pred.valeur - vraie) });
    }
  }
  return { mae: essais.length ? essais.reduce((s, e) => s + e.erreur, 0) / essais.length : null, essais };
}

// Noter une page pour un profil (pour « moi » : la note du panneau Notes)
function cfNoter(id, url, n) {
  if (!CF().items[url]) CF().items[url] = { titre: cfTitre(url), domaine: domaine(url) };
  if (id === 'moi') {
    const a = annotation(url);
    a.etoiles = a.etoiles === n ? 0 : n;
    a.maj = Date.now();
  } else {
    const p = CF().profils.find((x) => x.id === id);
    if (!p) return;
    if (p.notes[url] === n) delete p.notes[url]; else p.notes[url] = n;
  }
  sauver();
  mettreAJourBarre();
}

// ---------- Données de démonstration ----------
const CF_WIKI = 'https://fr.wikipedia.org/wiki/';
const CF_PAGES = [
  ['Inception', 'Inception', 'Films', 'sf'], ['Interstellar', 'Interstellar', 'Films', 'sf'],
  ['Titanic_(film,_1997)', 'Titanic', 'Films', 'romance'], ['Matrix_(film)', 'Matrix', 'Films', 'sf'],
  ['La_La_Land_(film)', 'La La Land', 'Films', 'romance'], ['Dune_(film,_2021)', 'Dune', 'Films', 'sf'],
  ['Intouchables', 'Intouchables', 'Films', 'romance'], ['Le_Fabuleux_Destin_d%27Am%C3%A9lie_Poulain', 'Amélie Poulain', 'Films', 'romance'],
  ['Syst%C3%A8me_de_recommandation', 'Système de recommandation', 'Cours', 'reco'], ['Filtrage_collaboratif', 'Filtrage collaboratif', 'Cours', 'reco'],
  ['Corr%C3%A9lation_(statistiques)', 'Corrélation (statistiques)', 'Cours', 'reco'], ['Big_data', 'Big data', 'Cours', 'reco'],
  ['Hypertexte', 'Hypertexte', 'Cours', 'web'], ['World_Wide_Web', 'World Wide Web', 'Cours', 'web'],
  ['Navigateur_web', 'Navigateur web', 'Cours', 'web'], ['Electron_(framework)', 'Electron (framework)', 'Cours', 'web'],
].map(([chemin, titre, dom, cat]) => ({ url: CF_WIKI + chemin, titre, domaine: dom, cat }));

function cfChargerCommunaute() {
  const gouts = {
    Nadia: { sf: 2, romance: -1, reco: 1, web: 0 }, Karim: { sf: -2, romance: 2, reco: 0, web: 1 },
    Lina: { sf: 2, romance: -2, reco: 2, web: 1 }, Thomas: { sf: 1, romance: 0, reco: -1, web: 2 },
    Inès: { sf: -1, romance: 2, reco: 1, web: -1 }, Mehdi: { sf: 2, romance: -1, reco: -1, web: 2 },
    Chloé: { sf: -2, romance: 1, reco: 2, web: 0 }, Lucas: { sf: 1, romance: 1, reco: 0, web: -2 },
    Amel: { sf: 0, romance: 2, reco: 2, web: 1 }, Rayan: { sf: 2, romance: 0, reco: 1, web: 1 },
  };
  let graine = 2026;
  const alea = () => { graine = (graine * 16807) % 2147483647; return graine / 2147483647; };
  const c = CF();
  c.profils = Object.entries(gouts).map(([nom, g], i) => {
    const notes = {};
    for (const p of CF_PAGES) {
      if (alea() > 0.6) continue;                                  // matrice creuse
      const bruit = alea() < 0.25 ? -1 : alea() > 0.8 ? 1 : 0;
      notes[p.url] = Math.max(1, Math.min(5, Math.round(3 + g[p.cat] + bruit)));
    }
    return { id: 'demo-' + i, nom, notes, demo: true };
  });
  for (const p of CF_PAGES) c.items[p.url] = { titre: p.titre, domaine: p.domaine };
  c.actif = 'moi';
  c.domaine = 'tous';
  c.exemple = false;
  sauver();
  toast('Communauté de démonstration chargée : 10 profils');
}

// L'exemple du résumé : Matrix ≈ 4,3/5 pour Hakima
function cfChargerExemple() {
  const u = (i) => CF_PAGES[i].url;            // 0 Inception, 1 Interstellar, 2 Titanic, 3 Matrix, 4 La La Land
  const c = CF();
  const notes = (a, b, cc, d, e) => Object.fromEntries([[u(0), a], [u(1), b], [u(2), cc], [u(3), d], [u(4), e]].filter(([, n]) => n));
  c.profils = [
    { id: 'ex-hakima', nom: 'Hakima (exemple)', notes: notes(5, 4, 1, 0, 2), demo: true },
    { id: 'ex-imene', nom: 'Imene', notes: notes(5, 5, 2, 5, 1), demo: true },
    { id: 'ex-yanis', nom: 'Yanis', notes: notes(1, 2, 5, 1, 4), demo: true },
    { id: 'ex-sara', nom: 'Sara', notes: notes(4, 3, 1, 4, 2), demo: true },
  ];
  for (const p of CF_PAGES.slice(0, 5)) c.items[p.url] = { titre: p.titre, domaine: p.domaine };
  c.actif = 'ex-hakima';
  c.domaine = 'tous';
  c.exemple = true;
  sauver();
  toast('Exemple du résumé chargé (4 profils, 5 films)');
}

// ---------- Échange de notes entre étudiants (fichier JSON) ----------
function cfExporterMesNotes() {
  const notes = {};
  for (const [url, a] of Object.entries(D.annotations)) if (a && a.etoiles) notes[url] = a.etoiles;
  if (!Object.keys(notes).length) { toast('Note d\'abord des pages avec les étoiles'); return; }
  const items = {};
  for (const url of Object.keys(notes)) items[url] = { titre: cfTitre(url), domaine: cfDomaine(url) };
  const contenu = JSON.stringify({ type: 'notes-filtrage-collaboratif', nom: cfNomMoi(), notes, items }, null, 2);
  window.api.exporter(`mes-notes-${cfNomMoi().replace(/\W+/g, '-')}.json`, contenu).then((ok) => ok && toast('Notes exportées : envoie ce fichier à tes camarades'));
}

async function cfImporter() {
  let lu = await window.api.importer();
  if (!lu) return;
  if (typeof lu === 'string') { try { lu = JSON.parse(lu); } catch { toast('Fichier non reconnu'); return; } }
  const c = CF();
  const ajouter = (nom, notes, demo = false) => {
    let p = c.profils.find((x) => x.nom === nom);
    if (!p) { p = { id: 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), nom, notes: {}, demo }; c.profils.push(p); }
    p.notes = { ...notes };
  };
  if (lu.type === 'notes-filtrage-collaboratif' && lu.notes) ajouter(lu.nom || 'Camarade', lu.notes);
  else if (Array.isArray(lu.profils)) lu.profils.forEach((p) => p && p.nom && p.notes && ajouter(p.nom, p.notes));
  else { toast('Ce fichier ne contient pas de notes'); return; }
  Object.assign(c.items, lu.items || {});
  sauver();
  toast('Notes importées dans la communauté');
  const o = ongletCourant();
  if (o && o.url === 'navigateur://filtrage') pageFiltrage(o.vue);
}

// ---------- Page « Filtrage collaboratif » ----------
function cfStyle() {
  if (document.getElementById('style-filtrage')) return;
  const s = document.createElement('style');
  s.id = 'style-filtrage';
  s.textContent = `
    .cf-page { max-width: 1180px; }
    .cf-page h2 { margin: 0 0 12px; font-size: 17px; display: flex; align-items: center; gap: 8px; }
    .cf-page h2 svg { width: 18px; height: 18px; }
    .cf-carte-fond { background: var(--surface-2); border: 1px solid var(--bordure, rgba(128,128,128,.22)); border-radius: 14px; }
    .cf-etapes { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 18px 0; }
    .cf-etape { padding: 12px 14px; display: flex; gap: 10px; align-items: flex-start; }
    .cf-num { flex: none; width: 26px; height: 26px; border-radius: 50%; background: var(--accent); color: var(--fond); font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 13px; }
    .cf-etape b { display: block; font-size: 13.5px; }
    .cf-etape div span { font-size: 12px; color: var(--texte-doux); line-height: 1.35; }
    .cf-panneau { padding: 14px 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px 22px; margin-bottom: 16px; }
    .cf-groupe label.cf-etiquette { display: block; font-size: 11.5px; text-transform: uppercase; letter-spacing: .05em; color: var(--texte-doux); margin-bottom: 6px; }
    .cf-groupe select, .cf-groupe input[type=text] { width: 100%; }
    .cf-ligne-boutons { display: flex; flex-wrap: wrap; gap: 6px; }
    .cf-inline { display: flex; gap: 6px; }
    .cf-inline input { flex: 1; min-width: 0; }
    .cf-case { display: flex; gap: 8px; align-items: center; font-size: 13px; color: var(--texte-doux); grid-column: 1 / -1; }
    .cf-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 18px; }
    .cf-stat { padding: 12px 16px; }
    .cf-stat b { display: block; font-size: 24px; color: var(--accent); line-height: 1.2; }
    .cf-stat span { font-size: 12.5px; color: var(--texte-doux); }
    .cf-colonnes { display: grid; grid-template-columns: 1.45fr 1fr; gap: 16px; align-items: start; }
    .cf-section { padding: 16px 18px; margin-bottom: 16px; }
    .cf-reco { border-top: 1px solid var(--bordure, rgba(128,128,128,.18)); padding: 12px 0; }
    .cf-reco:first-of-type { border-top: none; padding-top: 0; }
    .cf-reco-haut { display: flex; gap: 10px; align-items: baseline; }
    .cf-rang { color: var(--accent); font-weight: 700; font-size: 13px; }
    .cf-titre { font-weight: 600; cursor: pointer; }
    .cf-titre:hover { color: var(--accent); }
    .cf-domaine { font-size: 11.5px; color: var(--texte-doux); border: 1px solid var(--bordure, rgba(128,128,128,.3)); border-radius: 10px; padding: 0 7px; margin-left: auto; white-space: nowrap; }
    .cf-note { margin-top: 4px; font-size: 13.5px; } .cf-note b { color: var(--accent); }
    .cf-jaune { color: #f4b400; letter-spacing: 1px; }
    .cf-pourquoi { color: var(--ok); font-size: 13px; margin-top: 3px; }
    .cf-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; align-items: center; }
    .cf-calcul { margin-top: 8px; font-size: 13px; }
    .cf-calcul summary { cursor: pointer; color: var(--accent); font-weight: 600; }
    .cf-formule { font-family: Consolas, monospace; background: var(--fond); border-radius: 8px; padding: 9px 12px; margin: 8px 0; font-size: 12.5px; }
    .cf-formule.resultat { border-left: 4px solid var(--ok); font-weight: 600; font-size: 13.5px; }
    .cf-tableau { border-collapse: collapse; font-size: 12.5px; margin: 6px 0; }
    .cf-tableau th, .cf-tableau td { border: 1px solid var(--bordure, rgba(128,128,128,.22)); padding: 5px 9px; text-align: center; }
    .cf-tableau th { font-weight: 600; background: var(--fond); }
    .cf-tableau .cf-retenu td { color: var(--ok); font-weight: 600; }
    .cf-tableau .cf-ecarte td { opacity: .55; }
    .cf-tableau td.cf-proche { background: rgba(52,168,83,.22); font-weight: 600; }
    .cf-tableau td.cf-oppose { background: rgba(234,67,53,.22); font-weight: 600; }
    .cf-tableau td.cf-pred { color: var(--accent); font-weight: 700; }
    .cf-tableau td.cf-impl { font-style: italic; opacity: .75; }
    .cf-tableau td.cf-vide { opacity: .3; }
    .cf-defile { overflow-x: auto; max-width: 100%; }
    .cf-col { writing-mode: vertical-rl; transform: rotate(180deg); max-height: 130px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 500; }
    .cf-voisin { padding: 9px 0; border-top: 1px solid var(--bordure, rgba(128,128,128,.15)); }
    .cf-voisin:first-of-type { border-top: none; padding-top: 0; }
    .cf-voisin-haut { display: flex; justify-content: space-between; gap: 8px; font-size: 13.5px; }
    .cf-barre { height: 7px; border-radius: 4px; background: var(--fond); overflow: hidden; margin: 6px 0 3px; }
    .cf-barre div { height: 100%; border-radius: 4px; }
    .cf-petit { font-size: 12px; color: var(--texte-doux); }
    .cf-etoiles { white-space: nowrap; }
    .cf-etoiles button { background: none; border: none; cursor: pointer; font-size: 19px; color: var(--texte-doux); padding: 0 1px; line-height: 1; }
    .cf-etoiles button.pleine { color: #f4b400; }
    .cf-etoiles button:hover { transform: scale(1.15); }
    .cf-alerte { background: rgba(251,188,4,.13); border: 1px solid rgba(251,188,4,.35); border-radius: 12px; padding: 12px 14px; margin-bottom: 14px; font-size: 13.5px; display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
    .cf-noter { display: flex; gap: 10px; align-items: center; padding: 8px 0; border-top: 1px solid var(--bordure, rgba(128,128,128,.15)); }
    .cf-noter .cf-titre { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
    .cf-sous-titre { margin: 18px 0 6px; font-size: 14px; font-weight: 600; }
    @media (max-width: 1000px) { .cf-etapes, .cf-stats { grid-template-columns: 1fr 1fr; } .cf-colonnes, .cf-panneau { grid-template-columns: 1fr; } }`;
  document.head.appendChild(s);
}

const cfEtoiles = (n) => '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));
const cfEtoilesCliquables = (url) => `<span class="cf-etoiles" title="Noter cette page">${[1, 2, 3, 4, 5].map((n) => `<button data-cf-noter="${echap(url)}" data-n="${n}" aria-label="${n} sur 5">☆</button>`).join('')}</span>`;

function cfDetailCalcul(id, r) {
  const voisins = cfVoisins(id);
  const retenus = new Set(r.details.map((d) => d.usager));
  return `<details class="cf-calcul"><summary>Voir le calcul</summary>
    <p><b>Étape 1 — mes voisins (corrélation de Pearson)</b></p>
    <div class="cf-defile"><table class="cf-tableau"><tr><th>Profil</th><th>r</th><th>Pages en commun</th><th>Décision</th></tr>
      ${voisins.map((v) => `<tr class="${retenus.has(v.usager) ? 'cf-retenu' : 'cf-ecarte'}"><td>${echap(cfNomProfil(v.usager))}</td>
        <td>${v.valide ? cfF(v.r) : '—'}</td><td>${v.communs.length}</td>
        <td>${retenus.has(v.usager) ? '✓ retenu' : !v.valide ? 'pas assez de pages en commun' : v.r <= 0 ? 'goûts différents' : 'n\'a pas noté cette page'}</td></tr>`).join('')}</table></div>
    <p><b>Étape 2 — prédiction (moyenne pondérée)</b></p>
    <div class="cf-formule">Prédiction = ma moyenne + Σ [ r × (note du voisin − moyenne du voisin) ] ÷ Σ |r|</div>
    <div class="cf-defile"><table class="cf-tableau"><tr><th>Voisin</th><th>r</th><th>Sa note</th><th>Sa moyenne</th><th>Écart</th><th>r × écart</th></tr>
      ${r.details.map((d) => `<tr><td>${echap(cfNomProfil(d.usager))}</td><td>${cfF(d.r)}</td><td>${d.note}</td><td>${cfF(d.moyenne)}</td>
        <td>${d.ecart >= 0 ? '+' : ''}${cfF(d.ecart)}</td><td>${cfF(d.produit)}</td></tr>`).join('')}</table></div>
    <div class="cf-formule resultat">Prédiction = ${cfF(r.maMoyenne)} + ${cfF(r.num)} ÷ ${cfF(r.den)} = ${cfF(r.brute)}${r.brute !== r.valeur ? ` → ${cfF(r.valeur, 1)} (entre 1 et 5)` : ''}</div>
  </details>`;
}

function pageFiltrage(v) {
  cfStyle();
  const c = CF();
  if (!cfProfils().some((p) => p.id === c.actif)) c.actif = cfProfils()[0].id;
  const id = c.actif;
  const nomActif = cfNomProfil(id);
  const domaines = [...new Set(Object.values(c.items).map((i) => i.domaine).filter(Boolean))].sort();
  const mes = cfNotes(id, { detail: true });
  const nbExpl = Object.values(mes).filter((x) => !x.implicite).length;
  const recos = cfRecommandations(id);
  const voisins = cfVoisins(id);
  const aNoter = cfPopulaires(id).slice(0, 10);
  const compte = {};
  for (const p of cfProfils()) for (const u of Object.keys(cfNotes(p.id))) compte[u] = (compte[u] || 0) + 1;
  const pagesMatrice = Object.keys(compte).sort((a, b) => compte[b] - compte[a]).slice(0, 24);
  const nbNotes = cfProfils().reduce((n, p) => n + Object.keys(cfNotes(p.id)).length, 0);
  const totalPages = Object.keys(compte).length;
  const cases = cfProfils().length * totalPages;
  const predMap = new Map(recos.map((r) => [r.url, r]));
  const etape = (n, titre, texte) => `<div class="cf-etape cf-carte-fond"><span class="cf-num">${n}</span><div><b>${titre}</b><span>${texte}</span></div></div>`;
  const stat = (n, texte) => `<div class="cf-stat cf-carte-fond"><b>${n}</b><span>${texte}</span></div>`;

  v.innerHTML = `
    <div class="interne cf-page">
      ${titrePage('personnes', 'Filtrage collaboratif')}
      <p class="sous-titre">Le navigateur cherche les personnes qui notent les pages comme toi, puis prédit la note que tu donnerais
        aux pages que tu n'as pas encore notées. Tes notes sont les étoiles du panneau Notes.</p>

      <div class="cf-etapes">
        ${etape(1, 'Recueillir', 'Notes en étoiles (explicites), visites et temps passé (implicites)')}
        ${etape(2, 'Bâtir la matrice', 'Un tableau profils × pages, avec beaucoup de cases vides')}
        ${etape(3, 'Calculer', 'Ressemblance par la corrélation de Pearson, puis note prédite')}
        ${etape(4, 'Proposer', 'Les pages avec la meilleure note prédite, avec la raison')}
      </div>

      <div class="cf-panneau cf-carte-fond">
        <div class="cf-groupe"><label class="cf-etiquette" for="cf-profil">Profil actif</label>
          <select class="champ" id="cf-profil">${cfProfils().map((p) => `<option value="${echap(p.id)}">${echap(p.nom)}${p.id === 'moi' ? ' (moi)' : ''}</option>`).join('')}</select></div>
        <div class="cf-groupe"><label class="cf-etiquette" for="cf-domaine">Similarité</label>
          <select class="champ" id="cf-domaine"><option value="tous">Totale : toutes les pages</option>
            ${domaines.map((d) => `<option value="${echap(d)}">Partielle : ${echap(d)}</option>`).join('')}</select></div>
        <div class="cf-groupe"><label class="cf-etiquette">Communauté</label>
          <div class="cf-ligne-boutons">
            <button class="bouton petit" id="cf-demo">Communauté de démonstration</button>
            <button class="bouton petit" id="cf-exemple">Exemple du résumé</button>
            <button class="bouton petit" id="cf-export">${svg('telecharger')}Exporter mes notes</button>
            <button class="bouton petit" id="cf-import">${svg('televerser')}Importer des notes</button>
            ${id === 'moi' && CF_PAGES.some((p) => (D.annotations[p.url] || {}).etoiles) ? '<button class="bouton petit" id="cf-recommencer">Recommencer la démonstration</button>' : ''}
          </div></div>
        <div class="cf-groupe"><label class="cf-etiquette" for="cf-nouveau">Nouveau profil</label>
          <div class="cf-inline"><input type="text" class="champ" id="cf-nouveau" placeholder="Nom du profil">
            <button class="bouton petit principal" id="cf-creer">Créer</button>
            ${id !== 'moi' && !c.exemple ? '<button class="bouton petit danger" id="cf-supprimer">Supprimer</button>' : ''}</div></div>
        <label class="cf-case"><input type="checkbox" id="cf-implicite" ${c.implicite ? 'checked' : ''}>Utiliser aussi les données implicites (visites et temps passé sur les pages sans étoiles)</label>
      </div>

      ${c.exemple ? `<div class="cf-alerte">Mode « exemple du résumé » : 4 profils et 5 films, sans tes propres notes.
        <button class="bouton petit principal" id="cf-sortir">Revenir à mon profil</button></div>` : ''}

      <div class="cf-stats">
        ${stat(cfProfils().length, 'profils dans la communauté')}
        ${stat(nbExpl, `notes de ${echap(nomActif)}`)}
        ${stat(totalPages, 'pages notées en tout')}
        ${stat((cases ? Math.round((nbNotes / cases) * 100) : 0) + ' %', 'de la matrice remplie')}
      </div>

      <div class="cf-colonnes">
        <section class="cf-section cf-carte-fond">
          <h2>${svg('ampoule')}Recommandé pour ${echap(nomActif)}</h2>
          ${recos.length ? recos.slice(0, 8).map((r, i) => `
            <div class="cf-reco">
              <div class="cf-reco-haut"><span class="cf-rang">#${i + 1}</span>
                <span class="cf-titre" data-url="${echap(r.url)}" title="${echap(r.url)}">${echap(cfTitre(r.url))}</span>
                <span class="cf-domaine">${echap(cfDomaine(r.url))}</span></div>
              <div class="cf-note"><span class="cf-jaune">${cfEtoiles(r.valeur)}</span> <b>${cfF(r.valeur, 1)}/5</b> note prédite</div>
              <div class="cf-pourquoi">Parce que ${echap(cfNomProfil(r.meilleur.usager))}, qui ${id === 'moi' ? 'te ressemble' : 'lui ressemble'} à ${Math.round(r.meilleur.r * 100)} %, lui a mis ${r.meilleur.note}/5.</div>
              <div class="cf-actions">
                <button class="bouton petit principal" data-url="${echap(r.url)}">Ouvrir</button>
                ${id === 'moi' ? `<button class="bouton petit" data-cf-ignorer="${echap(r.url)}">Pas intéressée</button>` : ''}
                <span class="cf-petit">Évaluer :</span>${cfEtoilesCliquables(r.url)}
              </div>
              ${cfDetailCalcul(id, r)}
            </div>`).join('')
          : `<div class="cf-alerte">${Object.keys(mes).length < 2
              ? '❄ Démarrage à froid : il faut au moins 2 pages notées pour trouver des voisins.'
              : !aNoter.length && cfProfils().length > 1
                ? '✓ Tu as déjà noté toutes les pages de la communauté : il n\'y a plus rien à te recommander. Importe les notes de tes camarades, ou clique sur « Recommencer la démonstration ».'
                : 'Pas encore de voisin aux goûts proches : il faut au moins 2 pages notées en commun avec un autre profil.'}
              ${cfProfils().length < 2 ? ' Charge la communauté de démonstration ou importe les notes de tes camarades.' : aNoter.length ? ' Note quelques pages ci-dessous.' : ''}</div>`}
          ${aNoter.length ? `<div class="cf-sous-titre">Pages à noter${recos.length ? '' : ' (les mieux notées par la communauté)'}</div>
            ${aNoter.map((p) => `<div class="cf-noter">
              <span class="cf-titre" data-url="${echap(p.url)}" title="${echap(p.url)}">${echap(cfTitre(p.url))}</span>
              <span class="cf-petit">${cfF(p.moyenne, 1)}/5 · ${p.nb} vote(s)</span>
              ${cfEtoilesCliquables(p.url)}</div>`).join('')}` : ''}
        </section>

        <section class="cf-section cf-carte-fond">
          <h2>${svg('personnes')}Personnes aux goûts similaires</h2>
          <p class="cf-petit" style="margin:-4px 0 10px">Corrélation de Pearson : 1 = mêmes goûts, 0 = aucun lien, −1 = goûts opposés.</p>
          ${voisins.length ? voisins.map((x) => {
            const coul = !x.valide ? 'var(--texte-doux)' : x.r >= 0.5 ? 'var(--ok)' : x.r <= -0.5 ? 'var(--rompu)' : 'var(--texte-doux)';
            const lib = !x.valide ? 'pas assez de pages en commun' : x.r >= 0.5 ? 'goûts proches' : x.r <= -0.5 ? 'goûts opposés' : 'pas de lien net';
            return `<div class="cf-voisin"><div class="cf-voisin-haut"><b>${echap(cfNomProfil(x.usager))}</b><span>${x.valide ? 'r = ' + cfF(x.r) : '—'}</span></div>
              <div class="cf-barre"><div style="width:${Math.round(Math.abs(x.r) * 100)}%;background:${coul}"></div></div>
              <span class="cf-petit">${lib} · ${x.communs.length} page(s) en commun</span></div>`;
          }).join('') : '<p class="cf-petit">Aucun autre profil pour l\'instant.</p>'}
        </section>
      </div>

      <section class="cf-section cf-carte-fond">
        <h2>${svg('calques')}Matrice usagers / pages</h2>
        ${pagesMatrice.length ? `<div class="cf-defile"><table class="cf-tableau">
          <tr><th>Profil \\ Page</th>${pagesMatrice.map((u) => `<th title="${echap(cfTitre(u))}"><div class="cf-col">${echap(cfTitre(u).slice(0, 26))}</div></th>`).join('')}</tr>
          ${cfProfils().map((p) => {
            const n = cfNotes(p.id, { detail: true });
            return `<tr><th style="text-align:left">${echap(p.nom)}${p.id === id ? ' ★' : ''}</th>${pagesMatrice.map((u) => {
              if (n[u]) return `<td class="${n[u].implicite ? 'cf-impl' : ''}">${n[u].implicite ? '~' : ''}${n[u].note}</td>`;
              if (p.id === id && predMap.has(u)) return `<td class="cf-pred">→${cfF(predMap.get(u).valeur, 1)}</td>`;
              return '<td class="cf-vide">·</td>';
            }).join('')}</tr>`;
          }).join('')}
        </table></div>
        <p class="cf-petit">Chiffre = note · ~chiffre = note implicite · →chiffre = note prédite pour ${echap(nomActif)} · « · » = pas de note (matrice creuse)</p>` : '<p class="cf-petit">Pas encore de notes.</p>'}
      </section>

      <div class="cf-colonnes">
        <section class="cf-section cf-carte-fond">
          <h2>${svg('graphique')}Proximité des usagers</h2>
          ${cfProfils().length > 1 ? `<div class="cf-defile"><table class="cf-tableau">
            <tr><th></th>${cfProfils().map((p) => `<th>${echap(p.nom)}</th>`).join('')}</tr>
            ${cfProfils().map((a) => `<tr><th style="text-align:left">${echap(a.nom)}</th>${cfProfils().map((b) => {
              if (a.id === b.id) return '<td class="cf-vide">X</td>';
              const r = cfPearson(cfNotes(a.id), cfNotes(b.id));
              return `<td class="${!r.valide ? '' : r.r >= 0.5 ? 'cf-proche' : r.r <= -0.5 ? 'cf-oppose' : ''}">${r.valide ? cfF(r.r) : '—'}</td>`;
            }).join('')}</tr>`).join('')}
          </table></div>
          <p class="cf-petit">Vert : goûts proches (r ≥ 0,5) · rouge : intérêts contraires (r ≤ −0,5), comme dans l'article.</p>` : '<p class="cf-petit">Il faut au moins 2 profils.</p>'}
        </section>
        <section class="cf-section cf-carte-fond">
          <h2>${svg('analyse')}Évaluer le système : la MAE</h2>
          <p class="cf-petit">On cache chaque note connue, on la prédit avec les autres notes, puis on calcule l'erreur moyenne. Plus la MAE est petite, meilleur est le système.</p>
          <button class="bouton petit principal" id="cf-mae">Calculer la MAE</button>
          <div id="cf-resultat-mae"></div>
        </section>
      </div>
    </div>`;

  $('#cf-profil', v).value = id;
  $('#cf-domaine', v).value = domaines.includes(c.domaine) ? c.domaine : 'tous';
  $$('[data-cf-noter]', v).forEach((b) => {
    const n = cfNotes(id)[b.dataset.cfNoter] || 0;
    if (+b.dataset.n <= n) { b.classList.add('pleine'); b.textContent = '★'; }
  });
  const relancer = () => pageFiltrage(v);
  $('#cf-profil', v).onchange = (e) => { c.actif = e.target.value; sauver(); relancer(); };
  $('#cf-domaine', v).onchange = (e) => { c.domaine = e.target.value; sauver(); relancer(); };
  $('#cf-implicite', v).onchange = (e) => { c.implicite = e.target.checked; sauver(); relancer(); };
  $('#cf-demo', v).onclick = () => { cfChargerCommunaute(); relancer(); };
  $('#cf-exemple', v).onclick = () => { cfChargerExemple(); relancer(); };
  $('#cf-export', v).onclick = cfExporterMesNotes;
  $('#cf-import', v).onclick = cfImporter;
  const recommencer = $('#cf-recommencer', v);
  if (recommencer) recommencer.onclick = () => {
    // on enlève seulement mes étoiles sur les pages de démonstration (mes notes écrites restent)
    for (const p of CF_PAGES) if (D.annotations[p.url]) D.annotations[p.url].etoiles = 0;
    sauver();
    toast('Tes étoiles sur les pages de démonstration ont été enlevées');
    relancer();
  };
  const sortir = $('#cf-sortir', v);
  if (sortir) sortir.onclick = () => { cfChargerCommunaute(); relancer(); };
  const creer = () => {
    const nom = $('#cf-nouveau', v).value.trim();
    if (!nom) { toast('Écris un nom de profil'); return; }
    const p = { id: 'p-' + Date.now().toString(36), nom, notes: {} };
    c.profils.push(p);
    c.actif = p.id;
    sauver();
    toast(`Profil « ${nom} » créé : note des pages pour lui`);
    relancer();
  };
  $('#cf-creer', v).onclick = creer;
  $('#cf-nouveau', v).onkeydown = (e) => { if (e.key === 'Enter') creer(); };
  const sup = $('#cf-supprimer', v);
  if (sup) sup.onclick = () => {
    if (!confirm(`Supprimer le profil « ${nomActif} » ?`)) return;
    c.profils = c.profils.filter((p) => p.id !== id);
    c.actif = 'moi';
    sauver();
    relancer();
  };
  $('#cf-mae', v).onclick = () => {
    const { mae, essais } = cfMae();
    $('#cf-resultat-mae', v).innerHTML = mae === null ? '<p class="cf-petit">Pas assez de données.</p>'
      : `<div class="cf-formule resultat">MAE = ${cfF(mae)} sur ${essais.length} prédictions testées</div>
        <div class="cf-defile"><table class="cf-tableau"><tr><th>Profil</th><th>Page</th><th>Vraie</th><th>Prédite</th><th>Écart</th></tr>
        ${essais.slice(0, 12).map((e) => `<tr><td>${echap(cfNomProfil(e.usager))}</td><td style="text-align:left">${echap(cfTitre(e.url).slice(0, 34))}</td>
          <td>${e.vraie}</td><td>${cfF(e.predite, 1)}</td><td>${cfF(e.erreur)}</td></tr>`).join('')}</table></div>`;
  };
  v.onclick = (e) => {
    const noter = e.target.closest('[data-cf-noter]');
    if (noter) { cfNoter(id, noter.dataset.cfNoter, +noter.dataset.n); relancer(); return; }
    const ign = e.target.closest('[data-cf-ignorer]');
    if (ign) { D.recoIgnorees = [...(D.recoIgnorees || []), ign.dataset.cfIgnorer].slice(-500); sauver(); toast('Cette page ne sera plus proposée'); relancer(); return; }
    const lien = e.target.closest('[data-url]');
    if (lien) ouvrirDepuisListe(lien.dataset.url, e);
  };
}

(async function demarrer() {
  await chargerDonnees();
  appliquerTheme();
  remplirIcones();
  rendreBarreFavoris();
  reglerPubs();
  if (window.api) {
    window.api.surOuvrirOnglet(({ url, depuis }) => creerOnglet(url, { actif: true, depuis }));
    window.api.surRaccourci(raccourci);
  }
  const session = D.session;
  // au démarrage on arrive toujours sur la page d'accueil du navigateur ;
  // les onglets de la dernière fois sont rouverts derrière (si l'option est cochée)
  if (D.reglages.restaurerSession && session && session.onglets) {
    session.onglets.filter((url) => url !== 'navigateur://accueil').forEach((url) => {
      const o = creerOnglet(url, { actif: false });
      o.precedent = 'navigateur://accueil';        // la flèche retour ramène à l'accueil
    });
  }
  const accueil = creerOnglet('navigateur://accueil');
  onglets.unshift(onglets.pop());                   // l'accueil en premier
  rendreOnglets();
  activerOnglet(accueil.id);
  setTimeout(() => {           // vérification des pages surveillées au démarrage
    for (const s of Object.values(D.surveillance)) if (Date.now() - s.derniere >= s.intervalle * 60000) verifierSurveillance(s.url);
  }, 5000);
})();