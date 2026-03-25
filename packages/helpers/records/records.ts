export const from = <T extends { id: string }>(
  array: T[],
): Record<T["id"], T> => {
  const result = {} as Record<string, T>;

  for (const item of array) {
    result[item.id] = item;
  }

  return result;
};

export const keys = <T extends string>(record: Record<T, any>): T[] => {
  return Object.keys(record) as T[];
};

export const values = <T>(record: Record<any, T>): T[] => {
  return Object.values(record);
};

export const toKV = <K extends string, V extends { id: string }, R>(
  record: Record<K, V>,
  fn: (item: V) => R,
): Record<K, R> => {
  const result = {} as Record<K, R>;

  for (const item of Object.entries(record)) {
    const [key, value] = item;
    result[key as K] = fn(value as V);
  }

  return result;
};
