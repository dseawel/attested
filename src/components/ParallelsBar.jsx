import { GOSPELS, ORDERS, orderById } from '../data/gospels.js';
import PassagePicker from './PassagePicker.jsx';
import HowLink from './HowLink.jsx';

// The Parallels tool's controls: the order the Gospels were written in, which one you're authoring,
// which passage, and the tool's explainer.
export default function ParallelsBar({ route, go, prefs, setPrefs, index, writer, passageId }) {
  const passages = (index?.passages ?? []).filter((p) => p.refs[writer]);
  const toPassage = (p, w = writer) => go({ tool: 'parallels', passage: p.n, writer: w });
  // Switch who's writing, staying on this passage if that Gospel has it.
  const toWriter = (w) => {
    setPrefs({ pwriter: w });
    const cur = (index?.passages ?? []).find((p) => p.n === passageId);
    go({ tool: 'parallels', passage: cur?.refs[w] ? passageId : null, writer: w });
  };

  return (
    <>
      <nav className="nav labelled" aria-label="Choose a parallel passage">
        <label className="fld">
          <span>Order of authorship</span>
          <select value={prefs.porder} onChange={(e) => {
            // A new order puts you at the desk of whoever wrote last in it.
            const o = orderById(e.target.value);
            setPrefs({ porder: o.id });
            toWriter(o.order[o.order.length - 1]);
          }}>
            {ORDERS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </label>
        <label className="fld">
          <span>Authoring</span>
          <select value={writer} onChange={(e) => toWriter(e.target.value)}>
            {Object.values(GOSPELS).map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
        </label>
        <div className="fld grow">
          <label htmlFor="passage-picker">Passage</label>
          <PassagePicker inputId="passage-picker" passages={passages} writer={writer} value={passageId} onPick={(p) => toPassage(p)} />
        </div>
      </nav>
      <HowLink section="parallels" on={route.about} />
    </>
  );
}
