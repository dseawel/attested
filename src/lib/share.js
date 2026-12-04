// Sharing: the phone's own share sheet where there is one, otherwise copy the link.
// Links always point at attested.study (real paths), so they work anywhere once the site is live.
import { SITE } from '../config.js';
import { refToPath } from './reference.js';

export const shareUrl = (ref, params) => {
  const q = params ? `?${new URLSearchParams(params)}` : '';
  return `${SITE}${refToPath(ref).replace(/#.*/, '')}${q}`;
};

// A short quote for the shared message, cut at a word boundary.
export function quote(text, max = 140) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  return `${t.slice(0, t.lastIndexOf(' ', max))}…`;
}

const toasts = new Set();
export const onToast = (fn) => { toasts.add(fn); return () => toasts.delete(fn); };
const toast = (msg) => toasts.forEach((fn) => fn(msg));

export async function share({ title, text, url }) {
  const touch = matchMedia('(pointer: coarse)').matches;
  if (touch && navigator.share) {
    try { await navigator.share({ title, text, url }); return; } catch (e) { if (e?.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(text ? `${text}\n${url}` : url);
    toast('Link copied');
  } catch {
    prompt('Copy this link:', url); // last resort, e.g. clipboard blocked in a preview frame
  }
}

// Plain text of a verse in the BSB.
export const verseText = (v) => (v.chunks ?? []).map((c) => `${c.pre ?? ''}${c.t}${c.p ?? ''}`).join(' ');
