export interface NyayaNavigationState extends Record<string, unknown> {
  nyayaNav: true;
  navIndex: number;
  tab?: string;
}

export const PRO_PASS_REQUEST_EVENT = 'nyaya:open-pro-pass';

export function requestProPassView(): void {
  window.dispatchEvent(new Event(PRO_PASS_REQUEST_EVENT));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function readNyayaNavigationState(value?: unknown): NyayaNavigationState | null {
  const candidate =
    value === undefined && typeof window !== 'undefined' ? window.history.state : value;
  if (!isRecord(candidate) || candidate.nyayaNav !== true || !Number.isInteger(candidate.navIndex)) return null;
  return candidate as NyayaNavigationState;
}

export function pushNyayaNavigationState(
  patch: Record<string, unknown>,
  url = window.location.href
): NyayaNavigationState {
  const rawState: unknown = window.history.state;
  const base = isRecord(rawState) ? rawState : {};
  const current = readNyayaNavigationState(rawState);
  const next: NyayaNavigationState = {
    ...base,
    ...patch,
    nyayaNav: true,
    navIndex: (current?.navIndex ?? 0) + 1
  };
  window.history.pushState(next, '', url);
  return next;
}

export function replaceNyayaNavigationState(
  patch: Record<string, unknown>,
  url = window.location.href
): NyayaNavigationState {
  const rawState: unknown = window.history.state;
  const base = isRecord(rawState) ? rawState : {};
  const current = readNyayaNavigationState(rawState);
  const next: NyayaNavigationState = {
    ...base,
    ...patch,
    nyayaNav: true,
    navIndex: current?.navIndex ?? 0
  };
  window.history.replaceState(next, '', url);
  return next;
}

export function urlWithPath(path: string): string {
  const url = new URL(window.location.href);
  url.pathname = path;
  return `${url.pathname}${url.search}${url.hash}`;
}
