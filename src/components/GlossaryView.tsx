import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  BriefcaseBusiness,
  ChevronRight,
  FileText,
  Home,
  Landmark,
  Languages,
  Scale,
  Search,
  Shield,
  X,
  type LucideIcon
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  GLOSSARY_META,
  GLOSSARY_TERMS,
  GLOSSARY_TOTAL_COUNT,
  searchGlossary,
  type GlossaryCategory,
  type GlossaryTerm
} from '../data/glossary';
import { COURTROOM_PHRASES } from '../data/courtroomPhrasebook';
import { normalizeSeoPath } from '../data/seoRoutes';
import { useNyayaHistoryValue } from '../hooks/useNyayaHistoryValue';
import { readNyayaNavigationState } from '../navigationHistory';
import { FullScreenSpokeView } from './FullScreenSpokeView';
import { ReadAloudButton, VoiceMicButton } from './VoiceControls';
import { formatNarrationScript } from '../utils/voiceAssistant';
import { CourtroomPhrasebookPanel } from './CourtroomPhrasebookPanel';

type GlossarySectionId = GlossaryCategory | 'COURTROOM_PHRASES';

interface GlossarySection {
  id: GlossarySectionId;
  titleKn: string;
  titleEn: string;
  descriptionKn: string;
  descriptionEn: string;
  icon: LucideIcon;
}

const GLOSSARY_SECTIONS: readonly GlossarySection[] = [
  {
    id: 'PROPERTY_KA',
    titleKn: 'ಕರ್ನಾಟಕ ಆಸ್ತಿ & ಕುಟುಂಬ',
    titleEn: 'Karnataka Property & Family',
    descriptionKn: 'ಖಾತಾ, ಜಮೀನು, ಬಾಡಿಗೆ ಮತ್ತು ವಾರಸುದಾರಿಕೆ',
    descriptionEn: 'Khata, land, rent, and succession',
    icon: Home
  },
  {
    id: 'CRIMINAL',
    titleKn: 'ಕ್ರಿಮಿನಲ್ / BNS–BNSS',
    titleEn: 'Criminal / BNS–BNSS',
    descriptionKn: 'ಅಪರಾಧಗಳು, FIR ಮತ್ತು ಪೊಲೀಸ್ ಪ್ರಕ್ರಿಯೆ',
    descriptionEn: 'Offences, FIRs, and police procedure',
    icon: Shield
  },
  {
    id: 'CONSTITUTIONAL',
    titleKn: 'ಸಂವಿಧಾನ & ರಿಟ್‌ಗಳು',
    titleEn: 'Constitution & Writs',
    descriptionKn: 'ಮೂಲಭೂತ ಹಕ್ಕುಗಳು ಮತ್ತು ಸಾಂವಿಧಾನಿಕ ಪರಿಹಾರಗಳು',
    descriptionEn: 'Fundamental rights and constitutional remedies',
    icon: Landmark
  },
  {
    id: 'CIVIL_COURT',
    titleKn: 'ಸಿವಿಲ್ & ನ್ಯಾಯಾಲಯ',
    titleEn: 'Civil & Courts',
    descriptionKn: 'ದಾವೆ, ನ್ಯಾಯಾಲಯದ ಕ್ರಮ ಮತ್ತು ಪರಿಹಾರಗಳು',
    descriptionEn: 'Civil suits, court procedure, and remedies',
    icon: Scale
  },
  {
    id: 'CONTRACT_FAMILY',
    titleKn: 'ಒಪ್ಪಂದ & ಕೌಟುಂಬಿಕ ಕಾನೂನು',
    titleEn: 'Contracts & Family Law',
    descriptionKn: 'ಒಪ್ಪಂದಗಳು, ಹಕ್ಕುಗಳು ಮತ್ತು ಕುಟುಂಬ ವ್ಯವಹಾರಗಳು',
    descriptionEn: 'Contracts, rights, and family matters',
    icon: BriefcaseBusiness
  },
  {
    id: 'CONSUMER_RTI',
    titleKn: 'ಗ್ರಾಹಕ / RTI / ಸೈಬರ್',
    titleEn: 'Consumer / RTI / Cyber',
    descriptionKn: 'ಗ್ರಾಹಕ ಹಕ್ಕು, ಮಾಹಿತಿ ಹಕ್ಕು ಮತ್ತು ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ',
    descriptionEn: 'Consumer rights, information access, and digital safety',
    icon: FileText
  },
  {
    id: 'EVIDENCE_ADR',
    titleKn: 'ಸಾಕ್ಷ್ಯ / ಪರ್ಯಾಯ ವಿವಾದ ಪರಿಹಾರ',
    titleEn: 'Evidence / Dispute Resolution',
    descriptionKn: 'ಸಾಕ್ಷ್ಯ, ಮಧ್ಯಸ್ಥಿಕೆ ಮತ್ತು ಲೋಕ ಅದಾಲತ್',
    descriptionEn: 'Evidence, mediation, and Lok Adalat',
    icon: BookOpen
  },
  {
    id: 'LATIN_MAXIMS',
    titleKn: 'ಲ್ಯಾಟಿನ್ ಕಾನೂನು ಸೂತ್ರಗಳು',
    titleEn: 'Latin Legal Maxims',
    descriptionKn: 'ಪ್ರಮುಖ ಕಾನೂನು ತತ್ವಗಳ ಸರಳ ಅರ್ಥ',
    descriptionEn: 'Plain meanings of important legal principles',
    icon: Languages
  },
  {
    id: 'COURTROOM_PHRASES',
    titleKn: 'ನ್ಯಾಯಾಲಯದ ಕನ್ನಡ ವಾಕ್ಯಗಳು',
    titleEn: 'Courtroom Kannada Phrases',
    descriptionKn: 'ಕರ್ನಾಟಕ ನ್ಯಾಯಾಲಯಗಳಲ್ಲಿ ಬಳಸುವ ದ್ವಿಭಾಷಾ ಪದಪ್ರಯೋಗ',
    descriptionEn: 'Bilingual phrases used in Karnataka courts',
    icon: BookOpen
  }
];

const GLOSSARY_SECTION_IDS: readonly GlossarySectionId[] = GLOSSARY_SECTIONS.map(
  ({ id }) => id
);
const GLOSSARY_TERM_IDS: readonly string[] = GLOSSARY_TERMS.map(({ id }) => id);
const PHRASEBOOK_ROUTE = '/kannada-courtroom-phrasebook/';
const SEARCH_RESULT_LIMIT = 30;

function GlossaryTermRow({
  term,
  lang,
  onSelect
}: {
  term: GlossaryTerm;
  lang: Lang;
  onSelect: () => void;
}) {
  const isKn = lang === 'kn';
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`${isKn ? term.termKn : term.termEn} — ${isKn ? term.termEn : term.termKn}`}
      className="w-full min-h-12 px-3 py-2 rounded-xl border border-slate-200/80 dark:border-amber-200/15 bg-white/70 dark:bg-navy-950/55 hover:border-amber-500/50 flex items-center gap-2 text-left transition tactile-press"
    >
      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800 dark:text-ivory">
        {isKn ? term.termKn : term.termEn}
      </span>
      <span className="max-w-[42%] shrink truncate text-xs text-slate-500 dark:text-slateMuted">
        {isKn ? term.termEn : term.termKn}
      </span>
      <ChevronRight className="w-4 h-4 shrink-0 text-gold-500" />
    </button>
  );
}

export function GlossaryView({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const isPhrasebookRoute =
    typeof window !== 'undefined' &&
    normalizeSeoPath(window.location.pathname) === PHRASEBOOK_ROUTE;
  const initializedPhrasebookRoute = useRef(false);
  const [query, setQuery] = useState('');
  const [categoryQuery, setCategoryQuery] = useState('');
  const [visibleSearchCount, setVisibleSearchCount] = useState(SEARCH_RESULT_LIMIT);
  const [category, setCategory, backCategory] = useNyayaHistoryValue(
    'glossaryCategory',
    GLOSSARY_SECTION_IDS
  );
  const [termId, setTermId, backTerm] = useNyayaHistoryValue(
    'glossaryTerm',
    GLOSSARY_TERM_IDS
  );

  const searchResults = query.trim() ? searchGlossary(query) : [];
  const visibleSearchResults = searchResults.slice(0, visibleSearchCount);
  const activeSection = category
    ? GLOSSARY_SECTIONS.find((item) => item.id === category) ?? null
    : null;
  const categoryTerms =
    category && category !== 'COURTROOM_PHRASES'
      ? searchGlossary(categoryQuery, category)
      : [];
  const selectedTerm = termId
    ? GLOSSARY_TERMS.find((item) => item.id === termId) ?? null
    : null;

  useEffect(() => {
    if (!isPhrasebookRoute || initializedPhrasebookRoute.current) return;
    initializedPhrasebookRoute.current = true;
    if (readNyayaNavigationState()?.glossaryCategory !== 'COURTROOM_PHRASES') {
      setCategory('COURTROOM_PHRASES', { replace: true });
    }
  }, [isPhrasebookRoute, setCategory]);

  const handleSearch = (value: string) => {
    setQuery(value);
    setVisibleSearchCount(SEARCH_RESULT_LIMIT);
  };

  const handleCategorySearch = (value: string) => setCategoryQuery(value);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 min-w-0">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-gold-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(event) => handleSearch(event.target.value)}
            aria-label={isKn ? 'ಕಾನೂನು ಪದ ಹುಡುಕಿ' : 'Search legal terms'}
            placeholder={
              isKn
                ? 'ಪದ ಹುಡುಕಿ — ಉದಾ: FIR, ಖಾತಾ, ಜಾಮೀನು...'
                : 'Search legal terms...'
            }
            className="surface-input w-full pl-10 pr-10"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleSearch('')}
              aria-label={isKn ? 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ' : 'Clear search'}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg text-slateMuted hover:text-ivory flex items-center justify-center tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <VoiceMicButton lang={lang} onTranscript={handleSearch} />
      </div>

      {query.trim() ? (
        <section aria-label={isKn ? 'ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು' : 'Search results'} className="space-y-2">
          {searchResults.length === 0 ? (
            <p className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 text-sm text-slate-600 dark:text-slateMuted">
              {isKn ? 'ಹೊಂದುವ ಪದ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಪದ ಪ್ರಯತ್ನಿಸಿ.' : 'No matching terms. Try another search.'}
            </p>
          ) : (
            <>
              <div className="space-y-1.5">
                {visibleSearchResults.map((item) => (
                  <GlossaryTermRow
                    key={item.id}
                    term={item}
                    lang={lang}
                    onSelect={() => setTermId(item.id)}
                  />
                ))}
              </div>
              {visibleSearchCount < searchResults.length && (
                <button
                  type="button"
                  onClick={() => setVisibleSearchCount((count) => count + SEARCH_RESULT_LIMIT)}
                  className="w-full min-h-10 text-xs font-semibold text-gold-700 dark:text-gold-300 hover:underline"
                >
                  {isKn
                    ? `ಇನ್ನಷ್ಟು ಫಲಿತಾಂಶಗಳು (${searchResults.length - visibleSearchCount})`
                    : `Show more results (${searchResults.length - visibleSearchCount})`}
                </button>
              )}
            </>
          )}
        </section>
      ) : (
        <section
          aria-label={isKn ? 'ಕಾನೂನು ಶಬ್ದಕೋಶ ವಿಭಾಗಗಳು' : 'Legal glossary categories'}
          className="grid sm:grid-cols-2 gap-2.5"
        >
          {GLOSSARY_SECTIONS.map((section) => {
            const Icon = section.icon;
            const count =
              section.id === 'COURTROOM_PHRASES'
                ? COURTROOM_PHRASES.length
                : GLOSSARY_TERMS.filter((item) => item.category === section.id).length;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => {
                  setCategoryQuery('');
                  setCategory(section.id);
                }}
                className="group min-h-[76px] w-full rounded-2xl border border-slate-200/80 dark:border-amber-200/15 bg-white/70 dark:bg-navy-950/55 hover:border-amber-500/50 hover:bg-amber-500/5 p-3.5 flex items-center gap-3 text-left transition tactile-press"
              >
                <span className="w-9 h-9 shrink-0 rounded-xl border border-gold-500/25 bg-gold-500/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-gold-700 dark:text-gold-300" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-slate-800 dark:text-ivory">
                    {isKn ? section.titleKn : section.titleEn}
                  </span>
                  <span className="block truncate text-xs text-slate-500 dark:text-slateMuted">
                    {isKn ? section.descriptionKn : section.descriptionEn}
                  </span>
                </span>
                <span className="shrink-0 rounded-full border border-gold-500/20 bg-gold-500/10 px-2 py-0.5 text-[11px] font-semibold text-gold-700 dark:text-gold-200">
                  {count}
                </span>
              </button>
            );
          })}
        </section>
      )}

      {activeSection && (
        <FullScreenSpokeView
          lang={lang}
          title={isKn ? activeSection.titleKn : activeSection.titleEn}
          onBack={backCategory}
        >
          {category === 'COURTROOM_PHRASES' ? (
            <CourtroomPhrasebookPanel lang={lang} />
          ) : (
            <section className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-gold-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={categoryQuery}
                  onChange={(event) => handleCategorySearch(event.target.value)}
                  aria-label={isKn ? 'ಈ ವಿಭಾಗದಲ್ಲಿ ಪದ ಹುಡುಕಿ' : 'Filter this category'}
                  placeholder={isKn ? 'ಈ ವಿಭಾಗದಲ್ಲಿ ಪದ ಹುಡುಕಿ...' : 'Filter terms in this category...'}
                  className="surface-input w-full pl-10 pr-10"
                />
                {categoryQuery && (
                  <button
                    type="button"
                    onClick={() => handleCategorySearch('')}
                    aria-label={isKn ? 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ' : 'Clear search'}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg text-slateMuted hover:text-ivory flex items-center justify-center tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slateMuted">
                {isKn
                  ? `${categoryTerms.length} ಪದಗಳು`
                  : `${categoryTerms.length} terms`}
              </p>
              {categoryTerms.length > 0 ? (
                <div className="space-y-1.5">
                  {categoryTerms.map((item) => (
                    <GlossaryTermRow
                      key={item.id}
                      term={item}
                      lang={lang}
                      onSelect={() => setTermId(item.id)}
                    />
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 text-sm text-slate-600 dark:text-slateMuted">
                  {isKn ? 'ಈ ಹುಡುಕಾಟಕ್ಕೆ ಪದ ಸಿಗಲಿಲ್ಲ.' : 'No terms match this filter.'}
                </p>
              )}
            </section>
          )}
        </FullScreenSpokeView>
      )}

      {selectedTerm && (
        <FullScreenSpokeView
          lang={lang}
          title={isKn ? 'ಪದದ ಅರ್ಥ' : 'Term detail'}
          onBack={backTerm}
        >
          <article className="mx-auto max-w-3xl rounded-2xl border border-slate-200/80 dark:border-amber-200/15 bg-white/85 dark:bg-navy-950/75 p-4 sm:p-6 space-y-5">
            <header className="space-y-1">
              <p className="text-sm text-slate-500 dark:text-slateMuted">
                {selectedTerm.termEn}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold leading-[1.6] text-gold-700 dark:text-gold-200">
                {selectedTerm.termKn}
              </h2>
            </header>

            <ReadAloudButton
              lang={lang}
              text={formatNarrationScript(lang, {
                title: selectedTerm.termKn,
                leadLabel: isKn ? 'ಸರಳ ಅರ್ಥ' : 'Plain meaning',
                leadText: selectedTerm.meaningKn,
                steps: [selectedTerm.lawRef]
              })}
            />

            <section className="space-y-2">
              <h3 className="text-sm font-bold text-slate-700 dark:text-gold-200">
                {isKn ? 'ಸರಳ ಕನ್ನಡ ಅರ್ಥ' : 'Plain Kannada meaning'}
              </h3>
              <p className="text-sm sm:text-base text-slate-800 dark:text-ivory leading-relaxed">
                {selectedTerm.meaningKn}
              </p>
            </section>

            <section className="rounded-xl border border-gold-500/20 bg-gold-500/5 p-3.5 space-y-1">
              <h3 className="text-xs font-bold text-gold-700 dark:text-gold-200">
                {isKn ? 'ಸಂಬಂಧಿತ ಕಾನೂನು / ಕಲಂ' : 'Related law / section'}
              </h3>
              <p className="text-sm text-slate-700 dark:text-ivory leading-relaxed">
                {selectedTerm.lawRef}
              </p>
            </section>

            {!isKn && (
              <section className="space-y-1">
                <h3 className="text-sm font-bold text-slate-700 dark:text-gold-200">English meaning</h3>
                <p className="text-sm text-slate-600 dark:text-slateMuted leading-relaxed">
                  {selectedTerm.meaningEn}
                </p>
              </section>
            )}

            <a
              href={GLOSSARY_META.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-gold-700 dark:text-gold-300 hover:underline"
            >
              {GLOSSARY_META.officialSourceName}
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
            <p className="text-[11px] text-slate-500 dark:text-slateMuted">
              {GLOSSARY_TOTAL_COUNT}+ {isKn ? 'ದ್ವಿಭಾಷಾ ಪದಗಳು' : 'bilingual terms'}
            </p>
          </article>
        </FullScreenSpokeView>
      )}
    </div>
  );
}
