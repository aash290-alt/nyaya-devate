import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  MapPin,
  PhoneCall,
  Scale,
  Search,
  ShieldCheck,
  X
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import type { GuideActionTarget } from '../data/weeklyLegalGuides';
import { FullScreenSpokeView } from './FullScreenSpokeView';
import { useNyayaHistoryValue } from '../hooks/useNyayaHistoryValue';
import {
  CITIZEN_HELPLINES,
  KA_DIVISIONS,
  KARNATAKA_DLSA_DISTRICTS,
  PHASE4D_VERIFIED_DATE,
  TRIAGE_DOMAINS,
  evaluateForumTriage,
  type KaRevenueDivision,
  type TriageDomainId
} from '../data/citizenSupportData';

export function ForumTriageCard({
  lang,
  onOpenAction
}: {
  lang: Lang;
  onOpenAction: (target: GuideActionTarget) => void;
}) {
  const isKn = lang === 'kn';
  const [domain, setDomain] = useState<TriageDomainId>('cyber-digital-arrest');
  const [selectedDomain, setSelectedDomain, backToForumOptions] = useNyayaHistoryValue(
    'forumTriageDomain',
    TRIAGE_DOMAINS.map((item) => item.id)
  );
  const [isUrgentThreat, setIsUrgentThreat] = useState(false);
  const [isLowIncomeOrPriority, setIsLowIncomeOrPriority] = useState(false);

  const result = evaluateForumTriage({
    domain: selectedDomain ?? domain,
    isUrgentThreat,
    isLowIncomeOrPriority
  });

  return (
    <section className="surface-panel p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-gold-500/20 pb-4">
        <div className="w-full flex-1 min-w-0 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5 text-gold-300" />
          </div>
          <div className="w-full flex-1 min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-gold-300">
              {isKn
                ? 'ಯಾವ ಕಾನೂನು ವೇದಿಕೆ & ವಕೀಲರ ಅಗತ್ಯ? (Legal Forum Triage)'
                : 'Which Legal Forum & Is an Advocate Needed? (Forum Triage)'}
            </h3>
            <p className="text-xs text-slateMuted mt-0.5">
              {isKn
                ? 'ನಿಮ್ಮ ಸಮಸ್ಯೆಯ ವರ್ಗ ಆರಿಸಿ — ಸರಿಯಾದ ಸರ್ಕಾರಿ ವೇದಿಕೆ, ಕಡ್ಡಾಯ ದಾಖಲೆ ಚೆಕ್‌ಲಿಸ್ಟ್ ಮತ್ತು ಉಚಿತ DLSA ಅರ್ಹತೆ ತಿಳಿಯಿರಿ (BCI Rule 36 ಗಡಿ).'
                : 'Pick your issue to view the statutory forum, mandatory document checklist, and free DLSA option (BCI Rule 36 informational guide).'}
            </p>
          </div>
        </div>
        <span className="self-start shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 font-semibold">
          {isKn ? '100% ಆಫ್‌ಲೈನ್' : '100% Offline'}
        </span>
      </div>

      <div className="grid md:grid-cols-12 gap-4 items-start">
        <div className="md:col-span-5 space-y-3">
          <label className="block space-y-1.5 text-xs">
            <span className="font-semibold text-gold-300">
              {isKn ? '1. ನಿಮ್ಮ ಸಮಸ್ಯೆಯ ವರ್ಗ ಆರಿಸಿ:' : '1. Select Your Situation:'}
            </span>
            <select
              value={domain}
              onChange={(e) => setDomain(e.target.value as TriageDomainId)}
              className="surface-input"
            >
              {TRIAGE_DOMAINS.map((d) => (
                <option key={d.id} value={d.id}>
                  {isKn ? d.kn : d.en}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-start gap-2.5 rounded-xl bg-navy-950/75 border border-ivory/10 p-3 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={isUrgentThreat}
              onChange={(e) => setIsUrgentThreat(e.target.checked)}
              className="mt-0.5"
            />
            <span className="text-ivory/90">
              {isKn
                ? 'ತಕ್ಷಣದ ಭೌತಿಕ ಅಪಾಯ, ಬಂಧನದ ಬೆದರಿಕೆ ಅಥವಾ ಗಡುವು 7 ದಿನದೊಳಗಿದೆ'
                : 'Immediate physical danger, arrest risk, or deadline under 7 days'}
            </span>
          </label>

          <label className="flex items-start gap-2.5 rounded-xl bg-navy-950/75 border border-ivory/10 p-3 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={isLowIncomeOrPriority}
              onChange={(e) => setIsLowIncomeOrPriority(e.target.checked)}
              className="mt-0.5"
            />
            <span className="text-ivory/90">
              {isKn
                ? 'ಮಹಿಳೆ / ಮಕ್ಕಳು / SC-ST / ವಿಕಲಚೇತನ / ಕೈಗಾರಿಕಾ ಕಾರ್ಮಿಕ / ಆದಾಯ ₹3 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ'
                : 'Woman / Child / SC-ST / Disability / Industrial Worker / Income < ₹3L'}
            </span>
          </label>

          <button
            type="button"
            onClick={() => setSelectedDomain(domain)}
            className="btn-gold-luxury w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold"
          >
            {isKn ? 'ಆಯ್ದ ವೇದಿಕೆ ಮಾರ್ಗದರ್ಶನ ತೆರೆಯಿರಿ' : 'Open Selected Forum Guidance'}
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        {selectedDomain && (
        <FullScreenSpokeView
          title={isKn ? result.primaryForumKn : result.primaryForumEn}
          backLabel={isKn ? 'ವೇದಿಕೆ ಆಯ್ಕೆಗಳಿಗೆ' : 'Back to Forum Options'}
          onBack={backToForumOptions}
        >
        <div className="w-full max-w-full min-w-0 surface-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs px-2.5 py-1 rounded-full bg-gold-500/15 border border-gold-400/40 text-gold-200 font-bold">
              {isKn ? result.complexityKn : result.complexityEn}
            </span>
            <a
              href={`tel:${result.helplineCode}`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-xs font-bold hover:bg-emerald-500/25"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              {isKn ? `ಸಹಾಯವಾಣಿ: ${result.helplineCode}` : `Call ${result.helplineCode}`}
            </a>
          </div>

          <div className="space-y-2 text-xs">
            <div>
              <strong className="text-gold-300 block">{isKn ? 'ಸೂಕ್ತ ಶಾಸನಬದ್ಧ ವೇದಿಕೆ:' : 'Primary Statutory Forum:'}</strong>
              <p className="text-ivory/95 mt-0.5">{isKn ? result.primaryForumKn : result.primaryForumEn}</p>
            </div>
            <div>
              <strong className="text-gold-300 block">{isKn ? 'ವಕೀಲರ ಅಗತ್ಯತೆ ಮಾರ್ಗದರ್ಶನ:' : 'Advocate Requirement Guidance:'}</strong>
              <p className="text-ivory/85 mt-0.5 leading-relaxed">
                {isKn ? result.advocateNeededKn : result.advocateNeededEn}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-navy-950/70 border border-gold-500/20 p-3.5 space-y-2 text-xs">
            <div className="font-bold text-gold-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              {isKn ? 'ಈ ಪ್ರಕರಣಕ್ಕೆ ಕಡ್ಡಾಯ ದಾಖಲೆ ಚೆಕ್‌ಲಿಸ್ಟ್:' : 'Mandatory Document Checklist:'}
            </div>
            <ul className="list-disc pl-5 space-y-1 text-ivory/85">
              {(isKn ? result.documentsChecklistKn : result.documentsChecklistEn).map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-emerald-950/35 border border-emerald-500/30 p-3 text-[11px] text-emerald-100/90 flex items-start gap-2">
            <Scale className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{isKn ? result.freeAidNoteKn : result.freeAidNoteEn}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenAction(result.action)}
              className="btn-gold-luxury inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs"
            >
              {isKn ? result.actionLabelKn : result.actionLabelEn}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href={result.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-gold-300 hover:underline font-medium"
            >
              <span>{result.statutoryRef.split(';')[0]}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
        </FullScreenSpokeView>
        )}
      </div>
    </section>
  );
}

export function KarnatakaDlsaDirectoryPanel({
  lang,
  showHighCourtLinks = false
}: {
  lang: Lang;
  showHighCourtLinks?: boolean;
}) {
  const isKn = lang === 'kn';
  const [division, setDivision] = useState<KaRevenueDivision | 'ALL'>('ALL');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filteredDistricts = KARNATAKA_DLSA_DISTRICTS.filter((d) => {
    if (division !== 'ALL' && d.division !== division) return false;
    if (!q) return true;
    return (
      d.nameKn.toLowerCase().includes(q) ||
      d.nameEn.toLowerCase().includes(q) ||
      d.hqLocationKn.toLowerCase().includes(q) ||
      d.hqLocationEn.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-navy-900 border border-gold-500/30 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold text-gold-400 flex items-center gap-2">
            <PhoneCall className="w-4 h-4" />
            {isKn ? 'ಒನ್-ಟಚ್ ಅಧಿಕೃತ ಸಹಾಯವಾಣಿಗಳು (ರಾಷ್ಟ್ರೀಯ & ಕರ್ನಾಟಕ)' : 'One-Touch Official Helplines (National & Karnataka)'}
          </h3>
          <span className="text-[11px] text-slateMuted">
            {isKn ? 'ಕರೆ ಮಾಡಲು ಸಂಖ್ಯೆ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ' : 'Tap any card to dial'}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {CITIZEN_HELPLINES.map((h) => (
            <a
              key={h.code}
              href={`tel:${h.code}`}
              className="rounded-xl bg-navy-950/80 hover:bg-navy-800 border border-gold-500/20 hover:border-gold-400/50 p-3 flex flex-col justify-between gap-1.5 transition"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-extrabold text-gold-300 font-mono">{h.code}</span>
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-xs font-semibold text-ivory">{isKn ? h.kn : h.en}</div>
              <div className="text-[10px] text-slateMuted">{isKn ? h.scopeKn : h.scopeEn}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-navy-900 border border-gold-500/30 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-gold-400 flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              {isKn
                ? 'ಕರ್ನಾಟಕದ ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ (DLSA) ಪಟ್ಟಿ'
                : 'Karnataka All 31 Districts Legal Services Authority (DLSA) Directory'}
            </h3>
            <p className="text-xs text-slateMuted mt-0.5">
              {isKn
                ? 'ಪ್ರತಿ ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ ಸಂಕೀರ್ಣದ DLSA Front Office ಅಥವಾ ತಾಲೂಕು ನ್ಯಾಯಾಲಯದ TLSC ಯಲ್ಲಿ Form-I ಮೂಲಕ ಉಚಿತ ವಕೀಲರನ್ನು ಪಡೆಯಬಹುದು.'
                : 'Apply via Form-I at the DLSA Front Office in your District Court Complex or any Taluka Legal Services Committee (TLSC).'}
            </p>
          </div>
          <span className="self-start shrink-0 inline-flex items-center gap-1 text-[11px] text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            {filteredDistricts.length}/31 • {PHASE4D_VERIFIED_DATE}
          </span>
        </div>

        {showHighCourtLinks && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href="https://judiciary.karnataka.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 rounded-xl bg-navy-950/80 border border-gold-500/25 hover:border-gold-400/55 p-3.5 flex items-start justify-between gap-3 transition"
            >
              <span className="min-w-0">
                <span className="block text-xs font-bold text-gold-300 break-words">
                  {isKn
                    ? 'ಕರ್ನಾಟಕ ಉಚ್ಚ ನ್ಯಾಯಾಲಯ'
                    : 'High Court of Karnataka — Bengaluru, Dharwad & Kalaburagi'}
                </span>
                <span className="mt-1 block text-[11px] text-slateMuted break-all">
                  judiciary.karnataka.gov.in
                </span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
            </a>
            <a
              href="https://hcservices.ecourts.gov.in/ecourtindiaHC/index_highcourt.php?state_cd=3&dist_cd=1&stateNm=Karnataka"
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 rounded-xl bg-navy-950/80 border border-gold-500/25 hover:border-gold-400/55 p-3.5 flex items-start justify-between gap-3 transition"
            >
              <span className="min-w-0">
                <span className="block text-xs font-bold text-gold-300 break-words">
                  {isKn ? 'ಹೈಕೋರ್ಟ್ ಪ್ರಕರಣ ಸ್ಥಿತಿ' : 'High Court Case Status'}
                </span>
                <span className="mt-1 block text-[11px] text-slateMuted break-all">
                  hcservices.ecourts.gov.in
                </span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
            </a>
          </div>
        )}

        <div className="space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-gold-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isKn ? 'ನಿಮ್ಮ ಜಿಲ್ಲೆ ಹುಡುಕಿ (ಉದಾ: ಮೈಸೂರು, ಬೆಳಗಾವಿ, ವಿಜಯನಗರ, ಉಡುಪಿ)...' : 'Search district (e.g., Mysuru, Belagavi, Vijayanagara, Udupi)...'}
              className="surface-input pl-9 pr-9 text-xs"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-2 text-slateMuted hover:text-ivory"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {KA_DIVISIONS.map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => setDivision(div.id)}
                className={`px-3 py-1 rounded-lg text-[11px] font-semibold border transition ${
                  division === div.id
                    ? 'bg-gold-500 text-navy-950 border-gold-300'
                    : 'bg-navy-950/75 text-ivory/80 border-gold-500/20 hover:border-gold-400/50'
                }`}
              >
                {isKn ? div.kn : div.en}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
          {filteredDistricts.map((d) => (
            <div
              key={d.id}
              className="rounded-xl bg-navy-950/75 border border-ivory/10 p-3 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-ivory">{isKn ? d.nameKn : d.nameEn}</span>
                <a
                  href={`tel:${d.helpline}`}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 font-bold"
                >
                  ☎ {d.helpline}
                </a>
              </div>
              <p className="text-[11px] text-slateMuted flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                <span>{isKn ? d.hqLocationKn : d.hqLocationEn}</span>
              </p>
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-ivory/10 text-[11px]">
                <a
                  href={d.dlsaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-gold-300 hover:underline font-medium"
                >
                  {isKn ? 'ಜಿಲ್ಲಾ DLSA ಪುಟ' : 'District DLSA'} <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={d.courtUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sky-300 hover:underline font-medium"
                >
                  {isKn ? 'ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ' : 'District Court'} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}