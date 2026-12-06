import { useJson } from '../hooks/useData.js';
import { bookBySlug } from '../data/books.js';
import { ORDERS } from '../data/gospels.js';
import { refToUrl, gpQUrl } from '../lib/reference.js';
import BookLink from './BookLink.jsx';

// "Which Gospel came first?": the orders the Gospel Parallels selector offers, grouped by which Gospel
// they put first, with the arguments for each and the replies, as their proponents and critics make them.

const gp = (n, writer) => refToUrl({ tool: 'parallels', passage: n, writer });
function verse(slug, c, f, t) {
  const b = bookBySlug(slug);
  return <a href={refToUrl({ tool: 'text', book: b, chapter: c, from: f, to: t ?? f })}>{b.name} {c}:{f}{t && t > f ? `–${t}` : ''}</a>;
}

export default function Priority({ current, onTry, heading = true }) {
  const { data } = useJson('sources.json');
  const imm = data?.immediately;
  const per = (g) => (1000 * imm[g].n / imm[g].words).toFixed(1);
  const Try = ({ id }) => {
    const o = ORDERS.find((x) => x.id === id);
    return current === id
      ? <p className="pr-try on">This is the order you’re using now</p>
      : <button type="button" className="pr-try" aria-label={`Try this order: ${o.label}, in Gospel Parallels`} onClick={() => onTry(id)}>Try this order →</button>;
  };
  return (
    <>
      {heading && <h2 id="first-h">Which Gospel came first?</h2>}
      <p className="books-sub">
        The order you choose in Gospel Parallels decides who copied whom. Scholars have argued for most of the orders
        on offer. Most today put Mark first, but the case for each rests on evidence you can look at here. Below are
        the main arguments for each order and the replies from the other side.
      </p>
      {imm && (
        <div className="qs-stats">
          <div><b>{imm.mk.words.toLocaleString()}</b><span>Greek words in Mark, the shortest by far</span></div>
          <div><b>{imm.mt.words.toLocaleString()}</b><span>in Matthew</span></div>
          <div><b>{imm.lk.words.toLocaleString()}</b><span>in Luke</span></div>
          <div><b>{imm.mk.n} · {imm.mt.n} · {imm.lk.n}</b><span>times each says “immediately” (Mark · Matthew · Luke)</span></div>
        </div>
      )}

      <h2 className="cn-h3">Mark first</h2>
      <p className="books-sub">
        The majority view since the 1800s (Karl Lachmann, Christian Weisse, Heinrich Holtzmann, and in English B. H.
        Streeter). Matthew and Luke each used Mark.
      </p>
      <div className="au-cards">
        <article className="au-card qs-arg">
          <h3>The shortest Gospel is inside the other two</h3>
          Nearly all of Mark’s stories appear in Matthew, and most in Luke. If Mark wrote last, he left out the birth of
          Jesus, the Sermon on the Mount, the Lord’s Prayer and, in the earliest manuscripts, any appearance of the risen
          Jesus, while keeping details like the cushion in the boat ({verse('mark', 4, 38)}). Supporters find it easier to
          picture two later writers expanding Mark than one writer cutting so much.
        </article>
        <article className="au-card qs-arg">
          <h3>Rough Greek gets smoothed</h3>
          Mark’s Greek is plainer and repetitive.{imm && <> He says “immediately” {imm.mk.n} times, about {per('mk')} times
          per thousand words; Matthew {per('mt')}, Luke {per('lk')}.</>} He keeps Aramaic words, “Talitha koum”
          ({verse('mark', 5, 41)}) and “Ephphatha” ({verse('mark', 7, 34)}), that the parallel stories in Matthew and Luke
          don’t have. Editors tend to polish, not roughen.
        </article>
        <article className="au-card qs-arg">
          <h3>Hard sayings get softened</h3>
          In Mark, Jesus “could not perform any miracles” at Nazareth ({verse('mark', 6, 5)}); in Matthew he “did not do
          many miracles there, because of their unbelief” ({verse('matthew', 13, 58)}, <a href={gp('108', 'mt')}>compare</a>).
          Mark’s “Why do you call Me good?” ({verse('mark', 10, 18)}) becomes “Why do you ask Me about what is good?” in
          Matthew ({verse('matthew', 19, 17)}, <a href={gp('189', 'mt')}>compare</a>). The disciples’ “Teacher, don’t You
          care that we are perishing?” ({verse('mark', 4, 38)}) becomes “Lord, save us!” ({verse('matthew', 8, 25)},{' '}
          <a href={gp('50', 'mt')}>compare</a>). A later writer softening Mark is easier to explain than Mark making Jesus
          and the disciples look worse.
        </article>
        <article className="au-card qs-arg">
          <h3>Matthew and Luke agree on order only with Mark</h3>
          Where Mark has a story, Matthew and Luke mostly tell it at the same point. Where Mark is silent, they go their
          own ways: their birth stories, sermons and resurrection accounts differ in order and content.
          <p className="qs-reply"><b>The other side:</b> B. C. Butler (1951) called leaning on this the “Lachmann fallacy”:
            the same pattern fits Mark in the middle of any arrangement, including Mark written last.</p>
        </article>
      </div>
      <div className="pr-orders">
        <div className="pr-order">
          <b>Mark → Matthew → Luke</b>
          <span>The Farrer theory: Luke used Mark and Matthew, so no lost source Q is needed. Argued by Austin Farrer,
            Michael Goulder and Mark Goodacre. The usual alternative keeps Mark first but has Matthew and Luke work
            separately from Mark and Q (<a href={gpQUrl()}>What about Q?</a>).</span>
          <Try id="mk-mt-lk" />
        </div>
        <div className="pr-order">
          <b>Mark → Luke → Matthew</b>
          <span>Matthew used Mark and Luke. First proposed by Christian Wilke (1838), revived by Ronald Huggins (1992)
            and Alan Garrow, who argues that Matthew gathered Luke’s scattered sayings into his great speeches.</span>
          <Try id="mk-lk-mt" />
        </div>
      </div>

      <h2 className="cn-h3">Matthew first</h2>
      <div className="au-cards">
        <article className="au-card qs-arg">
          <h3>Matthew → Mark → Luke: the church’s order</h3>
          The order of every Bible, and the earliest testimony. Papias (about 125, quoted by Eusebius) says Matthew
          arranged the sayings “in the Hebrew language.” Irenaeus (about 180) lists Matthew first. Augustine (about 400)
          called Mark Matthew’s follower and abbreviator. John Wenham defended this order in 1991.
          <p className="qs-reply"><b>The other side:</b> Papias describes a Hebrew or Aramaic work, but our Matthew was
            written in Greek and shares long stretches of Mark’s Greek word for word. And an abbreviator who cuts the
            Sermon on the Mount but adds vivid details is hard to picture.</p>
          <Try id="mt-mk-lk" />
        </article>
        <article className="au-card qs-arg">
          <h3>Matthew → Luke → Mark: Mark combined them</h3>
          Johann Griesbach (1789) argued that Mark wrote last, weaving Matthew and Luke together; William Farmer revived
          the view in 1964. Clement of Alexandria (about 200, via Eusebius) said the Gospels with genealogies were written
          first. Mark’s double phrases look like a merger: “That evening, after sunset” ({verse('mark', 1, 32)}), where
          Matthew has “When evening came” and Luke “At sunset” (<a href={gp('14', 'mk')}>compare</a>). And no Q is needed.
          <p className="qs-reply"><b>The other side:</b> the same phrases fit Matthew and Luke each keeping half of Mark’s.
            And a Mark who combined two Gospels yet dropped the Lord’s Prayer, the Beatitudes and the resurrection
            appearances is hard to explain.</p>
          <Try id="mt-lk-mk" />
        </article>
      </div>

      <h2 className="cn-h3">Luke first</h2>
      <div className="au-cards">
        <article className="au-card qs-arg">
          <h3>Luke → Mark → Matthew: the Lindsey hypothesis</h3>
          Robert Lindsey, a Baptist pastor translating Mark into Hebrew in Jerusalem in the 1960s, found Luke’s Greek
          turned back into Hebrew more easily than Mark’s. He concluded that Luke came first, Mark used Luke, and Matthew
          used Mark, with all three also drawing on earlier sources. The Jerusalem School of Synoptic Research, with
          David Flusser, continued the work.
          <p className="qs-reply"><b>The other side:</b> few scholars outside that school accept it. Luke’s Hebrew-like
            phrasing can come from his imitation of the Greek Old Testament, the Septuagint, rather than from an early
            Hebrew source.</p>
          <Try id="lk-mk-mt" />
        </article>
        <article className="au-card qs-arg">
          <h3>Luke → Matthew → Mark</h3>
          No well-known scholar argues for this order. It’s in the selector so you can test it against the others.
          <Try id="lk-mt-mk" />
        </article>
      </div>

      <p className="au-src">
        A way into the whole debate: Mark Goodacre, <BookLink id="synoptic-maze">The Synoptic Problem: A Way Through the
        Maze</BookLink> (2001), which treats
        each view fairly before arguing for his own. Word counts and “immediately” (εὐθύς, εὐθέως) are counted in the
        Greek text this app uses.
      </p>
    </>
  );
}
