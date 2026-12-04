import Logo from './Logo.jsx';
import { refToUrl } from '../lib/reference.js';
import { lastPlace } from '../hooks/useHashRoute.js';

// On phones the top bar scrolls away, so the pinned header carries the Α mark instead.
export default function HeadMark() {
  return (
    <a className="head-mark" href={refToUrl({ ...lastPlace('text'), from: null, to: null })} aria-label="Attested, home">
      <Logo variant="mark" height={22} />
    </a>
  );
}
