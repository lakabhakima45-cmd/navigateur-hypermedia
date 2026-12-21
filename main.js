// Processus principal d'Electron : fenêtre, sauvegarde des données,
// vérification des liens et surveillance des pages.

const { app, BrowserWindow, ipcMain, net, dialog, shell, Notification, clipboard, session } = require('electron');
const path = require('path');
const { execFile } = require('child_process');
const fs = require('fs');

const fichierDonnees = () => path.join(app.getPath('userData'), 'donnees-navigateur.json');
let fenetre = null;

function creerFenetre() {
  fenetre = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    title: 'Navigateur Hypermédia',
    backgroundColor: '#18191b',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true,
    },
  });
  fenetre.loadFile('index.html');

  // boutons Précédent / Suivant de la souris (Windows)
  fenetre.on('app-command', (_e, commande) => {
    if (commande === 'browser-backward') fenetre.webContents.send('raccourci', { key: 'ArrowLeft', alt: true });
    if (commande === 'browser-forward') fenetre.webContents.send('raccourci', { key: 'ArrowRight', alt: true });
  });
}

app.on('web-contents-created', (_e, contenu) => {
  if (contenu.getType() !== 'webview') return;

  // target="_blank" et window.open : on ouvre un nouvel onglet
  contenu.setWindowOpenHandler(({ url }) => {
    if (fenetre) fenetre.webContents.send('ouvrir-onglet', { url, depuis: contenu.getURL() });
    return { action: 'deny' };
  });

  // les raccourcis clavier doivent marcher même quand la page web a le focus
  contenu.on('before-input-event', (evenement, touche) => {
    if (touche.type !== 'keyDown') return;
    const k = touche.key.length === 1 ? touche.key.toLowerCase() : touche.key;
    const ctrl = touche.control || touche.meta;
    const gere = (ctrl && ['t', 'w', 'l', 'd', 'h', 'b', 'f', 'r', '+', '=', '-', '0', 'Tab'].includes(k))
      || (ctrl && touche.shift && ['a', 'n'].includes(k))
      || (touche.alt && ['ArrowLeft', 'ArrowRight'].includes(k))
      || ['F5', 'F12'].includes(k);
    if (!gere || !fenetre) return;
    evenement.preventDefault();
    fenetre.webContents.send('raccourci', { key: touche.key, control: ctrl, shift: touche.shift, alt: touche.alt });
  });
});

// ----- données -----

ipcMain.handle('donnees:lire', () => {
  try {
    return JSON.parse(fs.readFileSync(fichierDonnees(), 'utf-8'));
  } catch {
    return null;
  }
});

ipcMain.handle('donnees:ecrire', (_e, donnees) => {
  const tmp = fichierDonnees() + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(donnees));
  fs.renameSync(tmp, fichierDonnees());
  return true;
});

ipcMain.handle('donnees:exporter', async (_e, { nom, contenu }) => {
  const { canceled, filePath } = await dialog.showSaveDialog(fenetre, { defaultPath: nom });
  if (canceled || !filePath) return false;
  fs.writeFileSync(filePath, contenu, 'utf-8');
  return filePath;
});

ipcMain.handle('donnees:importer', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog(fenetre, {
    filters: [{ name: 'Sauvegarde', extensions: ['json'] }],
    properties: ['openFile'],
  });
  if (canceled || !filePaths.length) return null;
  return JSON.parse(fs.readFileSync(filePaths[0], 'utf-8'));
});

ipcMain.handle('ouvrir-externe', (_e, url) => shell.openExternal(url));
ipcMain.handle('copier', (_e, texte) => clipboard.writeText(String(texte)));

// Recherche vocale : on ouvre la saisie vocale de Windows (touches Windows + H).
// Le texte dicté s'écrit alors directement dans le champ qui a le focus.
ipcMain.handle('dicter', () => {
  if (process.platform !== 'win32') return false;
  const script = `
    Add-Type -MemberDefinition '[DllImport("user32.dll")] public static extern void keybd_event(byte k, byte s, uint f, int e);' -Name Touches -Namespace Nav
    [Nav.Touches]::keybd_event(0x5B, 0, 0, 0)
    [Nav.Touches]::keybd_event(0x48, 0, 0, 0)
    [Nav.Touches]::keybd_event(0x48, 0, 2, 0)
    [Nav.Touches]::keybd_event(0x5B, 0, 2, 0)`;
  const encode = Buffer.from(script, 'utf16le').toString('base64');
  return new Promise((repondre) => {
    execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-EncodedCommand', encode], { windowsHide: true },
      (erreur) => repondre(!erreur));
  });
});

ipcMain.handle('image:enregistrer', async (_e, { nom, dataUrl }) => {
  const { canceled, filePath } = await dialog.showSaveDialog(fenetre, {
    defaultPath: path.join(app.getPath('pictures'), nom),
    filters: [{ name: 'Image PNG', extensions: ['png'] }],
  });
  if (canceled || !filePath) return false;
  fs.writeFileSync(filePath, Buffer.from(dataUrl.split(',')[1], 'base64'));
  return filePath;
});

ipcMain.handle('notifier', (_e, { titre, texte }) => {
  if (Notification.isSupported()) new Notification({ title: titre, body: texte }).show();
});

// ----- requêtes réseau -----

async function requete(url, methode, delai) {
  const controle = new AbortController();
  const minuteur = setTimeout(() => controle.abort(), delai);
  try {
    return await net.fetch(url, { method: methode, redirect: 'follow', signal: controle.signal });
  } finally {
    clearTimeout(minuteur);
  }
}

// Propositions de recherche pendant la saisie (le service gratuit de Google)
ipcMain.handle('suggestions', async (_e, texte) => {
  try {
    const url = 'https://suggestqueries.google.com/complete/search?client=firefox&hl=fr&ie=utf-8&oe=utf-8&q=' + encodeURIComponent(texte);
    const r = await requete(url, 'GET', 3000);
    const reponse = JSON.parse(await r.text());
    return (reponse[1] || []).slice(0, 8);
  } catch {
    return [];
  }
});

// Vérification des liens : HEAD d'abord, GET si le serveur refuse HEAD
async function verifierUnLien(url) {
  try {
    let r = await requete(url, 'HEAD', 8000);
    if ([403, 405, 501].includes(r.status)) r = await requete(url, 'GET', 8000);
    return { url, code: r.status, ok: r.status < 400, date: Date.now() };
  } catch (err) {
    return { url, code: 0, ok: false, erreur: err.name === 'AbortError' ? 'délai dépassé' : 'inaccessible', date: Date.now() };
  }
}

ipcMain.handle('liens:verifier', async (evenement, urls) => {
  const resultats = [];
  let suivant = 0;
  const travailleur = async () => {
    while (suivant < urls.length) {
      const url = urls[suivant++];
      resultats.push(await verifierUnLien(url));
      evenement.sender.send('liens:progres', { fait: resultats.length, total: urls.length });
    }
  };
  await Promise.all(Array.from({ length: Math.min(10, urls.length) }, travailleur));
  return resultats;
});

// Surveillance : on télécharge la page et on garde seulement son texte visible
ipcMain.handle('page:texte', async (_e, url) => {
  try {
    const r = await requete(url, 'GET', 15000);
    const html = (await r.text()).slice(0, 3_000_000);
    const titre = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '';
    const texte = html
      .replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"')
      .replace(/\s+/g, ' ')
      .trim();
    return { ok: r.status < 400, code: r.status, titre: titre.trim(), texte: texte.slice(0, 60000) };
  } catch (err) {
    return { ok: false, code: 0, erreur: err.name === 'AbortError' ? 'délai dépassé' : 'inaccessible' };
  }
});

// ----- bloqueur de publicités et de traceurs -----

const DOMAINES_PUBS = [
  'doubleclick.net', 'googlesyndication.com', 'googleadservices.com', 'adservice.google.com', 'google-analytics.com',
  'googletagservices.com', 'amazon-adsystem.com', 'adnxs.com', 'criteo.com', 'criteo.net', 'taboola.com',
  'outbrain.com', 'scorecardresearch.com', 'quantserve.com', 'adsrvr.org', 'rubiconproject.com', 'pubmatic.com',
  'openx.net', 'casalemedia.com', 'smartadserver.com', 'teads.tv', 'moatads.com', 'yieldmo.com', 'sharethrough.com',
  'bidswitch.net', 'media.net', 'hotjar.com', 'ads-twitter.com', 'adform.net', 'zemanta.com',
];
let bloquerPubs = true;
let pubsBloquees = 0;

function installerBloqueur(ses) {
  const urls = DOMAINES_PUBS.flatMap((d) => [`*://${d}/*`, `*://*.${d}/*`]);
  ses.webRequest.onBeforeRequest({ urls }, (details, repondre) => {
    if (bloquerPubs && details.resourceType !== 'mainFrame') { pubsBloquees++; repondre({ cancel: true }); }
    else repondre({});
  });
}
ipcMain.handle('pubs:regler', (_e, actif) => { bloquerPubs = actif !== false; });
ipcMain.handle('pubs:compte', () => pubsBloquees);

// ----- rapport PDF : on imprime la page HTML du rapport dans une fenêtre cachée -----

ipcMain.handle('rapport:pdf', async (_e, { nom, html }) => {
  const { canceled, filePath } = await dialog.showSaveDialog(fenetre, {
    defaultPath: path.join(app.getPath('documents'), nom),
    filters: [{ name: 'PDF', extensions: ['pdf'] }],
  });
  if (canceled || !filePath) return false;
  const cachee = new BrowserWindow({ show: false, webPreferences: { javascript: false } });
  try {
    await cachee.loadURL('data:text/html;charset=utf-8;base64,' + Buffer.from(html, 'utf-8').toString('base64'));
    const pdf = await cachee.webContents.printToPDF({ printBackground: true, pageSize: 'A4' });
    fs.writeFileSync(filePath, pdf);
  } finally {
    cachee.destroy();
  }
  shell.openPath(filePath);          // on ouvre le PDF pour le voir tout de suite
  return filePath;
});

app.whenReady().then(() => {
  installerBloqueur(session.fromPartition('persist:navigateur'));
  installerBloqueur(session.fromPartition('prive'));
  creerFenetre();
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) creerFenetre(); });