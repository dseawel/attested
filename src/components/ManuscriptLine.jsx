// One manuscript's text of a verse, drawn as the scribe wrote it:
// capitals, sacred-name abbreviations with an overline, damaged letters faded,
// and words lost to damage (supplied by editors) in brackets.
//
// Token encoding from the data pipeline:
//   "~"  prefix  word supplied by the editor (not visible in the manuscript)
//   "="  prefix  nomen sacrum (abbreviated sacred name)
//   "^"  after a letter: letter missing;  "%" after a letter: letter damaged
import { useJson } from '../hooks/useData.js';
import { msTip } from '../lib/greekTips.js';

export default function ManuscriptLine({ tokens, hit, missing }) {
  const lex = useJson('ms-words.json').data;
  return (
    <div className="line" lang="grc">
      {tokens.map((t, i) => (
        <span key={i}>
          {i > 0 && ' '}
          <span data-tip={msTip(lex, t)}><Token raw={t} hit={i === hit} /></span>
        </span>
      ))}
      {missing && <span className="hit miss"> (word absent)</span>}
    </div>
  );
}

function Token({ raw, hit }) {
  let t = raw;
  const supplied = t.startsWith('~');
  if (supplied) t = t.slice(1);
  const sacred = t.startsWith('=');
  if (sacred) t = t.slice(1);

  const letters = [];
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c === '^' || c === '%') continue;
    letters.push(t[i + 1] === '^' ? <span key={i} className="mi">{c}</span> : c);
  }
  let node = sacred ? <span className="ns">{letters}</span> : <>{letters}</>;
  if (supplied) node = <span className="sup">[{node}]</span>;
  return hit ? <span className="hit">{node}</span> : node;
}
