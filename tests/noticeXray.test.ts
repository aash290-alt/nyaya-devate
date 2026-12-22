import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { analyzeLegalNotice } from '../src/data/noticeXrayEngine';

describe('Phase 3.10 — Legal Notice X-Ray (Local Extraction, Deadlines & Scam Detection)', () => {
  it('flags Digital Arrest & RBI verification UPI demand as HIGH SCAM RISK', () => {
    const scam = `URGENT CBI ARREST WARRANT ON WHATSAPP. Your Aadhaar misused in FedEx parcel.
    You are under DIGITAL ARREST. Transfer Rs. 1,50,000 to RBI Verification Account via UPI within 2 hours.`;
    const res = analyzeLegalNotice(scam);
    expect(res.verdict).toBe('high-scam-risk');
    expect(res.category).toBe('scam-digital-arrest');
    expect(res.scamScore).toBeGreaterThanOrEqual(70);
    expect(res.scamFlags.length).toBeGreaterThanOrEqual(3);
  });

  it('classifies a Sec. 138 NI Act cheque bounce notice and extracts amount & 15-day deadline', () => {
    const notice = `Date: 20-12-2026. Demand Notice under Section 138 of NI Act regarding cheque bounce of ₹3,50,000.
    Kindly pay the full amount within 15 days of receipt of this notice.`;
    const res = analyzeLegalNotice(notice);
    expect(res.category).toBe('sec-138');
    expect(res.verdict).toBe('likely-genuine');
    expect(res.deadlines.some((d) => d.includes('15'))).toBe(true);
    expect(res.amounts.some((a) => a.includes('3,50,000'))).toBe(true);
  });

  it('classifies SARFAESI Sec. 13(2) bank notice and extracts 60-day statutory deadline', () => {
    const bankNotice = `Statutory Demand Notice under Section 13(2) of SARFAESI Act, 2002.
    NPA dues of Rs. 28,40,000 payable within 60 days from date of notice.`;
    const res = analyzeLegalNotice(bankNotice);
    expect(res.category).toBe('bank-sarfaesi');
    expect(res.deadlines.some((d) => d.includes('60'))).toBe(true);
  });

  it('extracts 16-character eCourts CNR numbers and dates accurately', () => {
    const summons = `Court Summons dated 21-12-2026 in OS No. 112/2026. CNR: KABG010012342026.`;
    const res = analyzeLegalNotice(summons);
    expect(res.cnrNumbers).toContain('KABG010012342026');
    expect(res.dates).toContain('21-12-2026');
    expect(res.category).toBe('court-summons');
  });

  it('supports Kannada legal notices and Kannada digital arrest scam triggers', () => {
    const knNotice = `ದಿನಾಂಕ: 20-12-2026. ಸೆಕ್ಷನ್ 138 ಚೆಕ್ ಬೌನ್ಸ್ ನೋಟಿಸ್ ₹2,00,000 ಮೊತ್ತವನ್ನು 15 ದಿನಗಳ ಒಳಗೆ ಪಾವತಿಸಿ.`;
    const res = analyzeLegalNotice(knNotice);
    expect(res.category).toBe('sec-138');
    expect(res.deadlines.length).toBeGreaterThanOrEqual(1);

    const knScam = `ನಿಮ್ಮ ಆಧಾರ್ ದುರ್ಬಳಕೆ ಆಗಿದೆ. ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಮಾಡಲಾಗಿದೆ, ತಕ್ಷಣ ಹಣ ವರ್ಗಾಯಿಸಿ.`;
    const scamRes = analyzeLegalNotice(knScam);
    expect(scamRes.verdict).toBe('high-scam-risk');
  });

  it('handles empty input cleanly without throwing errors', () => {
    const res = analyzeLegalNotice('   ');
    expect(res.verdict).toBe('empty');
    expect(res.scamScore).toBe(0);
    expect(res.scamFlags).toHaveLength(0);
  });

  it('keeps NoticeXrayTool and engine 100% offline with zero network fetch calls', () => {
    const toolSrc = fs.readFileSync(path.join(process.cwd(), 'src/phase2/NoticeXrayTool.tsx'), 'utf8');
    const engSrc = fs.readFileSync(path.join(process.cwd(), 'src/data/noticeXrayEngine.ts'), 'utf8');
    expect(toolSrc).not.toContain('fetch(');
    expect(engSrc).not.toContain('fetch(');
  });

  it('wires NoticeXrayTool into Phase2Hub.tsx as notice-xray module', () => {
    const hubSrc = fs.readFileSync(path.join(process.cwd(), 'src/phase2/Phase2Hub.tsx'), 'utf8');
    expect(hubSrc).toContain("import { NoticeXrayTool } from './NoticeXrayTool';");
    expect(hubSrc).toContain("'notice-xray'");
    expect(hubSrc).toContain('<NoticeXrayTool lang={lang} />');
  });
});