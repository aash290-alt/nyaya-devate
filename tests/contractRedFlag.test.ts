import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { scanContractRedFlags } from '../src/data/contractRedFlagEngine';

describe('Phase 3.11 — Contract Red-Flag Scanner (Rental / Property / Employment)', () => {
  it('flags illegal utility cutoff, deposit forfeiture, and unregistered 24-month rental lease', () => {
    const rental = `24 months lease notarized unregistered. Landlord may forfeit entire security deposit,
    disconnect water and electricity supply, and enter the premises at any time without prior notice.`;
    const res = scanContractRedFlags(rental, 'rental');
    expect(res.verdict).toBe('high-risk');
    expect(res.highCount).toBeGreaterThanOrEqual(2);
    expect(res.flags.some((f) => f.id === 'rent-utility-cut')).toBe(true);
    expect(res.flags.some((f) => f.id === 'rent-deposit-forfeit')).toBe(true);
    expect(res.flags.some((f) => f.id === 'rent-unregistered-long')).toBe(true);
  });

  it('flags employment original certificate retention, Sec. 27 non-compete, and punitive service bond', () => {
    const emp = `Employee must deposit original educational certificates. Service bond penalty Rs. 3,00,000 if you resign.
    Employee shall not join any competitor for 2 years.`;
    const res = scanContractRedFlags(emp, 'auto');
    expect(res.detectedDomain).toBe('employment');
    expect(res.verdict).toBe('high-risk');
    expect(res.flags.some((f) => f.id === 'emp-original-certs')).toBe(true);
    expect(res.flags.some((f) => f.id === 'emp-non-compete')).toBe(true);
    expect(res.flags.some((f) => f.id === 'emp-punitive-bond')).toBe(true);
  });

  it('flags GPA title transfer (Suraj Lamp) and cash above Rs. 2 lakh (Sec. 269ST) in property deeds', () => {
    const prop = `Transfer ownership via GPA notarized sale agreement. Cash payment of Rs. 8,00,000.
    Forfeit entire advance with no refund even if title fails.`;
    const res = scanContractRedFlags(prop, 'property');
    expect(res.verdict).toBe('high-risk');
    expect(res.flags.some((f) => f.id === 'prop-gpa-notary')).toBe(true);
    expect(res.flags.some((f) => f.id === 'prop-cash-269st')).toBe(true);
    expect(res.flags.some((f) => f.id === 'prop-forfeit-advance')).toBe(true);
  });

  it('detects Kannada contract red-flag clauses accurately', () => {
    const knText = `ಬಾಡಿಗೆ ಒಪ್ಪಂದ: ಠೇವಣಿ ಮುಟ್ಟುಗೋಲು ಹಾಕಿಕೊಳ್ಳಲಾಗುವುದು ಮತ್ತು ನೀರು ವಿದ್ಯುತ್ ಕಡಿತ ಮಾಡಲಾಗುವುದು.`;
    const res = scanContractRedFlags(knText, 'auto');
    expect(res.detectedDomain).toBe('rental');
    expect(res.verdict).toBe('high-risk');
    expect(res.flags.length).toBeGreaterThanOrEqual(2);
  });

  it('scores a clean, balanced agreement as low-risk with safe clauses counted', () => {
    const cleanLease = `11-month residential rental agreement on Karnataka e-stamp paper.
    Mutual written notice of 1 month. Security deposit refund within 15 days. Signed before two witnesses. Courts at Bengaluru jurisdiction.`;
    const res = scanContractRedFlags(cleanLease, 'rental');
    expect(res.verdict).toBe('low-risk');
    expect(res.riskScore).toBe(0);
    expect(res.safeClausesFound).toBeGreaterThanOrEqual(4);
  });

  it('handles empty text safely without throwing', () => {
    const res = scanContractRedFlags('   ');
    expect(res.verdict).toBe('empty');
    expect(res.flags).toHaveLength(0);
  });

  it('keeps ContractRedFlagTool and engine 100% offline with zero network fetch calls', () => {
    const toolSrc = fs.readFileSync(path.join(process.cwd(), 'src/phase2/ContractRedFlagTool.tsx'), 'utf8');
    const engSrc = fs.readFileSync(path.join(process.cwd(), 'src/data/contractRedFlagEngine.ts'), 'utf8');
    expect(toolSrc).not.toContain('fetch(');
    expect(engSrc).not.toContain('fetch(');
  });

  it('wires ContractRedFlagTool into Phase2Hub.tsx as contract-redflag module', () => {
    const hubSrc = fs.readFileSync(path.join(process.cwd(), 'src/phase2/Phase2Hub.tsx'), 'utf8');
    expect(hubSrc).toContain("import { ContractRedFlagTool } from './ContractRedFlagTool';");
    expect(hubSrc).toContain("'contract-redflag'");
    expect(hubSrc).toContain('<ContractRedFlagTool lang={lang} />');
  });
});