import { describe, it, expect } from 'vitest';
import {
  PHASE4C_WIZARDS,
  buildCheque138NoticeDoc,
  buildRental11mDoc,
  buildRtiSecondAppealDoc,
  buildSeniorCitizenDoc,
  buildSimpleWillDoc,
  buildSpecialPoaDoc,
  estimateKa11mResidentialStampDuty
} from '../src/wizards/phase4cTemplates';
import { generateDocxBytes } from '../src/wizards/docxExporter';
import { getStatutoryEntry } from '../src/data/statutoryReader';

describe('Phase 4C — 6 Additional Bilingual Kannada-English DOCX Wizards (Total 9)', () => {
  it('exposes exactly 6 new Phase 4C wizard tabs with bilingual labels', () => {
    expect(PHASE4C_WIZARDS).toHaveLength(6);
    for (const w of PHASE4C_WIZARDS) {
      expect(w.kn.length).toBeGreaterThan(3);
      expect(w.en.length).toBeGreaterThan(3);
    }
  });

  it('computes Karnataka Art. 30(1)(i) 11-month residential stamp duty with strict ₹500 cap', () => {
    expect(estimateKa11mResidentialStampDuty(5000, 20000)).toBe(375); // (55k+20k)*0.5% = 375
    expect(estimateKa11mResidentialStampDuty(20000, 100000)).toBe(500); // capped at ₹500
  });

  it('builds complete 11-Month Rental Agreement in Kannada with zero linter warnings', () => {
    const doc = buildRental11mDoc(
      {
        landlordName: 'ಮಹೇಶ್ ರಾವ್',
        landlordAddress: 'ಜಯನಗರ, ಬೆಂಗಳೂರು',
        tenantName: 'ಕಿರಣ್ ಕುಮಾರ್',
        tenantAddress: 'ಮೈಸೂರು',
        propertyAddress: 'ನಂ. 45, 8ನೇ ಹಂತ, ಜೆಪಿ ನಗರ, ಬೆಂಗಳೂರು',
        city: 'ಬೆಂಗಳೂರು',
        startDate: '2026-12-20',
        monthlyRentInr: 18000,
        securityDepositInr: 80000,
        maintenanceInr: 2000,
        noticePeriodDays: 30,
        rentDueDay: 5,
        paintingDeductionClause: false
      },
      'kn'
    );
    expect(doc.linterWarnings).toHaveLength(0);
    expect(doc.statutoryBasis).toContain('Art. 30(1)(i)');
    expect(doc.sections.some((s) => s.paragraphs.some((p) => p.includes('Normal Wear & Tear')))).toBe(true);
  });

  it('flags overdue (>30 days) Bank Return Memo date in Sec. 138 Cheque Bounce Notice', () => {
    const overdue = buildCheque138NoticeDoc(
      {
        payeeName: 'ರವಿ ಕುಮಾರ್',
        payeeAddress: 'ಬೆಂಗಳೂರು',
        payeePhone: '9876543210',
        drawerName: 'ಸುನಿಲ್',
        drawerAddress: 'ಮಂಡ್ಯ',
        chequeNumber: '458912',
        chequeDate: '2026-08-01',
        chequeAmountInr: 150000,
        draweeBankBranch: 'SBI Jayanagar',
        returnMemoDate: '2026-09-01',
        dishonourReason: 'Funds Insufficient',
        underlyingDebtDetails: 'Hand loan advanced via bank transfer on 10-01-2026.'
      },
      'en'
    );
    expect(overdue.linterWarnings.some((w) => w.includes('30 days'))).toBe(true);
    expect(overdue.officialUrl).toBe('https://indiacode.gov.in/handle/123456789/548923');
  });

  it('builds valid Sec. 138 Demand Notice with 15-day statutory cure period when timely', () => {
    const today = new Date().toISOString().slice(0, 10);
    const timely = buildCheque138NoticeDoc(
      {
        payeeName: 'Anitha',
        payeeAddress: 'JP Nagar, Bengaluru',
        payeePhone: '9888888888',
        drawerName: 'Ramesh',
        drawerAddress: 'Mysuru',
        chequeNumber: '123456',
        chequeDate: today,
        chequeAmountInr: 75000,
        draweeBankBranch: 'Canara Bank, Bengaluru',
        returnMemoDate: today,
        dishonourReason: 'Funds Insufficient',
        underlyingDebtDetails: 'Payment towards invoice #44 for supply of stationery.'
      },
      'en'
    );
    expect(timely.linterWarnings).toHaveLength(0);
    expect(timely.sections.some((s) => s.paragraphs.some((p) => p.includes('15 (fifteen) clear days')))).toBe(true);
  });

  it('routes RTI Second Appeal to KSIC for Karnataka and CIC for Central with Sec. 20 prayer', () => {
    const ksic = buildRtiSecondAppealDoc(
      {
        jurisdiction: 'KARNATAKA_STATE',
        appellantName: 'ಪ್ರಕಾಶ್',
        appellantAddress: 'ಹುಬ್ಬಳ್ಳಿ',
        appellantPhone: '9999999999',
        publicAuthorityName: 'ತಹಶೀಲ್ದಾರ್ ಕಚೇರಿ',
        pioDetails: 'PIO, ತಹಶೀಲ್ದಾರ್ ಕಚೇರಿ',
        faaDetails: 'ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿ',
        originalRtiDate: '2026-09-01',
        firstAppealDate: '2026-10-10',
        faaOrderDate: '',
        infoSoughtSummary: 'ಪಹಣಿ ಮ್ಯುಟೇಷನ್ ಕಡತದ ದೃಢೀಕೃತ ಪ್ರತಿ',
        groundsOfAppeal: '45 ದಿನಗಳು ಕಳೆದರೂ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಅಧಿಕಾರಿ ಯಾವುದೇ ಆದೇಶ ನೀಡಿಲ್ಲ.',
        seekSec20Penalty: true
      },
      'kn'
    );
    expect(ksic.linterWarnings).toHaveLength(0);
    expect(ksic.officialUrl).toBe('https://kic.karnataka.gov.in');
    expect(ksic.sections.some((s) => s.paragraphs.some((p) => p.includes('₹25,000')))).toBe(true);

    const cic = buildRtiSecondAppealDoc(
      {
        jurisdiction: 'CENTRAL_GOVT',
        appellantName: 'Prakash',
        appellantAddress: 'Bengaluru',
        appellantPhone: '9999999999',
        publicAuthorityName: 'EPFO Regional Office',
        pioDetails: 'CPIO, EPFO',
        faaDetails: 'RPFC-I',
        originalRtiDate: '2026-09-01',
        firstAppealDate: '2026-10-10',
        faaOrderDate: '2026-11-10',
        infoSoughtSummary: 'PF transfer rejection noting copy',
        groundsOfAppeal: 'Incomplete and evasive information supplied beyond 30 days.',
        seekSec20Penalty: false
      },
      'en'
    );
    expect(cic.officialUrl).toContain('cic.gov.in');
    expect(cic.sections.some((s) => s.paragraphs.some((p) => p.includes('Sec. 20(1)')))).toBe(false);
  });

  it('enforces MWPSC Sec. 9(2) ₹10,000 warning and Sec. 23 Sudesh Chhikara advisory', () => {
    const doc = buildSeniorCitizenDoc(
      {
        applicantName: 'ಶಾರದಮ್ಮ',
        applicantAge: 74,
        applicantAddress: 'ಮಲ್ಲೇಶ್ವರಂ, ಬೆಂಗಳೂರು',
        applicantPhone: '9845000000',
        subDivisionName: 'ಬೆಂಗಳೂರು ಉತ್ತರ',
        district: 'ಬೆಂಗಳೂರು ನಗರ',
        respondentName: 'ರಾಜೇಶ್',
        respondentRelation: 'ಮಗ',
        respondentAddress: 'ಬೆಂಗಳೂರು',
        monthlyClaimInr: 15000,
        ownMonthlyIncomeInr: 0,
        neglectFacts: 'ಕಳೆದ 8 ತಿಂಗಳಿನಿಂದ ವೈದ್ಯಕೀಯ ಮತ್ತು ಆಹಾರ ವೆಚ್ಚ ನೀಡದೆ ನಿರ್ಲಕ್ಷ್ಯ ಮಾಡಿದ್ದಾರೆ.',
        includeSec23Relief: true,
        transferDeedDetails: 'Gift Deed 1234/2021',
        hasMaintenanceConditionInDeed: false
      },
      'kn'
    );
    expect(doc.linterWarnings.some((w) => w.includes('₹10,000'))).toBe(true);
    expect(doc.linterWarnings.some((w) => w.includes('Sec. 23'))).toBe(true);
  });

  it('enforces mandatory two independent witnesses in Simple Will (Sec. 63 ISA)', () => {
    const missingWitness = buildSimpleWillDoc(
      {
        testatorName: 'ರಾಮಣ್ಣ',
        testatorAge: 62,
        testatorAddress: 'ಬೆಂಗಳೂರು',
        city: 'ಬೆಂಗಳೂರು',
        executionDate: '2026-12-18',
        executorName: 'ಗೀತಾ',
        executorAddress: 'ಬೆಂಗಳೂರು',
        beneficiariesAndShares: 'ಪತ್ನಿ ಲಕ್ಷ್ಮಿ 100%',
        selfAcquiredAssetsList: 'ಸ್ವಯಾರ್ಜಿತ ಮನೆ, SBI ಖಾತೆ',
        witness1Name: 'ಸಾಕ್ಷಿ 1',
        witness2Name: ''
      },
      'kn'
    );
    expect(missingWitness.linterWarnings.some((w) => w.includes('Sec. 63'))).toBe(true);

    const completeWill = buildSimpleWillDoc(
      {
        testatorName: 'Ramanna',
        testatorAge: 62,
        testatorAddress: 'Bengaluru',
        city: 'Bengaluru',
        executionDate: '2026-12-18',
        executorName: 'Geetha',
        executorAddress: 'Bengaluru',
        beneficiariesAndShares: 'Spouse Lakshmi 100%',
        selfAcquiredAssetsList: 'Self-acquired flat No. 204, SBI savings account',
        witness1Name: 'Suresh',
        witness2Name: 'Mahesh'
      },
      'en'
    );
    expect(completeWill.linterWarnings).toHaveLength(0);
  });

  it('triggers Karnataka Registration Amendment 2025 warning if property sale is entered in SPA', () => {
    const saleAttempt = buildSpecialPoaDoc(
      {
        principalName: 'Nagaraj',
        principalAge: 45,
        principalAddress: 'Bengaluru',
        attorneyName: 'Ramesh',
        attorneyRelation: 'Friend',
        attorneyAddress: 'Bengaluru',
        city: 'Bengaluru',
        executionDate: '2026-12-18',
        specificPurpose: 'Authorise attorney to sell my residential plot in JP Nagar.',
        authorityOrBankName: 'Sub-Registrar Office',
        validUntilDate: '2027-06-30'
      },
      'en'
    );
    expect(saleAttempt.linterWarnings.some((w) => w.includes('17(1)(f)'))).toBe(true);

    const validSpa = buildSpecialPoaDoc(
      {
        principalName: 'ನಾಗರಾಜ್',
        principalAge: 45,
        principalAddress: 'ಬೆಂಗಳೂರು',
        attorneyName: 'ರಮೇಶ್',
        attorneyRelation: 'ಸಹೋದರ',
        attorneyAddress: 'ಬೆಂಗಳೂರು',
        city: 'ಬೆಂಗಳೂರು',
        executionDate: '2026-12-18',
        specificPurpose: 'ಗೃಹಸಾಲ ಮುಗಿದ ನಂತರ ಬ್ಯಾಂಕ್‌ನಿಂದ ಮೂಲ ದಾಖಲೆಗಳನ್ನು ಪಡೆಯಲು ಅಧಿಕಾರ.',
        authorityOrBankName: 'SBI Jayanagar',
        validUntilDate: '2027-03-31'
      },
      'kn'
    );
    expect(validSpa.linterWarnings).toHaveLength(0);
    expect(validSpa.statutoryBasis).toContain('Art. 41(b)');
  });

  it('exports all 6 new Kannada Phase 4C wizards as valid PK-signed .docx files', async () => {
    const docs = [
      buildRental11mDoc(
        {
          landlordName: 'ಎ',
          landlordAddress: 'ಬೆಂಗಳೂರು',
          tenantName: 'ಬಿ',
          tenantAddress: 'ಮೈಸೂರು',
          propertyAddress: 'ಜೆಪಿ ನಗರ',
          city: 'ಬೆಂಗಳೂರು',
          startDate: '2026-12-18',
          monthlyRentInr: 15000,
          securityDepositInr: 50000,
          maintenanceInr: 1000,
          noticePeriodDays: 30,
          rentDueDay: 5,
          paintingDeductionClause: true
        },
        'kn'
      ),
      buildCheque138NoticeDoc(
        {
          payeeName: 'ಎ',
          payeeAddress: 'ಬೆಂಗಳೂರು',
          payeePhone: '9000000000',
          drawerName: 'ಬಿ',
          drawerAddress: 'ಬೆಂಗಳೂರು',
          chequeNumber: '111222',
          chequeDate: '2026-12-10',
          chequeAmountInr: 50000,
          draweeBankBranch: 'SBI',
          returnMemoDate: '2026-12-15',
          dishonourReason: 'Funds Insufficient',
          underlyingDebtDetails: 'ಕಾನೂನುಬದ್ಧ ಬಾಕಿ ಹಣದ ಪಾವತಿಗಾಗಿ ನೀಡಿದ ಚೆಕ್.'
        },
        'kn'
      ),
      buildRtiSecondAppealDoc(
        {
          jurisdiction: 'KARNATAKA_STATE',
          appellantName: 'ಎ',
          appellantAddress: 'ಬೆಂಗಳೂರು',
          appellantPhone: '9000000000',
          publicAuthorityName: 'BBMP',
          pioDetails: 'PIO',
          faaDetails: 'FAA',
          originalRtiDate: '2026-09-01',
          firstAppealDate: '2026-10-10',
          faaOrderDate: '',
          infoSoughtSummary: 'ದಾಖಲೆ',
          groundsOfAppeal: 'ನಿಗದಿತ ಅವಧಿಯಲ್ಲಿ ಮಾಹಿತಿ ಸಿಕ್ಕಿಲ್ಲ.',
          seekSec20Penalty: true
        },
        'kn'
      ),
      buildSeniorCitizenDoc(
        {
          applicantName: 'ಅಮ್ಮ',
          applicantAge: 70,
          applicantAddress: 'ಬೆಂಗಳೂರು',
          applicantPhone: '9000000000',
          subDivisionName: 'ದಕ್ಷಿಣ',
          district: 'ಬೆಂಗಳೂರು',
          respondentName: 'ಮಗ',
          respondentRelation: 'ಮಗ',
          respondentAddress: 'ಬೆಂಗಳೂರು',
          monthlyClaimInr: 8000,
          ownMonthlyIncomeInr: 0,
          neglectFacts: 'ಪೋಷಣೆ ನಿರಾಕರಿಸಲಾಗಿದೆ.',
          includeSec23Relief: false,
          transferDeedDetails: '',
          hasMaintenanceConditionInDeed: false
        },
        'kn'
      ),
      buildSimpleWillDoc(
        {
          testatorName: 'ಎ',
          testatorAge: 60,
          testatorAddress: 'ಬೆಂಗಳೂರು',
          city: 'ಬೆಂಗಳೂರು',
          executionDate: '2026-12-18',
          executorName: 'ಬಿ',
          executorAddress: 'ಬೆಂಗಳೂರು',
          beneficiariesAndShares: 'ಸಿ 100%',
          selfAcquiredAssetsList: 'ಮನೆ',
          witness1Name: 'ಸಾಕ್ಷಿ 1',
          witness2Name: 'ಸಾಕ್ಷಿ 2'
        },
        'kn'
      ),
      buildSpecialPoaDoc(
        {
          principalName: 'ಎ',
          principalAge: 40,
          principalAddress: 'ಬೆಂಗಳೂರು',
          attorneyName: 'ಬಿ',
          attorneyRelation: 'ಸಹೋದರ',
          attorneyAddress: 'ಬೆಂಗಳೂರು',
          city: 'ಬೆಂಗಳೂರು',
          executionDate: '2026-12-18',
          specificPurpose: 'ಬ್ಯಾಂಕ್ ದಾಖಲೆ ಪಡೆಯಲು ಅಧಿಕಾರ.',
          authorityOrBankName: 'SBI',
          validUntilDate: '2027-01-31'
        },
        'kn'
      )
    ];

    for (const d of docs) {
      const bytes = await generateDocxBytes(d);
      expect(bytes.length).toBeGreaterThan(2000);
      expect(bytes[0]).toBe(0x50);
      expect(bytes[1]).toBe(0x4b);
      expect(d.officialUrl).toMatch(/^https:\/\//);
      expect(d.officialUrl).not.toContain('indiacode.nic.in');
    }
  });

  it('provides StatutoryContextBar entries for calculators and all 6 new Phase 4C wizards', () => {
    const ids = [
      'calculators',
      'rental-11m',
      'cheque-138',
      'rti-second-appeal',
      'senior-citizen',
      'simple-will',
      'special-poa'
    ];
    for (const id of ids) {
      const entry = getStatutoryEntry(id);
      expect(entry).not.toBeNull();
      expect(entry!.sections.length).toBeGreaterThanOrEqual(3);
      expect(entry!.officialDeepUrl).toMatch(/^https:\/\//);
    }
  });
});