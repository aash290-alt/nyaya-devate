import { useState } from 'react';
import { BookOpen, Search, ExternalLink, X, Scale, ChevronDown } from 'lucide-react';
import type { Lang } from '../i18n/config';
import { VoiceMicButton } from './VoiceControls';
import {
  GLOSSARY_META,
  GLOSSARY_TERMS,
  GLOSSARY_TOTAL_COUNT,
  searchGlossary,
  type GlossaryCategory
} from '../data/glossary';
import { CourtroomPhrasebookPanel } from './CourtroomPhrasebookPanel';

const PAGE_SIZE = 30;

export function GlossaryView({ lang }: { lang: Lang }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GlossaryCategory | 'ALL'>('ALL');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const items = searchGlossary(query, category);
  const visibleItems = items.slice(0, visibleCount);
  const remaining = Math.max(0, items.length - visibleItems.length);

  const countByCategory = (cat: GlossaryCategory | 'ALL') =>
    cat === 'ALL'
      ? GLOSSARY_TOTAL_COUNT
      : GLOSSARY_TERMS.filter((t) => t.category === cat).length;

  const allCategories: Array<[GlossaryCategory | 'ALL', string, string]> = [
    ['ALL', 'ಎಲ್ಲಾ', 'All'],
    ['CRIMINAL', 'ಪೊಲೀಸ್ / BNS–BNSS', 'Criminal / BNS–BNSS'],
    ['CONSTITUTIONAL', 'ಸಂವಿಧಾನ & ರಿಟ್‌ಗಳು', 'Constitution & Writs'],
    ['LATIN_MAXIMS', 'ಲ್ಯಾಟಿನ್ ಕಾನೂನು ಸೂತ್ರಗಳು', 'Latin Legal Maxims'],
    ['CIVIL_COURT', 'ನ್ಯಾಯಾಲಯ / ಸಿವಿಲ್', 'Civil / Courts'],
    ['PROPERTY_KA', 'ಕರ್ನಾಟಕ ಆಸ್ತಿ / ಬಾಡಿಗೆ', 'Karnataka Property'],
    ['CONTRACT_FAMILY', 'ಒಪ್ಪಂದ & ಕೌಟುಂಬಿಕ', 'Contract & Family'],
    ['CONSUMER_RTI', 'ಗ್ರಾಹಕ / RTI / ಸೈಬರ್ / ಕಾರ್ಮಿಕ', 'Consumer / RTI / Cyber / Labour'],
    ['EVIDENCE_ADR', 'ಸಾಕ್ಷ್ಯ / ಲೋಕ ಅದಾಲತ್', 'Evidence / ADR']
  ];

  const categories = allCategories.filter(([val]) => val === 'ALL' || countByCategory(val) > 0);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setVisibleCount(PAGE_SIZE);
  };

  const handleCategoryChange = (val: GlossaryCategory | 'ALL') => {
    setCategory(val);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="space-y-6">
      {/* Header + Search + Category Filter Panel */}
      <section className="surface-panel p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-gold-300" />
            </div>
            <div className="w-full flex-1 min-w-0">
              <h2 className="text-base sm:text-xl font-bold text-gold-300 leading-[1.65] break-words">
                {lang === 'kn'
                  ? 'ಕನ್ನಡ–ಇಂಗ್ಲಿಷ್ ಕಾನೂನು ಶಬ್ದಕೋಶ (Legal Glossary)'
                  : 'Bilingual Kannada–English Legal Glossary'}
              </h2>
              <p className="text-xs text-slateMuted mt-0.5">
                {lang === 'kn'
                  ? 'ಸಂವಿಧಾನ, BNS/BNSS/BSA, ಲ್ಯಾಟಿನ್ ಸೂತ್ರಗಳು, ನ್ಯಾಯಾಲಯ ಮತ್ತು ಕರ್ನಾಟಕ ಆಸ್ತಿ ಪದಗಳ ಸರಳ ವಿವರಣೆ'
                  : 'Plain-language reference for Constitutional, BNS/BNSS/BSA, Latin Maxims & Karnataka property terms'}
              </p>
            </div>
          </div>

          <div className="self-start shrink-0 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="px-2.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-200 font-semibold">
              {items.length} / {GLOSSARY_TOTAL_COUNT} {lang === 'kn' ? 'ಪದಗಳು' : 'Terms'}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-navy-950/80 border border-gold-500/20 text-slateMuted">
              {lang === 'kn' ? 'ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ:' : 'Verified:'} {GLOSSARY_META.lastVerifiedDate}
            </span>
          </div>
        </div>

        {/* Search Input with Voice Search & Clear Action */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              aria-label={lang === 'kn' ? 'ಕಾನೂನು ಪದ ಹುಡುಕಿ' : 'Search legal term'}
              placeholder={
                lang === 'kn'
                  ? 'ಕಾನೂನು ಪದ ಹುಡುಕಿ ಅಥವಾ ಮಾತನಾಡಿ (ಉದಾ: FIR, ಖಾತಾ, Habeas Corpus, Default Bail)...'
                  : 'Search or speak legal term (e.g., FIR, Khata, Habeas Corpus, Default Bail)...'
              }
              className="surface-input pl-10 pr-10"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                aria-label={lang === 'kn' ? 'ಹುಡುಕಾಟ ಅಳಿಸಿ' : 'Clear search'}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-navy-800 hover:bg-navy-700 text-slateMuted hover:text-ivory flex items-center justify-center transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <VoiceMicButton lang={lang} onTranscript={handleQueryChange} />
        </div>

        {/* Scrollable Category Pills on Mobile, Wrapped on Desktop */}
        <div className="flex md:flex-wrap gap-2 overflow-x-auto md:overflow-visible no-scrollbar pb-1 md:pb-0 -mx-1 px-1 md:mx-0 md:px-0">
          {categories.map(([val, kn, en]) => {
            const active = category === val;
            const cnt = countByCategory(val);
            return (
              <button
                key={val}
                type="button"
                onClick={() => handleCategoryChange(val)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-gold-500 text-navy-950 border-gold-300 shadow-md shadow-gold-500/20'
                    : 'bg-navy-950/80 text-ivory/85 border-gold-500/20 hover:border-gold-400/50 hover:bg-navy-800'
                }`}
              >
                {lang === 'kn' ? `${kn} (${cnt})` : `${en} (${cnt})`}
              </button>
            );
          })}
        </div>
      </section>

      {/* Symmetrical 2-Column Term Cards or Clean Empty State */}
      {items.length === 0 ? (
        <div className="surface-panel p-8 text-center space-y-3">
          <Scale className="w-8 h-8 text-gold-400/70 mx-auto" />
          <p className="text-sm font-semibold text-ivory">
            {lang === 'kn'
              ? 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಕಾನೂನು ಪದ ಸಿಗಲಿಲ್ಲ.'
              : 'No matching legal terms found for your search.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('ALL');
              setVisibleCount(PAGE_SIZE);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold-500/20 border border-gold-400/40 text-xs font-semibold text-gold-200 hover:bg-gold-500/30 transition"
          >
            {lang === 'kn'
              ? `ಎಲ್ಲಾ ${GLOSSARY_TOTAL_COUNT} ಪದಗಳನ್ನು ತೋರಿಸಿ`
              : `Reset & Show All ${GLOSSARY_TOTAL_COUNT} Terms`}
          </button>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 gap-4">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="surface-panel p-5 flex flex-col justify-between gap-3 h-full hover:border-gold-400/45 transition"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div className="w-full flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-gold-300 leading-[1.65] break-words">
                        {lang === 'kn' ? item.termKn : item.termEn}
                      </h3>
                      <p className="text-[11px] text-slateMuted mt-0.5">
                        {lang === 'kn' ? item.termEn : item.termKn}
                      </p>
                    </div>
                    <span className="self-start shrink-0 text-[11px] px-2.5 py-0.5 rounded-lg bg-navy-950/90 text-gold-200/90 border border-gold-500/25">
                      {item.lawRef}
                    </span>
                  </div>
                  <div className="gold-divider opacity-60" />
                  <p className="text-xs sm:text-sm text-ivory/90 leading-relaxed">
                    {lang === 'kn' ? item.meaningKn : item.meaningEn}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {remaining > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gold-500/20 border border-gold-400/45 text-xs sm:text-sm font-semibold text-gold-200 hover:bg-gold-500/30 transition"
              >
                <ChevronDown className="w-4 h-4" />
                {lang === 'kn'
                  ? `ಇನ್ನಷ್ಟು ಪದಗಳನ್ನು ತೋರಿಸಿ (ಬಾಕಿ: ${remaining})`
                  : `Load More Terms (${remaining} remaining)`}
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(items.length)}
                className="px-4 py-2.5 rounded-xl bg-navy-900 border border-gold-500/25 text-xs font-semibold text-slateMuted hover:text-ivory transition"
              >
                {lang === 'kn' ? `ಎಲ್ಲಾ ${items.length} ತೋರಿಸಿ` : `Show All ${items.length}`}
              </button>
            </div>
          )}
        </>
      )}

      <CourtroomPhrasebookPanel lang={lang} />

      {/* Official Provenance Bar */}
      <div className="surface-card px-4 py-3 text-xs text-slateMuted flex flex-wrap items-center justify-between gap-2">
        <span>{GLOSSARY_META.officialSourceName}</span>
        <a
          href={GLOSSARY_META.officialUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-gold-300 hover:text-gold-200 font-semibold hover:underline"
        >
          India Code <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}