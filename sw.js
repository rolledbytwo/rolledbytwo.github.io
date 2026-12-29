/* © 2026 Rolled by Two. All rights reserved. Copying this site or its code is not allowed. */
const BOX = 'eteris-3', NEW = 'https://eteris.live';
const moving = () => new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Eteris</title><style>body{margin:0;height:100vh;display:grid;place-content:center;background:#a63a33;color:#fbeadd;font:700 20px sans-serif;text-align:center;padding:0 24px}a{display:block;margin-top:24px;padding:14px;border:2px solid;color:inherit;text-decoration:none}</style><body><script>{
const ua = navigator.userAgent, phone = /EterisAndroid\\/([1-9])\\b/.test(ua), pc = / Eteris\\/(0|1\\.([01]|2\\.[01]))\\b/.test(ua);
if (phone || pc) document.body.innerHTML = '<p>Eteris has moved to eteris.live.<br>Update the app and it all goes on.</p><p lang="lt">Eteris persikėlė į eteris.live.<br>Atnaujink programėlę.</p><a href="' + (phone ? 'https://play.google.com/store/apps/details?id=io.github.rolledbytwo.eteris' : '${NEW}/app/') + '">Update · Atnaujinti</a>';
else {
  const page = location.pathname.replace(/^\\/eteris\\/?/i, '').replace(/\\/$/, ''), file = page === 'app' || page.includes('.'), lang = /^[a-z]{2}$/.test(page), hash = location.hash.slice(1) || (page && !file && !lang ? '~' + page : '');
  let all = {}; try { if (!localStorage.getItem('eteris.gone')) for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('eteris.')) all[k] = localStorage.getItem(k); } } catch (e) {}
  const some = Object.keys(all).length > 0; try { localStorage.setItem('eteris.gone', '1'); } catch (e) {}
  location.replace('${NEW}/' + (file ? page : '') + (location.search || (lang ? '?' + page : '')) + (some && !file ? '#move=' + encodeURIComponent(JSON.stringify(all)).replace(/~/g, '%7E') + (hash ? '~' + encodeURIComponent(hash) : '') : hash ? '#' + hash : ''));
}}</script>`, { headers: { 'content-type': 'text/html; charset=utf-8' } });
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
  const save = async (res) => { if (res.redirected && location.origin !== NEW && e.request.mode === 'navigate' && new URL(res.url).origin === NEW) return moving(); if (res.redirected) return Response.redirect(res.url); if (res.ok) (await caches.open(BOX)).put(e.request, res.clone()); return res; };
  e.respondWith(u.pathname.includes('/_astro/')
    ? caches.match(e.request).then((hit) => hit ?? fetch(e.request).then(save))
    : fetch(e.request.url, { cache: 'no-cache' }).then(save).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) ?? (e.request.mode === 'navigate' ? Response.redirect(registration.scope) : Response.error())));
});
