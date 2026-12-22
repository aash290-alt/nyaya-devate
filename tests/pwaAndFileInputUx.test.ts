import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('PWA Fresh-Cache Guarantee & Global File-Input Cancel/Reset UX', () => {
  const root = process.cwd();
  const viteSrc = fs.readFileSync(path.join(root, 'vite.config.ts'), 'utf8');
  const mainSrc = fs.readFileSync(path.join(root, 'src/main.tsx'), 'utf8');
  const detSrc = fs.readFileSync(path.join(root, 'src/tools/DigitalEvidenceTool.tsx'), 'utf8');
  const bsaSrc = fs.readFileSync(path.join(root, 'src/components/BsaEvidencePackager.tsx'), 'utf8');
  const cebSrc = fs.readFileSync(path.join(root, 'src/components/CourtEvidenceBinderPanel.tsx'), 'utf8');
  const waSrc = fs.readFileSync(path.join(root, 'src/phase2/WaExhibitFormatterTool.tsx'), 'utf8');
  const vvSrc = fs.readFileSync(path.join(root, 'src/vault/VaultView.tsx'), 'utf8');

  it('uses per-build dynamic PWA cache versioning and Network-First HTML navigation in vite.config.ts', () => {
    expect(viteSrc).not.toContain("const cacheName = 'nyaya-devate-offline-v1';");
    expect(viteSrc).toContain("nyaya-devate-offline-' + Date.now()");
    expect(viteSrc).toContain("if (req.mode === 'navigate')");
    expect(viteSrc).toContain('fetch(req)');
  });

  it('clears stale localhost Service Workers in src/main.tsx while keeping updateViaCache: none in production', () => {
    expect(mainSrc).toContain("window.location.hostname === 'localhost'");
    expect(mainSrc).toContain('r.unregister()');
    expect(mainSrc).toContain("register('/sw.js', { updateViaCache: 'none' })");
  });

  it('provides Clear / Cancel button with ref reset on single-file SHA-256 hasher', () => {
    expect(detSrc).toContain('clearSelectedFile');
    expect(detSrc).toContain('fileInputRef');
    expect(detSrc).toContain('Clear / Cancel');
  });

  it('provides 1-click Clear All + input reset on both BsaEvidencePackager & CourtEvidenceBinderPanel', () => {
    for (const src of [bsaSrc, cebSrc]) {
      expect(src).toContain('clearAllExhibits');
      expect(src).toContain('Clear All');
      expect(src).toContain("e.currentTarget.value = ''");
    }
  });

  it('renders subtle Nyaya Devate seal watermark on all inner pages (excluding Home & Print)', () => {
    const appSrc = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
    expect(appSrc).toContain('id="inner-page-seal-watermark"');
    expect(appSrc).toContain("!== 'home'");
    expect(appSrc).toContain('/assets/seal-official.png');
    expect(appSrc).toContain('no-print pointer-events-none select-none');
  });

  it('keeps main content container layered above the inner-page watermark (relative z-10)', () => {
    const appSrc = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
    expect(appSrc).toContain('<main className="relative z-10 flex-1');
  });

  it('resets hidden file input values before selection in WaExhibitFormatterTool & VaultView', () => {
    expect(waSrc).toContain("e.currentTarget.value = ''");
    expect(vvSrc).toContain("e.currentTarget.value = ''");
  });
});