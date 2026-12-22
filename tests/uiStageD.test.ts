import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('UI Refinement Stage D — WizardsHub Mobile Sticky Export Bar & Tools/Kits Snap-Rail Polish', () => {
  const root = process.cwd();
  const wh = fs.readFileSync(path.join(root, 'src/wizards/WizardsHub.tsx'), 'utf8');
  const th = fs.readFileSync(path.join(root, 'src/tools/ToolsHub.tsx'), 'utf8');
  const p2 = fs.readFileSync(path.join(root, 'src/phase2/Phase2Hub.tsx'), 'utf8');

  it('uses horizontal snap-rail with clean 01..11 numbering and right-edge fade in WizardsHub', () => {
    expect(wh).toContain('snap-rail md:grid md:grid-cols-3');
    expect(wh).toContain("padStart(2, '0')");
    expect(wh).toContain('bg-gradient-to-l from-navy-900 to-transparent');
    expect(wh).toContain('min-h-[52px]');
  });

  it('provides a 44px segmented Form/Preview switcher and mobile Sticky Export Bar (.docx + Print/PDF)', () => {
    expect(wh).toContain('role="tablist"');
    expect(wh).toContain('sticky bottom-[70px] z-30');
    expect(wh).toContain('onClick={handleDocxDownload}');
    expect(wh).toContain('onClick={() => window.print()}');
    expect(wh).toContain('min-h-[44px]');
  });

  it('preserves white-paper print block, e-Stamp layout selector, and AdvocateBriefPanel in WizardsHub', () => {
    expect(wh).toContain('hidden print:block');
    expect(wh).toContain('DOCUMENT_LAYOUT_SPECS');
    expect(wh).toContain('<AdvocateBriefPanel');
  });

  it('upgrades ToolsHub 6-tool selector with snap-rail, 56px touch targets, aria-pressed & scroll fade', () => {
    expect(th).toContain('snap-rail lg:grid lg:grid-cols-6');
    expect(th).toContain('min-h-[56px]');
    expect(th).toContain('aria-pressed={active}');
    expect(th).toContain('tactile-press');
    expect(th).toContain('bg-gradient-to-l from-navy-900 to-transparent');
  });

  it('upgrades Phase2Hub 4-kit selector with snap-rail, 56px touch targets, aria-pressed & scroll fade', () => {
    expect(p2).toContain('snap-rail lg:grid lg:grid-cols-3');
    expect(p2).toContain('min-h-[56px]');
    expect(p2).toContain('aria-pressed={isSelected}');
    expect(p2).toContain('tactile-press');
    expect(p2).toContain('bg-gradient-to-l from-navy-900 to-transparent');
  });

  it('keeps WizardsHub, ToolsHub & Phase2Hub 100% offline with zero network fetch calls', () => {
    for (const src of [wh, th, p2]) {
      expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
    }
  });

  it('applies zero-overflow min-w-0 guards across mobile sticky bar and selectors', () => {
    expect(wh).toContain('overflow-hidden min-w-0');
    expect(th).toContain('overflow-hidden min-w-0');
    expect(p2).toContain('overflow-hidden min-w-0');
  });
});