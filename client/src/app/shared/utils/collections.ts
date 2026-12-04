export function countBy<T, K extends string>(
  items: readonly T[],
  keys: readonly K[],
  keyOf: (item: T) => K,
): Record<K, number> {
  const counts = Object.fromEntries(
    keys.map((key) => [key, 0]),
  ) as Record<K, number>;
  for (const item of items) {
    const key = keyOf(item);
    if (key in counts) {
      counts[key]++;
    }
  }
  return counts;
}

export function matchesQuery(
  query: string,
  ...texts: (string | undefined)[]
): boolean {
  const needle = query.trim().toLowerCase();
  return (
    !needle ||
    texts.some((text) =>
      text?.toLowerCase().includes(needle),
    )
  );
}
