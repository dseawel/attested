import { aboutUrl } from '../lib/reference.js';

// On wider screens, "How it works" is a round ? that floats at the bottom left of the window.
export default function FloatHow({ section }) {
  return (
    <aside aria-label="Help">
      <a className="float-how" href={aboutUrl(section)} aria-label="How it works" title="How it works">
        <span aria-hidden="true">?</span>
      </a>
    </aside>
  );
}
