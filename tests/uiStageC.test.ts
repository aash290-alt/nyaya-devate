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
  const stylesSrc = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8');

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

  it('renders the compact redesigned Hero with the requested title and trust pill', () => {
    expect(appSrc).toContain('w-[152px] h-[152px]');
    expect(appSrc).toContain('ಅರಿವೇ ರಕ್ಷೆ • ನ್ಯಾಯವೇ ಗುರಿ');
    expect(appSrc).toContain('Awareness is Protection • Justice is the Goal');
    expect(appSrc).toContain('100% ಖಾಸಗಿ • ಆಫ್‌ಲೈನ್ • BCI Rule 36');
    expect(appSrc).not.toContain('Zero-Upload');
    expect(appSrc).not.toContain('ಕಾನೂನನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.');
    expect(appSrc).not.toContain('Understand the Law Clearly.');
    expect(appSrc).toContain('grid grid-cols-2 gap-2.5 w-full max-w-md mx-auto md:mx-0');
    expect(appSrc).toContain("lang === 'kn' ? 'ಸಾಧನಗಳು' : 'Legal Tools'");
    expect(appSrc).toContain("lang === 'kn' ? 'ಖಾಸಗಿ ವಾಲ್ಟ್' : 'Case Vault'");
    expect(appSrc).toContain("onClick={() => navigateTo('vault')}");
    expect(appSrc).toContain('hero-tools-cta');
    expect(stylesSrc).toContain('.home-civic .home-hero .hero-tools-cta');
    expect(stylesSrc).toContain('color: #0b1426;');
  });

  it('keeps Home triage to a compact title/count header and removes the redundant free/offline badge', () => {
    expect(triageSrc).toContain('p-3.5 sm:p-4');
    expect(triageSrc).toContain('flex items-center justify-between gap-2');
    expect(triageSrc).toContain("'ನನಗೇನಾಯಿತು?' : 'What happened?'");
    expect(triageSrc).toContain("'10 ಸನ್ನಿವೇಶಗಳು' : '10 Situations'");
    expect(triageSrc).not.toContain('100% ಆಫ್‌ಲೈನ್ • ₹0');
    expect(triageSrc).not.toContain('ಸಮಸ್ಯೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಕೆಳಗಿನ ಚಿಪ್ ಒತ್ತಿ');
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