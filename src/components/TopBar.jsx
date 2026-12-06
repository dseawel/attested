import HowLink from './HowLink.jsx';
import { useEffect, useRef } from 'react';
import { useSteadyHeader } from '../hooks/useScrolledPast.js';
import Logo from './Logo.jsx';
import { lastPlace } from '../hooks/useHashRoute.js';
import { refToUrl } from '../lib/reference.js';

const TOOLS = [
  { id: 'text', label: 'New Testament', short: 'NT' },
  { id: 'parallels', label: 'Gospel Parallels', short: 'Parallels' },
  { id: 'study', label: 'Origins' },
];

// Global bar: the brand on the left, pill tool tabs on the right, over a full-width
// line in the current tool's color. Each tool's own controls live in the row below.
export default function TopBar({ route, compact = false, children }) {
  const tool = route.tool ?? 'text';
  const ref = useRef(null);
  useSteadyHeader(ref, compact); // folding the bar mustn't pull the page up
  // Publish the bar's height (0 when it isn't sticky) so pinned headers can sit just below it.
  useEffect(() => {
    const el = ref.current;
    const set = () => {
      const sticky = getComputedStyle(el).position === 'sticky';
      // Rounded down, so pinned headers tuck a hair under the bar instead of leaving a sliver of page showing.
      document.documentElement.style.setProperty('--top', `${sticky ? Math.floor(el.getBoundingClientRect().height) : 0}px`);
    };
    const ro = new ResizeObserver(set);
    ro.observe(el);
    addEventListener('resize', set);
    return () => { ro.disconnect(); removeEventListener('resize', set); };
  }, []);
  // The current tool's color is available page-wide as --tool.
  useEffect(() => { document.documentElement.dataset.tool = tool; }, [tool]);
  const href = (id) => (id === 'text'
    ? refToUrl({ ...lastPlace('text'), from: null, to: null })
    : id === 'study' ? refToUrl({ tool: 'study', section: null })
    : refToUrl(lastPlace('parallels')));
  return (
    <header className={`topbar${compact ? ' folded' : ''}`} data-tool={tool} ref={ref}>
      {/* For keyboard users: jump past the header to the page's main content. */}
      <a className="skip-link" href="#main" onClick={(e) => {
        const m = document.querySelector('main');
        if (!m) return;
        e.preventDefault();
        m.setAttribute('tabindex', '-1');
        m.focus();
      }}>Skip to content</a>
      <div className="toprow">
        <div className="topbar-in">
          <a className="brand" href={href('text')} aria-label="Attested, home">
            <Logo className="logo-full" />
            <Logo className="logo-mark" variant="mark" height={26} />
          </a>
          <nav className="tabs" aria-label="Tools">
            {TOOLS.map((t) => (
              <a key={t.id} href={href(t.id)} data-tool={t.id} aria-current={tool === t.id ? 'page' : undefined}>
                {t.short ? <><span className="tab-long">{t.label}</span><span className="tab-short">{t.short}</span></> : t.label}
              </a>
            ))}
          </nav>
          {/* Phones: "How it works" sits up here, leaving the row below to the tool's own controls. */}
          <HowLink className="top-how" on={route.about} section={tool === 'parallels' ? 'parallels' : tool === 'study' ? 'study' : undefined} />
        </div>
      </div>
      <div className="subbar">
        <div className="subbar-in">{children}</div>
      </div>
    </header>
  );
}
