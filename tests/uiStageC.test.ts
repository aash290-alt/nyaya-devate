import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('UI Refinement Stage C — Mobile Snap-Rail Triage, Crisp Hero & 4 Situation Cards', () => {
  const root = process.cwd();
  const triageSrc = fs.readFileSync(
    path.join(root, 'src/components/SituationTriageWidget.tsx'),
    'utf8'
  );
  const appSrc = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');

  it('uses horizontal snap-scroll rail on mobile (<sm) and wraps naturally on sm+', () => {
    expect(triageSrc).toContain('snap-rail sm:flex-wrap');
    expect(triageSrc).toContain('snap-rail-item');
    expect(triageSrc).toContain('bg-gradient-to-l from-navy-900 to-transparent');
  });

  it('keeps details strictly collapsed by default until a user selects a chip', () => {
    expect(triageSrc).toContain('useState<string | null>(null)');
    expect(triageSrc).toContain('{active && (');
    expect(triageSrc).toContain('collapsible-reveal');
  });

  it('enforces >=44px mobile touch targets and >=13px Kannada body legibility in Triage', () => {
    expect(triageSrc).toContain('min-h-[44px]');
    expect(triageSrc).toContain('surface-input');
    expect(triageSrc).toContain('text-[13px]');
    expect(triageSrc).toContain('tactile-press');
  });

  it('maintains zero-upload offline purity in SituationTriageWidget with zero fetch calls', () => {
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(triageSrc)).toBe(false);
  });

  it('renders a compact mobile Hero emblem, trust strip (Offline/Zero-Upload/BCI Rule 36) & full-width mobile CTAs', () => {
    expect(appSrc).toContain('w-[168px] h-[168px]');
    expect(appSrc).toContain('Zero-Upload');
    expect(appSrc).toContain('BCI Rule 36');
    expect(appSrc).toContain('w-full sm:w-auto inline-flex items-center justify-center');
  });

  it('keeps SituationTriageWidget above the 4 Situation Cards and polishes card grid & readability', () => {
    const triageIdx = appSrc.indexOf('<SituationTriageWidget');
    const cardsIdx = appSrc.indexOf('Start Here Based on Your Situation');
    expect(triageIdx).toBeGreaterThan(-1);
    expect(cardsIdx).toBeGreaterThan(triageIdx);
    expect(appSrc).toContain('grid-cols-1 sm:grid-cols-2 lg:grid-cols-4');
    expect(appSrc).toContain('min-h-[148px]');
  });

  it('enforces 44px touch targets across Home Module Directory (6 Tools, 11 Wizards & Vault)', () => {
    expect(appSrc).toContain('6 ಉಚಿತ ಕಾನೂನು ಸಾಧನಗಳು & ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು');
    expect(appSrc).toContain('11 ದಾಖಲೆ Wizards & ಖಾಸಗಿ ವಾಲ್ಟ್');
    expect(appSrc).toContain('w-full min-h-[44px] flex items-center justify-between');
  });

  it('preserves emblem medallion and primary lightbox interaction in Hero', () => {
    expect(appSrc).toContain('emblem-medallion');
    expect(appSrc).toContain('openPrimaryLogoLightbox');
  });
});