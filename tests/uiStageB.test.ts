import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('UI Refinement Stage B — Thumb-Zone Bottom Dock, More Sheet & 1-Tap SOS Drawer', () => {
  const root = process.cwd();
  const mob = fs.readFileSync(path.join(root, 'src/components/MobileBottomNav.tsx'), 'utf8');
  const sos = fs.readFileSync(path.join(root, 'src/components/EmergencySosSheet.tsx'), 'utf8');
  const app = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
  const dock = fs.readFileSync(path.join(root, 'src/components/FloatingNavDock.tsx'), 'utf8');

  it('places Home, Tools, Wizards, Kits & More in the thumb-zone bottom bar with 48px tap targets', () => {
    expect(mob).toContain("['home', Home");
    expect(mob).toContain("['tools', Wrench");
    expect(mob).toContain("['wizards', FileText");
    expect(mob).toContain("['kits', Layers");
    expect(mob).toContain('min-h-[48px]');
    expect(mob).toContain('safe-bottom-pad');
  });

  it('exposes Guides, Study/AIBE, .nyayavault & Legal in More without a standalone Glossary tile', () => {
    expect(mob).toContain("handleNav('guides')");
    expect(mob).toContain("handleNav('study')");
    expect(mob).toContain("handleNav('vault')");
    expect(mob).toContain("handleNav('legal')");
    expect(mob).not.toContain("handleNav('glossary')");
    expect(app).not.toMatch(/\['glossary',\s*'ಶಬ್ದಕೋಶ'/);
    expect(mob).toContain("e.key === 'Escape'");
  });

  it('provides a panic-proof 1-tap SOS bottom sheet with all 5 verified national helplines', () => {
    expect(sos).toContain("code: '112'");
    expect(sos).toContain("code: '1930'");
    expect(sos).toContain("code: '181'");
    expect(sos).toContain("code: '14567'");
    expect(sos).toContain("code: '15100'");
    expect(sos).toContain('items-end sm:items-center');
    expect(sos).toContain('href={`tel:${item.code}`}');
  });

  it('mounts EmergencySosSheet in App.tsx while preserving desktop header nav & audit selectors', () => {
    expect(app).toContain('<EmergencySosSheet');
    expect(app).toContain('<MobileBottomNav');
    expect(app).toContain("['legal', 'ನಿಯಮಗಳು', 'Legal']");
    expect(app).toContain("lang === 'kn' ? 'English' : 'ಕನ್ನಡ'");
  });

  it('prevents FloatingNavDock from overlapping MobileBottomNav on 768px tablets', () => {
    expect(dock).toContain('bottom-20 lg:bottom-7');
  });

  it('keeps Stage B mobile navigation & SOS sheet 100% offline with zero network calls', () => {
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(mob)).toBe(false);
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(sos)).toBe(false);
  });
});