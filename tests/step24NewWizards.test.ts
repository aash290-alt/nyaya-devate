import { describe, it, expect } from 'vitest';
import {
  WEEK2_WIZARDS,
  buildMoneyRecoveryNoticeDoc,
  buildPauthiKhataDoc
} from '../src/wizards/week2Templates';
import fs from 'node:fs';
import path from 'node:path';
import { generateDocxBytes } from '../src/wizards/docxExporter';
import { getStatutoryEntry } from '../src/data/statutoryReader';

describe('Week 2 Step 2.4 — 2 High-Demand Wizards (Money Recovery Notice & Karnataka Pauthi Khata)', () => {
  it('exposes exactly 2 new Week 2 wizard tabs with bilingual labels (Total 11)', () => {
    expect(WEEK2_WIZARDS).toHaveLength(2);
    expect(WEEK2_WIZARDS.map((w) => w.id)).toEqual(['money-recovery', 'pauthi-khata']);
  });

  it('builds Money Recovery Legal Notice in Kannada with Contract Act Sec. 73 & CPC Order XXXVII', () => {
    const doc = buildMoneyRecoveryNoticeDoc(
      {
        senderName: 'ರಮೇಶ್ ಕುಮಾರ್',
        senderAddress: 'ಜೆಪಿ ನಗರ, ಬೆಂಗಳೂರು',
        senderPhone: '9845000001',
        debtorName: 'ಸುರೇಶ್',
        debtorAddress: 'ಮೈಸೂರು',
        transactionDate: '2026-06-01',
        principalInr: 75000,
        interestPercent: 12,
        transactionProof: 'UPI UTR 123456789',
        dueDays: 15,
        city: 'ಬೆಂಗಳೂರು'
      },
      'kn'
    );
    expect(doc.wizardId).toBe('money-recovery');
    expect(doc.linterWarnings).toHaveLength(0);
    expect(doc.statutoryBasis).toContain('Order XXXVII');
    expect(doc.sections.map((s) => s.paragraphs.join(' ')).join(' ')).toContain('₹75,000');
  });

  it('triggers Limitation Act 3-year warning on old transactions in Money Recovery Notice', () => {
    const doc = buildMoneyRecoveryNoticeDoc(
      {
        senderName: 'A',
        senderAddress: 'Addr',
        senderPhone: '999',
        debtorName: 'B',
        debtorAddress: 'Addr B',
        transactionDate: '2020-01-01',
        principalInr: 50000,
        interestPercent: 0,
        transactionProof: 'Bank NEFT',
        dueDays: 15,
        city: 'Bengaluru'
      },
      'en'
    );
    expect(doc.linterWarnings.some((w) => w.includes('Limitation'))).toBe(true);
  });

  it('builds Karnataka Pauthi Khata Application across Bhoomi RTC, BBMP e-Aasthi, ULB & e-Swathu', () => {
    const doc = buildPauthiKhataDoc(
      {
        authorityType: 'BHOOMI_RTC',
        applicantName: 'ಮಹೇಶ್',
        applicantRelation: 'ಮಗ',
        applicantAddress: 'ಮಂಡ್ಯ',
        applicantPhone: '9845000002',
        deceasedOwnerName: 'ಲಿಂಗಪ್ಪ',
        dateOfDeath: '2025-11-10',
        deathCertNumber: 'KA-2025-9988',
        district: 'ಮಂಡ್ಯ',
        talukOrWard: 'ಮದ್ದೂರು',
        villageOrArea: 'ಕೆಸ್ತೂರು',
        propertyIdDetails: 'Sy. No. 45/2 (2 Acres)',
        legalHeirsList: '1. ಮಹೇಶ್ (ಮಗ), 2. ಲಕ್ಷ್ಮಮ್ಮ (ಪತ್ನಿ)',
        hasFamilyTree: true
      },
      'kn'
    );
    expect(doc.wizardId).toBe('pauthi-khata');
    expect(doc.linterWarnings).toHaveLength(0);
    expect(doc.officialUrl).toContain('landrecords.karnataka.gov.in');
  });

  it('warns if Nadakacheri Family Tree (Vamshavruksha) is missing in Pauthi Khata', () => {
    const doc = buildPauthiKhataDoc(
      {
        authorityType: 'BBMP_EAASTHI',
        applicantName: 'Ravi',
        applicantRelation: 'Son',
        applicantAddress: 'Bengaluru',
        applicantPhone: '999',
        deceasedOwnerName: 'Rao',
        dateOfDeath: '2025-05-01',
        deathCertNumber: 'BBMP-101',
        district: 'Bengaluru Urban',
        talukOrWard: 'Ward 185',
        villageOrArea: 'Kothanur',
        propertyIdDetails: 'EPID 1234567890',
        legalHeirsList: 'Ravi (Son)',
        hasFamilyTree: false
      },
      'en'
    );
    expect(doc.linterWarnings.some((w) => w.includes('Family Tree'))).toBe(true);
  });

  it('exports both new Week 2 Kannada wizards as valid court-grade .docx files', async () => {
    const d1 = buildMoneyRecoveryNoticeDoc(
      {
        senderName: 'ರಮೇಶ್',
        senderAddress: 'ಬೆಂಗಳೂರು',
        senderPhone: '999',
        debtorName: 'ಸುರೇಶ್',
        debtorAddress: 'ಮೈಸೂರು',
        transactionDate: '2026-08-01',
        principalInr: 40000,
        interestPercent: 0,
        transactionProof: 'UPI',
        dueDays: 15,
        city: 'ಬೆಂಗಳೂರು'
      },
      'kn'
    );
    const d2 = buildPauthiKhataDoc(
      {
        authorityType: 'GP_ESWATHU',
        applicantName: 'ರಮೇಶ್',
        applicantRelation: 'ಮಗ',
        applicantAddress: 'ಹಾಸನ',
        applicantPhone: '999',
        deceasedOwnerName: 'ಕೃಷ್ಣಪ್ಪ',
        dateOfDeath: '2026-01-10',
        deathCertNumber: 'GP-555',
        district: 'ಹಾಸನ',
        talukOrWard: 'ಆಲೂರು',
        villageOrArea: 'ಕಸಬಾ',
        propertyIdDetails: 'e-Swathu 150200',
        legalHeirsList: 'ರಮೇಶ್ (ಮಗ)',
        hasFamilyTree: true
      },
      'kn'
    );
    const b1 = await generateDocxBytes(d1, 'court');
    const b2 = await generateDocxBytes(d2, 'standard');
    expect(b1[0]).toBe(0x50);
    expect(b1[1]).toBe(0x4b);
    expect(b2[0]).toBe(0x50);
    expect(b2[1]).toBe(0x4b);
  });

  it('provides StatutoryContextBar entries for both new Week 2 wizards (money-recovery & pauthi-khata)', () => {
    for (const id of ['money-recovery', 'pauthi-khata'] as const) {
      const entry = getStatutoryEntry(id);
      expect(entry).not.toBeNull();
      expect(entry?.sections.length).toBeGreaterThanOrEqual(3);
      expect(entry?.schedule?.pointsKn.length).toBeGreaterThanOrEqual(3);
      expect(entry?.officialDeepUrl).not.toBe('https://www.indiacode.nic.in/');
    }
  });

  it('displays updated 11 wizard count in WizardsHub.tsx and App.tsx without stale 9 labels', () => {
    const hubSrc = fs.readFileSync(path.join(process.cwd(), 'src/wizards/WizardsHub.tsx'), 'utf8');
    const appSrc = fs.readFileSync(path.join(process.cwd(), 'src/App.tsx'), 'utf8');
    expect(hubSrc).toContain('11 ಬ್ರೌಸರ್-ಲೋಕಲ್');
    expect(hubSrc).not.toContain('9 ಬ್ರೌಸರ್-ಲೋಕಲ್');
    expect(appSrc).toContain('11 ದಾಖಲೆ Wizards');
    expect(appSrc).not.toContain('9 ದಾಖಲೆ Wizards');
  });
});