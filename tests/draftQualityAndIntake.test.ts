import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { evaluateDraftQuality } from '../src/data/draftQualityEngine';

describe('Phase 2.8 — Draft Quality Grader & Client Intake Form', () => {
  it('scores an empty draft at 0 with Grade D', () => {
    const res = evaluateDraftQuality('', 'legal-notice');
    expect(res.score).toBe(0);
    expect(res.grade).toBe('D');
    expect(res.wordCount).toBe(0);
  });

  it('scores a complete English legal notice at 100 with Grade A', () => {
    const draft = `Date: 21-12-2026 Place: Bengaluru. From: Ramesh To: ABC Builders.
    Subject: Legal Notice under Section 18(1) of RERA Act.
    I paid Rs 45,00,000 for my flat and possession was delayed beyond the agreed date in the sale agreement.
    I hereby demand refund and compensation within 15 days of receipt of this notice.
    Enclosures: Agreement copy. Yours sincerely, Signed Ramesh.`;
    const res = evaluateDraftQuality(draft, 'legal-notice');
    expect(res.score).toBe(100);
    expect(res.grade).toBe('A');
    expect(res.legacyCodeWarnings).toHaveLength(0);
  });

  it('scores a complete Kannada legal notice accurately', () => {
    const draft = `ದಿನಾಂಕ: 21-12-2026 ಸ್ಥಳ: ಬೆಂಗಳೂರು. ಇವರಿಂದ: ರಮೇಶ್ ಇವರಿಗೆ: ಬಿಲ್ಡರ್ಸ್.
    ವಿಷಯ: ಕಾಯ್ದೆ ಸೆಕ್ಷನ್ 18 ಅಡಿ ನೋಟಿಸ್. ನಾನು ಫ್ಲ್ಯಾಟ್ ಖರೀದಿಗೆ ಹಣ ಪಾವತಿಸಿದ್ದೇನೆ ಆದರೆ ಇನ್ನೂ ಮನೆ ನೀಡಿಲ್ಲ.
    ಆದ್ದರಿಂದ 15 ದಿನಗಳ ಒಳಗೆ ಪರಿಹಾರ ಮತ್ತು ಮರುಪಾವತಿ ನೀಡಬೇಕೆಂದು ಕೋರುತ್ತೇನೆ.
    ಈ ಕುರಿತು ಎಲ್ಲಾ ರಸೀದಿಗಳು ಮತ್ತು ಒಪ್ಪಂದದ ಪ್ರತಿಗಳನ್ನು ಲಗತ್ತಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ.
    ಲಗತ್ತು: ಒಪ್ಪಂದದ ಪ್ರತಿ. ಇಂತಿ ಸಹಿ: ರಮೇಶ್`;
    const res = evaluateDraftQuality(draft, 'legal-notice');
    expect(res.score).toBeGreaterThanOrEqual(85);
    expect(res.grade).toBe('A');
  });

  it('flags legacy IPC and CrPC references when BNS/BNSS are absent', () => {
    const res = evaluateDraftQuality('Complaint under Section 420 IPC and 156(3) CrPC.', 'police-complaint');
    expect(res.legacyCodeWarnings.length).toBe(2);
    expect(res.legacyCodeWarnings[0]).toContain('BNS');
    expect(res.legacyCodeWarnings[1]).toContain('BNSS');
  });

  it('does not flag IPC warning when BNS equivalent is also cited', () => {
    const res = evaluateDraftQuality('Offence under Section 318 BNS (formerly 420 IPC).', 'police-complaint');
    expect(res.legacyCodeWarnings).toHaveLength(0);
  });

  it('flags Indian Evidence Act when BSA is absent', () => {
    const res = evaluateDraftQuality('Certificate under Section 65B Indian Evidence Act.', 'civil-plaint');
    expect(res.legacyCodeWarnings).toHaveLength(1);
    expect(res.legacyCodeWarnings[0]).toContain('BSA');
  });

  it('keeps score bounded between 0 and 100 across 7 checklist items', () => {
    const res = evaluateDraftQuality('Short notice', 'legal-notice');
    expect(res.checks).toHaveLength(7);
    expect(res.score).toBeGreaterThanOrEqual(0);
    expect(res.score).toBeLessThanOrEqual(100);
  });

  it('wires DraftQualityGraderTool and ClientIntakeTool into Phase2Hub.tsx', () => {
    const hubSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/phase2/Phase2Hub.tsx'),
      'utf8'
    );
    expect(hubSrc).toContain("import { DraftQualityGraderTool } from './DraftQualityGraderTool';");
    expect(hubSrc).toContain("import { ClientIntakeTool } from './ClientIntakeTool';");
    expect(hubSrc).toContain("'draft-grader'");
    expect(hubSrc).toContain("'client-intake'");
  });
});