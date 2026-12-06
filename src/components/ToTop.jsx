import { useEffect, useState } from 'react';

// Phones, reading: once you're well down a chapter, a small button at the bottom center goes back to the top.
export default function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(scrollY > innerHeight * 1.5);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <button type="button" className={`to-top${show ? ' show' : ''}`} aria-label="Back to the top" tabIndex={show ? 0 : -1} aria-hidden={!show || undefined}
      onClick={() => { scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}
