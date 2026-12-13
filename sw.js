// MP1 (linka MP): service worker instalovatelné aplikace. Nic neukládá do mezipaměti (data mají ~150 MB
// a verze řeší ?v= z build.sh), takže nehrozí stará verze hry. Jen při výpadku sítě ukáže českou stránku.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>Stín: bez připojení</title><body style="background:#07090c;color:#e8e2d6;font:18px system-ui;display:grid;place-items:center;height:100vh;margin:0;text-align:center">'
    + '<div><b style="color:#e8b04a;font-size:26px">Bez připojení</b><p>Hra potřebuje internet (mapa se stahuje za chůze).<br>Zkus to znovu, až budeš online.</p>'
    + '<button onclick="location.reload()" style="font:inherit;padding:10px 22px;background:#e8b04a;border:0">Zkusit znovu</button></div>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
