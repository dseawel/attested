import { useCallback, useState } from 'react';

// Reading preferences, remembered in this browser (if storage is available).
const KEY = 'attested-prefs';
const DEFAULTS = {
  lang: 'en', // 'en' = read the BSB, 'gr' = read the Greek
  border: 'canon', // book order: 'canon' (as printed) or 'written' (by date)
  pron: 'erasmian', // how Greek words are spelled out to say: 'erasmian' or 'modern'
  interlinear: false, // in Greek mode, show the BSB English under each word
  pwriter: 'lk', // Parallels: the Gospel you are writing (the last in the default order)
  porder: 'mk-mt-lk', // Parallels: the order the Gospels were written (Markan priority by default)
};

function load() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { return DEFAULTS; }
}

export function usePrefs() {
  const [prefs, setPrefs] = useState(load);
  const set = useCallback((patch) => {
    setPrefs((p) => {
      const next = { ...p, ...patch };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
      return next;
    });
  }, []);
  return [prefs, set];
}
