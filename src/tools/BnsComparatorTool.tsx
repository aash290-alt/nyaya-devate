import { useState } from 'react';
import { Search, CalendarCheck2, ExternalLink } from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  evaluateTransitionDate,
  searchTransitions,
  type CodeFamily
} from '../data/bnsTransitions';

export function BnsComparatorTool({ lang }: { lang: Lang }) {
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState<CodeFamily | 'ALL'>('ALL');
  const [incidentDate, setIncidentDate] = useState('2024-08-15');
  const [proceedingDate, setProceedingDate] = useState('2024-08-20');

  const results = searchTransitions(query, family);
  const dateEval = incidentDate ? evaluateTransitionDate(incidentDate, proceedingDate) : null;

  return (
    <div className="space-y-6">
      {/* Sec. 531 BNSS / Sec. 358 BNS Date Router */}
      <div className="rounded-2xl bg-navy-900 border border-gold-500/35 p-5 space-y-4">
        <div className="flex items-center gap-2 text-gold-400 font-bold text-base">
          <CalendarCheck2 className="w-5 h-5" />
          <h3>
            {lang === 'kn'
              ? 'ಜುಲೈ 1, 2024 ದಿನಾಂಕದ ನಿಯಮ (ಯಾವ ಕಾಯ್ದೆ ಅನ್ವಯಿಸುತ್ತದೆ?)'
              : '1 July 2024 Transition Date Router (Which Code Applies?)'}
          </h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="space-y-1 text-xs">
            <span className="text-ivory/80">
              {lang === 'kn' ? 'ಘಟನೆ ನಡೆದ ದಿನಾಂಕ (Incident Date)' : 'Alleged Incident / Offence Date'}
            </span>
            <input
              type="date"
              value={incidentDate}
              onChange={(e) => setIncidentDate(e.target.value)}
              className="w-full rounded-lg bg-navy-950 border border-gold-500/30 px-3 py-2 text-sm text-ivory"
            />
          </label>
          <label className="space-y-1 text-xs">
            <span className="text-ivory/80">
              {lang === 'kn' ? 'FIR / ದೂರು ದಾಖಲಾದ ದಿನಾಂಕ (Proceeding Date)' : 'FIR / Complaint Filing Date'}
            </span>
            <input
              type="date"
              value={proceedingDate}
              onChange={(e) => setProceedingDate(e.target.value)}
              className="w-full rounded-lg bg-navy-950 border border-gold-500/30 px-3 py-2 text-sm text-ivory"
            />
          </label>
        </div>

        {dateEval && (
          <div className="rounded-xl bg-navy-950 border border-emerald-500/35 p-4 space-y-2 text-xs">
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded bg-gold-500/20 text-gold-300 font-semibold">
                {lang === 'kn' ? 'ಅಪರಾಧ ಕಾಯ್ದೆ:' : 'Substantive:'} {dateEval.substantiveCode}
              </span>
              <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                {lang === 'kn' ? 'ಪ್ರಕ್ರಿಯೆ:' : 'Procedure:'} {dateEval.proceduralCode}
              </span>
              <span className="px-2.5 py-1 rounded bg-sky-500/20 text-sky-300 font-semibold">
                {lang === 'kn' ? 'ಸಾಕ್ಷ್ಯ:' : 'Evidence:'} {dateEval.evidenceCode}
              </span>
            </div>
            <p className="text-ivory/90 leading-relaxed">
              {lang === 'kn' ? dateEval.explanationKn : dateEval.explanationEn}
            </p>
            <p className="text-[11px] text-gold-300/80">
              {lang === 'kn' ? 'ಕಾನೂನು ಆಧಾರ:' : 'Legal Basis:'} {dateEval.legalBasis}
            </p>
          </div>
        )}
      </div>

      {/* Substantive Search & Filter */}
      <div className="rounded-2xl bg-navy-900 border border-gold-500/25 p-5 space-y-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-0 w-full sm:w-auto sm:min-w-[220px]">
            <Search className="w-4 h-4 text-gold-400 absolute left-3 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'kn'
                  ? 'ಸೆಕ್ಷನ್ ಅಥವಾ ವಿಷಯ ಹುಡುಕಿ (ಉದಾ: 420, 154, 65B, FIR, ವಂಚನೆ, ಕಳ್ಳತನ)...'
                  : 'Search section or keyword (e.g., 420, 154, 65B, FIR, cheating, bail)...'
              }
              className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-navy-950 border border-gold-500/30 text-sm text-ivory"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['ALL', lang === 'kn' ? 'ಎಲ್ಲಾ' : 'All'],
                ['IPC_BNS', 'IPC ↔ BNS'],
                ['CRPC_BNSS', 'CrPC ↔ BNSS'],
                ['IEA_BSA', 'IEA ↔ BSA']
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setFamily(val)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition ${
                  family === val
                    ? 'bg-gold-500 text-navy-950 border-gold-400'
                    : 'bg-navy-950 text-ivory/80 border-ivory/15 hover:border-gold-500/40'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {results.map((r) => (
            <article
              key={r.id}
              className="rounded-xl bg-navy-950/80 border border-ivory/15 p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="px-2.5 py-1 rounded bg-navy-800 text-ivory/85 border border-ivory/15">
                    {r.oldCode} § {r.oldSection}
                  </span>
                  <span className="text-gold-400">→</span>
                  <span className="px-2.5 py-1 rounded bg-gold-500/20 text-gold-300 border border-gold-500/40">
                    {r.newCode} § {r.newSection}
                  </span>
                </div>
                <span className="text-[11px] text-ivory/55">
                  {lang === 'kn' ? 'ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ:' : 'Verified:'} {r.lastVerifiedDate}
                </span>
              </div>
              <h4 className="text-sm font-bold text-ivory">
                {lang === 'kn' ? r.titleKn : r.titleEn}
              </h4>
              <p className="text-xs text-ivory/80">
                {lang === 'kn' ? r.summaryKn : r.summaryEn}
              </p>
              <div className="rounded-lg bg-amber-950/30 border border-amber-500/30 p-3 text-xs text-amber-100/95">
                <strong className="text-gold-300 block mb-0.5">
                  {lang === 'kn' ? 'ನಿಜವಾದ ಬದಲಾವಣೆ ಏನು? (Substantive Diff):' : 'What Actually Changed?'}
                </strong>
                {lang === 'kn' ? r.keyChangesKn : r.keyChangesEn}
              </div>
              <div className="flex items-center justify-between text-[11px] text-ivory/60 pt-1">
                <span>
                  {lang === 'kn' ? 'ಜಾರಿ ದಿನಾಂಕ:' : 'Effective:'} {r.effectiveFrom}
                </span>
                <a
                  href={r.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-gold-300 hover:underline"
                >
                  {r.officialSourceName} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
          {results.length === 0 && (
            <p className="text-sm text-ivory/70 text-center py-6">
              {lang === 'kn' ? 'ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಸೆಕ್ಷನ್ ಕಂಡುಬಂದಿಲ್ಲ.' : 'No matching section found.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}