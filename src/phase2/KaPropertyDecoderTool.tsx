import { useState } from 'react';
import {
  Landmark,
  FileSearch,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Scale,
  FileCheck2,
  Info,
  Home
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  KA_DOC_DECODERS,
  KA_OFFICIAL_PORTALS,
  KA_PROPERTY_FIVE_QUESTIONS,
  KA_PROPERTY_META,
  KA_PROPERTY_RED_FLAGS,
  getRequiredPropertyDocs,
  type DocDecoderId,
  type PropertyAreaType,
  type PropertyPurpose
} from '../data/kaPropertyRules';
import { KaPropertyRiskScorer } from '../components/KaPropertyRiskScorer';

export function KaPropertyDecoderTool({ lang }: { lang: Lang }) {
  const [area, setArea] = useState<PropertyAreaType>('BENGALURU_BBMP');
  const [purpose, setPurpose] = useState<PropertyPurpose>('BUYING');
  const [activeDoc, setActiveDoc] = useState<DocDecoderId>('rtc');
  const [checkedFlags, setCheckedFlags] = useState<Record<string, boolean>>({});

  const plan = getRequiredPropertyDocs(area, purpose);
  const currentDecoder = KA_DOC_DECODERS.find((d) => d.id === activeDoc) || KA_DOC_DECODERS[0];
  const recommendedPortals = KA_OFFICIAL_PORTALS.filter((p) =>
    plan.recommendedPortalIds.includes(p.id)
  );
  const verifiedCount = Object.values(checkedFlags).filter(Boolean).length;

  const toggleFlag = (id: string) =>
    setCheckedFlags((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-6">
      {/* Section 1: Jurisdiction & Purpose Interactive Document Router */}
      <section className="surface-panel p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5 text-gold-300" />
            </div>
            <div className="w-full flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gold-300 leading-[1.65] break-words">
                {lang === 'kn'
                  ? 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ದಾಖಲೆ ಡಿಕೋಡರ್ — RTC / EC / e-Khata / e-Swathu'
                  : 'Karnataka Property Document Decoder — RTC / EC / e-Khata / e-Swathu'}
              </h3>
              <p className="text-xs text-slateMuted mt-0.5">
                {lang === 'kn'
                  ? 'ಆಸ್ತಿಯ ವ್ಯಾಪ್ತಿ ಮತ್ತು ಉದ್ದೇಶ ಆಯ್ಕೆಮಾಡಿ — ಕಡ್ಡಾಯ ದಾಖಲೆಗಳು, ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮತ್ತು Red-Flag ಎಚ್ಚರಿಕೆ ಪಡೆಯಿರಿ'
                  : 'Select property jurisdiction & purpose for mandatory documents, official Karnataka portals & legal red flags'}
              </p>
            </div>
          </div>
          <span className="self-start shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-navy-950/80 border border-gold-500/25 text-slateMuted">
            {lang === 'kn' ? 'ಪರಿಶೀಲನೆ:' : 'Verified:'} {KA_PROPERTY_META.lastVerifiedDate}
          </span>
        </div>

        {/* Selectors */}
        <div className="grid md:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <span className="font-semibold text-ivory/90 flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 text-gold-400" />
              {lang === 'kn' ? '1. ಆಸ್ತಿ ಯಾವ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ?' : '1. Where is the property located?'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['BENGALURU_BBMP', 'ಬೆಂಗಳೂರು (BBMP / GBA)', 'Bengaluru (BBMP/GBA)'],
                  ['URBAN_ULB', 'ನಗರಸಭೆ / ಪಾಲಿಕೆ (ULB)', 'Municipality / ULB'],
                  ['GRAM_PANCHAYAT', 'ಗ್ರಾಮ ಪಂಚಾಯತಿ', 'Gram Panchayat'],
                  ['AGRICULTURAL_LAND', 'ಕೃಷಿ ಭೂಮಿ (RTC)', 'Agricultural Land']
                ] as const
              ).map(([val, kn, en]) => (
                <button
                  key={val}
                  type="button"
                  aria-pressed={area === val}
                  onClick={() => setArea(val)}
                  className={`px-3 py-2.5 rounded-xl border text-left font-semibold transition ${
                    area === val
                      ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                      : 'bg-navy-950/80 border-gold-500/20 text-ivory/80 hover:border-gold-400/50'
                  }`}
                >
                  {lang === 'kn' ? kn : en}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="font-semibold text-ivory/90 block">
              {lang === 'kn' ? '2. ನಿಮ್ಮ ಉದ್ದೇಶವೇನು?' : '2. What is your purpose?'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['BUYING', 'ಹೊಸ ಆಸ್ತಿ ಖರೀದಿ', 'Buying Property'],
                  ['INHERITANCE', 'ವಾರಸು / ಪೌತಿ ಖಾತಾ', 'Inheritance / Pauthi'],
                  ['VERIFY_EXISTING', 'ಸ್ವಂತ ಆಸ್ತಿ ಪರಿಶೀಲನೆ', 'Verify Own Property'],
                  ['LOAN_MORTGAGE', 'ಬ್ಯಾಂಕ್ ಸಾಲ / ಅಡಮಾನ', 'Bank Loan / Mortgage']
                ] as const
              ).map(([val, kn, en]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setPurpose(val)}
                  className={`px-3 py-2.5 rounded-xl border text-left font-semibold transition ${
                    purpose === val
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-navy-950/80 border-gold-500/20 text-ivory/80 hover:border-gold-400/50'
                  }`}
                >
                  {lang === 'kn' ? kn : en}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Computed Document Blueprint */}
        <div className="grid lg:grid-cols-12 gap-4 pt-1">
          <div className="lg:col-span-7 surface-card p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-gold-300">
                {lang === 'kn' ? plan.areaTitleKn : plan.areaTitleEn}
              </h4>
              <span className="text-[11px] text-slateMuted">
                {lang === 'kn' ? plan.authorityKn : plan.authorityEn}
              </span>
            </div>

            <ul className="space-y-2 text-xs text-ivory/90">
              {plan.mandatoryDocs.map((doc) => (
                <li key={doc.en} className="flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{lang === 'kn' ? doc.kn : doc.en}</span>
                </li>
              ))}
            </ul>

            <div className="gold-divider opacity-50" />

            <div className="space-y-2">
              <p className="text-[11px] font-bold text-gold-300">
                {lang === 'kn' ? 'ನಿಮ್ಮ ಉದ್ದೇಶಕ್ಕೆ ಹೆಚ್ಚುವರಿ ಕಡ್ಡಾಯ ಪರಿಶೀಲನೆ:' : 'Additional Checks for Your Purpose:'}
              </p>
              <ul className="space-y-1.5 text-xs text-ivory/85">
                {plan.purposeExtras.map((extra) => (
                  <li key={extra.en} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-gold-400 font-bold">•</span>
                    <span>{lang === 'kn' ? extra.kn : extra.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
            {/* Jurisdiction Critical Warning */}
            <div className="rounded-xl bg-amber-950/40 border border-amber-500/45 p-4 space-y-1.5 text-xs text-amber-100">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                {lang === 'kn' ? 'ಕಡ್ಡಾಯ ಕಾನೂನು ಎಚ್ಚರಿಕೆ' : 'Critical Statutory Caution'}
              </div>
              <p className="leading-relaxed">
                {lang === 'kn' ? plan.criticalWarningKn : plan.criticalWarningEn}
              </p>
            </div>

            {/* Direct Official Government Portals */}
            <div className="surface-card p-4 space-y-2.5 flex-1">
              <h5 className="text-xs font-bold text-gold-300">
                {lang === 'kn' ? 'ಅಧಿಕೃತ ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು:' : 'Official Karnataka Verification Portals:'}
              </h5>
              <div className="space-y-2">
                {recommendedPortals.map((portal) => (
                  <a
                    key={portal.id}
                    href={portal.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-3 rounded-xl bg-navy-950/80 hover:bg-navy-800 border border-gold-500/20 hover:border-gold-400/50 transition"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-gold-300">
                      <span>{lang === 'kn' ? portal.nameKn : portal.nameEn}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </div>
                    <p className="text-[11px] text-slateMuted mt-0.5 leading-relaxed">
                      {lang === 'kn' ? portal.noteKn : portal.noteEn}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 4-Document Column-by-Column Deep Decoder */}
      <section className="surface-panel p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-gold-300 font-bold text-sm sm:text-base">
            <FileSearch className="w-4 h-4 shrink-0" />
            <h4>
              {lang === 'kn'
                ? 'ದಾಖಲೆಗಳ ಕಾಲಂ-ವಾರು ವಿವರಣೆ (Document Decoder)'
                : 'Column-by-Column Document Decoder'}
            </h4>
          </div>
          <a
            href={currentDecoder.portalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-gold-300 hover:underline"
          >
            {currentDecoder.portalName} <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 4 Equal Decoder Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {KA_DOC_DECODERS.map((doc) => {
            const selected = activeDoc === doc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setActiveDoc(doc.id)}
                className={`p-3 rounded-xl border text-left text-xs font-semibold transition ${
                  selected
                    ? 'bg-gold-500 text-navy-950 border-gold-300 shadow-md'
                    : 'bg-navy-950/80 text-ivory/90 border-gold-500/20 hover:border-gold-400/50'
                }`}
              >
                {lang === 'kn' ? doc.titleKn : doc.titleEn}
              </button>
            );
          })}
        </div>

        {/* Active Decoder Breakdown */}
        <div className="space-y-4">
          <p className="text-xs text-slateMuted">
            {lang === 'kn' ? currentDecoder.subtitleKn : currentDecoder.subtitleEn}
          </p>

          <div className="grid md:grid-cols-2 gap-3.5">
            {currentDecoder.fields.map((f) => (
              <div key={f.codeEn} className="surface-card p-4 flex flex-col justify-between gap-2.5 h-full">
                <div className="space-y-1.5">
                  <h5 className="text-xs sm:text-sm font-bold text-gold-300">
                    {lang === 'kn' ? f.codeKn : f.codeEn}
                  </h5>
                  <p className="text-xs text-ivory/90 leading-relaxed">
                    {lang === 'kn' ? f.meaningKn : f.meaningEn}
                  </p>
                </div>
                <div className="rounded-lg bg-amber-950/35 border border-amber-500/30 p-2.5 text-[11px] text-amber-200 leading-relaxed">
                  <strong>{lang === 'kn' ? 'ಗಮನಿಸಿ: ' : 'Watch Out: '}</strong>
                  {lang === 'kn' ? f.watchOutKn : f.watchOutEn}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/35 p-3.5 text-xs text-emerald-200 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span className="leading-relaxed">
              {lang === 'kn' ? currentDecoder.goldenRuleKn : currentDecoder.goldenRuleEn}
            </span>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Red-Flag Due-Diligence Checklist + 5 Core Questions */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 surface-panel p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-gold-300 font-bold text-sm sm:text-base">
              <FileCheck2 className="w-4 h-4 shrink-0" />
              <h4>
                {lang === 'kn'
                  ? '8 ಪ್ರಮುಖ Red-Flag ತಪಾಸಣೆ ಪಟ್ಟಿ'
                  : '8 Critical Property Red-Flag Checks'}
              </h4>
            </div>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-semibold shrink-0">
              {verifiedCount}/{KA_PROPERTY_RED_FLAGS.length}
            </span>
          </div>

          <p className="text-[11px] text-slateMuted leading-relaxed">
            {lang === 'kn'
              ? 'ಪ್ರತಿಯೊಂದು ಅಪಾಯವನ್ನು ಪರಿಶೀಲಿಸಿ "ಇದು ನಮ್ಮ ಆಸ್ತಿಯಲ್ಲಿ ಇಲ್ಲ" ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಂಡ ಮೇಲೆ ಟಿಕ್ ಮಾಡಿ:'
              : 'Tick each item only after confirming this red flag does NOT exist in your property records:'}
          </p>

          <ul className="space-y-2 text-xs">
            {KA_PROPERTY_RED_FLAGS.map((flag) => {
              const done = Boolean(checkedFlags[flag.id]);
              return (
                <li key={flag.id}>
                  <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-navy-950/70 border border-gold-500/15 cursor-pointer hover:border-gold-400/40 transition">
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleFlag(flag.id)}
                      className="mt-0.5 shrink-0"
                    />
                    <span className={done ? 'line-through text-slateMuted' : 'text-ivory/90 leading-relaxed'}>
                      {lang === 'kn' ? flag.kn : flag.en}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="lg:col-span-7 surface-panel p-5 space-y-4">
          <div className="flex items-center gap-2 text-gold-300 font-bold text-sm sm:text-base">
            <Scale className="w-4 h-4 shrink-0" />
            <h4>
              {lang === 'kn'
                ? 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ದಾಖಲೆಗಳು — 5 ಮೂಲಭೂತ ಪ್ರಶ್ನೆಗಳು'
                : 'Karnataka Property Records — The 5 Core Legal Questions'}
            </h4>
          </div>
          <div className="space-y-3">
            {KA_PROPERTY_FIVE_QUESTIONS.map((item) => (
              <div key={item.id} className="surface-card p-4 space-y-1.5">
                <h5 className="text-xs sm:text-sm font-bold text-gold-300">
                  {lang === 'kn' ? item.qKn : item.qEn}
                </h5>
                <p className="text-xs text-ivory/90 whitespace-pre-line leading-relaxed">
                  {lang === 'kn' ? item.aKn : item.aEn}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Provenance & Zero-Upload Note */}
      <section className="surface-card px-4 py-3.5 text-xs text-slateMuted flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2">
          <Landmark className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-ivory/90">{KA_PROPERTY_META.officialSourceName}</strong> —{' '}
            {lang === 'kn'
              ? 'ಇದು ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಸಾಧನ; ಆಸ್ತಿ ಖರೀದಿಗೂ ಮುನ್ನ ಅರ್ಹ ವಕೀಲರಿಂದ ಶೀರ್ಷಿಕೆ ಪರಿಶೀಲನೆ (Title Opinion) ಮಾಡಿಸಿ.'
              : 'Public legal awareness utility; obtain a formal Title Opinion from a qualified advocate before purchase.'}
          </span>
        </div>
        <a
          href={KA_PROPERTY_META.officialUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-gold-300 hover:underline font-semibold shrink-0"
        >
          Bhoomi Portal <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      <div className="flex items-center gap-2 text-[11px] text-slateMuted px-1">
        <Info className="w-3.5 h-3.5 text-gold-400 shrink-0" />
        <span>
          {lang === 'kn'
            ? 'ನಿಮ್ಮ ಆಯ್ಕೆಗಳು ಮತ್ತು ಚೆಕ್‌ಲಿಸ್ಟ್ 100% ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತವೆ — ಯಾವುದೇ ಆಸ್ತಿ ವಿವರ ಸರ್ವರ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ.'
            : 'All selections and checklist states stay 100% locally inside your browser — zero property data is uploaded.'}
        </span>
      </div>
      <KaPropertyRiskScorer lang={lang} />
    </div>
  );
}