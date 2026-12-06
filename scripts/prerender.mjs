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

const nav = `<nav><a href="/">Attested</a> · <a href="/mark/1">New Testament</a> · <a href="/gp">Gospel Parallels</a> · <a href="/origins">Origins</a> · <a href="/how-it-works">How it works</a></nav>`;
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

// Verses of a book as BSB text, for the pages below: [chapter, from, to].
const chapterCache = {};
const chapterOf = (slug, c) => (chapterCache[`${slug}-${c}`] ??= JSON.parse(readFileSync(join(dist, `data/${slug}-${String(c).padStart(2, '0')}.json`), 'utf8')));
const versesText = (slug, [c, f, t], withNums = false) => chapterOf(slug, c).verses.filter((v) => v.v >= f && v.v <= t)
  .map((v) => `${withNums ? `<sup>${c}:${v.v}</sup> ` : ''}${esc(chunksText(v.chunks ?? []))}`).join(' ');
const rangeLabel = ([c, f, t]) => `${c}:${f}${t > f ? `–${t}` : ''}`;
const NAMES = { matthew: 'Matthew', mark: 'Mark', luke: 'Luke', john: 'John', acts: 'Acts' };

// Author's choices: what each Gospel's author(s) did with Mark, with the telling edits in full.
const { WRITERS } = await import('../src/data/writers.js');
const { EDITS } = await import('../src/data/edits.js');
const profiles = JSON.parse(readFileSync(join(dist, 'data/parallels/profiles.json'), 'utf8'));
for (const w of ['mk', 'mt', 'lk']) {
  const name = GOSPEL[w];
  const info = WRITERS[w];
  const edits = EDITS[w] ?? [];
  const pr = profiles[w];
  const title = w === 'mk'
    ? 'Mark, the first Gospel: what Matthew and Luke kept and left out · Author’s choices · Attested'
    : `How the Gospel of ${name} changes Mark: the author’s choices · Attested`;
  const description = w === 'mk'
    ? `The Gospel of Mark as Matthew and Luke used it: the stories neither later Gospel kept, and the words both smoothed away. ${info.lede}`.slice(0, 300)
    : `What the author(s) of ${name} kept, cut and rewrote from Mark, word by word in the Greek: ${edits.slice(0, 3).map((e) => e.title.replace(/[“”]/g, '"')).join('; ')}.`.slice(0, 300);
  let body = `${nav}<h1>Author’s choices: the Gospel of ${name}</h1><p>${esc(info.lede)}</p><ul>${info.points.map((p) => `<li>${esc(p.text)}</li>`).join('')}</ul>`;
  if (edits.length) {
    body += `<h2>Telling edits</h2>`;
    for (const e of edits) {
      body += `<h3>${esc(e.title)}</h3><p><b>Mark ${rangeLabel(e.mk)}:</b> ${versesText('mark', e.mk)}</p><p><b>${name} ${rangeLabel(e.w)}:</b> ${versesText(SLUG[w], e.w)}</p><p>${esc(e.note)}</p>`;
    }
  }
  if (w !== 'mk' && pr) {
    body += `<p>The author(s) of ${name} keep ${Math.round(pr.keepsOfMark * 100)}% of Mark’s wording in the stories they retell, leave out ${pr.leftOut.length} of Mark’s sections and add ${pr.own.length} of their own.</p>`;
    body += `<h2>What they left out of Mark</h2><ul>${pr.leftOut.map((x) => `<li>${esc(x.title)} (Mark ${esc(x.ref)})</li>`).join('')}</ul>`;
    body += `<h2>What they added</h2><ul>${pr.own.map((x) => `<li>${esc(x.title || `${name} ${x.ref}`)} (${name} ${esc(x.ref)})</li>`).join('')}</ul>`;
  } else if (pr) {
    body += `<h2>Only in Mark</h2><ul>${pr.alone.map((x) => `<li>${esc(x.title)} (Mark ${esc(x.ref)})</li>`).join('')}</ul>`;
  }
  page({ path: `/gp/profile/${SLUG[w]}`, title, description, body });
  urls.push(`/gp/profile/${SLUG[w]}`);
}

// The Study tool: one page, with an address for each section and each side-by-side account.
const { ACCOUNTS } = await import('../src/data/accounts.js');
const { THREADS, THEME_ALIASES } = await import('../src/data/threads.js');
const { CONTRADICTIONS } = await import('../src/data/contradictions.js');
const { ADDITIONS } = await import('../src/data/additions.js');
const { PROPHECIES } = await import('../src/data/prophecies.js');
const colRef = (col) => `${NAMES[col.book] ?? col.book} ${col.ranges.map(rangeLabel).join(', ')}`;
const accountDesc = (a) => `${a.title} in ${a.cols.map(colRef).join(', ')}, side by side with no commentary. See what the accounts share and where they differ, word by word in the Greek.`;
const { PROFILES, placesOf, dating, msSlug } = await import('../src/data/manuscripts.js');
const msCatalog = JSON.parse(readFileSync(join(dist, 'data/witnesses.json'), 'utf8')).witnesses.sort((a, z) => a.mid - z.mid || a.lo - z.lo);
const msCov = JSON.parse(readFileSync(join(dist, 'data/ms-coverage.json'), 'utf8')).ms;
const { BOOKS: MS_BOOKS } = await import('../src/data/books.js');
const bookName = (slug) => MS_BOOKS.find((b) => b.slug === slug)?.name ?? slug;
const { JESUS: JESUS_LIST } = await import('../src/data/jesus.js');
const STUDY = [
  ['', 'Origins of the New Testament', 'Who wrote the books, when and where, what they said, and how they reached us: authorship, a timeline, maps, themes, conflicting accounts side by side, apocalyptic writing, the canon, famous variants and translation choices.'],
  ['/timeline', 'The New Testament on a timeline', 'Every book of the New Testament, in the order printed in Bibles or in the order they were probably written.'],
  ['/themes', 'Themes through the New Testament', 'Follow one theme through the books in the order they were written.'],
  ['/maps', 'Maps of the New Testament: where the books were written, and where the copies survived', 'Where Paul’s letters were sent, where the books were written (when we know), and where the earliest manuscripts were found, from Oxyrhynchus to Sinai.'],
  ['/variants', 'Famous New Testament variants', 'Walk through the places where the earliest manuscripts famously disagree, with the evidence for each.'],
  ['/side-by-side', 'Side by side: conflicting accounts', 'Accounts of the same event, in columns, with no commentary.'],
  ['/contradictions', 'Contradictions in the New Testament', 'Places where the accounts can’t all be true as written: how Judas died, who went to the tomb, the day Jesus died and more, each with every side’s verses and the usual harmonization.'],
  ['/prophecy', 'Prophecy fulfilled? Matthew’s prophecies in context', 'Where Matthew says something happened “to fulfill” a prophet, set beside what the Old Testament passage says in its own setting: Isaiah 7:14, Hosea 11:1, Jeremiah 31:15, Zechariah 9:9 and more.'],
  ['/apocalypse', 'What is an apocalypse? Daniel, Revelation and the end-time passages', 'What makes a book an apocalypse, where the genre appears in and around the New Testament, who it was written for, whether Jesus was an apocalyptic prophet, and how Revelation has been read.'],
  ['/jesus', 'What can historians know about Jesus? The evidence, and what is certain, probable, debated or beyond history', 'Not whether Christianity is true, but what the evidence lets a historian say: Paul, the Gospels, Josephus and Tacitus; his baptism and crucifixion; Bethlehem, the Messiah, the empty tomb; and the resurrection, with the scholars on each side.'],
  ['/authorship', 'Who wrote the New Testament? Gospels, Paul’s letters, the other letters and Revelation', 'What each book says about its writer, what early tradition added, and where scholars stand today.'],
  ['/manuscripts', 'Early New Testament manuscripts: dates, what survives, where they are now', 'Every early copy and quotation the evidence in Attested comes from, from Papyrus 52 to Codex Sinaiticus: how each is dated, what survives of it, where it was found and where it is kept.'],
  ['/added-later', 'Added later: passages the earliest manuscripts don’t have', 'The ending of Mark, the woman caught in adultery, the Trinity verse in 1 John and more: the forms each takes in the manuscripts, when it first appears, and what scholars conclude.'],
  ['/canon', 'The New Testament canon: which early lists included which books', 'Marcion, the Muratorian Fragment, Eusebius, Athanasius, the great codices and the Syriac Bible: which books each included, and which books were debated.'],
  ['/choices', 'Translation choices', 'Greek words where translating takes a judgment call that shapes belief or practice.'],
];
for (const [sub, t, d] of STUDY) {
  const list = sub === '/jesus' ? `<ul>${JESUS_LIST.map((x) => `<li><a href="/origins/jesus/${x.id}">${esc(x.title)}</a></li>`).join('')}</ul>`
    : sub === '/manuscripts' ? `<ul>${msCatalog.map((w) => `<li><a href="/origins/manuscripts/${msSlug(w)}">${esc(w.name)}</a>, ${esc(w.date)}</li>`).join('')}</ul>`
    : sub === '/prophecy' ? `<ul>${PROPHECIES.map((x) => `<li><a href="/origins/prophecy/${x.id}">${esc(x.title)}</a></li>`).join('')}</ul>`
    : sub === '/added-later' ? `<ul>${ADDITIONS.map((x) => `<li><a href="/origins/added-later/${x.id}">${esc(x.title)}</a></li>`).join('')}</ul>`
    : sub === '/contradictions' ? `<ul>${CONTRADICTIONS.map((x) => `<li><a href="/origins/contradictions/${x.id}">${esc(x.title)}</a></li>`).join('')}</ul>`
    : sub === '/themes' ? `<ul>${THREADS.map((t) => `<li><a href="/origins/themes/${t.id}">${esc(t.title)}</a></li>`).join('')}</ul>`
    : sub === '/side-by-side' ? `<ul>${ACCOUNTS.map((a) => `<li><a href="/origins/side-by-side/${a.id}">${esc(a.title)}</a> (${esc(a.cols.map(colRef).join(' · '))})</li>`).join('')}</ul>` : '';
  page({ path: `/origins${sub}`, title: `${t} · Attested`, description: d, body: `${nav}<h1>${esc(t)}</h1><p>${esc(d)}</p>${list}` });
  urls.push(`/origins${sub}`);
}
// Each claim about Jesus: its own page.
const { JESUS } = await import('../src/data/jesus.js');
for (const x of JESUS) {
  const body = `${nav}<h1>${esc(x.title)}</h1><p>${esc(x.says)}</p><p>${esc(x.why)}</p><ul>${x.views.map((v) => `<li><b>${esc(v.who)}</b>: ${esc(v.text)}</li>`).join('')}</ul>`;
  page({ path: `/origins/jesus/${x.id}`, title: `${x.title} · Jesus · Attested`, description: `${x.says} ${x.why}`.slice(0, 300), body });
  urls.push(`/origins/jesus/${x.id}`);
}
// Each manuscript: its own page.
for (const w of msCatalog) {
  const p = PROFILES[w.id] ?? {};
  const { found, now } = placesOf(w);
  const n = msCov[w.id]?.n ?? 0;
  const books = Object.keys(msCov[w.id]?.b ?? {}).map(bookName);
  const facts = [`Date: ${w.date}. ${p.date ?? dating(w)}`, `What survives: ${n} verse${n === 1 ? '' : 's'}${books.length ? ` of ${books.join(', ')}` : ''}.`, found && `Found: ${found}`, now && `Kept now: ${now}`].filter(Boolean);
  const body = `${nav}<h1>${esc(w.name)}</h1><p>${esc(w.kind)}</p>${p.about ? `<p>${esc(p.about)}</p>` : ''}<ul>${facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`;
  page({ path: `/origins/manuscripts/${msSlug(w)}`, title: `${w.name} · Manuscripts · Attested`, description: `${w.name}, ${w.date}. ${facts.slice(1).join(' ')}`.slice(0, 300), body });
  urls.push(`/origins/manuscripts/${msSlug(w)}`);
}
// Each prophecy: its own page.
for (const x of PROPHECIES) {
  const body = `${nav}<h1>${esc(x.title)}</h1><p>${esc(x.nt)}</p><h2>${esc(x.ot)}, in context</h2><p>${esc(x.context)}</p>`;
  page({ path: `/origins/prophecy/${x.id}`, title: `${x.title} · Prophecy · Attested`, description: `${x.nt} ${x.ot}.`.slice(0, 300), body });
  urls.push(`/origins/prophecy/${x.id}`);
}
// Each addition: its own page.
for (const x of ADDITIONS) {
  const body = `${nav}<h1>${esc(x.title)}</h1><p>${esc(x.says)}</p><h2>${esc(x.formsLabel)}</h2><ul>${x.forms.map((f) => `<li><b>${esc(f.name)}</b>: ${esc(f.text)}</li>`).join('')}</ul><p>${esc(x.first)}</p>`;
  page({ path: `/origins/added-later/${x.id}`, title: `${x.title} · Added later · Attested`, description: `${x.sub}. ${x.says}`.slice(0, 300), body });
  urls.push(`/origins/added-later/${x.id}`);
}
// Each contradiction: its own page, every side with its verse.
for (const x of CONTRADICTIONS) {
  const body = `${nav}<h1>${esc(x.title)}</h1><p>${esc(x.q)}</p><ul>${x.sides.map((s) => `<li><b>${esc(s.who)}</b>: ${esc(s.text)} (<a href="/${s.ref[0]}/${s.ref[1]}">${esc(s.ref[0])} ${s.ref[1]}:${s.ref[2]}</a>)</li>`).join('')}</ul><p>The usual harmonization: ${esc(x.harm)}</p>`;
  page({ path: `/origins/contradictions/${x.id}`, title: `${x.title} · Contradictions · Attested`, description: `${x.q}: ${x.sides.map((s) => s.who).join(' vs. ')}.`, body });
  urls.push(`/origins/contradictions/${x.id}`);
}
// Each theme: its own page, with the passages in order.
for (const t of THREADS) {
  const body = `${nav}<h1>${esc(t.title)}</h1><p>${esc(t.intro)}</p><ul>${t.stops.map((s) => `<li><a href="/${s.slug}/${s.chapter}">${esc(s.slug)} ${s.chapter}:${s.from}${s.to > s.from ? `–${s.to}` : ''}</a>: ${esc(s.says)}</li>`).join('')}</ul>`;
  page({ path: `/origins/themes/${t.id}`, title: `${t.title} · Themes · Attested`, description: t.intro.slice(0, 300), body });
  urls.push(`/origins/themes/${t.id}`);
  // Old addresses of themes merged into this one open it too (not listed in the sitemap).
  for (const [from, to] of Object.entries(THEME_ALIASES)) if (to === t.id) page({ path: `/origins/themes/${from}`, canonical: `/origins/themes/${t.id}`, title: `${t.title} · Themes · Attested`, description: t.intro.slice(0, 300), body });
}
// "What about Q?" lives in Gospel Parallels (it moved there from Origins, then called Study; /study/q redirects).
{
  const q = ['/q', 'What about Q? The case for and against a lost Gospel source', 'Matthew and Luke share dozens of passages Mark lacks. Was there a lost source called Q, or did Luke copy Matthew? The evidence each side points to, including Mark Goodacre’s case against Q.'];
  page({ path: '/gp/q', title: `${q[1]} · Gospel Parallels · Attested`, description: q[2], body: `${nav}<h1>${esc(q[1])}</h1><p>${esc(q[2])}</p>` });
  urls.push('/gp/q');
}
page({ path: '/gp/first', title: 'Which Gospel came first? Markan priority, Griesbach, Farrer and more · Gospel Parallels · Attested',
  description: 'Mark first, Matthew first or Luke first? The orders of authorship scholars have proposed for the first three Gospels, the evidence each rests on, and the replies.',
  body: `${nav}<h1>Which Gospel came first?</h1><p>Mark first (Markan priority, the Farrer and Wilke views), Matthew first (Augustine’s order and Griesbach’s), and Luke first (Lindsey): the arguments and the replies.</p>` });
urls.push('/gp/first');
// Each account: its columns in full.
for (const a of ACCOUNTS) {
  const refs = a.cols.map(colRef);
  const body = `${nav}<h1>${esc(a.title)}, side by side</h1><p>${esc(refs.join(' · '))}. The accounts in columns, with nothing added.</p>`
    + a.cols.map((col) => `<h2>${esc(colRef(col))}</h2><p>${col.ranges.map((r) => versesText(col.book, r, true)).join(' … ')}</p>`).join('');
  page({ path: `/origins/side-by-side/${a.id}`, title: `${a.title}: ${refs.join(' vs. ')} side by side · Attested`, description: accountDesc(a).slice(0, 300), body });
  urls.push(`/origins/side-by-side/${a.id}`);
}

const bookLinks = built.map(([slug, name]) => `<a href="/${slug}/1" title="The ${esc(FULL[slug] ?? name)}">${esc(name)}</a>`).join(' · ');
page({
  path: '/',
  title: 'Attested: the New Testament and the manuscripts behind every word',
  description: 'Read the New Testament in the Berean Standard Bible and see the Greek behind every word, how well the earliest manuscripts support it, and how the Gospel writers copied each other.',
  body: `${nav}<h1>Attested</h1><p>Read the New Testament and see the manuscript evidence beneath every word.</p><p>${bookLinks}</p><p><a href="/gp">Gospel Parallels</a>: how Matthew, Mark and Luke used each other. What each author changed: <a href="/gp/profile/matthew">Matthew</a> · <a href="/gp/profile/luke">Luke</a> · <a href="/gp/profile/mark">Mark</a>.</p><p><a href="/origins/side-by-side">Conflicting accounts, side by side</a>.</p>`,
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
