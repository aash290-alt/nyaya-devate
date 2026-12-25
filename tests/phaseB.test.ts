import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  FREE_SAMPLE_NOTICE,
  generateDocxBytes
} from '../src/wizards/docxExporter';
import type { GeneratedDocument } from '../src/wizards/types';

const root = process.cwd();
const sampleDoc: GeneratedDocument = {
  wizardId: 'police-bnss',
  title: 'ಪೊಲೀಸ್ ದೂರು',
  subtitle: 'BNSS Sec. 173',
  lang: 'kn',
  fileStem: 'police-complaint',
  statutoryBasis: 'BNSS Sec. 173',
  lastVerifiedDate: '2026-01-01',
  officialUrl: 'https://karnatakajudiciary.kar.nic.in/',
  disclaimer: 'ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಮಾಹಿತಿ ಮಾತ್ರ.',
  linterWarnings: [],
  checklist: [],
  sections: [{ heading: 'ವಿವರಗಳು', paragraphs: ['ಮಾದರಿ ಪಠ್ಯ'] }]
};

describe('Phase B install branding, offline updates, and sample exports', () => {
  it('uses Kannada-only install names and valid local shortcut routes and icons', () => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(root, 'public/manifest.webmanifest'), 'utf8')
    ) as {
      name: string;
      short_name: string;
      shortcuts: Array<{ name: string; url: string; icons: Array<{ src: string }> }>;
    };
    const routes = new Set(['/wizards/', '/tools/', '/legal/']);

    expect(manifest.name).toBe('ನ್ಯಾಯದೇವತೆ');
    expect(manifest.short_name).toBe('ನ್ಯಾಯದೇವತೆ');
    expect(manifest.shortcuts.map((shortcut) => shortcut.name)).toEqual([
      'ಅರ್ಜಿ ಕರಡು',
      'ಕಾನೂನು ಸಾಧನಗಳು',
      'ನ್ಯಾಯಾಲಯಗಳು & ನಿಯಮಗಳು'
    ]);
    for (const shortcut of manifest.shortcuts) {
      expect(routes.has(shortcut.url)).toBe(true);
      expect(fs.existsSync(path.join(root, 'public', shortcut.icons[0].src.slice(1)))).toBe(true);
    }
  });

  it('sets native app metadata and local-only social preview assets without remote fonts', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    expect(html).toContain('<meta name="apple-mobile-web-app-title" content="ನ್ಯಾಯದೇವತೆ"');
    expect(html).toContain('<meta name="application-name" content="ನ್ಯಾಯದೇವತೆ"');
    expect(html).toContain('og:title" content="ನ್ಯಾಯ ದೇವತೆ — ಅರಿವೇ ರಕ್ಷೆ • ನ್ಯಾಯವೇ ಗುರಿ"');
    expect(html).toContain('https://nyayadevate.in/assets/logo-primary.png');
    expect(html).not.toContain('fonts.googleapis.com');
    expect(html).not.toContain('fonts.gstatic.com');
  });

  it('adds a clearly marked Free Sample export while leaving the default court-ready generator unchanged', async () => {
    const [courtReady, freeSample] = await Promise.all([
      generateDocxBytes(sampleDoc),
      generateDocxBytes(sampleDoc, 'standard', { freeSample: true })
    ]);
    expect(FREE_SAMPLE_NOTICE).toBe(
      'NYAYA DEVATE — FREE SAMPLE / ಮಾದರಿ ಪ್ರತಿ — ನ್ಯಾಯಾಲಯದ ಸಲ್ಲಿಕೆಗೆ Pro ಪಡೆಯಿರಿ'
    );
    expect(courtReady[0]).toBe(0x50);
    expect(freeSample[0]).toBe(0x50);
    expect(freeSample.byteLength).toBeGreaterThan(courtReady.byteLength);
  });
});
