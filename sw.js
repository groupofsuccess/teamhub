const CACHE_NAME = 'rg-team-hub-github-2026-12-v6-header-spacing';
const BASE = self.registration.scope;
const ASSETS = [
  './','./index.html','./manifest.webmanifest',
  './icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png',
  './assets/team-hub-logo.webp','./assets/rich-group-logo.webp',
  './assets/catalogue.webp','./assets/vault.webp','./assets/kickstart.webp',
  './assets/commission.webp','./assets/performance.webp','./assets/recruitment.webp','./assets/store.webp'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS.map(url=>new URL(url,BASE).href))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('rg-team-hub-')&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if(req.method!=='GET' || new URL(req.url).origin!==self.location.origin) return;
  if(req.mode==='navigate') {
    event.respondWith(fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE_NAME).then(cache=>cache.put(req,copy));}return res;}).catch(async()=>await caches.match(req)||await caches.match(new URL('./index.html',BASE).href)));
  } else {
    event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE_NAME).then(cache=>cache.put(req,copy));}return res;})));
  }
});
