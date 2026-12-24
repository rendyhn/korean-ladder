/* Service worker (template; build.js fills in the version and the file lists and writes ../sw.js).
   Same-origin files: network first, stored copy when offline. The page, the word list and the foundation are stored at the
   first visit; the lessons of the reader's language follow in the background, so the whole course works offline. */
const PREFIX = 'koreanladder-', CACHE = PREFIX + 'fe58dc4033', RUNTIME = PREFIX + 'runtime';
const FILES = ["data/w.id.js","data/s0.id.js","app.id.js","data/w.en.js","data/s0.en.js","app.en.js","style.css"], LATER = ["data/s1.id.js","data/s2.id.js","data/s3.id.js","data/s4.id.js","data/s5.id.js","data/s6.id.js","data/idiom.id.js","data/talk.id.js","data/s1.en.js","data/s2.en.js","data/s3.en.js","data/s4.en.js","data/s5.en.js","data/s6.en.js","data/idiom.en.js","data/talk.en.js","data/ex.js","data/bank.js"];
const PAGES = ['index.html', 'en/index.html'], pageOf = url => PAGES[+/\/en\/(index\.html)?$/.test(new URL(url).pathname)];
const key = u => { const x = new URL(u, self.location.href); x.search = ''; x.hash = ''; return x.href; };
const langs = async () => { const open = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' }), had = await Promise.all(PAGES.map(p => caches.match(key(p)))); const w = ['id', 'en'].filter((l, i) => had[i] || open.some(c => pageOf(c.url) === PAGES[i])); return w.length ? w : ['id']; };
const mine = (list, ls) => list.filter(f => { const m = f.match(/\.(id|en)\.js$/); return !m || ls.includes(m[1]); });
const put = async (c, f) => { const r = await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw new Error(f); await c.put(key(f), r); };
self.addEventListener('install', e => e.waitUntil((async () => { const ls = await langs(), c = await caches.open(CACHE); await Promise.all([...ls.map(l => PAGES[l === 'en' ? 1 : 0]), ...mine(FILES, ls)].map(f => put(c, f))); await self.skipWaiting(); })()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE && k !== RUNTIME) await caches.delete(k);
  await self.clients.claim(); const ls = await langs(), c = await caches.open(CACHE); for (const f of mine(LATER, ls)) await put(c, f).catch(() => { /* fetched when it is opened */ });
})()));
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return; const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    const k = key(req.mode === 'navigate' ? pageOf(req.url) : req.url);
    e.respondWith(fetch(req).then(res => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(k, copy))); } return res; }).catch(async () => (await caches.match(k)) || Response.error()));
  } else if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(RUNTIME).then(async c => { const hit = await c.match(req), net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit); return hit || net; }));
  }
});
