import { describe, it, expect } from 'vitest';
import {
  STATUTORY_GRATUITY_CAP,
  MWPSC_MONTHLY_CAP,
  calculateKarnatakaStampDuty,
  calculateConsumerForumFee,
  calculateStatutoryGratuity,
  calculateLegalInterest,
  calculateMaintenanceWorksheet,
  diffDaysUtc
} from '../src/data/calculatorsData';

describe('Phase 4A — Practical Legal Calculators (100% Statutory Precision)', () => {
  it('computes Karnataka general urban sale deed (5.60% duty + 2% reg fee) using max(consideration, guidance)', () => {
    const res = calculateKarnatakaStampDuty({
      instrument: 'sale-general',
      areaZone: 'urban-bbmp',
      considerationValue: 4800000,
      guidanceValue: 6000000
    });
    expect(res.assessableValue).toBe(6000000);
    expect(res.baseStampDuty).toBe(300000);
    expect(res.cessAmount).toBe(30000);
    expect(res.surchargeAmount).toBe(6000);
    expect(res.totalStampDuty).toBe(336000);
    expect(res.effectiveStampPercent).toBe(5.6);
    expect(res.registrationFee).toBe(120000);
    expect(res.grandTotal).toBe(456000);
  });

  it('computes Karnataka first-time residential flat concessional slabs (2% <=20L, 3% <=45L) & rural 3% surcharge', () => {
    const flat20 = calculateKarnatakaStampDuty({
      instrument: 'sale-first-flat',
      areaZone: 'urban-bbmp',
      considerationValue: 2000000,
      guidanceValue: 1800000
    });
    expect(flat20.baseStampRatePercent).toBe(2);
    expect(flat20.totalStampDuty).toBe(44800); // 2.24%
    expect(flat20.registrationFee).toBe(40000); // 2%

    const flat40Rural = calculateKarnatakaStampDuty({
      instrument: 'sale-first-flat',
      areaZone: 'rural-gp',
      considerationValue: 4000000,
      guidanceValue: 4000000
    });
    expect(flat40Rural.baseStampRatePercent).toBe(3);
    expect(flat40Rural.surchargeRateOnDutyPercent).toBe(3);
    expect(flat40Rural.totalStampDuty).toBe(135600); // 3.39%
  });

  it('computes Karnataka family gift deed fixed statutory stamp duty by area zone', () => {
    const bbmp = calculateKarnatakaStampDuty({
      instrument: 'gift-family',
      areaZone: 'urban-bbmp',
      considerationValue: 0,
      guidanceValue: 9000000
    });
    expect(bbmp.baseStampDuty).toBe(5000);
    expect(bbmp.totalStampDuty).toBe(5600);
    expect(bbmp.isFixedRegistrationEstimate).toBe(true);

    const rural = calculateKarnatakaStampDuty({
      instrument: 'gift-family',
      areaZone: 'rural-gp',
      considerationValue: 0,
      guidanceValue: 2500000
    });
    expect(rural.baseStampDuty).toBe(1000);
    expect(rural.totalStampDuty).toBe(1130);
  });

  it('assigns exact Consumer Commission forum (2021 Rules) and Rule 7 filing fees', () => {
    expect(calculateConsumerForumFee(500000)).toMatchObject({ forum: 'DISTRICT', filingFee: 0 });
    expect(calculateConsumerForumFee(500001)).toMatchObject({ forum: 'DISTRICT', filingFee: 200 });
    expect(calculateConsumerForumFee(5000000)).toMatchObject({ forum: 'DISTRICT', filingFee: 1000 });
    expect(calculateConsumerForumFee(5000001)).toMatchObject({ forum: 'STATE', filingFee: 2000 });
    expect(calculateConsumerForumFee(20000000)).toMatchObject({ forum: 'STATE', filingFee: 2500 });
    expect(calculateConsumerForumFee(25000000)).toMatchObject({
      forum: 'NATIONAL',
      filingFee: 3000,
      needsEjagritiCheck: true
    });
  });

  it('applies Payment of Gratuity Act Sec. 4(2) 15/26 formula and >6-month rounding rule strictly', () => {
    const sixY7M = calculateStatutoryGratuity({
      lastDrawnBasicPlusDa: 52000,
      years: 5,
      months: 7,
      exitReason: 'resignation_retirement',
      isCoveredEstablishment: true
    });
    expect(sixY7M.eligible).toBe(true);
    expect(sixY7M.effectiveYears).toBe(6);
    expect(sixY7M.rawGratuity).toBe(180000);

    const fiveY6M = calculateStatutoryGratuity({
      lastDrawnBasicPlusDa: 52000,
      years: 5,
      months: 6,
      exitReason: 'resignation_retirement',
      isCoveredEstablishment: true
    });
    expect(fiveY6M.effectiveYears).toBe(5);
    expect(fiveY6M.rawGratuity).toBe(150000);
  });

  it('enforces ₹20 lakh gratuity statutory cap, 5-year rule, 4y8m borderline note, and death waiver', () => {
    const capped = calculateStatutoryGratuity({
      lastDrawnBasicPlusDa: 260000,
      years: 20,
      months: 0,
      exitReason: 'resignation_retirement',
      isCoveredEstablishment: true
    });
    expect(capped.rawGratuity).toBe(3000000);
    expect(capped.payableStatutoryGratuity).toBe(STATUTORY_GRATUITY_CAP);
    expect(capped.exceedsStatutoryCap).toBe(true);

    const borderline = calculateStatutoryGratuity({
      lastDrawnBasicPlusDa: 40000,
      years: 4,
      months: 9,
      exitReason: 'resignation_retirement',
      isCoveredEstablishment: true
    });
    expect(borderline.eligible).toBe(false);
    expect(borderline.borderline240DaysNote).toBe(true);

    const deathCase = calculateStatutoryGratuity({
      lastDrawnBasicPlusDa: 52000,
      years: 2,
      months: 0,
      exitReason: 'death_disablement',
      isCoveredEstablishment: true
    });
    expect(deathCase.eligible).toBe(true);
    expect(deathCase.payableStatutoryGratuity).toBe(60000);
  });

  it('computes exact UTC day counts and NI Act Sec. 80 (18%) & CPC Sec. 34 (6%) legal interest', () => {
    expect(diffDaysUtc('2025-01-01', '2026-01-01')).toBe(365);

    const ni = calculateLegalInterest({
      principal: 100000,
      annualRatePercent: 99, // preset overrides to 18%
      startDateIso: '2025-01-01',
      endDateIso: '2026-01-01',
      preset: 'ni-sec80'
    });
    expect(ni.appliedRatePercent).toBe(18);
    expect(ni.interestAmount).toBe(18000);
    expect(ni.totalPayable).toBe(118000);

    const cpc = calculateLegalInterest({
      principal: 200000,
      annualRatePercent: 24, // preset overrides to 6%
      startDateIso: '2025-01-01',
      endDateIso: '2026-01-01',
      preset: 'cpc-sec34'
    });
    expect(cpc.appliedRatePercent).toBe(6);
    expect(cpc.interestAmount).toBe(12000);
  });

  it('computes custom compound interest cleanly without NaN on reversed dates', () => {
    const rev = calculateLegalInterest({
      principal: 100000,
      annualRatePercent: 10,
      startDateIso: '2026-05-01',
      endDateIso: '2025-05-01',
      preset: 'custom-compound'
    });
    expect(rev.totalDays).toBe(0);
    expect(rev.interestAmount).toBe(0);

    const comp = calculateLegalInterest({
      principal: 100000,
      annualRatePercent: 10,
      startDateIso: '2024-01-01',
      endDateIso: '2025-12-31',
      preset: 'custom-compound'
    });
    expect(comp.totalDays).toBe(730);
    expect(comp.interestAmount).toBe(21000);
  });

  it('calculates Rajnesh v. Neha maintenance worksheet deficit & surplus accurately', () => {
    const res = calculateMaintenanceWorksheet({
      track: 'matrimonial-child',
      applicantMonthlyIncome: 12000,
      housingRent: 10000,
      foodUtilities: 8000,
      medicalCare: 2000,
      childEducationCare: 6000,
      respondentMonthlyIncome: 80000,
      respondentMandatoryOutflow: 20000
    });
    expect(res.totalEssentialExpenses).toBe(26000);
    expect(res.applicantNetDeficit).toBe(14000);
    expect(res.respondentDisposableSurplus).toBe(60000);
    expect(res.exceedsMwpscCap).toBe(false);
  });

  it('flags MWPSC Act Sec. 9(2) ₹10,000 cap when senior citizen deficit exceeds cap', () => {
    const sr = calculateMaintenanceWorksheet({
      track: 'senior-citizen',
      applicantMonthlyIncome: 2000,
      housingRent: 6000,
      foodUtilities: 5000,
      medicalCare: 4000,
      childEducationCare: 0,
      respondentMonthlyIncome: 70000,
      respondentMandatoryOutflow: 20000
    });
    expect(sr.mwpscStatutoryCap).toBe(MWPSC_MONTHLY_CAP);
    expect(sr.applicantNetDeficit).toBe(13000);
    expect(sr.exceedsMwpscCap).toBe(true);
    expect(sr.recommendedForumEn).toContain('BNSS Sec. 144');
  });

  it('uses verified official links without legacy indiacode.nic.in or homepage-only indiacode links', () => {
    const urls = [
      calculateKarnatakaStampDuty({ instrument: 'sale-general', areaZone: 'urban-bbmp', considerationValue: 1000000, guidanceValue: 1000000 }).officialUrl,
      calculateConsumerForumFee(100000).officialUrl,
      calculateStatutoryGratuity({ lastDrawnBasicPlusDa: 30000, years: 5, months: 0, exitReason: 'resignation_retirement', isCoveredEstablishment: true }).officialUrl,
      calculateLegalInterest({ principal: 10000, annualRatePercent: 18, startDateIso: '2025-01-01', endDateIso: '2026-01-01', preset: 'ni-sec80' }).officialUrl,
      calculateMaintenanceWorksheet({ track: 'senior-citizen', applicantMonthlyIncome: 0, housingRent: 5000, foodUtilities: 3000, medicalCare: 2000, childEducationCare: 0, respondentMonthlyIncome: 50000, respondentMandatoryOutflow: 10000 }).officialUrl
    ];
    for (const u of urls) {
      expect(u).toMatch(/^https:\/\//);
      expect(u).not.toContain('indiacode.nic.in');
      expect(u).not.toMatch(/^https:\/\/indiacode\.gov\.in\/?$/);
    }
  });

  it('enforces BCI Rule 36 ethical guardrails with zero fabricated alimony percentages', () => {
    const mat = calculateMaintenanceWorksheet({
      track: 'matrimonial-child',
      applicantMonthlyIncome: 0,
      housingRent: 10000,
      foodUtilities: 5000,
      medicalCare: 1000,
      childEducationCare: 4000,
      respondentMonthlyIncome: 100000,
      respondentMandatoryOutflow: 20000
    });
    const combined = (mat.guidanceKn + ' ' + mat.guidanceEn).toLowerCase();
    expect(combined).toContain('no fixed statutory percentage');
    expect(combined).not.toContain('ai lawyer');
    expect(combined).not.toContain('win probability');
  });

  it('states exact Karnataka Stamp Act Art. 28(b) family definition including daughter-in-law', () => {
    const gift = calculateKarnatakaStampDuty({
      instrument: 'gift-family',
      areaZone: 'urban-bbmp',
      considerationValue: 0,
      guidanceValue: 5000000
    });
    expect(gift.noteEn).toContain('daughter-in-law');
    expect(gift.noteEn).toContain('predeceased son or daughter');
    expect(gift.noteKn).toContain('ಸೊಸೆ');
  });

  it('clarifies non-mandatory status for <10 employee gratuity estimates', () => {
    const uncov = calculateStatutoryGratuity({
      lastDrawnBasicPlusDa: 40000,
      years: 6,
      months: 8,
      exitReason: 'resignation_retirement',
      isCoveredEstablishment: false
    });
    expect(uncov.effectiveYears).toBe(6); // no >6m rounding in 15/30 formula
    expect(uncov.rawGratuity).toBe(120000);
    expect(uncov.statusEn).toContain('not statutorily mandatory');
    expect(uncov.statusKn).toContain('ಕಡ್ಡಾಯವಾಗಿ ಅನ್ವಯಿಸುವುದಿಲ್ಲ');
  });
});