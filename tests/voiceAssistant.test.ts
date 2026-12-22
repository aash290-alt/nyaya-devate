import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  formatNarrationScript,
  getSpeechLocale,
  isSpeechOutputSupported,
  isVoiceInputSupported,
  normalizeVoiceTranscript,
  pickVoiceForLang,
  prepareTextForSpeech,
  scoreVoiceForLang,
  splitTextIntoSpeechChunks
} from '../src/utils/voiceAssistant';

describe('Kannada & English Voice Legal Assistant (Browser-Local Speech)', () => {
  const root = process.cwd();
  const utilSrc = fs.readFileSync(path.join(root, 'src/utils/voiceAssistant.ts'), 'utf8');
  const ctrlSrc = fs.readFileSync(path.join(root, 'src/components/VoiceControls.tsx'), 'utf8');
  const triageSrc = fs.readFileSync(path.join(root, 'src/components/SituationTriageWidget.tsx'), 'utf8');
  const glossarySrc = fs.readFileSync(path.join(root, 'src/components/GlossaryView.tsx'), 'utf8');
  const guidesSrc = fs.readFileSync(path.join(root, 'src/components/WeeklyGuidesView.tsx'), 'utf8');

  it('maps Kannada to kn-IN and English to en-IN speech locales', () => {
    expect(getSpeechLocale('kn')).toBe('kn-IN');
    expect(getSpeechLocale('en')).toBe('en-IN');
  });

  it('normalizes spoken transcripts by trimming punctuation and extra spaces', () => {
    expect(normalizeVoiceTranscript('  ಬಾಡಿಗೆ   ಡೆಪಾಸಿಟ್.  ')).toBe('ಬಾಡಿಗೆ ಡೆಪಾಸಿಟ್');
    expect(normalizeVoiceTranscript('cheque bounce?! ')).toBe('cheque bounce');
  });

  it('preserves full Kannada sentences without choppy mid-sentence cuts while splitting very long guides cleanly', () => {
    const singleSentence =
      'ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ಎಫ್‌ಐಆರ್ ದಾಖಲಿಸಲು ನಿರಾಕರಿಸಿದರೆ ಬಿಎನ್‌ಎಸ್‌ಎಸ್ ಕಲಂ 173 ಅಡಿ ಎಸ್‌ಪಿ ಅವರಿಗೆ ಲಿಖಿತ ದೂರು ಕಳುಹಿಸಿ ಸ್ವೀಕೃತಿ ರಸೀದಿ ಪಡೆಯಿರಿ.';
    expect(splitTextIntoSpeechChunks(singleSentence).length).toBe(1);

    const longText = [singleSentence, singleSentence, singleSentence, singleSentence].join(' ');
    const chunks = splitTextIntoSpeechChunks(longText, 300);
    expect(chunks.length).toBeGreaterThanOrEqual(2);
    expect(chunks.join(' ')).toContain('173');
  });

  it('selects matching kn-IN / en-IN voice when available and degrades cleanly on empty voice lists', () => {
    expect(pickVoiceForLang('kn', [])).toBeNull();
    const fakeVoices = [
      { lang: 'en-US', name: 'English US' },
      { lang: 'kn-IN', name: 'Kannada India' },
      { lang: 'en-IN', name: 'English India' }
    ] as unknown as SpeechSynthesisVoice[];
    expect(pickVoiceForLang('kn', fakeVoices)?.lang).toBe('kn-IN');
    expect(pickVoiceForLang('en', fakeVoices)?.lang).toBe('en-IN');
  });

  it('strictly prioritizes Natural / Neural / Google Kannada voices over robotic local SAPI voices', () => {
    const knVoices = [
      { lang: 'kn-IN', name: 'Microsoft Gagan Desktop - Kannada (India)' },
      { lang: 'kn-IN', name: 'Google ಕನ್ನಡ' },
      { lang: 'kn-IN', name: 'Microsoft Sapna Online (Natural) - Kannada (India)' }
    ] as unknown as SpeechSynthesisVoice[];
    const chosen = pickVoiceForLang('kn', knVoices);
    expect(chosen?.name).toContain('Natural');
    expect(scoreVoiceForLang('kn', knVoices[2])).toBeGreaterThan(scoreVoiceForLang('kn', knVoices[0]));
    expect(scoreVoiceForLang('kn', knVoices[1])).toBeGreaterThan(scoreVoiceForLang('kn', knVoices[0]));
  });

  it('strictly prioritizes Indian English (en-IN) Natural voices over American Zira/David voices', () => {
    const enVoices = [
      { lang: 'en-US', name: 'Microsoft Zira - English (United States)' },
      { lang: 'en-US', name: 'Microsoft David - English (United States)' },
      { lang: 'en-IN', name: 'Microsoft Heera - English (India)' },
      { lang: 'en-IN', name: 'Microsoft Neerja Online (Natural) - English (India)' }
    ] as unknown as SpeechSynthesisVoice[];
    const chosen = pickVoiceForLang('en', enVoices);
    expect(chosen?.lang).toBe('en-IN');
    expect(chosen?.name).toContain('Neerja');
  });

  it('converts embedded English terms & helplines inside Kannada speech into flowing Kannada words (zero staccato gaps or English accent)', () => {
    const raw =
      'ನಕಲಿ ಪೊಲೀಸ್ / UPI ವಂಚನೆ (Digital Arrest) — BNSS Sec. 173, Zero FIR, e-Khata, Kaveri 2.0 ಮತ್ತು ₹500 ಗೆ 1930 ಕರೆ ಮಾಡಿ.';
    const spoken = prepareTextForSpeech(raw, 'kn');
    expect(spoken).toContain('ಯುಪಿಐ');
    expect(spoken).toContain('ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್');
    expect(spoken).toContain('ಬಿಎನ್‌ಎಸ್‌ಎಸ್');
    expect(spoken).toContain('ಕಲಂ 173');
    expect(spoken).toContain('ಜೀರೋ ಎಫ್‌ಐಆರ್');
    expect(spoken).toContain('ಇ-ಖಾತಾ');
    expect(spoken).toContain('ರೂಪಾಯಿ 500');
    expect(spoken).toContain('ಹತ್ತೊಂಬತ್ತು ಮೂವತ್ತು');
    expect(/[A-Za-z]/.test(spoken)).toBe(false);
  });

  it('converts property, consumer & court acronyms smoothly in Kannada speech (RTI, RPAD, SP/DCP, e-Jagriti, MWPSC)', () => {
    const raw = 'RTI, RPAD, SP/DCP, e-Jagriti, DLSA & MWPSC Act — 112 / 14567 / 15100.';
    const spoken = prepareTextForSpeech(raw, 'kn');
    expect(spoken).toContain('ಆರ್‌ಟಿಐ');
    expect(spoken).toContain('ಆರ್‌ಪಿಎಡಿ');
    expect(spoken).toContain('ಎಸ್‌ಪಿ ಅಥವಾ ಡಿಸಿಪಿ');
    expect(spoken).toContain('ಇ-ಜಾಗೃತಿ');
    expect(spoken).toContain('ನೂರಾ ಹನ್ನೆರಡು');
    expect(/[A-Za-z]/.test(spoken)).toBe(false);
  });

  it('expands legal abbreviations, currency & helpline numbers cleanly for Indian English speech', () => {
    const raw = 'File under BNSS Sec. 173 & claim ₹10,000 refund (e.g. Govt. portal) — call 1930 / 112.';
    const spoken = prepareTextForSpeech(raw, 'en');
    expect(spoken).toContain('Section 173');
    expect(spoken).toContain('Rupees 10,000');
    expect(spoken).toContain('Government');
    expect(spoken).toContain('19 30 or 1 1 2');
    expect(spoken).toContain(' and ');
  });

  it('formats natural bilingual step-by-step narration with Kannada ordinals (ಮೊದಲನೇ ಹೆಜ್ಜೆ / ಎರಡನೇ ಹೆಜ್ಜೆ)', () => {
    const knScript = formatNarrationScript('kn', {
      title: 'ಸೈಬರ್ ವಂಚನೆ ತಕ್ಷಣ ಕ್ರಮ',
      leadLabel: 'ಕಾಲಮಿತಿ',
      leadText: '1 ಗಂಟೆಯೊಳಗೆ ಕರೆ ಮಾಡಿ',
      steps: ['ಕರೆ ಕಟ್ ಮಾಡಿ', '1930 ಗೆ ಕರೆ ಮಾಡಿ']
    });
    expect(knScript).toContain('ಕಾಲಮಿತಿ: 1 ಗಂಟೆಯೊಳಗೆ ಕರೆ ಮಾಡಿ.');
    expect(knScript).toContain('ಮೊದಲನೇ ಹೆಜ್ಜೆ: ಕರೆ ಕಟ್ ಮಾಡಿ.');
    expect(knScript).toContain('ಎರಡನೇ ಹೆಜ್ಜೆ: 1930 ಗೆ ಕರೆ ಮಾಡಿ.');

    const enScript = formatNarrationScript('en', {
      title: 'Cyber Fraud Steps',
      leadLabel: 'Statutory window',
      leadText: 'Call within 1 hour',
      steps: ['Disconnect call', 'Dial 1930']
    });
    expect(enScript).toContain('Step 1: Disconnect call.');
    expect(enScript).toContain('Step 2: Dial 1930.');
  });

  it('pre-queues utterances with Chrome GC retention array to prevent mid-speech stuttering or freezes', () => {
    expect(utilSrc).toContain('let activeUtterances: SpeechSynthesisUtterance[] = [];');
    expect(utilSrc).toContain('for (const utter of activeUtterances)');
    expect(utilSrc).toContain('synth.speak(utter);');
    expect(utilSrc).toContain("addEventListener('voiceschanged'");
  });

  it('provides an inline speed control toggle while speaking without breaking mobile layout', () => {
    expect(ctrlSrc).toContain('SPEED_CYCLE');
    expect(ctrlSrc).toContain('handleCycleSpeed');
    expect(ctrlSrc).toContain('min-h-[44px]');
  });

  it('safely detects voice support in non-browser Node environments without throwing', () => {
    expect(typeof isVoiceInputSupported()).toBe('boolean');
    expect(typeof isSpeechOutputSupported()).toBe('boolean');
  });

  it('wires VoiceMicButton, ReadAloudButton and formatNarrationScript across Home Triage, Glossary, and Guides', () => {
    expect(triageSrc).toContain('<VoiceMicButton');
    expect(triageSrc).toContain('<ReadAloudButton');
    expect(triageSrc).toContain('formatNarrationScript');
    expect(glossarySrc).toContain('<VoiceMicButton');
    expect(guidesSrc).toContain('<ReadAloudButton');
    expect(guidesSrc).toContain('formatNarrationScript');
  });

  it('enforces 44px touch targets and no-print protection on voice controls', () => {
    expect(ctrlSrc).toContain('min-h-[44px]');
    expect(ctrlSrc).toContain('no-print');
    expect(ctrlSrc).toContain('aria-pressed');
  });

  it('stays 100% browser-local with zero external APIs, zero fetch calls, and zero version clutter', () => {
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(utilSrc)).toBe(false);
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(ctrlSrc)).toBe(false);
    expect(/https?:\/\//i.test(utilSrc)).toBe(false);
    expect(/\b(v0\.2|v0\.3|Wave\s*1|Beta)\b/i.test(ctrlSrc)).toBe(false);
  });
});