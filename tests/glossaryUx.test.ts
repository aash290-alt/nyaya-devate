import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { GLOSSARY_TERMS, searchGlossary } from '../src/data/glossary';
import { resolveSeoRouteFromPath } from '../src/data/seoRoutes';

describe('Study Hub glossary drill-down UX', () => {
  const root = process.cwd();
  const app = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
  const studyHub = fs.readFileSync(path.join(root, 'src/components/StudentHubView.tsx'), 'utf8');
  const glossary = fs.readFileSync(path.join(root, 'src/components/GlossaryView.tsx'), 'utf8');
  const mobileNav = fs.readFileSync(path.join(root, 'src/components/MobileBottomNav.tsx'), 'utf8');

  it('keeps legacy glossary URLs routed into Study Hub with the glossary module active', () => {
    expect(resolveSeoRouteFromPath('/glossary/')?.tab).toBe('study');
    expect(resolveSeoRouteFromPath('/kannada-courtroom-phrasebook/')?.tab).toBe('study');
    expect(studyHub).toContain("'/glossary/', '/kannada-courtroom-phrasebook/'");
    expect(studyHub).toContain("setSubTab('glossary', { replace: true })");
    expect(glossary).toContain("setCategory('COURTROOM_PHRASES', { replace: true })");
    expect(studyHub).toContain("{subTab === 'glossary' && <GlossaryView lang={lang} />}");
  });

  it('removes the standalone glossary entries from desktop and More navigation', () => {
    expect(app).not.toMatch(/\['glossary',\s*'ಶಬ್ದಕೋಶ'/);
    expect(mobileNav).not.toContain("handleNav('glossary')");
    expect(studyHub).toContain("isKn ? 'ಕಾನೂನು ಶಬ್ದಕೋಶ' : 'Legal Glossary'");
  });

  it('uses search and category term-title rows without rendering meanings in result lists', () => {
    expect(glossary).toContain("searchGlossary(query)");
    expect(glossary).toContain('GLOSSARY_SECTIONS.map');
    expect(glossary).toContain('<GlossaryTermRow');
    expect(glossary).not.toContain('item.meaningKn');
    expect(glossary).not.toContain('item.meaningEn');
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(500);
    expect(searchGlossary('FIR').length).toBeGreaterThan(0);
  });

  it('supports history-backed category and term details with a read-aloud control', () => {
    expect(glossary).toContain("'glossaryCategory'");
    expect(glossary).toContain("'glossaryTerm'");
    expect(glossary).toContain('<ReadAloudButton');
    expect(glossary).toContain('<FullScreenSpokeView');
  });
});
