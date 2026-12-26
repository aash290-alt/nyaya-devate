import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  SearchCheck,
  Share2,
  ShieldAlert,
  XCircle
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { CollapsibleSection } from './CollapsibleSection';
import {
  ECOURTS_CNR_VERIFY_URL,
  FAKE_VS_REAL_NOTICE_ROWS,
  build1930CallScript,
  buildFamilyScamAlertText,
  validateCnrNumber
} from '../utils/icsCalendar';

export function AntiScamNoticeShield({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [cnrInput, setCnrInput] = useState('');
  const [copiedKey, setCopiedKey] = useState<'alert' | 'script' | null>(null);

  const cnrResult = cnrInput.trim() ? validateCnrNumber(cnrInput) : null;
  const waShareHref = `https://wa.me/?text=${encodeURIComponent(buildFamilyScamAlertText(lang))}`;

  async function handleCopy(kind: 'alert' | 'script') {
    const text = kind === 'alert' ? buildFamilyScamAlertText(lang) : build1930CallScript(lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(kind);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard may be unavailable in headless environments
    }
  }

  return (
    <div className="space-y-4">
      <CollapsibleSection
        lang={lang}
        icon={<SearchCheck className="w-4 h-4 text-gold-300" />}
        title={
          isKn
            ? 'ನಕಲಿ ಕೋರ್ಟ್ ನೋಟಿಸ್ ಪರಿಶೀಲಕ — 16-ಅಕ್ಷರ eCourts CNR ತಪಾಸಣೆ'
            : 'Fake Court Notice Shield — 16-Character eCourts CNR Format Verifier'
        }
        subtitle={
          isKn
            ? 'WhatsApp / PDF ನೋಟಿಸ್‌ನಲ್ಲಿರುವ 16-ಅಕ್ಷರ ಕೇಸ್ ಸಂಖ್ಯೆ ನಿಜವೇ ಎಂದು 2 ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ.'
            : 'Verify in 2 seconds whether a suspicious PDF/WhatsApp case number matches official eCourts CNR format.'
        }
        badge={isKn ? 'CNR ಪರಿಶೀಲಕ' : 'CNR Check'}
      >
        <div className="flex flex-wrap gap-2.5">
          <input
            type="text"
            value={cnrInput}
            onChange={(e) => setCnrInput(e.target.value)}
            placeholder={isKn ? 'CNR ನಮೂದಿಸಿ (ಉದಾ: KABG010012342026)' : 'Enter 16-char CNR (e.g., KABG010012342026)'}
            className="flex-1 min-w-0 w-full sm:w-auto sm:min-w-[220px] rounded-xl bg-navy-950 border border-gold-500/30 px-3.5 py-2 text-xs text-ivory font-mono placeholder:font-kannada placeholder:text-slateMuted/70 focus:outline-none focus:border-gold-400"
          />
          <button
            type="button"
            onClick={() => setCnrInput('KABG010012342026')}
            className="px-3 py-2 rounded-xl bg-navy-950 border border-ivory/15 hover:border-gold-400/50 text-[11px] font-semibold text-ivory/90 transition"
          >
            {isKn ? 'ನಿಜವಾದ ಮಾದರಿ' : 'Valid Sample'}
          </button>
          <button
            type="button"
            onClick={() => setCnrInput('CBI-ARREST-2026')}
            className="px-3 py-2 rounded-xl bg-navy-950 border border-rose-500/35 hover:border-rose-400 text-[11px] font-semibold text-rose-200 transition"
          >
            {isKn ? 'ನಕಲಿ ಮಾದರಿ' : 'Fake Sample'}
          </button>
          <a
            href={ECOURTS_CNR_VERIFY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-navy-950 border border-gold-500/35 hover:border-gold-400 text-xs font-semibold text-gold-200 transition"
          >
            <span>{isKn ? 'ಅಧಿಕೃತ eCourts' : 'Official eCourts'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {cnrResult && (
          <div
            className={`rounded-xl p-3.5 border text-xs flex items-start gap-2.5 leading-relaxed ${
              cnrResult.valid
                ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-100'
                : 'bg-rose-950/40 border-rose-500/45 text-rose-100'
            }`}
          >
            {cnrResult.valid ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <div className="font-mono text-[11px] opacity-90">{cnrResult.normalized}</div>
              <p>{isKn ? cnrResult.messageKn : cnrResult.messageEn}</p>
            </div>
          </div>
        )}
      </CollapsibleSection>

      <CollapsibleSection
        lang={lang}
        icon={<ShieldAlert className="w-4 h-4 text-red-400" />}
        title={
          isKn
            ? 'ನಕಲಿ "Digital Arrest" ಬೆದರಿಕೆ vs ನಿಜವಾದ ಕಾನೂನು ಪ್ರಕ್ರಿಯೆ (5-ಅಂಶ ತುಲನೆ)'
            : 'Fake "Digital Arrest" Scam vs Real Indian Legal Procedure (5-Point Guide)'
        }
        subtitle={
          isKn
            ? 'ಹಿರಿಯ ನಾಗರಿಕರ ರಕ್ಷಣೆ, 1930 ಕರೆ ಪಟ್ಟಿ ಮತ್ತು ಕುಟುಂಬದ WhatsApp ಎಚ್ಚರಿಕೆ ಸಂದೇಶ.'
            : 'Family & senior citizen shield, 1930 emergency call checklist, and WhatsApp share.'
        }
        badge={isKn ? 'ಕುಟುಂಬ ರಕ್ಷಣೆ' : 'Family Shield'}
        badgeClassName="bg-red-500/15 border-red-500/35 text-red-200"
        borderClassName="border-red-500/30"
      >
        <div className="space-y-2.5">
          {FAKE_VS_REAL_NOTICE_ROWS.map((row) => (
            <div
              key={row.topicEn}
              className="rounded-xl bg-navy-950/75 border border-ivory/10 p-3.5 grid md:grid-cols-12 gap-3 text-xs"
            >
              <div className="md:col-span-3 font-bold text-gold-300">
                {isKn ? row.topicKn : row.topicEn}
              </div>
              <div className="md:col-span-4 text-rose-200/95 flex items-start gap-1.5 leading-relaxed">
                <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                <span>{isKn ? row.fakeKn : row.fakeEn}</span>
              </div>
              <div className="md:col-span-5 text-emerald-200/95 flex items-start gap-1.5 leading-relaxed">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{isKn ? row.realKn : row.realEn}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="no-print pt-2 border-t border-ivory/10 flex flex-wrap items-center gap-2.5">
          <a
            href={waShareHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-xs font-bold text-emerald-100 transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            {isKn ? 'ಕುಟುಂಬದ WhatsApp ಗೆ ಎಚ್ಚರಿಕೆ ಹಂಚಿ' : 'Share Scam Alert on WhatsApp'}
          </a>
          <button
            type="button"
            onClick={() => handleCopy('alert')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-navy-950 border border-gold-500/35 hover:border-gold-400 text-xs font-semibold text-gold-200 transition"
          >
            {copiedKey === 'alert' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedKey === 'alert'
              ? isKn
                ? 'ಎಚ್ಚರಿಕೆ ಕಾಪಿ ಆಗಿದೆ ✓'
                : 'Alert Copied ✓'
              : isKn
                ? 'ಎಚ್ಚರಿಕೆ ಸಂದೇಶ ಕಾಪಿ'
                : 'Copy Family Alert'}
          </button>
          <button
            type="button"
            onClick={() => handleCopy('script')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-navy-950 border border-ivory/20 hover:border-gold-400/50 text-xs font-semibold text-ivory/90 transition"
          >
            {copiedKey === 'script' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedKey === 'script'
              ? isKn
                ? '1930 ಪಟ್ಟಿ ಕಾಪಿ ಆಗಿದೆ ✓'
                : '1930 Checklist Copied ✓'
              : isKn
                ? '1930 ಕರೆ ವಿವರ ಪಟ್ಟಿ ಕಾಪಿ'
                : 'Copy 1930 Call Checklist'}
          </button>
        </div>
      </CollapsibleSection>
    </div>
  );
}