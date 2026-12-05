import { aboutUrl } from '../lib/reference.js';

// "How it works": a ? icon with the words on wider screens, the icon alone on phones.
export default function HowLink({ section, on, className = '' }) {
  return (
    <a className={`howlink${on ? ' on' : ''}${className ? ` ${className}` : ''}`} href={aboutUrl(section)} aria-label="How it works" title="How it works">
      <span className="q" aria-hidden="true">?</span>
      <span className="how-text">How it works</span>
    </a>
  );
}
