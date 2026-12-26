import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createFreeDraftPreview } from '../src/wizards/freeDraftPreview';
import { DraftPreviewBody } from '../src/wizards/DraftPreviewBody';
import type { GeneratedDocument } from '../src/wizards/types';

const draft: GeneratedDocument = {
  wizardId: 'police-bnss',
  lang: 'en',
  fileStem: 'sample-draft',
  title: 'Police Complaint under Section 173 BNSS',
  subtitle: 'BNS statutory citation',
  statutoryBasis: 'BNSS — Section 173',
  officialUrl: 'https://example.org',
  lastVerifiedDate: '2026-12-26',
  sections: [
    {
      heading: 'From and Party Details',
      paragraphs: [
        'Party details and opening facts: '.repeat(12),
        'Incident summary: '.repeat(12)
      ]
    },
    {
      heading: 'Facts and supporting information',
      paragraphs: ['Opening facts continue here. '.repeat(12)]
    },
    {
      heading: 'Prayer and Relief',
      paragraphs: ['LOCKED_PRAYER_TEXT must not be present.']
    },
    {
      heading: 'Verification and Signature',
      paragraphs: ['LOCKED_SIGNATURE_TEXT must not be present.']
    }
  ],
  checklist: ['LOCKED_CHECKLIST_TEXT'],
  linterWarnings: ['LOCKED_WARNING_TEXT'],
  disclaimer: 'LOCKED_DISCLAIMER_TEXT'
};

describe('free legal draft preview', () => {
  it('truncates the draft to at most 38% and never includes locked sections or supporting DOM data', () => {
    const preview = createFreeDraftPreview(draft);
    const markup = renderToStaticMarkup(
      createElement(DraftPreviewBody, { document: preview, lang: 'en', layoutMode: 'standard' })
    );
    const fullLength = draft.sections.reduce(
      (count, section) =>
        count + section.heading.length + section.paragraphs.reduce((sum, paragraph) => sum + paragraph.length, 0),
      0
    );
    const previewLength = preview.sections.reduce(
      (count, section) =>
        count + section.heading.length + section.paragraphs.reduce((sum, paragraph) => sum + paragraph.length, 0),
      0
    );

    expect(previewLength / fullLength).toBeLessThanOrEqual(0.38);
    expect(markup).not.toContain('LOCKED_PRAYER_TEXT');
    expect(markup).not.toContain('LOCKED_SIGNATURE_TEXT');
    expect(markup).not.toContain('LOCKED_CHECKLIST_TEXT');
    expect(markup).not.toContain('LOCKED_WARNING_TEXT');
    expect(markup).not.toContain('LOCKED_DISCLAIMER_TEXT');
    expect(markup).not.toContain('BNSS');
    expect(preview.sections.some((section) => /prayer|signature/i.test(section.heading))).toBe(false);
    expect(markup).toContain('Opening facts continue here.');
    expect(preview.title).toBe('Police Complaint');
  });

  it('renders the complete statutory draft for Pro preview data', () => {
    const markup = renderToStaticMarkup(
      createElement(DraftPreviewBody, { document: draft, lang: 'en', layoutMode: 'standard' })
    );
    expect(markup).toContain('LOCKED_PRAYER_TEXT');
    expect(markup).toContain('LOCKED_SIGNATURE_TEXT');
    expect(markup).toContain('BNSS');
  });
});
