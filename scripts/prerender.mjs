// After `vite build`: write a ready-made HTML page for every chapter, passage and the explainer,
// so search engines and link previews see real titles, descriptions and text without running
// the app. The app then starts as usual and replaces the static text.
//
// Also writes sitemap.xml and robots.txt. Run: node scripts/prerender.mjs (npm run build does).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://attested.study';
const shell = readFileSync(join(dist, 'index.html'), 'utf8');
const index = JSON.parse(readFileSync(join(dist, 'data/parallels/index.json'), 'utf8'));
const GOSPEL = { mt: 'Matthew', mk: 'Mark', lk: 'Luke' };
const SLUG = { mt: 'matthew', mk: 'mark', lk: 'luke' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const chunksText = (chunks) => chunks.map((c) => `${c.pre ?? ''}${c.t}${c.p ?? ''}`).join(' ');

function page({ path, title, description, body, canonical = path, jsonld }) {
  const url = SITE + canonical;
  const head = [
    '<base href="/" />',
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Attested" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : '',
  ].join('\n    ');
  let html = shell
    .replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${head}`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`)
    .replace('<div id="root"></div>', `<div id="root"><div class="static-page">${body}</div></div>`);
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const nav = `<nav><a href="/">Attested</a> · <a href="/mark/1">New Testament</a> · <a href="/gp">Gospel Parallels</a> · <a href="/study">Study</a> · <a href="/how-it-works">How it works</a></nav>`;
const urls = [];

// Text: one page per chapter of every book that has data.
const BOOKS = [
  ['matthew', 'Matthew', 28], ['mark', 'Mark', 16], ['luke', 'Luke', 24], ['john', 'John', 21], ['acts', 'Acts', 28],
  ['romans', 'Romans', 16], ['1-corinthians', '1 Corinthians', 16], ['2-corinthians', '2 Corinthians', 13],
  ['galatians', 'Galatians', 6], ['ephesians', 'Ephesians', 6], ['philippians', 'Philippians', 4], ['colossians', 'Colossians', 4],
  ['1-thessalonians', '1 Thessalonians', 5], ['2-thessalonians', '2 Thessalonians', 3], ['1-timothy', '1 Timothy', 6],
  ['2-timothy', '2 Timothy', 4], ['titus', 'Titus', 3], ['philemon', 'Philemon', 1], ['hebrews', 'Hebrews', 13],
  ['james', 'James', 5], ['1-peter', '1 Peter', 5], ['2-peter', '2 Peter', 3], ['1-john', '1 John', 5], ['2-john', '2 John', 1],
  ['3-john', '3 John', 1], ['jude', 'Jude', 1], ['revelation', 'Revelation', 22],
];
// Each book's full traditional name, for titles and descriptions that match how people search
// ("Gospel of Mark chapter 1"). Neutral on authorship: "Letter to the Ephesians", not "Paul's".
const FULL = {
  matthew: 'Gospel of Matthew', mark: 'Gospel of Mark', luke: 'Gospel of Luke', john: 'Gospel of John',
  acts: 'Acts of the Apostles', romans: 'Letter to the Romans',
  '1-corinthians': 'First Letter to the Corinthians', '2-corinthians': 'Second Letter to the Corinthians',
  galatians: 'Letter to the Galatians', ephesians: 'Letter to the Ephesians', philippians: 'Letter to the Philippians',
  colossians: 'Letter to the Colossians', '1-thessalonians': 'First Letter to the Thessalonians',
  '2-thessalonians': 'Second Letter to the Thessalonians', '1-timothy': 'First Letter to Timothy',
  '2-timothy': 'Second Letter to Timothy', titus: 'Letter to Titus', philemon: 'Letter to Philemon',
  hebrews: 'Letter to the Hebrews', james: 'Letter of James', '1-peter': 'First Letter of Peter',
  '2-peter': 'Second Letter of Peter', '1-john': 'First Letter of John', '2-john': 'Second Letter of John',
  '3-john': 'Third Letter of John', jude: 'Letter of Jude', revelation: 'Book of Revelation',
};
const built = [];
for (const [slug, name, n] of BOOKS) {
  if (!existsSync(join(dist, `data/${slug}-01.json`))) continue;
  built.push([slug, name, n]);
  for (let ch = 1; ch <= n; ch++) {
    const data = JSON.parse(readFileSync(join(dist, `data/${slug}-${String(ch).padStart(2, '0')}.json`), 'utf8'));
    const words = data.verses.flatMap((v) => v.words ?? []).filter(Boolean);
    const doubted = words.filter((w) => w.c != null && w.c < 90).length;
    const lay = data.layout ?? {};
    const ref = n === 1 ? name : `${name} ${ch}`;
    const full = FULL[slug] ?? name;
    let body = `${nav}<h1>${esc(ref)}</h1><p>${n === 1 ? `The ${esc(full)}` : `Chapter ${ch} of the ${esc(full)}`}, in the Berean Standard Bible, with the Greek behind every word and how well the earliest manuscripts support it.</p>`;
    let para = [];
    const flush = () => { if (para.length) body += `<p>${para.join(' ')}</p>`; para = []; };
    for (const v of data.verses) {
      const l = lay[v.v] ?? {};
      if (l.h) { flush(); body += `<h2>${esc(l.h)}</h2>`; } else if (l.p) flush();
      para.push(`<sup>${v.v}</sup> ${esc(chunksText(v.chunks ?? []))}`);
    }
    flush();
    const link = (c) => `<a href="/${slug}/${c}">${esc(name)} ${c}</a>`;
    body += `<p>${[ch > 1 && link(ch - 1), ch < n && link(ch + 1)].filter(Boolean).join(' · ')}</p>`;
    // A book's first page lists every chapter, so search engines (and readers) find them all.
    if (ch === 1 && n > 1) body += `<h2>Chapters of the ${esc(full)}</h2><p>${Array.from({ length: n }, (_, i) => link(i + 1)).join(' · ')}</p>`;
    const heads = Object.values(lay).map((x) => x.h).filter(Boolean);
    page({
      path: `/${slug}/${ch}`,
      title: `${ref} (${full}): the Greek and its manuscript evidence · Attested`,
      description: `Read ${ref} from the ${full} (BSB)${heads.length ? `: ${heads.slice(0, 3).join(', ')}` : ''}. See the Greek behind each word and the earliest manuscripts${doubted ? `; ${doubted} of ${words.length} words differ among them` : ''}.`.slice(0, 300),
      body,
      jsonld: {
        '@context': 'https://schema.org', '@type': 'WebPage', name: `${ref} (${full})`,
        about: { '@type': 'Book', name: `The ${full}`, alternateName: name },
        isPartOf: { '@type': 'WebSite', name: 'Attested', url: SITE },
      },
    });
    urls.push(`/${slug}/${ch}`);
  }
}

// Gospel Parallels: one page per passage (and per Gospel's desk, pointing back to the passage).
for (const p of index.passages) {
  const data = JSON.parse(readFileSync(join(dist, `data/parallels/g-${String(p.g).padStart(2, '0')}.json`), 'utf8'))[p.f];
  const refs = Object.entries(p.refs).map(([g, r]) => `${GOSPEL[g]} ${r}`);
  let body = `${nav}<h1>${esc(p.title)}</h1><p>${esc(refs.join(' · '))}. Compare the Gospels word for word and see what each writer copied.</p>`;
  for (const [g, verses] of Object.entries(data.cols)) {
    body += `<h2>${GOSPEL[g]} ${esc(p.refs[g])}</h2><p>${verses.map((v) => `<sup>${v.c}:${v.v}</sup> ${esc(chunksText(v.chunks ?? []))}`).join(' ')}</p>`;
  }
  const description = `${p.title}: ${refs.join(', ')} side by side. See, word by word in the Greek, what each Gospel writer took from the others.`;
  page({ path: `/gp/${p.n}`, title: `${p.title} (${refs.join(', ')}) · Gospel Parallels · Attested`, description, body });
  for (const g of Object.keys(p.refs)) {
    page({ path: `/gp/${p.n}/${SLUG[g]}`, canonical: `/gp/${p.n}`, title: `${p.title}, as ${GOSPEL[g]} wrote it · Gospel Parallels · Attested`, description, body });
  }
  urls.push(`/gp/${p.n}`);
}

const gpList = index.passages.map((p) => `<li><a href="/gp/${p.n}">${esc(p.title)}</a> (${esc(Object.entries(p.refs).map(([g, r]) => `${GOSPEL[g]} ${r}`).join(', '))})</li>`).join('');
page({
  path: '/gp',
  title: 'Gospel Parallels: how Matthew, Mark and Luke used each other · Attested',
  description: 'Choose a Gospel to write and an order of authorship, and see, word by word in the Greek, what each Gospel writer copied from the others.',
  body: `${nav}<h1>Gospel Parallels</h1><p>Matthew, Mark and Luke share so much wording that one must have copied from another. Pick who wrote first and watch it happen, word by word.</p><ul>${gpList}</ul>`,
});
urls.push('/gp');

page({
  path: '/how-it-works',
  title: 'How Attested works: manuscripts, confidence scores and Gospel Parallels',
  description: 'How Attested checks every word of the Berean Standard Bible against the earliest Greek manuscripts, how its confidence score works, and how Gospel Parallels finds copied words.',
  body: `${nav}<h1>How Attested works</h1>
<h2>Reading the evidence</h2><p>Attested shows, word by word, how confident we can be that the Greek behind an English Bible is what the author wrote, by checking every word against the earliest surviving manuscripts, transcribed by the Center for New Testament Restoration.</p>
<h2>Why the Berean Standard Bible</h2><p>The BSB is a modern, public-domain translation whose English is aligned word by word with the Greek, which is what lets Attested link each English word to the Greek behind it.</p>
<h2>The confidence score</h2><p>Each Greek word gets a score from 0 to 100, weighting each manuscript by its age: the earliest copies count most.</p>
<h2>Gospel Parallels</h2><p>Passage divisions are adapted from Burton H. Throckmorton Jr., Gospel Parallels (5th ed., Thomas Nelson, 1992). The comparison itself is computed from the Greek.</p>`,
});
urls.push('/how-it-works');

page({
  path: '/books',
  title: 'The New Testament, in canon or written order · Attested',
  description: 'Every book of the New Testament, in the order printed in Bibles or in the order they were probably written.',
  body: `${nav}<h1>The New Testament</h1><p>Every book, in canon order or in the order they were probably written: Paul’s letters first, then the Gospels.</p><ul>${built.map(([slug, name]) => `<li><a href="/${slug}/1">${esc(name)}</a>: the ${esc(FULL[slug] ?? name)}</li>`).join('')}</ul>`,
});
urls.push('/books');

// The Study tool: one page, with an address for each section and each side-by-side account.
const { ACCOUNTS } = await import('../src/data/accounts.js');
const STUDY = [
  ['', 'Study the New Testament', 'The books on a timeline, threads through them, guided tours of famous variants, conflicting accounts side by side, and translation choices.'],
  ['/timeline', 'The New Testament on a timeline', 'Every book of the New Testament, in the order printed in Bibles or in the order they were probably written.'],
  ['/threads', 'Threads through the New Testament', 'Follow one question through the books in the order they were written.'],
  ['/tours', 'Guided tours of famous New Testament variants', 'Walk through the places where the earliest manuscripts famously disagree, with the evidence for each.'],
  ['/side-by-side', 'Side by side: conflicting accounts', 'Accounts of the same event, in columns, with no commentary.'],
  ['/authorship', 'Who wrote Paul’s letters? Authorship evidence for the disputed letters', 'What the Greek can measure about Ephesians, Colossians, 2 Thessalonians and the Pastoral Letters, with the case for and against Paul.'],
  ['/canon', 'The New Testament canon: which early lists included which books', 'Marcion, the Muratorian Fragment, Eusebius, Athanasius, the great codices and the Syriac Bible: which books each included, and which books were debated.'],
  ['/choices', 'Translation choices', 'Greek words where translating takes a judgment call that shapes belief or practice.'],
  ...ACCOUNTS.map((a) => [`/side-by-side/${a.id}`, `${a.title}, side by side`, `${a.title}: the accounts in columns, with no commentary.`]),
];
for (const [sub, t, d] of STUDY) {
  page({ path: `/study${sub}`, title: `${t} · Attested`, description: d, body: `${nav}<h1>${esc(t)}</h1><p>${esc(d)}</p>` });
  urls.push(`/study${sub}`);
}

const bookLinks = built.map(([slug, name]) => `<a href="/${slug}/1" title="The ${esc(FULL[slug] ?? name)}">${esc(name)}</a>`).join(' · ');
page({
  path: '/',
  title: 'Attested: the New Testament and the manuscripts behind every word',
  description: 'Read the New Testament in the Berean Standard Bible and see the Greek behind every word, how well the earliest manuscripts support it, and how the Gospel writers copied each other.',
  body: `${nav}<h1>Attested</h1><p>Read the New Testament and see the manuscript evidence beneath every word.</p><p>${bookLinks}</p><p><a href="/gp">Gospel Parallels</a>: how Matthew, Mark and Luke used each other.</p>`,
  canonical: '/',
  jsonld: { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Attested', url: SITE, description: 'The New Testament with the manuscript evidence beneath every word.' },
});

const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...urls].map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`prerendered ${urls.length + 1} pages (+ per-Gospel passage pages), sitemap.xml, robots.txt`);
