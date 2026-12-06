import { useState } from 'react';
import { useJson } from '../hooks/useData.js';
import { bookBySlug } from '../data/books.js';
import { refToUrl, profileUrl } from '../lib/reference.js';
import BookLink from './BookLink.jsx';

// Q and other proposed lost sources: the double tradition measured from the Gospel Parallels data,
// the main solutions, and the case for and against Q as each side makes it.

const gp = (n, writer = 'lk') => refToUrl({ tool: 'parallels', passage: n, writer });
const NAMES = { mk: 'Mark', mt: 'Matthew', lk: 'Luke' };
const refs = (r) => ['mk', 'mt', 'lk'].filter((g) => r[g]).map((g) => `${NAMES[g]} ${r[g]}`).join(' · ');

function verse(slug, c, f, t) {
  const b = bookBySlug(slug);
  return <a href={refToUrl({ tool: 'text', book: b, chapter: c, from: f, to: t ?? f })}>{b.name} {c}:{f}{t && t > f ? `–${t}` : ''}</a>;
}

export default function QSource({ heading = true }) {
  const { data, error } = useJson('sources.json');
  return (
    <>
      {heading && <h2 id="q-h">What about Q?</h2>}
      <p className="books-sub">
        Matthew and Luke share dozens of passages that Mark doesn’t have, some of them almost word for word. Where did that
        material come from? Most scholars say a lost source they call Q (from the German <i>Quelle</i>, “source”). Others,
        notably Mark Goodacre, say no such document existed: the author(s) of the Gospel of Luke copied it from Matthew.
        Here is the evidence each side points to, measured in the Greek where it can be.
      </p>
      {error && <p className="failure">Couldn’t load the measurements. Check your connection and reload the page.</p>}
      {data && <Puzzle data={data} />}
      <Solutions />
      <h2 className="cn-h3">The case for Q</h2>
      <p className="books-sub">As its supporters make it, from B. H. Streeter in 1924 to Christopher Tuckett and John Kloppenborg today.</p>
      <div className="au-cards">
        <Arg title="The wording is too close for memory">
          Some double-tradition passages match at over 90%: <a href={gp('34')}>serving two masters</a> and{' '}
          <a href={gp('88')}>the unclean spirit that returns</a>. That points to copying from a written text, not
          independent memories of what Jesus said.
          <Reply>True, but it shows only that someone copied someone. Luke copying Matthew explains it equally well.</Reply>
        </Arg>
        <Arg title="Luke puts the sayings somewhere else">
          Matthew gathers this material into long speeches, above all the Sermon on the Mount. Luke has much of it in other
          settings: a shorter Sermon on the Plain, and the long journey to Jerusalem ({verse('luke', 9, 51)} onward). Rarely
          does it sit at the same point in Mark’s story in both. Supporters ask why Luke would take Matthew’s sermon apart.
          <Reply>Goodacre: Luke prefers shorter speeches and his own arrangement, and promises Theophilus “an orderly account”
            ({verse('luke', 1, 3)}). Rearranging a source is what authors do.</Reply>
        </Arg>
        <Arg title="Luke shows no sign of Matthew’s additions to Mark">
          Where Matthew expands Mark, Luke doesn’t follow: no Peter walking on the water ({verse('matthew', 14, 28, 31)}),
          no “on this rock” ({verse('matthew', 16, 17, 19)}), no dream of Pilate’s wife ({verse('matthew', 27, 19)}). If Luke
          had Matthew open, why ignore all of it?
          <Reply>The minor agreements, below, suggest Luke did sometimes follow Matthew’s changes to Mark. And leaving
            material out is a choice every Gospel writer made.</Reply>
        </Arg>
        <Arg title="Sometimes Luke’s version looks older">
          Luke has “Blessed are you who are poor” ({verse('luke', 6, 20)}) where Matthew has “the poor in spirit”
          ({verse('matthew', 5, 3)}), and a shorter Lord’s Prayer (<a href={gp('146')}>compare them</a>). Elsewhere Matthew’s
          wording looks older. If each sometimes preserves the earlier form, both may be drawing on a third text.
          <Reply>Judging which wording is “earlier” is subjective, and Luke had his own reasons to simplify: he cares about
            the literal poor throughout his Gospel.</Reply>
        </Arg>
        <Arg title="Some sayings come twice">
          “Whoever has will be given more” appears in Matthew and Luke where they follow Mark ({verse('mark', 4, 25)};{' '}
          {verse('matthew', 13, 12)}; {verse('luke', 8, 18)}), and again in the parable of the talents or minas
          ({verse('matthew', 25, 29)}; {verse('luke', 19, 26)}). Two copies suggest two sources.
          <Reply>Matthew repeats it, so Luke, following Matthew, could too. Repeated sayings are common in every Gospel.</Reply>
        </Arg>
      </div>

      <h2 className="cn-h3">What Q might have contained</h2>
      <p className="books-sub">
        Reconstructed from what Matthew and Luke share, Q is mostly sayings: John the Baptist’s preaching, the temptation,
        the Beatitudes and much of the Sermon on the Mount or Plain, the Lord’s Prayer, Jesus on John, woes against the
        Pharisees, the lament over Jerusalem, and warnings about the end. It has only one healing story, the centurion’s
        servant, and no account of Jesus’s death or resurrection.
      </p>
      <p className="books-sub">
        The International Q Project published a word-by-word reconstruction in <BookLink id="critical-q">The Critical
        Edition of Q</BookLink> (2000). Q passages are cited by Luke’s chapter and verse, so “Q 6:20” is the Beatitude
        behind {verse('luke', 6, 20)}. Kloppenborg proposed that Q grew in layers: wisdom sayings first, then sayings of
        judgment. Supporters also point to the Gospel of Thomas, found in Egypt in 1945, as proof that collections of
        sayings without a story really circulated. Goodacre argues that Thomas knew the Synoptic Gospels and so can’t be
        an independent witness.
      </p>
      {data && <DoubleChart data={data} />}

      <h2 className="cn-h3">The case against Q</h2>
      <p className="books-sub">
        Goodacre, building on Austin Farrer (1955) and Michael Goulder, accepts that Mark came first. He disputes only
        the step from there to Q. His points, with this app’s measurements where they apply:
      </p>
      <div className="au-cards">
        <Arg title="Nobody ever saw it">
          No manuscript of Q survives, and no early Christian writer mentions such a book. Every word of it is inferred
          from Matthew and Luke.
          <Reply>Supporters answer that many early texts are lost, and that Matthew and Luke both used Mark until it was
            nearly lost too: Mark was copied far less than they were.</Reply>
        </Arg>
        {data && <MinorAgreements data={data} />}
        {data && <Overlaps data={data} />}
        <Arg title="Editorial fatigue">
          Copyists who change a story often slip back into their source’s details partway through. Goodacre finds this in
          Luke’s parable of the minas: ten servants are given money ({verse('luke', 19, 13)}), but only three report back,
          and the third is called “the other,” as if there were only three all along, as there are in Matthew’s
          version (<a href={gp('228')}>compare them</a>).
          <Reply>Critics argue the same kind of slip can be found in passages no one thinks Luke took from Matthew, so it
            proves less than it seems.</Reply>
        </Arg>
        <Arg title="Q looks like Matthew">
          Reconstructed Q starts with John the Baptist, moves to the temptation and a great sermon, and ends with the final
          judgment: much the shape of Matthew. Goodacre suggests that what scholars call Q is simply what Luke took from
          Matthew, minus what Matthew took from Mark.
        </Arg>
      </div>

      <Solutions after />

      <h2 className="cn-h3">Other proposed lost sources</h2>
      <dl className="qs-others">
        <div><dt>M and L</dt><dd>Streeter’s names for material only Matthew has (the Magi, the guards at the tomb) and only Luke has (the Good Samaritan, the prodigal son). See what each Gospel adds in <a href={profileUrl('mt')}>Matthew’s</a> and <a href={profileUrl('lk')}>Luke’s</a> Author’s choices.</dd></div>
        <div><dt>Proto-Luke</dt><dd>Streeter also proposed an early draft of Luke, made from Q and L, with Mark’s material added later. Few hold it now.</dd></div>
        <div><dt>Ur-Markus</dt><dd>An earlier form of Mark that Matthew and Luke used instead of Mark as we have it, proposed partly to explain the minor agreements.</dd></div>
        <div><dt>A passion narrative before Mark</dt><dd>Many scholars think the story of Jesus’s arrest and death was told as a connected account before Mark wrote, because it reads more continuously than the rest of his Gospel.</dd></div>
        <div><dt>The Signs Source</dt><dd>A proposed collection of miracles behind the Gospel of John, which numbers “the first” and “the second” of Jesus’s signs ({verse('john', 2, 11)}; {verse('john', 4, 54)}) and then stops counting.</dd></div>
      </dl>
      <p className="au-src">
        For both sides: Mark Goodacre, <BookLink id="case-against-q">The Case Against Q</BookLink> and the gentler{' '}
        <BookLink id="synoptic-maze">The Synoptic Problem: A Way Through the Maze</BookLink>, with his{' '}
        <a href="https://markgoodacre.org/Q/index.htm" target="_blank" rel="noopener">companion site ↗</a>; James Robinson,
        Paul Hoffmann and John Kloppenborg, <BookLink id="critical-q">The Critical Edition of Q</BookLink>. The
        measurements come from the Gospel Parallels word matching, so they count exact Greek words and are approximate.
      </p>
    </>
  );
}

function Arg({ title, children }) {
  return (
    <article className="au-card qs-arg">
      <h3>{title}</h3>
      <div>{children}</div>
    </article>
  );
}

function Reply({ children }) {
  return <p className="qs-reply"><b>The other side:</b> {children}</p>;
}

function Puzzle({ data }) {
  const top = [...data.double].sort((a, b) => b.pct - a.pct)[0];
  return (
    <div className="qs-stats">
      <div><b>{data.double.length}</b><span>passages Matthew and Luke share without Mark</span></div>
      <div><b>{data.doubleWords.toLocaleString()}</b><span>Greek words in Luke’s side of them</span></div>
      <div><b>{data.doublePct}%</b><span>word for word with Matthew, overall</span></div>
      <div><b>{top.pct}%</b><span>in the closest: <a href={gp(top.n)}>{top.title.replace(/^Words of Jesus on /, '')}</a></span></div>
    </div>
  );
}

// The double tradition, closest first: how much of Luke's wording matches Matthew's.
function DoubleChart({ data }) {
  const [all, setAll] = useState(false);
  const rows = [...data.double].sort((a, b) => b.pct - a.pct);
  const shown = all ? rows : rows.slice(0, 12);
  return (
    <figure className="qs-chart">
      <figcaption>
        <b>The double tradition, closest first.</b> The share of Luke’s Greek words that match Matthew’s exactly. Each opens
        in Gospel Parallels, where you write Luke with Matthew on your desk.
      </figcaption>
      <ol className="qs-rows">
        {shown.map((d) => (
          <li key={d.n}>
            <a href={gp(d.n)}>
              <span className="qs-name">{d.title}<small>{refs(d.refs)}</small></span>
              <span className="qs-track"><span className="qs-bar" style={{ width: `${d.pct}%` }} /></span>
              <span className="qs-val">{d.pct}%</span>
            </a>
          </li>
        ))}
      </ol>
      <button type="button" className="pill" aria-expanded={all} onClick={() => setAll((a) => !a)}>
        {all ? 'Show the closest 12' : `Show all ${rows.length}`}
      </button>
      <p className="au-foot">The lowest pairs are loose: the passage table sets them side by side for their subject, not their wording.</p>
    </figure>
  );
}

const EXAMPLES = [
  { n: '241', what: 'The mockery', mk: ['mark', 14, 65, '“Prophesy!”'], both: '“Who hit You?”', mt: ['matthew', 26, 68], lk: ['luke', 22, 64] },
  { n: '241', what: 'Peter’s tears', mk: ['mark', 14, 72, '“he broke down and wept”'], both: '“he went outside and wept bitterly”', mt: ['matthew', 26, 75], lk: ['luke', 22, 62] },
  { n: '126', what: 'The boy with a spirit', mk: ['mark', 9, 19, '“O unbelieving generation!”'], both: '“O unbelieving and perverse generation!”', mt: ['matthew', 17, 17], lk: ['luke', 9, 41] },
  { n: '91', what: 'Why parables', mk: ['mark', 4, 11, '“The mystery of the kingdom”'], both: '“The knowledge of the mysteries of the kingdom”', mt: ['matthew', 13, 11], lk: ['luke', 8, 10] },
];

function MinorAgreements({ data }) {
  return (
    <Arg title="The minor agreements">
      In {data.minor.length} passages they took from Mark, Matthew and Luke still agree with each other against Mark, in{' '}
      {data.minorWords} Greek words that Mark doesn’t have. If they used Mark independently, those shared changes are
      coincidences. If Luke knew Matthew, they’re expected.
      <table className="qs-ma">
        <thead><tr><th scope="col">Where</th><th scope="col">Mark</th><th scope="col">Matthew and Luke</th></tr></thead>
        <tbody>
          {EXAMPLES.map((e) => (
            <tr key={e.what}>
              <th scope="row"><a href={gp(e.n)}>{e.what}</a></th>
              <td>{e.mk[3]}<small>{verse(...e.mk.slice(0, 3))}</small></td>
              <td>{e.both}<small>{verse(...e.mt)} · {verse(...e.lk)}</small></td>
            </tr>
          ))}
        </tbody>
      </table>
      <Reply>Most are small improvements to Mark’s rough style that two editors could make on their own. Others may come
        from copyists harmonizing the Gospels: Streeter thought “Who hit You?” crept into Matthew from Luke. A few may
        mean Mark and Q overlapped.</Reply>
    </Arg>
  );
}

function Overlaps({ data }) {
  // The best-known overlaps, where the data has them: the temptation, Beelzebul, the sign of Jonah, the mission, the mustard seed.
  const known = ['8', '149', '87', '139', '164'].map((n) => data.overlap.find((o) => o.n === n)).filter(Boolean);
  const big = known.length >= 3 ? known : [...data.overlap].sort((a, b) => b.agree - a.agree).slice(0, 5);
  const NAME = { 8: 'the temptation', 149: 'the Beelzebul dispute', 87: 'the sign of Jonah', 139: 'the mission instructions', 164: 'the mustard seed' };
  return (
    <Arg title="Q keeps overlapping Mark">
      In {data.overlap.length} passages Mark has a version, yet Matthew and Luke agree more with each other than with Mark:{' '}
      {big.map((o, i) => <span key={o.n}>{i ? ', ' : ''}<a href={gp(o.n)}>{NAME[o.n] ?? o.title}</a></span>)}.
      Q supporters explain these as stories both Mark and Q told. Goodacre’s reply: a source that keeps needing its own
      version of Mark’s stories looks less like a sayings collection and more like Matthew.
    </Arg>
  );
}

// Four ways to connect the first three Gospels, as small diagrams.
const SOLUTIONS = [
  { id: 'two', name: 'Two-Source', who: 'Weisse (1838), Streeter (1924); most scholars today', nodes: { mk: [36, 20], q: [124, 20], mt: [36, 96], lk: [124, 96] }, arrows: [['mk', 'mt'], ['mk', 'lk'], ['q', 'mt'], ['q', 'lk']],
    note: 'Matthew and Luke each used Mark and Q, without knowing each other.' },
  { id: 'farrer', name: 'Farrer', who: 'Farrer (1955), Goulder, Goodacre', nodes: { mk: [80, 20], mt: [30, 96], lk: [130, 96] }, arrows: [['mk', 'mt'], ['mk', 'lk'], ['mt', 'lk']],
    note: 'Mark first; Matthew used Mark; Luke used both. No Q.' },
  { id: 'garrow', name: 'Matthew last', who: 'Huggins, MacEwen, Garrow', nodes: { mk: [80, 20], lk: [30, 96], mt: [130, 96] }, arrows: [['mk', 'lk'], ['mk', 'mt'], ['lk', 'mt']],
    note: 'Mark first; Luke used Mark; Matthew used both. No Q.' },
  { id: 'gries', name: 'Two-Gospel', who: 'Griesbach (1789), Farmer', nodes: { mt: [80, 20], lk: [30, 96], mk: [130, 96] }, arrows: [['mt', 'lk'], ['mt', 'mk'], ['lk', 'mk']],
    note: 'Matthew first, then Luke; Mark combined them. No Q, and not Mark first.' },
];
const LABEL = { mk: 'Mk', mt: 'Mt', lk: 'Lk', q: 'Q' };

function Diagram({ s }) {
  const R = 17;
  return (
    <svg viewBox="0 0 160 118" className="qs-dia" role="img" aria-label={`${s.name}: ${s.note}`}>
      <defs>
        <marker id={`qa-${s.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="currentColor" />
        </marker>
      </defs>
      {s.arrows.map(([a, b]) => {
        const [x1, y1] = s.nodes[a], [x2, y2] = s.nodes[b];
        const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
        return <line key={a + b} x1={x1 + ux * R} y1={y1 + uy * R} x2={x2 - ux * (R + 3)} y2={y2 - uy * (R + 3)} stroke="currentColor" strokeWidth="1.6" markerEnd={`url(#qa-${s.id})`} />;
      })}
      {Object.entries(s.nodes).map(([k, [x, y]]) => (
        <g key={k} className={`qs-node n-${k}`}>
          <circle cx={x} cy={y} r={R} />
          <text x={x} y={y + 5} textAnchor="middle">{LABEL[k]}</text>
        </g>
      ))}
    </svg>
  );
}

function Solutions({ after = false }) {
  if (after) {
    return (
      <>
        <h2 className="cn-h3">Where things stand</h2>
        <p className="books-sub">
          The Two-Source theory, with Q, is still the majority view and the one most textbooks teach. Since Goodacre’s book
          (2002), the Farrer theory has drawn a growing minority, and the idea of Matthew writing last has found new
          defenders. Nearly everyone on both sides agrees that Mark came first. The disagreement is about what Luke had on
          his desk. In <a href={refToUrl({ tool: 'parallels', passage: '6', writer: 'lk' })}>Gospel Parallels</a> you can
          test it yourself: write Luke with only Mark on your desk, then add Matthew, and see how much more of Luke you can
          account for.
        </p>
      </>
    );
  }
  return (
    <>
      <h2 className="cn-h3">Four ways to explain it</h2>
      <div className="qs-sols">
        {SOLUTIONS.map((s) => (
          <figure key={s.id} className="qs-sol">
            <Diagram s={s} />
            <figcaption><b>{s.name}</b><span>{s.note}</span><small>{s.who}</small></figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
