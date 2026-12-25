import rawRoutes from './seoRoutes.json';
import type { Lang } from '../i18n/config';
import type { ToolId } from '../tools/ToolsHub';
import type { WizardId } from '../wizards/types';
import type { Phase2ModuleId } from '../phase2/Phase2Hub';

export type SeoTabId =
  | 'home'
  | 'tools'
  | 'wizards'
  | 'kits'
  | 'guides'
  | 'study'
  | 'glossary'
  | 'vault'
  | 'legal';

export interface SeoRouteEntry {
  path: string;
  tab: Exclude<SeoTabId, 'vault'>;
  toolId?: ToolId;
  wizardId?: WizardId;
  kitId?: Phase2ModuleId;
  priority: string;
  changefreq: string;
  titleKn: string;
  titleEn: string;
  descriptionKn: string;
  descriptionEn: string;
  keywords: string;
}

export const SITE_ORIGIN = 'https://nyayadevate.in';
export const SEO_ROUTES: readonly SeoRouteEntry[] = rawRoutes as readonly SeoRouteEntry[];

export function normalizeSeoPath(pathname: string): string {
  const clean = (pathname || '/').split(/[?#]/)[0].trim().toLowerCase();
  if (!clean || clean === '/' || clean === '/index.html') return '/';
  const withoutIndex = clean.replace(/\/index\.html$/, '');
  const withLead = withoutIndex.startsWith('/') ? withoutIndex : `/${withoutIndex}`;
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

export function resolveSeoRouteFromPath(pathname: string): SeoRouteEntry | null {
  const norm = normalizeSeoPath(pathname);
  return SEO_ROUTES.find((r) => r.path === norm) ?? null;
}

export function findCanonicalSeoRoute(state: {
  tab: SeoTabId;
  activeTool: ToolId | null;
  activeWizard: WizardId | null;
  activeKit: Phase2ModuleId | null;
  currentPath?: string;
}): SeoRouteEntry {
  if (state.currentPath) {
    const current = resolveSeoRouteFromPath(state.currentPath);
    if (current && current.tab === state.tab) {
      if (state.tab === 'tools' && current.toolId === state.activeTool) return current;
      if (state.tab === 'wizards' && current.wizardId === state.activeWizard) return current;
      if (state.tab === 'kits' && current.kitId === state.activeKit) return current;
      if (
        state.tab === 'study' &&
        (current.path === '/glossary/' || current.path === '/kannada-courtroom-phrasebook/')
      ) {
        return current;
      }
    }
  }

  if (state.tab === 'tools' && state.activeTool) {
    const match = SEO_ROUTES.find((r) => r.tab === 'tools' && r.toolId === state.activeTool);
    if (match) return match;
  }
  if (state.tab === 'wizards' && state.activeWizard) {
    const match = SEO_ROUTES.find((r) => r.tab === 'wizards' && r.wizardId === state.activeWizard);
    if (match) return match;
  }
  if (state.tab === 'kits' && state.activeKit) {
    const match = SEO_ROUTES.find((r) => r.tab === 'kits' && r.kitId === state.activeKit);
    if (match) return match;
  }

  const byTab = SEO_ROUTES.find(
    (r) => r.tab === state.tab && !r.toolId && !r.wizardId && !r.kitId
  );
  return byTab ?? SEO_ROUTES[0];
}

export function applySeoMetaToDocument(route: SeoRouteEntry, lang: Lang): void {
  if (typeof document === 'undefined') return;
  const title = lang === 'kn' ? route.titleKn : route.titleEn;
  const desc = lang === 'kn' ? route.descriptionKn : route.descriptionEn;
  const canonicalUrl = `${SITE_ORIGIN}${route.path}`;

  document.title = title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', desc);

  const canonEl = document.querySelector('link[rel="canonical"]');
  if (canonEl) canonEl.setAttribute('href', canonicalUrl);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', desc);

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
}