import { useCallback, useState } from 'react';

export function useLastVisitedHubItem<T extends string>(
  storageKey: string,
  allowedValues: readonly T[]
): readonly [T | null, (value: T) => void] {
  const [lastVisited, setLastVisited] = useState<T | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = window.sessionStorage.getItem(storageKey);
      return allowedValues.find((value) => value === saved) ?? null;
    } catch {
      return null;
    }
  });

  const remember = useCallback(
    (value: T) => {
      setLastVisited(value);
      if (typeof window === 'undefined') return;
      try {
        window.sessionStorage.setItem(storageKey, value);
      } catch {
        // The indicator is optional when session storage is unavailable.
      }
    },
    [storageKey]
  );

  return [lastVisited, remember];
}
