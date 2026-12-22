import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildBsaScheduleCertificate,
  formatIstTimestamp
} from '../src/utils/bsaEvidencePackager';
import {
  KA_PROPERTY_25_CHECKS,
  buildPropertyRiskReportText,
  evaluatePropertyRisk
} from '../src/data/kaPropertyScorer';

describe('Sankranti Upgrade Step 3 — BSA Sec. 63 Packager & Karnataka Property 25-Point Risk Scorer', () => {
  it('formats IST date and 24-hour time accurately for BSA Schedule certificates', () => {
    const res = formatIstTimestamp(new Date('2026-12-19T06:00:00.000Z'));
    expect(res.dateStr).toBe('19/12/2026');
    expect(res.timeIst).toBe('11:30 IST');
  });

  it('generates BSA Sec. 63(4)(c) Schedule certificate with Part A, Part B, SHA-256 hash & BCI caveat', () => {
    const cert = buildBsaScheduleCertificate(
      {
        partyName: 'Ramesh Kumar',
        partyRelation: 'Suresh Kumar',
        partyAddress: 'J. P. Nagar, Bengaluru',
        deviceSource: 'Mobile',
        makeAndModel: 'Pixel 9',
        serialOrImei: '351234567890123',
        place: 'Bengaluru'
      },
      [
        {
          exhibitCode: 'EX-01',
          fileName: 'whatsapp_chat.txt',
          mimeType: 'text/plain',
          sizeBytes: 2048,
          lastModifiedIso: '2026-12-19T05:00:00.000Z',
          sha256: 'a'.repeat(64),
          computedAtUtc: '2026-12-19T06:00:00.000Z'
        }
      ],
      'kn',
      new Date('2026-12-19T06:00:00.000Z')
    );

    expect(cert).toContain('Section 63(4)(c)');
    expect(cert).toContain('PART A');
    expect(cert).toContain('PART B');
    expect(cert).toContain('EX-01');
    expect(cert).toContain('a'.repeat(64));
    expect(cert).toContain('BCI Rule 36');
  });

  it('contains exactly 25 Karnataka property checks whose weights sum to 100', () => {
    expect(KA_PROPERTY_25_CHECKS.length).toBe(25);
    const totalWeight = KA_PROPERTY_25_CHECKS.reduce((acc, item) => acc + item.weight, 0);
    expect(totalWeight).toBe(100);
  });

  it('scores 0 as CRITICAL_RISK and all 25 checked as LOW_RISK with 0 missing critical blockers', () => {
    const empty = evaluatePropertyRisk([]);
    expect(empty.score).toBe(0);
    expect(empty.band).toBe('CRITICAL_RISK');
    expect(empty.missingCritical.length).toBeGreaterThanOrEqual(5);

    const allIds = KA_PROPERTY_25_CHECKS.map((c) => c.id);
    const full = evaluatePropertyRisk(allIds);
    expect(full.score).toBe(100);
    expect(full.band).toBe('LOW_RISK');
    expect(full.missingCritical.length).toBe(0);
  });

  it('prevents LOW_RISK rating if any critical blocker (like PTCL or Final e-Khata) is unchecked', () => {
    const withoutPtcl = KA_PROPERTY_25_CHECKS.filter((c) => c.id !== 'r1-ptcl-grant').map((c) => c.id);
    const res = evaluatePropertyRisk(withoutPtcl);
    expect(res.score).toBe(95);
    expect(res.band).toBe('MODERATE_RISK');
    expect(res.missingCritical.some((m) => m.id === 'r1-ptcl-grant')).toBe(true);
  });

  it('builds bilingual Property Risk Report with TSR & BCI Rule 36 disclaimer', () => {
    const assessment = evaluatePropertyRisk(['t1-mother-deed', 'k1-final-ekhata']);
    const knReport = buildPropertyRiskReportText(assessment, 'kn');
    const enReport = buildPropertyRiskReportText(assessment, 'en');
    expect(knReport).toContain('25-ಪಾಯಿಂಟ್');
    expect(knReport).toContain('BCI Rule 36');
    expect(enReport).toContain('Legal Title Search Report (TSR)');
  });

  it('keeps all Step 3 modules 100% browser-local with zero external fetch/network calls', () => {
    const files = [
      'src/utils/bsaEvidencePackager.ts',
      'src/components/BsaEvidencePackager.tsx',
      'src/data/kaPropertyScorer.ts',
      'src/components/KaPropertyRiskScorer.tsx'
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
      expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
    }
  });

  it('wires BsaEvidencePackager into DigitalEvidenceTool and KaPropertyRiskScorer into KaPropertyDecoderTool', () => {
    const de = fs.readFileSync(path.join(process.cwd(), 'src/tools/DigitalEvidenceTool.tsx'), 'utf8');
    const kp = fs.readFileSync(path.join(process.cwd(), 'src/phase2/KaPropertyDecoderTool.tsx'), 'utf8');
    expect(de).toContain('BsaEvidencePackager');
    expect(kp).toContain('KaPropertyRiskScorer');
  });
});