import { GOSPELS, ORDERS, orderById } from '../data/gospels.js';
import PassagePicker from './PassagePicker.jsx';
import { passagesFor } from '../lib/parallels.js';
import { profileUrl } from '../lib/reference.js';
import { WRITERS } from '../data/writers.js';
import HowLink from './HowLink.jsx';
import BsbLink from './BsbLink.jsx';

// The Parallels tool's controls: the order the Gospels were written in, which one you're authoring,
// which passage, and the tool's explainer.
// After you scroll, the dropdowns fold into one line of small text with a chevron to open them again.
export default function ParallelsBar({ route, go, prefs, setPrefs, index, writer, passageId, folded, onUnfold }) {
  const passages = passagesFor(index, writer);
  const toPassage = (p, w = writer) => go({ tool: 'parallels', passage: p.n, writer: w });
  // Switch who's writing, staying on this passage if that Gospel has it.
  const toWriter = (w) => {
    setPrefs({ pwriter: w });
    const cur = (index?.passages ?? []).find((p) => p.n === passageId);
    go({ tool: 'parallels', passage: cur?.refs[w] ? passageId : null, writer: w });
  };

  // A new order puts you at the desk of whoever wrote last in it.
  const toOrder = (id) => {
    const o = orderById(id);
    setPrefs({ porder: o.id });
    toWriter(o.order[o.order.length - 1]);
  };
  const cur = (index?.passages ?? []).find((p) => p.n === passageId);
  if (folded) {
    return (
      <>
        <div className="bar-fold">
          {/* Real menus dressed as text: a click opens them directly, in every browser. */}
          <label className="bf-sel"><span className="bf-k">Order</span>
            <select value={prefs.porder} onChange={(e) => toOrder(e.target.value)}>
              {ORDERS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </label>
          <label className="bf-sel"><span className="bf-k">Authoring</span>
            <select value={writer} onChange={(e) => toWriter(e.target.value)}>
              {Object.values(GOSPELS).map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </label>
          {cur && <button type="button" onClick={() => onUnfold('passage-picker')} aria-label="Choose another passage"><span className="bf-k">Passage</span> {cur.refs[writer]} · {cur.title}</button>}
        </div>
        <HowLink section="parallels" on={route.about} />
        {WRITERS[writer] && <a className={`profile-link${route.profile ? ' on' : ''}`} href={profileUrl(writer)} title={`What the author(s) of the Gospel of ${GOSPELS[writer].name} kept, cut and changed`}>Author’s choices</a>}
        <BsbLink className="bar-bsb" />
      </>
    );
  }

  return (
    <>
      <nav className="nav labelled" aria-label="Choose a parallel passage">
        <label className="fld">
          <span>Order of authorship</span>
          <select id="par-order" value={prefs.porder} onChange={(e) => toOrder(e.target.value)}>
            {ORDERS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </label>
        <label className="fld">
          <span>Authoring</span>
          <select id="par-writer" value={writer} onChange={(e) => toWriter(e.target.value)}>
            {Object.values(GOSPELS).map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
        </label>
        <div className="fld grow">
          <label htmlFor="passage-picker">Passage</label>
          <PassagePicker inputId="passage-picker" passages={passages} writer={writer} value={passageId} onPick={(p) => toPassage(p)} />
        </div>
      </nav>
      <HowLink section="parallels" on={route.about} />
      {/* The writer's profile: what they kept, left out, added and reworded. */}
      {WRITERS[writer] && (
        <a className={`profile-link${route.profile ? ' on' : ''}`} href={profileUrl(writer)} title={`What the author(s) of the Gospel of ${GOSPELS[writer].name} kept, cut and changed`}>Author’s choices</a>
      )}
      <BsbLink className="bar-bsb" />
    </>
  );
}
