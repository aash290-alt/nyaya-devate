import { useState } from 'react';
import { BookMarked, Check, Copy, Search, X } from 'lucide-react';
import type { Lang } from '../i18n/config';
import { CollapsibleSection } from './CollapsibleSection';
import {
  COURTROOM_PHRASES,
  PHRASE_CATEGORIES,
  searchCourtroomPhrases,
  type PhraseCategory
} from '../data/courtroomPhrasebook';

export function CourtroomPhrasebookPanel({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<PhraseCategory | 'ALL'>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items = searchCourtroomPhrases(query, category);

  async function copyText(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable in headless environments
    }
  }

  return (
    <CollapsibleSection
      id="courtroom-kannada-phrasebook"
      lang={lang}
      icon={<BookMarked className="w-4 h-4 text-gold-300" />}
      title={
        isKn
          ? 'ನ್ಯಾಯಾಲಯ ಕನ್ನಡ ಪದಕೋಶ — 60 ಅಸಲಿ ಕೋರ್ಟ್ ವಾಕ್ಯಗಳು (Courtroom Phrasebook)'
          : 'Authentic Karnataka Courtroom Phrasebook — 60 Bilingual Drafting Phrases'
      }
      subtitle={
        isKn
          ? 'ದಾವೆ, ಲೀಗಲ್ ನೋಟಿಸ್, ಪ್ರಮಾಣಪತ್ರ, BNSS ಜಾಮೀನು & ಕಂದಾಯ ಅರ್ಜಿಗಳಲ್ಲಿ ಬಳಸುವ ನಿಖರ ನ್ಯಾಯಾಲಯ ಕನ್ನಡ ವಾಕ್ಯಗಳನ್ನು 1-ಕ್ಲಿಕ್ ಕಾಪಿ ಮಾಡಿ.'
          : '1-click copy verified Nyayalaya Kannada ↔ English drafting phrases for plaints, notices, affidavits, BNSS bail & property deeds.'
      }
      badge={`${COURTROOM_PHRASES.length} ${isKn ? 'ವಾಕ್ಯಗಳು' : 'Phrases'}`}
    >
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-gold-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isKn
                ? 'ಹುಡುಕಿ... ಉದಾ: without prejudice, ಚಕ್ಕುಬಂದಿ, ಯಥಾಸ್ಥಿತಿ, BNSS 482, RPAD...'
                : 'Search e.g. without prejudice, status quo, chakkubandi, BNSS 482, RPAD...'
            }
            className="w-full rounded-xl bg-navy-950/90 border border-gold-500/30 pl-10 pr-9 py-2 text-xs text-ivory placeholder:text-slateMuted/75 focus:outline-none focus:border-gold-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={isKn ? 'ತೆರವುಗೊಳಿಸಿ' : 'Clear'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slateMuted hover:text-ivory"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {PHRASE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={category === cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                category === cat.id
                  ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                  : 'bg-navy-950/75 border-ivory/15 text-ivory/80 hover:border-gold-500/40'
              }`}
            >
              {isKn ? cat.kn : cat.en}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-amber-200 bg-amber-950/30 border border-amber-500/35 rounded-xl px-3.5 py-2.5">
          {isKn
            ? 'ಯಾವುದೇ ಹೊಂದಾಣಿಕೆ ಸಿಗಲಿಲ್ಲ — ಬೇರೆ ಪದ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ "ಎಲ್ಲಾ" ವಿಭಾಗ ಆರಿಸಿ.'
            : 'No matching phrases — try another keyword or select "All".'}
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-3 pr-1">
          {items.map((p) => (
            <div
              key={p.id}
              className="rounded-xl bg-navy-950/85 border border-ivory/10 p-3.5 space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <p className="text-xs sm:text-sm font-bold text-gold-200 leading-snug">{p.kn}</p>
                <p className="text-xs text-ivory/90 font-serifLegal leading-snug">{p.en}</p>
                <p className="text-[11px] text-slateMuted leading-relaxed">
                  {isKn ? p.usageNoteKn : p.usageNoteEn}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-ivory/10">
                <button
                  type="button"
                  onClick={() => copyText(`${p.id}-kn`, p.kn)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-navy-900 border border-gold-500/30 hover:border-gold-400 text-[11px] font-semibold text-gold-200"
                >
                  {copiedId === `${p.id}-kn` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedId === `${p.id}-kn` ? '✓' : isKn ? 'ಕನ್ನಡ' : 'KN'}
                </button>
                <button
                  type="button"
                  onClick={() => copyText(`${p.id}-en`, p.en)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-navy-900 border border-ivory/15 hover:border-gold-400/50 text-[11px] font-semibold text-ivory/85"
                >
                  {copiedId === `${p.id}-en` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedId === `${p.id}-en` ? '✓' : 'EN'}
                </button>
                <button
                  type="button"
                  onClick={() => copyText(`${p.id}-both`, `${p.kn} (${p.en})`)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-navy-900 border border-emerald-500/30 hover:border-emerald-400 text-[11px] font-semibold text-emerald-200"
                >
                  {copiedId === `${p.id}-both` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedId === `${p.id}-both` ? '✓' : isKn ? 'ಎರಡೂ' : 'Both'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </CollapsibleSection>
  );
}