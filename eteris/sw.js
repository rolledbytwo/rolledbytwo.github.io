/* © 2026 Rolled by Two. All rights reserved. Copying this site or its code is not allowed. */
const BOX = 'eteris-3';
addEventListener('install', (e) => e.waitUntil((async () => {
  skipWaiting();
  const box = await caches.open(BOX), page = await fetch('./'), html = await page.clone().text();
  await box.put('./', page);
  const parts = new Set([...html.matchAll(/(?:src|href)="([^"#]+)"|url\(["']?([^"')]+)/g)].map((m) => m[1] ?? m[2]).filter((u) => !/^(data|https?):/.test(u)));
  await Promise.allSettled([...parts].map((u) => box.add(u)));
})()));
addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('eteris-') && k !== BOX) await caches.delete(k); await clients.claim(); })()));
addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(registration.scope) || /\.apk$|\/fresh\.txt$/.test(u.pathname)) return;
  const save = async (res) => { if (res.redirected) return Response.redirect(res.url); if (res.ok) (await caches.open(BOX)).put(e.request, res.clone()); return res; };
  e.respondWith(u.pathname.includes('/_astro/')
    ? caches.match(e.request).then((hit) => hit ?? fetch(e.request).then(save))
    : fetch(e.request.url, { cache: 'no-cache' }).then(save).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) ?? (e.request.mode === 'navigate' ? Response.redirect(registration.scope) : Response.error())));
});
