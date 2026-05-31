// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// https://astro.build/config
export default defineConfig({
  integrations: [pwaPrecache()],
});

/**
 * Generates the service worker at build time, embedding a precache manifest of
 * every file in the build output so the installed PWA works fully offline.
 * (Hand-rolled because @vite-pwa/astro does not yet support Astro 6.)
 * @returns {import('astro').AstroIntegration}
 */
function pwaPrecache() {
  return {
    name: 'pwa-precache',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const all = fs.readdirSync(outDir, { recursive: true, withFileTypes: true });
        const urls = all
          .filter((d) => d.isFile())
          .map((d) => {
            const rel = path
              .relative(outDir, path.join(d.parentPath ?? d.path, d.name))
              .split(path.sep)
              .join('/');
            return '/' + rel;
          })
          .filter((u) => u !== '/sw.js')
          // skip source maps and the like from the precache payload
          .filter((u) => !u.endsWith('.map'))
          .map((u) => (u === '/index.html' ? '/' : u));

        const unique = Array.from(new Set(urls));
        const version = 'v' + Date.now();
        const sw = SW_TEMPLATE.replace('__PRECACHE_URLS__', JSON.stringify(unique)).replace(
          '__VERSION__',
          version,
        );
        fs.writeFileSync(path.join(outDir, 'sw.js'), sw);
        logger.info(`service worker written — precaching ${unique.length} files (${version})`);
      },
    },
  };
}

const SW_TEMPLATE = `// Auto-generated at build time. Do not edit by hand.
const VERSION = '__VERSION__';
const PRECACHE = 'italy-precache-' + VERSION;
const RUNTIME = 'italy-runtime';
const PRECACHE_URLS = __PRECACHE_URLS__;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PRECACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((k) => k !== PRECACHE && k !== RUNTIME).map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // App-shell: serve cached page for navigations when offline.
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        return await fetch(req);
      } catch {
        return (await caches.match('/')) || (await caches.match('/index.html')) || Response.error();
      }
    })());
    return;
  }

  // Same-origin assets: cache-first (they are content-hashed or precached).
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cached = await caches.match(req);
      if (cached) return cached;
      try {
        const res = await fetch(req);
        const cache = await caches.open(RUNTIME);
        cache.put(req, res.clone());
        return res;
      } catch {
        return cached || Response.error();
      }
    })());
    return;
  }

  // Cross-origin (fonts, weather API): stale-while-revalidate.
  event.respondWith((async () => {
    const cached = await caches.match(req);
    const network = fetch(req)
      .then((res) => {
        caches.open(RUNTIME).then((cache) => cache.put(req, res.clone()));
        return res;
      })
      .catch(() => null);
    return cached || (await network) || Response.error();
  })());
});
`;
