import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  KARNATAKA_GRIEVANCE_TRACKS,
  buildGrievanceBriefText,
  matchGrievanceTracks
} from '../src/data/karnatakaGrievanceData';
import {
  POST_DEMISE_PHASES,
  POST_DEMISE_TASKS,
  buildPostDemiseSummaryText,
  evaluatePostDemiseProgress
} from '../src/data/postDemiseKitData';

const APPROVED_OFFICIAL_URLS = new Set([
  'https://ipgrs.karnataka.gov.in/',
  'https://rtionline.karnataka.gov.in',
  'https://e-jagriti.gov.in/',
  'https://kaveri.karnataka.gov.in/',
  'https://landrecords.karnataka.gov.in/',
  'https://bbmpeaasthi.karnataka.gov.in/',
  'https://eaasthi.karnataka.gov.in/',
  'https://eswathu.karnataka.gov.in/',
  'https://ksp.karnataka.gov.in/',
  'https://karnataka.nalsa.gov.in/',
  'https://cybercrime.gov.in',
  'https://kic.karnataka.gov.in',
  'https://labour.gov.in'
]);

describe('Karnataka Government Grievance Router & Post-Demise Family Kit', () => {
  const root = process.cwd();
  const grDataSrc = fs.readFileSync(path.join(root, 'src/data/karnatakaGrievanceData.ts'), 'utf8');
  const grUiSrc = fs.readFileSync(path.join(root, 'src/components/KarnatakaGrievanceRouterPanel.tsx'), 'utf8');
  const pdDataSrc = fs.readFileSync(path.join(root, 'src/data/postDemiseKitData.ts'), 'utf8');
  const pdUiSrc = fs.readFileSync(path.join(root, 'src/components/PostDemiseFamilyKitPanel.tsx'), 'utf8');
  const guidesViewSrc = fs.readFileSync(path.join(root, 'src/components/WeeklyGuidesView.tsx'), 'utf8');

  it('defines 8 Karnataka & Central grievance tracks with 3-level escalation ladders and required documents', () => {
    expect(KARNATAKA_GRIEVANCE_TRACKS.length).toBe(8);
    for (const track of KARNATAKA_GRIEVANCE_TRACKS) {
      expect(track.levels.length).toBe(3);
      expect(track.docsKn.length).toBeGreaterThanOrEqual(3);
      expect(track.docsEn.length).toBeGreaterThanOrEqual(3);
      expect(track.helplineCode.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('routes natural Kannada & English voice/text queries to the right Karnataka authority', () => {
    expect(matchGrievanceTracks('ಸಕಾಲ ವಿಳಂಬ')[0]?.id).toBe('sakala-service-delay');
    expect(matchGrievanceTracks('RERA builder delay')[0]?.id).toBe('rera-builder-delay');
    expect(matchGrievanceTracks('ಲೋಕಾಯುಕ್ತ ಲಂಚ')[0]?.id).toBe('lokayukta-corruption');
    expect(matchGrievanceTracks('ಪೌತಿ ಖಾತಾ')[0]?.id).toBe('revenue-property-khata');
  });

  it('builds bilingual grievance escalation summary with statutory basis & BCI Rule 36 note', () => {
    const sakala = KARNATAKA_GRIEVANCE_TRACKS[0];
    const knBrief = buildGrievanceBriefText(sakala, 'kn');
    const enBrief = buildGrievanceBriefText(sakala, 'en');
    expect(knBrief).toContain('Sakala Services Act, 2011');
    expect(knBrief).toContain('BCI Rule 36');
    expect(enBrief).toContain('1902');
    expect(enBrief).toContain('BCI Rule 36');
  });

  it('defines 4 chronological post-demise phases covering 14 Karnataka family tasks', () => {
    expect(POST_DEMISE_PHASES.length).toBe(4);
    expect(POST_DEMISE_TASKS.length).toBe(14);
    const validPhases = new Set(POST_DEMISE_PHASES.map((p) => p.id));
    for (const task of POST_DEMISE_TASKS) {
      expect(validPhases.has(task.phaseId)).toBe(true);
      expect(task.titleKn.length).toBeGreaterThan(8);
      expect(task.titleEn.length).toBeGreaterThan(8);
    }
  });

  it('evaluates post-demise checklist progress accurately and generates bilingual checklist summary', () => {
    const empty = evaluatePostDemiseProgress([]);
    expect(empty.completedCount).toBe(0);
    expect(empty.percent).toBe(0);

    const half = evaluatePostDemiseProgress(POST_DEMISE_TASKS.slice(0, 7).map((t) => t.id));
    expect(half.completedCount).toBe(7);
    expect(half.percent).toBe(50);

    const full = evaluatePostDemiseProgress(POST_DEMISE_TASKS.map((t) => t.id));
    expect(full.percent).toBe(100);

    const knSummary = buildPostDemiseSummaryText(['pd-death-cert'], 'kn');
    const enSummary = buildPostDemiseSummaryText(['pd-death-cert'], 'en');
    expect(knSummary).toContain('[✓]');
    expect(knSummary).toContain('BCI Rule 36');
    expect(enSummary).toContain('BCI Rule 36');
  });

  it('includes current statutory rules in Post-Demise Kit (21-day RBD, Banking Act 2025, KLR Pauthi Khata, RTO Form 31, IT Sec 159)', () => {
    expect(pdDataSrc).toContain('21-day free window');
    expect(pdDataSrc).toContain('Banking Laws (Amendment) Act, 2025');
    expect(pdDataSrc).toContain('Karnataka Land Revenue Act, 1964');
    expect(pdDataSrc).toContain('Form 31');
    expect(pdDataSrc).toContain('Sec. 159');
  });

  it('uses strictly verified existing official HTTPS URLs only (zero unverified or dead domains)', () => {
    const combined = [grDataSrc, grUiSrc, pdDataSrc, pdUiSrc].join('\n');
    const foundUrls = combined.match(/https?:\/\/[^\s'"`]+/g) ?? [];
    expect(foundUrls.length).toBeGreaterThan(0);
    for (const rawUrl of foundUrls) {
      const cleaned = rawUrl.replace(/[),.;]+$/, '');
      expect(APPROVED_OFFICIAL_URLS.has(cleaned)).toBe(true);
    }
  });

  it('wires both panels cleanly inside WeeklyGuidesView sub-tabs while preserving Guides & ForumTriageCard', () => {
    expect(guidesViewSrc).toContain('<KarnatakaGrievanceRouterPanel');
    expect(guidesViewSrc).toContain('<PostDemiseFamilyKitPanel');
    expect(guidesViewSrc).toContain('<ForumTriageCard');
    expect(guidesViewSrc).toContain("viewTab === 'triage'");
  });

  it('integrates smooth ReadAloudButton, VoiceMicButton, 44px touch targets & zero version clutter', () => {
    for (const ui of [grUiSrc, pdUiSrc]) {
      expect(ui).toContain('min-h-[44px]');
      expect(ui).toContain('<ReadAloudButton');
      expect(ui).toContain('formatNarrationScript');
      expect(ui).toContain('BCI Rule 36');
      expect(/\b(v0\.2|v0\.3|Wave\s*1|Beta)\b/i.test(ui)).toBe(false);
    }
    expect(grUiSrc).toContain('<VoiceMicButton');
  });

  it('stays 100% browser-local with zero fetch, XMLHttpRequest, or axios calls', () => {
    for (const src of [grDataSrc, grUiSrc, pdDataSrc, pdUiSrc]) {
      expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
    }
  });
});