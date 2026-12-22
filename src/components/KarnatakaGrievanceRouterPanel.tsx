import { useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  PhoneCall,
  Search,
  ShieldCheck,
  X
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  GRIEVANCE_CATEGORIES,
  KARNATAKA_GRIEVANCE_TRACKS,
  buildGrievanceBriefText,
  matchGrievanceTracks,
  type GrievanceCategoryId
} from '../data/karnatakaGrievanceData';
import { ReadAloudButton, VoiceMicButton } from './VoiceControls';
import { formatNarrationScript } from '../utils/voiceAssistant';

export function KarnatakaGrievanceRouterPanel({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GrievanceCategoryId>('ALL');
  const [selectedId, setSelectedId] = useState<string>(KARNATAKA_GRIEVANCE_TRACKS[0].id);
  const [copied, setCopied] = useState(false);

  const matches = matchGrievanceTracks(query, category);
  const active =
    matches.find((m) => m.id === selectedId) ?? matches[0] ?? null;

  const handleCopyBrief = async () => {
    if (!active) return;
    try {
      await navigator.clipboard.writeText(buildGrievanceBriefText(active, lang));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="surface-panel p-4 sm:p-6 space-y-5 overflow-hidden min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gold-500/20 pb-4">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5 text-gold-300" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-base sm:text-lg font-bold text-gold-300 leading-snug break-words">
              {isKn
                ? 'ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ದೂರು ರೂಟರ್ (ಸಕಾಲ • ಜನಸ್ಪಂದನ • RERA • ಲೋಕಾಯುಕ್ತ)'
                : 'Karnataka Government Grievance Router (Sakala • Janaspandana • RERA • Lokayukta)'}
            </h2>
            <p className="text-xs text-slateMuted mt-1 leading-relaxed break-words">
              {isKn
                ? 'ಯಾವ ಕಚೇರಿಗೆ, ಯಾವ ಹಂತದಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಬೇಕು? — 3-ಹಂತದ ಮೇಲ್ಮನವಿ ಏಣಿ, ಕಾಲಮಿತಿ, ಕಡ್ಡಾಯ ದಾಖಲೆಗಳು ಮತ್ತು ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು.'
                : 'Find the exact Karnataka authority, 3-level escalation ladder, statutory deadlines, required documents & verified official portals.'}
            </p>
          </div>
        </div>
        <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 font-semibold shrink-0">
          {isKn ? '8 ಮಾರ್ಗಗಳು • 100% ಆಫ್‌ಲೈನ್' : '8 Routes • 100% Offline'}
        </span>
      </div>

      <div className="flex items-center gap-2 min-w-0">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={isKn ? 'ಸರ್ಕಾರಿ ದೂರು ವಿಷಯ ಹುಡುಕಿ' : 'Search grievance topic'}
            placeholder={
              isKn
                ? 'ದೂರು ವಿಷಯ ಹುಡುಕಿ ಅಥವಾ ಮಾತನಾಡಿ (ಉದಾ: ಸಕಾಲ ವಿಳಂಬ, RERA ಬಿಲ್ಡರ್, ಲೋಕಾಯುಕ್ತ ಲಂಚ, ಪೌತಿ ಖಾತಾ)...'
                : 'Search or speak issue (e.g., Sakala delay, RERA builder, Lokayukta bribe, Pauthi Khata, RTI)...'
            }
            className="surface-input pl-10 pr-10 text-xs sm:text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={isKn ? 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ' : 'Clear search'}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-navy-800 hover:bg-navy-700 text-slateMuted hover:text-ivory flex items-center justify-center"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <VoiceMicButton
          lang={lang}
          onTranscript={(spoken) => {
            setQuery(spoken);
            setCategory('ALL');
            const hits = matchGrievanceTracks(spoken, 'ALL');
            if (hits.length > 0) setSelectedId(hits[0].id);
          }}
        />
      </div>

      <div className="snap-rail sm:flex-wrap sm:overflow-visible no-scrollbar gap-2 pb-1 sm:pb-0">
        {GRIEVANCE_CATEGORIES.map((cat) => {
          const isActive = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategory(cat.id);
                setCopied(false);
              }}
              className={`snap-rail-item sm:flex-shrink min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border whitespace-nowrap tactile-press ${
                isActive
                  ? 'bg-gold-500 text-navy-950 border-gold-300'
                  : 'bg-navy-950/80 text-ivory/85 border-gold-500/20 hover:border-gold-400/50'
              }`}
            >
              {isKn ? cat.kn : cat.en}
            </button>
          );
        })}
      </div>

      {matches.length === 0 || !active ? (
        <div className="rounded-2xl bg-navy-950/80 border border-ivory/10 p-6 text-center space-y-3">
          <p className="text-sm font-semibold text-ivory">
            {isKn
              ? 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಸರ್ಕಾರಿ ದೂರು ಮಾರ್ಗ ಕಂಡುಬರಲಿಲ್ಲ.'
              : 'No matching Karnataka grievance route found.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('ALL');
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-gold-500/20 border border-gold-400/50 text-gold-200 text-xs font-bold"
          >
            {isKn ? 'ಎಲ್ಲಾ 8 ಮಾರ್ಗಗಳನ್ನು ತೋರಿಸಿ' : 'Show All 8 Routes'}
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-4 space-y-2 min-w-0">
            {matches.map((track) => {
              const selected = track.id === active.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setSelectedId(track.id);
                    setCopied(false);
                  }}
                  className={`w-full min-h-[44px] text-left rounded-xl border p-3.5 transition tactile-press ${
                    selected
                      ? 'bg-gold-500/15 border-gold-400 text-ivory shadow-md'
                      : 'bg-navy-950/75 border-ivory/10 text-ivory/85 hover:border-gold-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-gold-300">
                      {isKn ? track.badgeKn : track.badgeEn}
                    </span>
                    <span className="text-[10.5px] font-mono text-emerald-300">
                      {track.helplineCode}
                    </span>
                  </div>
                  <div className="text-[13px] font-bold mt-1 leading-snug break-words">
                    {isKn ? track.titleKn : track.titleEn}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-2xl bg-navy-950/85 border border-gold-500/30 p-4 sm:p-5 space-y-4 min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ivory/10 pb-3.5">
              <div className="space-y-1 min-w-0 flex-1">
                <span className="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-gold-500/15 border border-gold-400/35 text-gold-200 break-words">
                  {active.lawBasis}
                </span>
                <h3 className="text-base font-bold text-ivory leading-snug break-words">
                  {isKn ? active.titleKn : active.titleEn}
                </h3>
                <p className="text-xs text-slateMuted leading-relaxed break-words">
                  {isKn ? active.summaryKn : active.summaryEn}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <ReadAloudButton
                  lang={lang}
                  text={formatNarrationScript(lang, {
                    title: isKn ? active.titleKn : active.titleEn,
                    leadLabel: isKn ? 'ಕಾನೂನು ಆಧಾರ' : 'Legal basis',
                    leadText: isKn ? active.summaryKn : active.summaryEn,
                    steps: active.levels.map((l) =>
                      isKn
                        ? `${l.authorityKn}: ${l.actionKn}`
                        : `${l.authorityEn}: ${l.actionEn}`
                    )
                  })}
                />
                <a
                  href={`tel:${active.helplineCode}`}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 text-xs font-bold tactile-press"
                >
                  <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                  <span>{active.helplineCode}</span>
                </a>
              </div>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-gold-300 uppercase tracking-wide">
                {isKn ? '3-ಹಂತದ ಮೇಲ್ಮನವಿ ಏಣಿ (Escalation Ladder)' : '3-Level Escalation Ladder'}
              </h4>
              {active.levels.map((lvl, idx) => (
                <div
                  key={lvl.levelLabelEn}
                  className="rounded-xl bg-navy-900/90 border border-ivory/10 p-3.5 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-gold-300">
                      0{idx + 1}. {isKn ? lvl.levelLabelKn : lvl.levelLabelEn} —{' '}
                      <span className="text-ivory">{isKn ? lvl.authorityKn : lvl.authorityEn}</span>
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-navy-950 border border-gold-500/25 text-gold-200">
                      {isKn ? lvl.slaKn : lvl.slaEn}
                    </span>
                  </div>
                  <p className="text-[13px] text-ivory/90 leading-relaxed break-words">
                    {isKn ? lvl.actionKn : lvl.actionEn}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-navy-900/75 border border-ivory/10 p-3.5 space-y-2">
              <h4 className="text-xs font-bold text-gold-300 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>{isKn ? 'ದೂರು ಸಲ್ಲಿಸಲು ಬೇಕಾಗುವ ಕಡ್ಡಾಯ ದಾಖಲೆಗಳು' : 'Mandatory Documents to Keep Ready'}</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-ivory/90">
                {(isKn ? active.docsKn : active.docsEn).map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0 mt-0.5" />
                    <span className="break-words">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {(active.offlineNoteKn || active.offlineNoteEn) && (
              <div className="rounded-xl bg-amber-950/30 border border-amber-500/35 p-3 flex items-start gap-2 text-xs text-amber-100 leading-relaxed">
                <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span className="break-words">
                  {isKn ? active.offlineNoteKn : active.offlineNoteEn}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {active.verifiedPortals.map((portal) => (
                <a
                  key={portal.url}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/45 text-gold-200 text-xs font-bold tactile-press"
                >
                  <span>{isKn ? portal.labelKn : portal.labelEn}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              ))}

              <button
                type="button"
                onClick={handleCopyBrief}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 border border-ivory/20 hover:border-gold-400 text-ivory text-xs font-bold tactile-press"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                <span>
                  {copied
                    ? isKn
                      ? 'ದೂರು ಕ್ರಮ ಕಾಪಿ ಆಯಿತು'
                      : 'Escalation Brief Copied'
                    : isKn
                      ? 'ದೂರು ಮಾರ್ಗಸೂಚಿ ಕಾಪಿ ಮಾಡಿ'
                      : 'Copy Escalation Brief'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="pt-2 border-t border-ivory/10 flex items-start gap-2 text-[11.5px] text-slateMuted leading-relaxed">
        <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
        <span>
          {isKn
            ? 'ಎಲ್ಲಾ ಬಾಹ್ಯ ಪೋರ್ಟಲ್ ಲಿಂಕ್‌ಗಳು ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮಾತ್ರ. ಇದು ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾರ್ಗದರ್ಶನ; ವೈಯಕ್ತಿಕ ಕಾನೂನು ಸಲಹೆಯಲ್ಲ (BCI Rule 36).'
            : 'Only verified official government portals are linked. Public legal awareness routing only; not legal advice (BCI Rule 36).'}
        </span>
      </div>
    </section>
  );
}