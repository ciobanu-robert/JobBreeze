export type SavedMap = Record<string, string>;

export function withSaved(saved: SavedMap, id: string): SavedMap {
  return saved[id]
    ? saved
    : { ...saved, [id]: new Date().toISOString() };
}

export function withoutSaved(saved: SavedMap, id: string): SavedMap {
  if (!saved[id]) {
    return saved;
  }
  const next = { ...saved };
  delete next[id];
  return next;
}
