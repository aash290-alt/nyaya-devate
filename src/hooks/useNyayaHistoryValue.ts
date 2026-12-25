import { useCallback, useEffect, useState } from 'react';
import {
  pushNyayaNavigationState,
  readNyayaNavigationState,
  replaceNyayaNavigationState
} from '../navigationHistory';

function readValue<T extends string>(
  value: unknown,
  allowedValues: readonly T[] | null,
  fallbackValue: T | null
): T | null {
  if (typeof value !== 'string') return fallbackValue;
  if (allowedValues === null) return value as T;
  return allowedValues.find((allowed) => allowed === value) ?? fallbackValue;
}

export function useNyayaHistoryValue<T extends string>(
  key: string,
  allowedValues: readonly T[] | null,
  fallbackValue: T | null = null
): readonly [
  T | null,
  (value: T | null, options?: { replace?: boolean }) => void,
  () => void
] {
  const [value, setValue] = useState<T | null>(() =>
    readValue(readNyayaNavigationState()?.[key], allowedValues, fallbackValue)
  );

  const navigate = useCallback(
    (nextValue: T | null, options?: { replace?: boolean }) => {
      if (options?.replace) {
        replaceNyayaNavigationState({ [key]: nextValue });
        setValue(nextValue);
        return;
      }
      const current = readNyayaNavigationState();
      if (current?.[key] === nextValue) {
        setValue(nextValue);
        return;
      }
      pushNyayaNavigationState({ [key]: nextValue });
      setValue(nextValue);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [key]
  );

  const back = useCallback(() => {
    const current = readNyayaNavigationState();
    if (current && current.navIndex > 0) {
      window.history.back();
      return;
    }
    replaceNyayaNavigationState({ [key]: fallbackValue });
    setValue(fallbackValue);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [key]);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      setValue(readValue(readNyayaNavigationState(event.state)?.[key], allowedValues, fallbackValue));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [allowedValues, fallbackValue, key]);

  return [value, navigate, back] as const;
}
