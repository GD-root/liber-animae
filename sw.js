/* Guarda o app no aparelho para abrir sem internet.
   Mude VERSAO a cada publicação que altere a Bíblia ou os ícones (a página em si sempre busca a versão nova quando há internet). */
const VERSAO = "liber-animae-2";
const ARQUIVOS = ["./", "index.html", "biblia-catolica.json", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "jesus-orando.webp"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== VERSAO && k !== "fontes").map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  /* letras do Google Fonts: guardadas depois da primeira abertura com internet */
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open("fontes").then(async (c) => {
      const tem = await c.match(req);
      if (tem) return tem;
      const r = await fetch(req);
      if (r.ok || r.type === "opaque") c.put(req, r.clone());
      return r;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  /* a página: busca a versão nova; sem internet, usa a guardada */
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((r) => {
      const copia = r.clone();
      caches.open(VERSAO).then((c) => c.put("index.html", copia));
      return r;
    }).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)));
});
