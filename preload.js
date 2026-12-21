// Pont entre la page et le processus principal : la page n'a accès qu'à ces fonctions.

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  lireDonnees: () => ipcRenderer.invoke('donnees:lire'),
  ecrireDonnees: (donnees) => ipcRenderer.invoke('donnees:ecrire', donnees),
  exporter: (nom, contenu) => ipcRenderer.invoke('donnees:exporter', { nom, contenu }),
  importer: () => ipcRenderer.invoke('donnees:importer'),
  verifierLiens: (urls) => ipcRenderer.invoke('liens:verifier', urls),
  texteDePage: (url) => ipcRenderer.invoke('page:texte', url),
  notifier: (titre, texte) => ipcRenderer.invoke('notifier', { titre, texte }),
  enregistrerImage: (nom, dataUrl) => ipcRenderer.invoke('image:enregistrer', { nom, dataUrl }),
  ouvrirExterne: (url) => ipcRenderer.invoke('ouvrir-externe', url),
  copier: (texte) => ipcRenderer.invoke('copier', texte),
  dicter: () => ipcRenderer.invoke('dicter'),
  suggestions: (texte) => ipcRenderer.invoke('suggestions', texte),
  reglerPubs: (actif) => ipcRenderer.invoke('pubs:regler', actif),
  comptePubs: () => ipcRenderer.invoke('pubs:compte'),
  rapportPdf: (nom, html) => ipcRenderer.invoke('rapport:pdf', { nom, html }),
  surProgresLiens: (f) => ipcRenderer.on('liens:progres', (_e, p) => f(p)),
  surOuvrirOnglet: (f) => ipcRenderer.on('ouvrir-onglet', (_e, info) => f(info)),
  surRaccourci: (f) => ipcRenderer.on('raccourci', (_e, t) => f(t)),
});