// Manuscript profiles: a picture of each manuscript, where Wikimedia Commons has a free one.
// For each witness with a Wikipedia article (Papyrus 52, Codex Sinaiticus, …), takes the article's lead image,
// keeps it only if Commons marks it public domain or CC BY / CC BY-SA, and saves a 640px copy to
// public/ms-img/<id>.<ext> with its credit in public/data/ms-images.json.
// Needs the network: node scripts/ms-images.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const UA = 'AttestedImages/1.0 (https://attested.study; dan.seawel@outlook.com)';
const root = new URL('../public/', import.meta.url);
const { witnesses } = JSON.parse(readFileSync(new URL('data/witnesses.json', root)));
mkdirSync(new URL('ms-img/', root), { recursive: true });

// The Wikipedia article for a witness, by the same rule as the evidence panel's names.
const article = (w) => {
  const n = w.name.replace(/\s*\(.*\)$/, '').trim();
  if (/^(Papyrus|Uncial) \S+$/.test(n) || n.startsWith('Codex ')) return n;
  return null;
};
const get = async (params) => {
  const u = `https://en.wikipedia.org/w/api.php?${new URLSearchParams({ format: 'json', formatversion: '2', redirects: '1', ...params })}`;
  const r = await fetch(u, { headers: { 'User-Agent': UA } });
  return r.json();
};
const commons = async (params) => {
  const u = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({ format: 'json', formatversion: '2', ...params })}`;
  const r = await fetch(u, { headers: { 'User-Agent': UA } });
  return r.json();
};
const strip = (html) => String(html ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const FREE = /^(public domain|pd\b|pd-|cc0|cc by(-sa)? [\d.]+)/i;

const want = witnesses.map((w) => ({ w, title: article(w) })).filter((x) => x.title);
const out = {};
for (let i = 0; i < want.length; i += 40) {
  const batch = want.slice(i, i + 40);
  const pages = await get({ action: 'query', prop: 'pageimages', piprop: 'name', titles: batch.map((x) => x.title).join('|') });
  // Map each asked title (through any redirect) to its lead image.
  const redirect = Object.fromEntries((pages.query?.redirects ?? []).map((r) => [r.from, r.to]));
  const norm = Object.fromEntries((pages.query?.normalized ?? []).map((r) => [r.from, r.to]));
  const image = Object.fromEntries((pages.query?.pages ?? []).filter((p) => p.pageimage).map((p) => [p.title, p.pageimage]));
  for (const { w, title } of batch) {
    const t = redirect[norm[title] ?? title] ?? norm[title] ?? title;
    const file = image[t];
    if (!file) continue;
    const info = await commons({ action: 'query', prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '640', titles: `File:${file}` });
    const ii = info.query?.pages?.[0]?.imageinfo?.[0];
    if (!ii) { console.log(`${w.id}: ${file} is not on Commons, skipped`); continue; }
    const meta = ii.extmetadata ?? {};
    const license = strip(meta.LicenseShortName?.value);
    if (!FREE.test(license) || /\bNC\b|\bND\b/.test(license)) { console.log(`${w.id}: ${file} is ${license || 'unlicensed'}, skipped`); continue; }
    const img = await fetch(ii.thumburl ?? ii.url, { headers: { 'User-Agent': UA } });
    if (!img.ok) { console.log(`${w.id}: download failed (${img.status})`); continue; }
    const ext = ((ii.thumburl ?? ii.url).match(/\.(jpe?g|png|webp|gif)$/i)?.[1] ?? 'jpg').toLowerCase().replace('jpeg', 'jpg');
    writeFileSync(new URL(`ms-img/${w.id}.${ext}`, root), Buffer.from(await img.arrayBuffer()));
    out[w.id] = {
      src: `ms-img/${w.id}.${ext}`,
      page: ii.descriptionurl,
      license,
      by: /^unknown/i.test(strip(meta.Artist?.value)) ? null : strip(meta.Artist?.value).slice(0, 120) || null,
      caption: strip(meta.ImageDescription?.value).slice(0, 200) || null,
    };
    console.log(`${w.id}: ${file} (${license})`);
    await new Promise((r) => setTimeout(r, 300)); // be gentle with Wikimedia
  }
}
writeFileSync(new URL('data/ms-images.json', root), JSON.stringify(out, null, 1));
console.log(`ms-images.json: ${Object.keys(out).length} pictures`);
