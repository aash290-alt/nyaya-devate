import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  HEALTH_PILLARS,
  LEGAL_HEALTH_QUESTIONS,
  buildHealthActionPlanText,
  evaluateLegalHealth,
  type HealthAnswer
} from '../src/data/legalHealthCheckData';

describe('Preventive Family Legal Health Checkup (0-100 Score)', () => {
  const root = process.cwd();
  const dataSrc = fs.readFileSync(path.join(root, 'src/data/legalHealthCheckData.ts'), 'utf8');
  const panelSrc = fs.readFileSync(path.join(root, 'src/components/LegalHealthCheckPanel.tsx'), 'utf8');
  const appSrc = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');

  it('defines 12 bilingual questions across 5 pillars totaling exactly 100 base points', () => {
    expect(HEALTH_PILLARS.length).toBe(5);
    expect(LEGAL_HEALTH_QUESTIONS.length).toBe(12);
    const totalWeight = LEGAL_HEALTH_QUESTIONS.reduce((sum, q) => sum + q.weight, 0);
    expect(totalWeight).toBe(100);
    const pillarSum = HEALTH_PILLARS.reduce((sum, p) => sum + p.maxPoints, 0);
    expect(pillarSum).toBe(100);
  });

  it('computes 100 (STRONG) for all Yes and 0 (CRITICAL) for all No', () => {
    const allYes: Record<string, HealthAnswer> = {};
    const allNo: Record<string, HealthAnswer> = {};
    for (const q of LEGAL_HEALTH_QUESTIONS) {
      allYes[q.id] = 'yes';
      allNo[q.id] = 'no';
    }
    const resYes = evaluateLegalHealth(allYes);
    const resNo = evaluateLegalHealth(allNo);
    expect(resYes.score).toBe(100);
    expect(resYes.band).toBe('STRONG');
    expect(resYes.gaps.length).toBe(0);

    expect(resNo.score).toBe(0);
    expect(resNo.band).toBe('CRITICAL');
    expect(resNo.gaps.length).toBe(12);
  });

  it('fairly normalizes N/A items without penalizing citizens when a question does not apply', () => {
    const res = evaluateLegalHealth({
      'prop-ekhata': 'yes',
      'fin-rental': 'na',
      'prop-pauthi': 'na'
    });
    expect(res.score).toBe(100);
    expect(res.applicableCount).toBe(1);
    expect(res.answeredCount).toBe(3);
  });

  it('sorts HIGH priority (no) gaps ahead of MEDIUM (partial) gaps and formats bilingual action summary', () => {
    const res = evaluateLegalHealth({
      'prop-ekhata': 'partial',
      'succ-nominee': 'no',
      'cyb-scam': 'yes'
    });
    expect(res.gaps.length).toBe(2);
    expect(res.gaps[0].question.id).toBe('succ-nominee');
    expect(res.gaps[0].priority).toBe('HIGH');
    expect(res.gaps[1].question.id).toBe('prop-ekhata');
    expect(res.gaps[1].priority).toBe('MEDIUM');

    const knText = buildHealthActionPlanText(res, 'kn');
    const enText = buildHealthActionPlanText(res, 'en');
    expect(knText).toContain('BCI Rule 36');
    expect(enText).toContain('BCI Rule 36');
  });

  it('reflects verified current statutory rules (Banking Laws Amendment Act 2025, e-Khata, BSA 63, 1930)', () => {
    expect(dataSrc).toContain('Banking Laws (Amendment) Act, 2025');
    expect(dataSrc).toContain('e-Aasthi / e-Swathu');
    expect(dataSrc).toContain('BSA, 2023 Sec. 63(4)(c)');
    expect(dataSrc).toContain('1930');
  });

  it('has zero external unverified URLs, zero fetch calls, and zero version-label clutter', () => {
    expect(/https?:\/\//i.test(dataSrc)).toBe(false);
    expect(/https?:\/\//i.test(panelSrc)).toBe(false);
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(panelSrc)).toBe(false);
    expect(/\b(v0\.2|v0\.3|Wave\s*1|Beta)\b/i.test(panelSrc)).toBe(false);
  });

  it('renders inside a collapsed-by-default CollapsibleSection with 44px mobile touch targets', () => {
    expect(panelSrc).toContain('<CollapsibleSection');
    expect(panelSrc).toContain('defaultOpen={false}');
    expect(panelSrc).toContain('min-h-[44px]');
    expect(panelSrc).toContain('BCI Rule 36');
  });

  it('wires LegalHealthCheckPanel in App.tsx while preserving SituationTriageWidget above the 4 Situation cards', () => {
    expect(appSrc).toContain('<LegalHealthCheckPanel');
    const triageIdx = appSrc.indexOf('<SituationTriageWidget');
    const cardsIdx = appSrc.indexOf('Start Here Based on Your Situation');
    expect(triageIdx).toBeGreaterThan(-1);
    expect(cardsIdx).toBeGreaterThan(triageIdx);
  });
});