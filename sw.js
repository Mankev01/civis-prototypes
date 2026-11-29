// CIVIS — prototype : fonctionne hors connexion après la première ouverture.
// Ouverture immédiate depuis le cache ; la nouvelle version est récupérée en arrière-plan et sert à l'ouverture suivante.
const C = 'civis-proto-v4';
const CORE = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', ];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (/\/(enforce|verif)\//.test(url.pathname)) return;     // Enforce et la vérification ont leur propre fonctionnement
  // pages : l'adresse sans ?go=… ni nom de fichier
  let key = req;
  if (req.mode === 'navigate') { const p = url.pathname.replace(/index\.html$/, ''); key = new Request(url.origin + p); }
  const net = fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(key, cp)); } return r; });
  e.respondWith(caches.match(key, { ignoreSearch: true }).then(hit => {
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net.catch(() => caches.match('./'));
  }));
});
