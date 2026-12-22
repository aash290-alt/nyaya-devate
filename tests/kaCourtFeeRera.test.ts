import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  calculateKaCourtFee,
  calculateReraDelayInterest
} from '../src/data/kaCourtFeeReraEngine';

describe('Phase 2.7 — Karnataka Court Fee & RERA Delay Interest Calculator', () => {
  it('computes progressive Ad Valorem fee accurately for ₹10,00,000 claim (Schedule I Art. 1)', () => {
    const res = calculateKaCourtFee({ suitType: 'ad-valorem', claimValue: 1000000 });
    // 15k*2.5% (375) + 60k*7.5% (4500) + 1.75L*7% (12250) + 2.5L*6.5% (16250) + 5L*6% (30000) = 63,375
    expect(res.courtFee).toBe(63375);
    expect(res.lokAdalatRefund).toBe(63375);
  });

  it('computes fixed ₹200 fee for joint-possession partition suit above ₹5L (Sec. 35(2))', () => {
    const res = calculateKaCourtFee({ suitType: 'partition-joint', claimValue: 2500000 });
    expect(res.courtFee).toBe(200);
    expect(res.statutoryRefEn).toContain('35(2)');
  });

  it('computes fixed ₹100 fee for joint-possession partition suit up to ₹5L', () => {
    const res = calculateKaCourtFee({ suitType: 'partition-joint', claimValue: 400000 });
    expect(res.courtFee).toBe(100);
  });

  it('computes minimum ₹25 fee for bare injunction suit (Sec. 26(c))', () => {
    const res = calculateKaCourtFee({ suitType: 'injunction-bare', claimValue: 1000 });
    expect(res.courtFee).toBe(25);
  });

  it('computes RERA delay interest at SBI MCLR + 2% for 1 full year (365 days)', () => {
    const res = calculateReraDelayInterest({
      amountPaid: 1000000,
      promisedDate: '2025-01-01',
      actualOrTodayDate: '2026-01-01',
      sbiMclrPercent: 8.7
    });
    expect(res.delayDays).toBe(365);
    expect(res.statutoryRatePercent).toBe(10.7);
    expect(res.totalInterest).toBe(107000);
    expect(res.totalRefundWithInterest).toBe(1107000);
  });

  it('returns zero delay interest when actual date is on or before promised date', () => {
    const res = calculateReraDelayInterest({
      amountPaid: 5000000,
      promisedDate: '2026-12-31',
      actualOrTodayDate: '2026-06-01',
      sbiMclrPercent: 8.7
    });
    expect(res.delayDays).toBe(0);
    expect(res.totalInterest).toBe(0);
    expect(res.totalRefundWithInterest).toBe(5000000);
  });

  it('handles negative claim or payment amounts safely without NaN', () => {
    const fee = calculateKaCourtFee({ suitType: 'ad-valorem', claimValue: -1000 });
    const rera = calculateReraDelayInterest({
      amountPaid: -50000,
      promisedDate: '2025-01-01',
      actualOrTodayDate: '2026-01-01',
      sbiMclrPercent: 8.7
    });
    expect(fee.courtFee).toBe(0);
    expect(rera.totalInterest).toBe(0);
    expect(Number.isNaN(rera.monthlyInterest)).toBe(false);
  });

  it('wires KaCourtFeeReraPanel as 7th tab inside CalculatorsHubView.tsx', () => {
    const hubSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/components/CalculatorsHubView.tsx'),
      'utf8'
    );
    expect(hubSrc).toContain("import { KaCourtFeeReraPanel } from './KaCourtFeeReraPanel';");
    expect(hubSrc).toContain("'court-rera'");
    expect(hubSrc).toContain('<KaCourtFeeReraPanel lang={lang} />');
  });
});