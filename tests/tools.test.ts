import { describe, it, expect } from 'vitest';
import {
  BNS_TRANSITIONS,
  evaluateTransitionDate,
  searchTransitions
} from '../src/data/bnsTransitions';
import {
  addCalendarDuration,
  calculateLimitation,
  LIMITATION_RULES
} from '../src/data/limitationRules';
import { assessFakeSummonsRisk } from '../src/data/cyberFraudRules';
import { BSA_ADMISSIBILITY_CAVEAT, BSA_CHECKLIST_ITEMS } from '../src/data/bsaEvidenceRules';
import {
  evaluateLegalAidEligibility,
  KARNATAKA_INCOME_LIMIT_INR,
  SUPREME_COURT_INCOME_LIMIT_INR
} from '../src/data/legalAidRules';

describe('Tool 1: IPC/CrPC/IEA <-> BNS/BNSS/BSA Substantive Comparator', () => {
  it('ensures every record has primary URL, effective date, lastVerifiedDate & substantive diff', () => {
    expect(BNS_TRANSITIONS.length).toBeGreaterThanOrEqual(15);
    for (const r of BNS_TRANSITIONS) {
      expect(r.officialUrl.startsWith('https://')).toBe(true);
      expect(r.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(r.keyChangesKn.length).toBeGreaterThan(20);
      expect(r.keyChangesEn.length).toBeGreaterThan(20);
    }
  });

  it('routes pre-July 1, 2024, hybrid, and post-July 1, 2024 dates accurately', () => {
    const pre = evaluateTransitionDate('2024-06-25', '2024-06-30');
    expect(pre.substantiveCode).toBe('IPC, 1860');
    expect(pre.proceduralCode).toBe('CrPC, 1973');

    const hybrid = evaluateTransitionDate('2024-06-25', '2024-07-05');
    expect(hybrid.substantiveCode).toBe('IPC, 1860');
    expect(hybrid.proceduralCode).toBe('BNSS, 2023');

    const post = evaluateTransitionDate('2024-07-01', '2024-07-01');
    expect(post.substantiveCode).toBe('BNS, 2023');
    expect(post.proceduralCode).toBe('BNSS, 2023');
    expect(post.evidenceCode).toBe('BSA, 2023');
  });

  it('finds IPC 420 -> BNS 318(4) and IEA 65B -> BSA 63 via bilingual search', () => {
    expect(searchTransitions('420')[0]?.newSection).toBe('318(4)');
    expect(searchTransitions('65B')[0]?.newSection).toBe('63');
    expect(searchTransitions('ವಂಚನೆ').length).toBeGreaterThan(0);
  });
});

describe('Tool 2: Exception-Aware Limitation Calculator', () => {
  it('handles UTC calendar math & leap-year month clamping accurately', () => {
    expect(addCalendarDuration('2024-01-31', 1, 'months')).toBe('2024-02-29');
    expect(addCalendarDuration('2025-01-31', 1, 'months')).toBe('2025-02-28');
    expect(addCalendarDuration('2025-05-10', 2, 'years')).toBe('2027-05-10');
  });

  it('calculates Consumer 2-year deadline and Money Suit 3-year non-condonable deadline', () => {
    const consumer = calculateLimitation('consumer-complaint', '2025-06-01', '2026-06-01');
    expect(consumer.deadlineDate).toBe('2027-06-01');
    expect(consumer.daysRemaining).toBe(365);
    expect(consumer.rule.sec5CondonationApplies).toBe(true);

    const money = calculateLimitation('money-recovery-suit', '2022-01-01', '2026-01-01');
    expect(money.deadlineDate).toBe('2025-01-01');
    expect(money.isExpired).toBe(true);
    expect(money.rule.sec5CondonationApplies).toBe(false);
  });

  it('builds complete NI Act Sec. 138 30d/15d/1m chain and includes exceptions on all rules', () => {
    const ni = calculateLimitation('cheque-bounce-138', '2026-12-01', '2026-12-10');
    expect(ni.chequeChain?.noticeDeadline).toBe('2026-12-31');
    expect(ni.chequeChain?.examplePaymentWindowEnd).toBe('2027-01-15');
    expect(ni.chequeChain?.exampleComplaintDeadline).toBe('2027-02-15');

    for (const r of LIMITATION_RULES) {
      expect(r.exceptionsKn.length).toBeGreaterThan(0);
      expect(r.exceptionsEn.length).toBeGreaterThan(0);
    }
  });
});

describe('Tool 3: Cyber Fraud & Digital Arrest Verifier', () => {
  it('flags Digital Arrest / verification-account demands as CRITICAL_SCAM', () => {
    expect(assessFakeSummonsRisk([]).level).toBe('LOW');
    expect(assessFakeSummonsRisk(['urgent-upi-link']).level).toBe('SUSPICIOUS');
    expect(assessFakeSummonsRisk(['video-arrest']).level).toBe('CRITICAL_SCAM');
    expect(assessFakeSummonsRisk(['money-verify']).level).toBe('CRITICAL_SCAM');
  });
});

describe('Tool 4: BSA Sec. 63 Evidence Readiness', () => {
  it('includes mandatory non-admissibility caveat and 5 readiness checks', () => {
    expect(BSA_CHECKLIST_ITEMS).toHaveLength(5);
    expect(BSA_ADMISSIBILITY_CAVEAT.en.toLowerCase()).toContain('does not automatically prove');
    expect(BSA_ADMISSIBILITY_CAVEAT.kn).toContain('ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಾಬೀತಾಗುವುದಿಲ್ಲ');
  });
});

describe('Tool 5: Official Free Legal Aid Eligibility Checker (Sec. 12 LSA Act)', () => {
  it('enforces Karnataka ₹3L and Supreme Court ₹5L statutory caps & Sec. 12 unconditional eligibility', () => {
    expect(KARNATAKA_INCOME_LIMIT_INR).toBe(300_000);
    expect(SUPREME_COURT_INCOME_LIMIT_INR).toBe(500_000);

    // Woman with high income -> eligible unconditionally under Sec. 12(c)
    const woman = evaluateLegalAidEligibility({
      selectedCategories: ['woman-child'],
      annualIncomeInr: 1_500_000,
      courtLevel: 'KARNATAKA_COURTS'
    });
    expect(woman.eligible).toBe(true);
    expect(woman.basisClause).toContain('Sec. 12(c)');

    // General citizen ₹2.8L in Karnataka -> eligible under Sec. 12(h)
    const kaEligible = evaluateLegalAidEligibility({
      selectedCategories: [],
      annualIncomeInr: 280_000,
      courtLevel: 'KARNATAKA_COURTS'
    });
    expect(kaEligible.eligible).toBe(true);
    expect(kaEligible.basisClause).toBe('Sec. 12(h)');

    // General citizen ₹4L -> ineligible in Karnataka courts, eligible in Supreme Court
    const kaOver = evaluateLegalAidEligibility({
      selectedCategories: [],
      annualIncomeInr: 400_000,
      courtLevel: 'KARNATAKA_COURTS'
    });
    expect(kaOver.eligible).toBe(false);

    const scEligible = evaluateLegalAidEligibility({
      selectedCategories: [],
      annualIncomeInr: 400_000,
      courtLevel: 'SUPREME_COURT'
    });
    expect(scEligible.eligible).toBe(true);
  });
});