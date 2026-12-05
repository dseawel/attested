import { refToUrl, studyUrl } from '../lib/reference.js';
import { RefLink } from './Authorship.jsx';
import { TRAITS, WHERE, AUDIENCES, JESUS, READINGS } from '../data/apocalypse.js';

const gp = (n) => refToUrl({ tool: 'parallels', passage: n, writer: 'lk' });

// What is an apocalypse? The genre, where it shows up, who it was for, the debate over Jesus,
// and how Revelation has been read.
export default function Apocalypse() {
  return (
    <>
      <h2 id="apocalypse-h">What is an apocalypse?</h2>
      <p className="books-sub">
        Not “the end of the world”. <i>Apokalypsis</i> is Greek for an unveiling, and it is the first word of Revelation{' '}
        <RefLink r={['revelation', 1, 1]} />. Scholars use it for a kind of writing with its own rules, written for people
        under pressure, promising that God would soon set things right.
      </p>

      <h3 className="cn-h3">How to spot one</h3>
      <div className="ap-traits">
        {TRAITS.map((t) => (
          <article key={t.name} className="au-card">
            <h4 className="aw-card-h">{t.name}</h4>
            <p>{t.text} <RefLink r={t.ref} /></p>
          </article>
        ))}
      </div>

      <h3 className="cn-h3">Where it shows up</h3>
      <div className="ap-where">
        <div>
          <h4 className="aw-h4">Outside the New Testament</h4>
          <ul>{WHERE.outside.map((w) => (
            <li key={w.name}><b>{w.name}</b> {w.text} <RefLink r={w.ref} />{w.canon && <a className="aw-ref" href={studyUrl('canon')}>See Canon</a>}</li>
          ))}</ul>
        </div>
        <div>
          <h4 className="aw-h4">In the New Testament</h4>
          <ul>{WHERE.inside.map((w) => (
            <li key={w.name}><b>{w.name}</b> {w.text} <RefLink r={w.ref} /></li>
          ))}</ul>
        </div>
      </div>

      <h3 className="cn-h3">Who it was for</h3>
      <ol className="aw-steps">
        {AUDIENCES.map((a) => (
          <li key={a.when}><b>{a.when}</b><span>{a.text} <RefLink r={a.ref} />{a.gp && <> <a className="aw-ref" href={gp(a.gp)}>Compare in Gospel Parallels</a></>}</span></li>
        ))}
      </ol>

      <h3 className="cn-h3">Was Jesus an apocalyptic prophet?</h3>
      <p className="books-sub">One of the oldest debates about the historical Jesus. Did he expect the world to end soon, or did his followers put that expectation in his mouth?</p>
      <div className="au-sides ap-sides">
        {[['Yes', JESUS.yes], ['No', JESUS.no]].map(([k, side]) => (
          <div key={k} className="au-card">
            <h4 className="aw-card-h">{k}</h4>
            <p className="au-view">{side.who}</p>
            <ul>{side.points.map((p) => <li key={p.text}>{p.text} <RefLink r={p.ref} /></li>)}</ul>
          </div>
        ))}
      </div>

      <h3 className="cn-h3">How Revelation has been read</h3>
      <p className="books-sub">Four main ways, often mixed. Even its most famous detail is uncertain: some early copies give the beast’s number as 616, not 666 (<a href={studyUrl('tours')}>see Variants</a>).</p>
      <div className="aw-grid">
        {READINGS.map((r) => (
          <article key={r.name} className="au-card">
            <h4 className="aw-card-h">{r.name}</h4>
            <p className="au-view">{r.who}</p>
            <p className="ap-p">{r.text} <RefLink r={r.ref} /></p>
          </article>
        ))}
      </div>
      <p className="au-src">A summary of common scholarly positions, drafted for this app. The traits follow John J. Collins’s definition of the genre (1979). Every point that rests on a verse links to it.</p>
    </>
  );
}
