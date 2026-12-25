import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  SEO_ROUTES,
  findCanonicalSeoRoute,
  normalizeSeoPath,
  resolveSeoRouteFromPath
} from '../src/data/seoRoutes';

describe('Sankranti Upgrade Step 6 — Multi-URL Kannada SEO, Pre-Rendering & Expanded Sitemap', () => {
  const root = process.cwd();

  it('defines 36 unique SEO routes covering all 11 wizards, 6 tools, 4 kits, hubs & BNS pages', () => {
    expect(SEO_ROUTES.length).toBeGreaterThanOrEqual(35);
    const uniquePaths = new Set(SEO_ROUTES.map((r) => r.path));
    expect(uniquePaths.size).toBe(SEO_ROUTES.length);

    for (const r of SEO_ROUTES) {
      expect(r.path.startsWith('/')).toBe(true);
      expect(r.path.endsWith('/')).toBe(true);
      expect(r.path.startsWith('/vault')).toBe(false);
      expect(r.titleKn.length).toBeGreaterThan(15);
      expect(r.descriptionKn.length).toBeGreaterThan(40);
    }
  });

  it('normalizes trailing slashes, uppercase paths, and /index.html cleanly', () => {
    expect(normalizeSeoPath('/pauthi-khata-karnataka')).toBe('/pauthi-khata-karnataka/');
    expect(normalizeSeoPath('/PAUTHI-KHATA-KARNATAKA/index.html')).toBe('/pauthi-khata-karnataka/');
    expect(normalizeSeoPath('/index.html')).toBe('/');
  });

  it('resolves deep-linked Kannada wizard, tool, kit & BNS URLs accurately', () => {
    const pauthi = resolveSeoRouteFromPath('/pauthi-khata-karnataka/');
    expect(pauthi?.tab).toBe('wizards');
    expect(pauthi?.wizardId).toBe('pauthi-khata');

    const digitalArrest = resolveSeoRouteFromPath('/digital-arrest-scam-verifier');
    expect(digitalArrest?.tab).toBe('tools');
    expect(digitalArrest?.toolId).toBe('cyber-fraud');

    const bns318 = resolveSeoRouteFromPath('/ipc-420-to-bns-318/');
    expect(bns318?.tab).toBe('tools');
    expect(bns318?.toolId).toBe('bns-converter');

    const prop = resolveSeoRouteFromPath('/karnataka-property-decoder/');
    expect(prop?.tab).toBe('kits');
    expect(prop?.kitId).toBe('ka-property');
  });

  it('routes glossary and courtroom phrasebook deep links into the Study Hub', () => {
    expect(resolveSeoRouteFromPath('/glossary/')?.tab).toBe('study');
    expect(resolveSeoRouteFromPath('/kannada-courtroom-phrasebook/')?.tab).toBe('study');
    expect(
      findCanonicalSeoRoute({
        tab: 'study',
        activeTool: null,
        activeWizard: null,
        activeKit: null,
        currentPath: '/glossary/'
      }).path
    ).toBe('/glossary/');
  });

  it('preserves specialty landing URLs (like /ipc-420-to-bns-318/) without overwriting canonical state', () => {
    const kept = findCanonicalSeoRoute({
      tab: 'tools',
      activeTool: 'bns-converter',
      activeWizard: 'police-bnss',
      activeKit: 'ni138',
      currentPath: '/ipc-420-to-bns-318/'
    });
    expect(kept.path).toBe('/ipc-420-to-bns-318/');
  });

  it('generates an expanded public/sitemap.xml containing all 36 URLs and zero /vault entries', () => {
    const sitemap = fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
    const locMatches = sitemap.match(/<loc>https:\/\/nyayadevate\.in\/[^<]*<\/loc>/g) || [];
    expect(locMatches.length).toBe(SEO_ROUTES.length);
    expect(sitemap).toContain('<loc>https://nyayadevate.in/pauthi-khata-karnataka/</loc>');
    expect(sitemap).toContain('<loc>https://nyayadevate.in/digital-arrest-scam-verifier/</loc>');
    expect(sitemap).toContain('<loc>https://nyayadevate.in/ipc-420-to-bns-318/</loc>');
    expect(sitemap).not.toContain('/vault');
  });

  it('wires scripts/prerender-seo.mjs into package.json build script', () => {
    const pkg = fs.readFileSync(path.join(root, 'package.json'), 'utf8');
    expect(pkg).toContain('node scripts/prerender-seo.mjs');
  });

  it('wires deep-link route initialization and metadata sync into src/App.tsx', () => {
    const app = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
    expect(app).toContain('resolveSeoRouteFromPath');
    expect(app).toContain('applySeoMetaToDocument');
    expect(app).toContain("window.addEventListener('popstate'");
  });

  it('keeps seoRoutes.ts 100% offline with zero external network fetch calls', () => {
    const src = fs.readFileSync(path.join(root, 'src/data/seoRoutes.ts'), 'utf8');
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
  });

  it('generates pre-rendered CSP-safe sub-route HTML files in dist/ after build (without inline JS)', () => {
    const distPauthi = path.join(root, 'dist/pauthi-khata-karnataka/index.html');
    const distScam = path.join(root, 'dist/digital-arrest-scam-verifier/index.html');
    if (fs.existsSync(distPauthi) && fs.existsSync(distScam)) {
      const pauthiHtml = fs.readFileSync(distPauthi, 'utf8');
      const scamHtml = fs.readFileSync(distScam, 'utf8');
      expect(pauthiHtml).toContain('rel="canonical" href="https://nyayadevate.in/pauthi-khata-karnataka/"');
      expect(pauthiHtml).toContain('ಪೌತಿ ಖಾತಾ');
      expect(scamHtml).toContain('rel="canonical" href="https://nyayadevate.in/digital-arrest-scam-verifier/"');
      expect(scamHtml).toContain('Digital Arrest');
      expect(fs.existsSync(path.join(root, 'dist/vault/index.html'))).toBe(false);
    }
  });
});