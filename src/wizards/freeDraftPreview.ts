import type { GeneratedDocument } from './types';

const LOCKED_SECTION_HEADING =
  /prayer|relief|verification|signature|execution|final demand|legal action|grounds of appeal|annexures?|enclosures?|evidence|ಕೋರಿಕೆ|ಪ್ರಾರ್ಥನೆ|ಪರಿಹಾರ|ಸತ್ಯಾಪನೆ|ಸಹಿ|ದೃಢೀಕರಣ|ಕಾನೂನು ಕ್ರಮ|ಸಾಕ್ಷ್ಯ|ಲಗತ್ತು/i;

const STATUTORY_CITATION =
  /(?:\b(?:(?:sections?|sec\.?|articles?|art\.?)\s*\d[\w()./-]*(?:\s*(?:of\s+)?(?:BNSS|BNS|BSA|IPC|CrPC|CPC|NI Act|RERA|SARFAESI|TPA|HMA|CPA|IT Act|Registration Act|Limitation Act|Indian Succession Act|Karnataka Stamp Act))?|(?:BNSS|BNS|BSA|IPC|CrPC|CPC|NI Act|RERA|SARFAESI|TPA|HMA|CPA|IT Act|Registration Act|Limitation Act|Indian Succession Act|Karnataka Stamp Act)(?:\s*,?\s*\d{4})?(?:\s*[-—]\s*(?:sections?|secs?\.?|articles?|arts?\.?)\s*[\dA-Za-z()./&,-]+)?)|(?:ಸೆಕ್ಷನ್|ಕಲಂ)\s*\d[\w()./-]*(?:\s*(?:BNSS|BNS|BSA|IPC|CrPC|ಕಾಯ್ದೆ))?)/i;

function trimBeforeCitation(text: string): string {
  const citationIndex = text.search(STATUTORY_CITATION);
  return (citationIndex < 0 ? text : text.slice(0, citationIndex)).trim();
}

function withoutTitleCitation(text: string): string {
  const citationPattern = new RegExp(STATUTORY_CITATION.source, 'gi');
  return text
    .replace(citationPattern, '')
    .replace(/\s+(?:under|ಅಡಿ)\s*$/i, '')
    .replace(/^\s*ಅಡಿ\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function createFreeDraftPreview(document: GeneratedDocument): GeneratedDocument {
  const totalTextLength = document.sections.reduce(
    (total, section) =>
      total + section.heading.length + section.paragraphs.reduce((sum, paragraph) => sum + paragraph.length, 0),
    0
  );
  const characterLimit = Math.floor(totalTextLength * 0.38);
  const firstFactsSectionIndex = document.sections.findIndex((section) =>
    /facts?|incident|ಸತ್ಯಾಂಶ|ಘಟನೆಯ ವಿವರ/i.test(section.heading)
  );
  const preFactsLimit =
    firstFactsSectionIndex > 0
      ? characterLimit - Math.floor(characterLimit * 0.22)
      : characterLimit;
  let visibleCharacters = 0;
  const sections: GeneratedDocument['sections'] = [];

  for (const [sectionIndex, section] of document.sections.entries()) {
    if (LOCKED_SECTION_HEADING.test(section.heading)) break;
    const sectionLimit =
      firstFactsSectionIndex >= 0 && sectionIndex >= firstFactsSectionIndex
        ? characterLimit
        : preFactsLimit;
    if (sectionIndex < firstFactsSectionIndex && visibleCharacters >= sectionLimit) continue;
    const heading = trimBeforeCitation(section.heading);
    if (!heading) break;
    const paragraphs: string[] = [];

    for (const paragraph of section.paragraphs) {
      const safeParagraph = trimBeforeCitation(paragraph);
      if (!safeParagraph) continue;
      const isFirstParagraph = paragraphs.length === 0;
      const remaining = sectionLimit - visibleCharacters - (isFirstParagraph ? heading.length : 0);
      if (remaining <= 0) break;
      const visibleParagraph =
        safeParagraph.length > remaining
          ? `${safeParagraph.slice(0, Math.max(0, remaining - 1)).trimEnd()}…`
          : safeParagraph;
      paragraphs.push(visibleParagraph);
      visibleCharacters += (isFirstParagraph ? heading.length : 0) + visibleParagraph.length;
      if (visibleParagraph.length < safeParagraph.length || visibleCharacters >= sectionLimit) break;
    }

    if (paragraphs.length > 0) sections.push({ heading, paragraphs });
    if (sectionIndex >= firstFactsSectionIndex && firstFactsSectionIndex >= 0) break;
    if (visibleCharacters >= sectionLimit && sectionIndex >= firstFactsSectionIndex) break;
    if (paragraphs.length === 0 && sectionIndex >= firstFactsSectionIndex) break;
  }

  return {
    ...document,
    title:
      withoutTitleCitation(document.title) ||
      (document.lang === 'kn' ? 'ಅರ್ಜಿ ಕರಡು' : 'Application Draft'),
    subtitle: '',
    statutoryBasis: '',
    officialUrl: '',
    sections,
    checklist: [],
    linterWarnings: [],
    disclaimer: ''
  };
}
