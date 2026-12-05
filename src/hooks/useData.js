import { useEffect, useState } from 'react';

// Data files live in public/data and are fetched on demand.
// A small module-level cache means revisiting a chapter is instant.
const cache = new Map();

export function load(path) {
  if (!cache.has(path)) {
    const p = fetch(`./data/${path}`).then((r) => {
      if (!r.ok) throw new Error(`Couldn't load ${path}`);
      return r.json();
    });
    p.catch(() => cache.delete(path)); // allow a retry after a failure
    cache.set(path, p);
  }
  return cache.get(path);
}

export function useJson(path) {
  // `path` records which file `data` came from: while the next file loads, the previous one's
  // data is kept (so pages don't flash empty), and callers that must not mix them can check it.
  const [state, setState] = useState({ data: null, error: null, loading: !!path, path: null });
  useEffect(() => {
    if (!path) { setState({ data: null, error: null, loading: false, path: null }); return; }
    let live = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    load(path).then(
      (data) => live && setState({ data, error: null, loading: false, path }),
      (error) => live && setState({ data: null, error, loading: false, path }),
    );
    return () => { live = false; };
  }, [path]);
  return state;
}

// The list of manuscripts and editions (shared by every chapter).
export const useCatalog = () => useJson('witnesses.json');

// One chapter's verses, words and collation.
export const useChapter = (bookSlug, chapter) =>
  useJson(bookSlug ? `${bookSlug}-${String(chapter).padStart(2, '0')}.json` : null);

// Warm the cache for neighboring chapters so Next/Previous feel instant.
export const prefetchChapter = (bookSlug, chapter) =>
  load(`${bookSlug}-${String(chapter).padStart(2, '0')}.json`).catch(() => {});

// Parallels: the passage list, and one passage at a time.
export const useParallelIndex = (on = true) => useJson(on ? 'parallels/index.json' : null);
// Passages come 20 to a file (see pipeline/parallels.py); pick ours out of its group.
export function usePassage(meta) {
  const group = useJson(meta ? `parallels/g-${String(meta.g).padStart(2, '0')}.json` : null);
  return { ...group, data: group.data?.[meta?.f] ?? null };
}

// Several files at once (Side by side): { data: [..] | null, error }.
export function useJsonMany(paths) {
  const key = paths.join('|');
  const [state, setState] = useState({ data: null, error: null, key: null });
  useEffect(() => {
    let live = true;
    Promise.all(paths.map(load)).then(
      (data) => live && setState({ data, error: null, key }),
      (error) => live && setState({ data: null, error, key }),
    );
    return () => { live = false; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return state.key === key ? state : { data: null, error: null, key };
}
