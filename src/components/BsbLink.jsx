import { aboutUrl } from '../lib/reference.js';

// The translation's name, linking to why Attested uses it. On wider screens it sits at the right
// of the tool bar (where "How it works" was); on phones it stays in the reading header.
// Hovering (or focusing) it shows a short explainer.
export default function BsbLink({ className = '' }) {
  return (
    <span className={`bsb-wrap ${className}`}>
      <a className="pill bsb" href={aboutUrl('bsb')} aria-label="About the Berean Standard Bible" aria-describedby="bsb-tip">
        BSB<span className="q-sm" aria-hidden="true">?</span>
      </a>
      <span className="bsb-tip" role="tooltip" id="bsb-tip">
        <b>Berean Standard Bible.</b> A modern English translation made straight from the Greek and
        released into the public domain. Attested uses it because every English phrase is tied to the
        Greek words behind it. Click to read more.
      </span>
    </span>
  );
}
