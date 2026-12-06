import { bookBySlug } from '../data/books.js';
import { MS_GROUPS, PROFILES, dating, findMs, groupOfMs, msSlug, placesOf } from '../data/manuscripts.js';
import { useCatalog, useJson } from '../hooks/useData.js';
import { refToUrl, studyUrl } from '../lib/reference.js';
import { shareUrl } from '../lib/share.js';
import ItemHead from './ItemHead.jsx';
import ShareButton from './ShareButton.jsx';
import { WikiLink } from './WordEvidence.jsx';

// Origins › Manuscripts: every witness Attested draws on, and a profile of each: how it's dated, what
// survives, where it was found and where it's kept now.
const fmt = (n) => n.toLocaleString('en-US');
const byDate = (a, z) => a.mid - z.mid || a.lo - z.lo;


export default function Manuscripts({ item }) {
  const { data: catalog } = useCatalog();
  const { data: cov } = useJson('ms-coverage.json');
  const { data: pics } = useJson('ms-images.json');
  const all = catalog ? [...catalog.witnesses].sort(byDate) : [];
  const w = findMs(all, item);
  if (!w) {
    return (
      <>
        <h2 id="manuscripts-h">Manuscripts</h2>
        <p className="books-sub">Every early copy, and every early writer’s quotation, that the evidence in Attested comes from, oldest first. Open one to see how it’s dated, what survives of it, where it was found and where it is now.</p>
        {MS_GROUPS.map((g) => {
          const list = all.filter((x) => groupOfMs(x) === g);
          if (!list.length) return null;
          return (
            <div key={g.id} className="ms-group">
              <h3>{g.label} <small>{list.length}</small></h3>
              <ul className="ms-list">
                {list.map((x) => (
                  <li key={x.id}>
                    <a href={studyUrl('manuscripts', msSlug(x))}>
                      <b>{x.sig}</b>
                      <span className="ms-n">{x.name}</span>
                      <span className="ms-d">{x.date}</span>
                      {cov?.ms[x.id] && <span className="ms-v">{fmt(cov.ms[x.id].n)} verse{cov.ms[x.id].n === 1 ? '' : 's'}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </>
    );
  }
  const i = all.indexOf(w);
  const prev = all[i - 1];
  const next = all[i + 1];
  const p = PROFILES[w.id] ?? {};
  const { found, now } = placesOf(w);
  const c = cov?.ms[w.id];
  const books = c ? Object.entries(c.b) : [];
  const title = `${w.sig} · ${w.name}`;
  return (
    <>
      <ItemHead id="manuscripts-h" label="Manuscripts" listHref={studyUrl('manuscripts')} allLabel="All manuscripts" title={w.name} current={msSlug(w)}
        items={all.map((x) => ({ id: msSlug(x), title: `${x.sig}  ${x.name}`, href: studyUrl('manuscripts', msSlug(x)) }))}
        share={<ShareButton label={`Share: ${w.name}`}
          get={() => ({ title: `${title} · Attested`, text: `${w.name}, ${w.date}: how it’s dated, what survives, and where it is now.`, url: shareUrl({ tool: 'study', section: 'manuscripts', item: msSlug(w) }) })} />} />
      <p className="sbs-back"><a href={studyUrl('manuscripts')}>← All manuscripts</a></p>
      <article className="msp">
        <div className={`msp-top${pics?.[w.id] ? ' has-pic' : ''}`}>
          <div>
            <p className="msp-kind"><b className="msp-sig">{w.sig}</b> {w.kind}{w.cls > 1 && <> · counts half in the scores</>}</p>
            {p.about && <p className="msp-about">{p.about}</p>}
          </div>
          {pics?.[w.id] && <Picture w={w} pic={pics[w.id]} />}
        </div>
        <dl className="msp-facts">
          <dt>Date</dt>
          <dd><b>{w.date}</b><p>{p.date ?? dating(w)}</p></dd>
          <dt>What survives</dt>
          <dd>
            {c ? <b>{fmt(c.n)} verse{c.n === 1 ? '' : 's'}{books.length > 1 ? ` in ${books.length} books` : ''}</b> : <b>Nothing in Attested’s text yet</b>}
            {books.length > 0 && (
              <ul className="msp-books">
                {books.map(([slug, chs]) => <BookCover key={slug} slug={slug} chs={chs} tot={cov.tot[slug]} />)}
              </ul>
            )}
          </dd>
          {c && <Gaps c={c} w={w} />}
          {c?.corr > 0 && (
            <>
              <dt>Corrections</dt>
              <dd>
                <b>{fmt(c.corr)} change{c.corr === 1 ? '' : 's'} by later hands</b>
                <p className="msp-note">Correctors, sometimes centuries later, changed the first scribe’s words. The evidence panel shows both readings.</p>
                {c.cx?.length > 0 && (
                  <ul className="msp-cx">
                    {c.cx.map(([slug, ch, v, o, n]) => (
                      <li key={`${slug}${ch}${v}`}>
                        <a href={refToUrl({ tool: 'text', book: bookBySlug(slug), chapter: ch, from: v, to: v })}>{bookBySlug(slug).name} {ch}:{v}</a>
                        <span><span lang="grc" className="msp-gk">{o}</span> <span aria-label="changed to">→</span> <span lang="grc" className="msp-gk">{n}</span></span>
                      </li>
                    ))}
                  </ul>
                )}
              </dd>
            </>
          )}
          {found && <><dt>Found</dt><dd>{found}</dd></>}
          {now && <><dt>Kept now</dt><dd>{now}</dd></>}
        </dl>
        <p className="msp-links">
          {w.link && <a href={w.link} target="_blank" rel="noopener">Images and transcription ↗</a>}
          <WikiLink w={w} />
        </p>
      </article>
      <nav className="th-pn" aria-label="Older and newer manuscripts">
        {prev ? <a href={studyUrl('manuscripts', msSlug(prev))} className="prev"><small>Older</small>{prev.sig} · {prev.name}</a> : <span />}
        {next ? <a href={studyUrl('manuscripts', msSlug(next))} className="next"><small>Newer</small>{next.sig} · {next.name}</a> : <span />}
      </nav>
    </>
  );
}

// One book of a manuscript: how many of its verses survive, and where. Many chapters are summed up.
function BookCover({ slug, chs, tot }) {
  const b = bookBySlug(slug);
  const n = chs.reduce((s, x) => s + x.split(':')[1].split(',').reduce((t, r) => { const [a, z] = r.split('-').map(Number); return t + (z ? z - a + 1 : 1); }, 0), 0);
  const href = (x) => { const [ch, rest] = x.split(':'); const [a, z] = rest.split(',')[0].split('-').map(Number); return refToUrl({ tool: 'text', book: b, chapter: +ch, from: a, to: z || a }); };
  const label = (x) => x.replace(/-/g, '–').replace(/,/g, ', ');
  const share = tot ? Math.max(1, Math.floor((n / tot) * 100)) : 0; // 100% only when every verse is there
  return (
    <li>
      <span className="msp-b">{b.name}</span>
      <span className="msp-bar" aria-hidden="true"><i style={{ width: `${share}%` }} /></span>
      <span className="msp-pc">{share}%</span>
      <span className="msp-r">
        {n > 60
          ? <><a href={href(chs[0])}>{fmt(n)} of {fmt(tot)} verses, in {chs.length} chapters</a></>
          : chs.map((x, k) => <span key={x}>{k > 0 && '; '}<a href={href(x)}>{label(x)}</a></span>)}
      </span>
    </li>
  );
}

// A picture of the manuscript from Wikimedia Commons, only where it's free to reuse, with its credit.
function Picture({ w, pic }) {
  return (
    <figure className="msp-fig">
      <a href={pic.page} target="_blank" rel="noopener"><img src={`./${pic.src}`} alt={pic.caption ? `${w.name}: ${pic.caption}` : `A page of ${w.name}`} loading="lazy" /></a>
      <figcaption>
        {pic.note && <>{pic.note} </>}{pic.by ? `${pic.by}, ` : ''}<a href={pic.page} target="_blank" rel="noopener">Wikimedia Commons ↗</a>, {pic.license}
      </figcaption>
    </figure>
  );
}

// What a copy is missing: whole books (the complete Bibles), stretches lost with pages or damage, and verses
// it goes on without (often ones the earliest copies lack, which later copies added).
function Gaps({ c, w }) {
  const lost = (c.gaps ?? []).filter((g) => g[4] === 'lost').sort((a, z) => z[3] - a[3]);
  const never = (c.gaps ?? []).filter((g) => g[4] === 'never').sort((a, z) => (z[3] > 1) - (a[3] > 1)); // whole passages first
  if (!lost.length && !never.length && !c.miss) return null;
  const name = (slug) => bookBySlug(slug).name;
  const span = ([slug, a, z]) => {
    const [ca, va] = a.split(':').map(Number);
    const [cz, vz] = z.split(':');
    const label = a === z ? `${name(slug)} ${a}` : ca === +cz ? `${name(slug)} ${a}–${vz}` : `${name(slug)} ${a}–${z}`;
    return <a key={`${slug}${a}`} href={refToUrl({ tool: 'text', book: bookBySlug(slug), chapter: ca, from: va, to: va })}>{label}</a>;
  };
  const list = (gs, max) => (
    <>
      {gs.slice(0, max).map((g, i) => <span key={i}>{i > 0 && '; '}{span(g)}</span>)}
      {gs.length > max && <> and {gs.length - max} more</>}
    </>
  );
  return (
    <>
      <dt>Missing</dt>
      <dd className="msp-gaps">
        {c.miss && <p><b>Not in it:</b> {c.miss.map(name).join(', ')}{w.id === '03' ? '. It breaks off at Hebrews 9:14; whatever followed is lost.' : '.'}</p>}
        {lost.length > 0 && <p><b>Lost or damaged:</b> {list(lost, 6)}{lost.length > 6 ? ' shorter stretches' : ''}.</p>}
        {never.length > 0 && <p><b>Goes on without:</b> {list(never, 10)}. <span className="msp-note">Most are verses the earliest copies lack and later copies added.</span></p>}
      </dd>
    </>
  );
}
