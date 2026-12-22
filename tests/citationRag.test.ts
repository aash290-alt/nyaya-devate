import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  VERIFIED_STATUTE_CORPUS,
  queryCitationLockedExplainer
} from '../src/data/citationRagEngine';
import { onRequestPost } from '../functions/api/legal-explain';

describe('Phase 3.12 — Citation-Locked Legal Explainer (BNS/BNSS/BSA RAG + Cloudflare Worker)', () => {
  it('contains at least 15 verified bilingual statutory provisions', () => {
    expect(VERIFIED_STATUTE_CORPUS.length).toBeGreaterThanOrEqual(15);
    for (const entry of VERIFIED_STATUTE_CORPUS) {
      expect(entry.citation.length).toBeGreaterThan(5);
      expect(entry.titleKn.length).toBeGreaterThan(5);
      expect(entry.summaryKn.length).toBeGreaterThan(20);
      expect(entry.stepsKn.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('maps legacy IPC 420 cheating query strictly to BNS Section 318', () => {
    const res = queryCitationLockedExplainer('What is the new BNS section for IPC 420 cheating?');
    expect(res.status).toBe('answered');
    expect(res.citationLocked).toBe(true);
    expect(res.primary?.id).toBe('bns-318-cheating');
    expect(res.primary?.citation).toContain('318');
  });

  it('maps WhatsApp electronic evidence query strictly to BSA Section 63', () => {
    const res = queryCitationLockedExplainer('WhatsApp ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕೋರ್ಟ್ ಸಾಕ್ಷ್ಯ BSA 63');
    expect(res.status).toBe('answered');
    expect(res.primary?.id).toBe('bsa-63-electronic');
    expect(res.primary?.oldLawRef).toContain('65B');
  });

  it('distinguishes BNSS 482 Anticipatory Bail from BNSS 528 Quashing', () => {
    const bail = queryCitationLockedExplainer('Anticipatory bail CrPC 438 BNSS 482');
    expect(bail.primary?.id).toBe('bnss-482-bail');

    const quash = queryCitationLockedExplainer('How to quash false FIR in High Court BNSS 528?');
    expect(quash.primary?.id).toBe('bnss-528-quash');
  });

  it('answers Kannada citizen queries for Zero FIR and ancestral daughter property share', () => {
    const fir = queryCitationLockedExplainer('ಪೊಲೀಸ್ ಠಾಣೆ FIR ನಿರಾಕರಿಸಿದರೆ ಏನು ಮಾಡಬೇಕು?');
    expect(fir.status).toBe('answered');
    expect(fir.primary?.id).toBe('bnss-173-fir');

    const prop = queryCitationLockedExplainer('ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿಯಲ್ಲಿ ಹೆಣ್ಣು ಮಗಳ ಪಾಲು ಎಷ್ಟು?');
    expect(prop.status).toBe('answered');
    expect(prop.primary?.id).toBe('hsa-6-daughter');
  });

  it('blocks hallucination via out-of-corpus guard for unrelated queries', () => {
    const res = queryCitationLockedExplainer('quantum spaceship banana recipe on mars');
    expect(res.status).toBe('out-of-corpus');
    expect(res.citationLocked).toBe(true);
    expect(res.primary).toBeNull();
    expect(res.citations).toHaveLength(0);
  });

  it('returns verified JSON response from Cloudflare Worker onRequestPost', async () => {
    const req = new Request('https://nyayadevate.in/api/legal-explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: 'Sec 138 cheque bounce timeline', lang: 'en' })
    });
    const resp = await onRequestPost({ request: req, env: {} });
    expect(resp.status).toBe(200);
    const data = (await resp.json()) as { status: string; citation: string; citationLocked: boolean };
    expect(data.status).toBe('answered');
    expect(data.citationLocked).toBe(true);
    expect(data.citation).toContain('138');
  });

  it('returns 400 from Cloudflare Worker when query is empty', async () => {
    const req = new Request('https://nyayadevate.in/api/legal-explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: '   ', lang: 'kn' })
    });
    const resp = await onRequestPost({ request: req, env: {} });
    expect(resp.status).toBe(400);
  });

  it('keeps client CitationExplainerTool 100% offline with zero network fetch calls', () => {
    const toolSrc = fs.readFileSync(path.join(process.cwd(), 'src/phase2/CitationExplainerTool.tsx'), 'utf8');
    expect(toolSrc).not.toContain('fetch(');
  });

  it('wires CitationExplainerTool as the 9th kit into Phase2Hub.tsx', () => {
    const hubSrc = fs.readFileSync(path.join(process.cwd(), 'src/phase2/Phase2Hub.tsx'), 'utf8');
    expect(hubSrc).toContain("import { CitationExplainerTool } from './CitationExplainerTool';");
    expect(hubSrc).toContain("'citation-ai'");
    expect(hubSrc).toContain('<CitationExplainerTool lang={lang} />');
  });
});