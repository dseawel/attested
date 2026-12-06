import { useEffect, useState } from 'react';

// A one-time, unobtrusive suggestion to add Attested to the Home Screen, after someone has really used it.
// iPhone and iPad: no site can install itself there, so it explains Share → Add to Home Screen.
// Android (Chrome): the browser lets a site offer installing, so the card has an Install button.
// Never shown when it's already running from the Home Screen, inside a frame (the Claude preview),
// in an in-app browser that can't add to the Home Screen, or once it has been dismissed.
const KEY = 'attested-install';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { return {}; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage unavailable */ } };

const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent;
const IOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
// Safari and Chrome on iOS both have Add to Home Screen in the Share menu; in-app browsers don't.
const IOS_CAN_ADD = IOS && !/FBAN|FBAV|Instagram|Line\/|Twitter|LinkedInApp|GSA\/|Snapchat|TikTok/.test(ua);
const installed = () => typeof window !== 'undefined'
  && (matchMedia('(display-mode: standalone)').matches || navigator.standalone === true);
const framed = () => { try { return window.self !== window.top; } catch { return true; } };

// Count visits (once per browser session) and chapters opened, to wait for real use.
function noteUse(chapterKey) {
  const s = read();
  if (s.done) return s;
  try {
    if (!sessionStorage.getItem(KEY)) { sessionStorage.setItem(KEY, '1'); s.visits = (s.visits ?? 0) + 1; }
  } catch { /* storage unavailable */ }
  if (chapterKey && chapterKey !== s.last) { s.chapters = (s.chapters ?? 0) + 1; s.last = chapterKey; }
  write(s);
  return s;
}

export default function InstallHint({ chapterKey, quiet }) {
  const [android, setAndroid] = useState(null); // Chrome's install prompt, when it offers one
  const [ready, setReady] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const on = (e) => { e.preventDefault(); setAndroid(e); };
    addEventListener('beforeinstallprompt', on);
    const done = () => { write({ ...read(), done: true }); setGone(true); };
    addEventListener('appinstalled', done);
    return () => { removeEventListener('beforeinstallprompt', on); removeEventListener('appinstalled', done); };
  }, []);

  useEffect(() => {
    if (installed() || framed()) return;
    const s = noteUse(chapterKey);
    if (!s.done && ((s.visits ?? 0) >= 3 || (s.chapters ?? 0) >= 4)) setReady(true);
  }, [chapterKey]);

  const dismiss = () => { write({ ...read(), done: true }); setGone(true); };
  const install = async () => {
    android.prompt();
    try { await android.userChoice; } catch { /* closed */ }
    dismiss();
  };

  if (gone || !ready || quiet || installed() || framed()) return null;
  if (!IOS_CAN_ADD && !android) return null;
  return (
    <aside className="install-hint" role="complementary" aria-label="Add Attested to your Home Screen">
      <img src="./apple-touch-icon.png" alt="" width="40" height="40" />
      <p>
        {android
          ? <>Read Attested like an app: install it on your Home Screen.</>
          : <>Read Attested like an app: tap <b>Share</b> <ShareIcon /> then <b>Add to Home Screen</b>.</>}
      </p>
      {android
        ? <button type="button" className="ih-go" onClick={install}>Install</button>
        : <button type="button" className="ih-go" onClick={dismiss}>Got it</button>}
      <button type="button" className="ih-x" aria-label="No thanks" onClick={dismiss}>×</button>
    </aside>
  );
}

function ShareIcon() {
  return (
    <svg className="ih-share" viewBox="0 0 24 24" width="16" height="16" role="img" aria-label="(the square with an arrow)">
      <path d="M12 3v12M8 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
