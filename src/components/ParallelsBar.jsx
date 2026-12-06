import { GOSPELS, ORDERS, orderById } from '../data/gospels.js';
import PassagePicker from './PassagePicker.jsx';
import DotSelect from './DotSelect.jsx';
import { passagesFor } from '../lib/parallels.js';
import SourcesMenu from './SourcesMenu.jsx';
import { gpFirstUrl } from '../lib/reference.js';
import HowLink from './HowLink.jsx';
import BsbLink from './BsbLink.jsx';

// The Parallels tool's controls: the order the Gospels were written in, which one you're authoring,
// which passage, and the tool's explainer.
// After you scroll, the dropdowns fold into one line of small text with a chevron to open them again.
const ORDER_OPTS = ORDERS.map((o) => ({ value: o.id, label: o.label }));
const WRITER_OPTS = Object.values(GOSPELS).map((g) => ({ value: g.id, label: g.name }));
const orderFace = (id) => orderById(id).order.flatMap((g, i) => (i ? ['→', [g, GOSPELS[g].name]] : [[g, GOSPELS[g].name]]));
const writerFace = (g) => [[g, GOSPELS[g].name]];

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
            <DotSelect value={prefs.porder} onChange={(e) => toOrder(e.target.value)} options={ORDER_OPTS} face={orderFace} />
          </label>
          <label className="bf-sel"><span className="bf-k">Authoring</span>
            <DotSelect value={writer} onChange={(e) => toWriter(e.target.value)} options={WRITER_OPTS} face={writerFace} />
          </label>
          {cur && <button type="button" onClick={() => onUnfold('passage-picker')} aria-label="Choose another passage"><span className="bf-k">Passage</span> {cur.refs[writer]} · {cur.title}</button>}
        </div>
        <HowLink section="parallels" on={route.about} />
        <SourcesMenu writer={writer} route={route} />
        <BsbLink className="bar-bsb" />
      </>
    );
  }

  return (
    <>
      <nav className="nav labelled" aria-label="Choose a parallel passage">
        <label className="fld">
          <span>Order of authorship · <a className="fld-link" href={gpFirstUrl()}>Which came first?</a></span>
          <DotSelect id="par-order" value={prefs.porder} onChange={(e) => toOrder(e.target.value)} options={ORDER_OPTS} face={orderFace} />
        </label>
        <label className="fld">
          <span>Authoring</span>
          <DotSelect id="par-writer" value={writer} onChange={(e) => toWriter(e.target.value)} options={WRITER_OPTS} face={writerFace} />
        </label>
        <div className="fld grow">
          <label htmlFor="passage-picker">Passage</label>
          <PassagePicker inputId="passage-picker" passages={passages} writer={writer} value={passageId} onPick={(p) => toPassage(p)}
            sources={(() => { const o = orderById(prefs.porder).order; return o.slice(0, o.indexOf(writer)); })()} />
        </div>
      </nav>
      <HowLink section="parallels" on={route.about} />
      {/* Where the material came from: each author's choices, and the Q question. */}
      <SourcesMenu writer={writer} route={route} />
      <BsbLink className="bar-bsb" />
    </>
  );
}
