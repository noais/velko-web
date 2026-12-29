import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => entry.isDirectory() ? files(path.join(dir, entry.name)) : path.join(dir, entry.name)))).flat();
}
const all = await files(root);
const htmlFiles = all.filter((file) => file.endsWith('.html'));
const documents = new Map(await Promise.all(htmlFiles.map(async (file) => [file, await readFile(file, 'utf8')])));
const failures = [];
let references = 0;
const attr = (source, name) => source.match(new RegExp(`(?:^|\\s)${name}=["']([^"']*)["']`))?.[1];
for (const [file, html] of documents) {
  const relative = path.relative(root, file);
  try {
    assert.match(html, /<html[^>]+lang="(?:en|es|pt-PT)"/, 'Document language is required');
    assert.match(html, /<meta name="description" content="[^"]+"/, 'Description is required');
    assert.match(html, /<link rel="canonical" href="https:\/\/velko\.win\//, 'Canonical must point to velko.win');
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, 'Each page needs one h1');
    assert.doesNotMatch(html, /(?:src|href)=["'](?:\/velko\/|https:\/\/davidferreira\.dev\/velko\/)/, 'Old site routes must be migrated');
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(ids.length, new Set(ids).size, 'IDs must be unique');
    for (const match of html.matchAll(/<(?:a|link|img|script|source)\b[^>]*>/g)) {
      const tag = match[0];
      const src = attr(tag, 'src');
      const href = attr(tag, 'href');
      if (tag.startsWith('<img')) assert.ok(/\salt=/.test(tag), 'Images need alt attributes');
      for (const ref of [src, href].filter(Boolean)) {
        if (!ref.startsWith('/') && !ref.startsWith('#')) continue;
        const url = new URL(ref.replaceAll('&amp;', '&'), `https://velko.win/${relative.replace(/index\.html$/, '')}`);
        let target = path.join(root, decodeURIComponent(url.pathname));
        if (url.pathname.endsWith('/')) target = path.join(target, 'index.html');
        if (ref.startsWith('#')) target = file;
        await stat(target);
        references++;
        if (url.hash && target.endsWith('.html')) {
          const targetHtml = documents.get(target) ?? await readFile(target, 'utf8');
          const id = decodeURIComponent(url.hash.slice(1));
          assert.ok(targetHtml.includes(`id="${id}"`) || targetHtml.includes(`name="${id}"`), `Missing anchor ${ref}`);
        }
      }
    }
    for (const script of html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) JSON.parse(script[1]);
  } catch (error) { failures.push(`${relative}: ${error.message}`); }
}

for (const [route, lang] of [['index.html', 'pt-PT'], ['es/index.html', 'es'], ['en/index.html', 'en']]) {
  const html = documents.get(path.join(root, route));
  assert.ok(html, `Missing homepage ${route}`);
  assert.ok(html.includes(`lang="${lang}"`));
  for (const fragment of ['sports', 'how-it-works', 'owners', 'faq', 'get-app']) assert.ok(html.includes(`id="${fragment}"`), `Missing ${fragment}`);
  assert.match(html, /hreflang="pt-PT"/);
  assert.match(html, /hreflang="en"/);
  assert.match(html, /hreflang="es"/);
  assert.match(html, /id6829442646/);
  assert.match(html, /dev\.velko\.android/);
  assert.doesNotMatch(html, /\b(?:Launching in Portugal|ahead of launch|PREPARE_FOR_SUBMISSION)\b/);
}
const terms = documents.get(path.join(root, 'terms/index.html'));
assert.match(terms, /24 December 2026/, 'Keep future terms effective date');
assert.match(terms, /\/terms\/2026-10-17\//, 'Keep archived terms link');
const get = documents.get(path.join(root, 'get/index.html'));
assert.match(get, /noindex/);
assert.match(get, /noredirect/);
const sitemap = await readFile(path.join(root, 'sitemap-0.xml'), 'utf8');
assert.doesNotMatch(sitemap, /<loc>[^<]*\/(?:get|connect\/[^/]+)\/<\/loc>/, 'Utility routes must stay out of sitemap');
assert.ok(await stat(path.join(root, 'assets/download-qr.svg')));
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else console.log(`Verified ${htmlFiles.length} pages, ${references} local references, PT/ES/EN metadata, app destinations, policy versions and sitemap.`);
