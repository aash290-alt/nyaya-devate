import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('UI Refinement Stage A — Kannada Typography, Courtroom Daylight Light Mode & Collapsible Polish', () => {
  const root = process.cwd();
  const css = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8');
  const col = fs.readFileSync(path.join(root, 'src/components/CollapsibleSection.tsx'), 'utf8');

  it('includes Courtroom Daylight WCAG AAA contrast guards for rose/crimson alerts in Light Mode', () => {
    expect(css).toContain('text-rose-200');
    expect(css).toContain('#9f1239');
    expect(css).toContain('#fff1f2');
  });

  it('creates layered paper elevation in Light Mode while preserving dark emblem medallion', () => {
    expect(css).toContain('html.theme-light [class*="bg-navy-950"]:not([role="dialog"])');
    expect(css).toContain('#f7f3ea');
    expect(css).toContain('html.theme-light .emblem-medallion');
  });

  it('provides Kannada typography rhythm, 44px touch-target, snap-rail, tactile-press & collapsible-reveal utilities', () => {
    expect(css).toContain('.touch-target');
    expect(css).toContain('min-height: 44px');
    expect(css).toContain('.snap-rail');
    expect(css).toContain('.tactile-press');
    expect(css).toContain('.collapsible-reveal');
    expect(css).toContain('overflow-wrap: anywhere');
  });

  it('preserves reduced-motion and A4 white-paper print stylesheets intact', () => {
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
    expect(css).toContain('@media print');
    expect(css).toContain('.print-doc-sheet');
  });

  it('polishes CollapsibleSection with 56px tap header, >=13px Kannada subtitle, focus ring & reveal transition', () => {
    expect(col).toContain('min-h-[56px]');
    expect(col).toContain('text-[13px]');
    expect(col).toContain('collapsible-reveal');
    expect(col).toContain('aria-expanded={open}');
    expect(col).toContain('aria-controls={panelId}');
    expect(col).toContain('defaultOpen = false');
  });

  it('keeps CollapsibleSection 100% pure UI with zero external fetch calls', () => {
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(col)).toBe(false);
  });
});