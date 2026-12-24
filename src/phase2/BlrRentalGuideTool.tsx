import { useState } from 'react';
import {
  Home,
  AlertTriangle,
  CheckCircle2,
  Scale,
  ExternalLink,
  FileCheck2,
  Info,
  Landmark
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  BLR_RENTAL_FIVE_QUESTIONS,
  BLR_RENTAL_META,
  BLR_RENTAL_RED_FLAGS,
  analyzeBengaluruRental
} from '../data/blrRentalRules';

export function BlrRentalGuideTool({ lang }: { lang: Lang }) {
  const [monthlyRent, setMonthlyRent] = useState(25000);
  const [securityDeposit, setSecurityDeposit] = useState(150000);
  const [durationMonths, setDurationMonths] = useState(11);
  const [noticePeriodMonths, setNoticePeriodMonths] = useState(1);
  const [paintingClause, setPaintingClause] = useState(true);
  const [checkedFlags, setCheckedFlags] = useState<Record<string, boolean>>({});

  const analysis = analyzeBengaluruRental({
    monthlyRentInr: monthlyRent,
    securityDepositInr: securityDeposit,
    durationMonths,
    noticePeriodMonths,
    hasOneMonthPaintingDeduction: paintingClause
  });

  const verifiedCount = Object.values(checkedFlags).filter(Boolean).length;
  const toggleFlag = (id: string) =>
    setCheckedFlags((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-6">
      {/* Interactive Agreement & Deposit Analyzer */}
      <section className="surface-panel p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
              <Home className="w-5 h-5 text-gold-300" />
            </div>
            <div className="w-full flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gold-300 leading-[1.65] break-words">
                {lang === 'kn'
                  ? 'ಬೆಂಗಳೂರು ಬಾಡಿಗೆ ಒಪ್ಪಂದ Red-Flag & ಠೇವಣಿ ಪರಿಶೀಲಕ'
                  : 'Bengaluru Rental Agreement Red-Flag & Deposit Analyzer'}
              </h3>
              <p className="text-xs text-slateMuted mt-0.5">
                {lang === 'kn'
                  ? 'ಸಹಿ ಹಾಕುವ ಮುನ್ನ ಠೇವಣಿ ಅನುಪಾತ, ನೋಂದಣಿ ಕಡ್ಡಾಯವೇ, ಅಂದಾಜು ಮುದ್ರಾಂಕ ಶುಲ್ಕ ಮತ್ತು 8 ಅಪಾಯಕಾರಿ ಷರತ್ತುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ'
                  : 'Verify deposit ratio, mandatory registration rule, indicative stamp duty & 8 risky lease clauses before signing'}
              </p>
            </div>
          </div>
          <span className="self-start shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-navy-950/80 border border-gold-500/25 text-slateMuted">
            {lang === 'kn' ? 'ಪರಿಶೀಲನೆ:' : 'Verified:'} {BLR_RENTAL_META.lastVerifiedDate}
          </span>
        </div>

        {/* Inputs */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
          <label className="space-y-1.5">
            <span className="font-semibold text-ivory/90 block">
              {lang === 'kn' ? 'ತಿಂಗಳ ಬಾಡಿಗೆ (₹)' : 'Monthly Rent (₹)'}
            </span>
            <input
              type="number"
              min={1000}
              step={1000}
              value={monthlyRent}
              onChange={(e) => setMonthlyRent(Number(e.target.value) || 0)}
              className="surface-input"
            />
          </label>

          <label className="space-y-1.5">
            <span className="font-semibold text-ivory/90 block">
              {lang === 'kn' ? 'ಭದ್ರತಾ ಠೇವಣಿ / Deposit (₹)' : 'Security Deposit (₹)'}
            </span>
            <input
              type="number"
              min={0}
              step={5000}
              value={securityDeposit}
              onChange={(e) => setSecurityDeposit(Number(e.target.value) || 0)}
              className="surface-input"
            />
          </label>

          <label className="space-y-1.5">
            <span className="font-semibold text-ivory/90 block">
              {lang === 'kn' ? 'ಒಪ್ಪಂದದ ಅವಧಿ (ತಿಂಗಳು)' : 'Lease Duration (Months)'}
            </span>
            <input
              type="number"
              min={1}
              max={60}
              value={durationMonths}
              onChange={(e) => setDurationMonths(Number(e.target.value) || 1)}
              className="surface-input"
            />
          </label>

          <label className="space-y-1.5">
            <span className="font-semibold text-ivory/90 block">
              {lang === 'kn' ? 'ನೋಟಿಸ್ ಅವಧಿ (ತಿಂಗಳು)' : 'Notice Period (Months)'}
            </span>
            <input
              type="number"
              min={1}
              max={6}
              value={noticePeriodMonths}
              onChange={(e) => setNoticePeriodMonths(Number(e.target.value) || 1)}
              className="surface-input"
            />
          </label>
        </div>

        <label className="inline-flex items-center gap-2.5 text-xs text-ivory/90 cursor-pointer">
          <input
            type="checkbox"
            checked={paintingClause}
            onChange={(e) => setPaintingClause(e.target.checked)}
          />
          {lang === 'kn'
            ? 'ಒಪ್ಪಂದದಲ್ಲಿ "ಮನೆ ಖಾಲಿ ಮಾಡುವಾಗ 1 ತಿಂಗಳ ಬಾಡಿಗೆ ಪೇಂಟಿಂಗ್ ಕಡಿತ" ಎಂಬ ಷರತ್ತು ಇದೆ'
            : 'Agreement includes a blanket "1-month rent painting deduction" clause on exit'}
        </label>

        {/* Computed Metrics Row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="surface-card p-4 space-y-1">
            <span className="text-[11px] text-slateMuted">
              {lang === 'kn' ? 'ಠೇವಣಿ ಅನುಪಾತ (Deposit Ratio)' : 'Deposit-to-Rent Ratio'}
            </span>
            <p className="text-lg font-bold text-gold-300 font-serifLegal">
              {analysis.depositMonthsRatio} {lang === 'kn' ? 'ತಿಂಗಳು' : 'Months'}
            </p>
            <span
              className={`inline-block text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                analysis.depositRisk === 'EXCESSIVE'
                  ? 'bg-red-500/20 text-red-300'
                  : analysis.depositRisk === 'HIGH'
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-emerald-500/20 text-emerald-300'
              }`}
            >
              {analysis.depositRisk === 'EXCESSIVE'
                ? lang === 'kn'
                  ? 'ಅತಿ ಹೆಚ್ಚು (>10 ತಿಂಗಳು)'
                  : 'EXCESSIVE (>10x)'
                : analysis.depositRisk === 'HIGH'
                  ? lang === 'kn'
                    ? 'ಮಧ್ಯಮ (7–10 ತಿಂಗಳು)'
                    : 'HIGH (7–10x)'
                  : lang === 'kn'
                    ? 'ಸಮಂಜಸ (≤6 ತಿಂಗಳು)'
                    : 'REASONABLE (≤6x)'}
            </span>
          </div>

          <div className="surface-card p-4 space-y-1">
            <span className="text-[11px] text-slateMuted">
              {lang === 'kn' ? 'ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ನೋಂದಣಿ' : 'Sub-Registrar Registration'}
            </span>
            <p className="text-lg font-bold text-gold-300 font-serifLegal">
              {analysis.registrationMandatory
                ? lang === 'kn'
                  ? 'ಕಡ್ಡಾಯ'
                  : 'MANDATORY'
                : lang === 'kn'
                  ? 'ಐಚ್ಛಿಕ (11 ತಿಂಗಳು)'
                  : 'OPTIONAL (<12 Mo.)'}
            </p>
            <p className="text-[11px] text-slateMuted">
              {lang === 'kn' ? 'Registration Act Sec. 17' : 'Registration Act Sec. 17'}
            </p>
          </div>

          <div className="surface-card p-4 space-y-1">
            <span className="text-[11px] text-slateMuted">
              {lang === 'kn' ? 'ಅಂದಾಜು ಮುದ್ರಾಂಕ ಶುಲ್ಕ' : 'Indicative e-Stamp Duty'}
            </span>
            <p className="text-lg font-bold text-gold-300 font-serifLegal">
              ₹{analysis.indicativeStampDutyInr.toLocaleString('en-IN')}
            </p>
            <p className="text-[11px] text-slateMuted">
              {lang === 'kn' ? 'ಕಾವೇರಿ 2.0 ನಲ್ಲಿ ನಿಖರ ದರ ಪರಿಶೀಲಿಸಿ' : 'Verify exact duty on Kaveri 2.0'}
            </p>
          </div>

          <div className="surface-card p-4 space-y-1">
            <span className="text-[11px] text-slateMuted">
              {lang === 'kn' ? 'HRA ಗಾಗಿ ಮಾಲೀಕರ PAN' : 'Landlord PAN for HRA'}
            </span>
            <p className="text-lg font-bold text-gold-300 font-serifLegal">
              {analysis.hraPanRequired
                ? lang === 'kn'
                  ? 'ಕಡ್ಡಾಯ'
                  : 'REQUIRED'
                : lang === 'kn'
                  ? 'ಅಗತ್ಯವಿಲ್ಲ'
                  : 'NOT MANDATORY'}
            </p>
            <p className="text-[11px] text-slateMuted">
              {lang === 'kn' ? 'ವಾರ್ಷಿಕ ಬಾಡಿಗೆ > ₹1,00,000' : 'If annual rent > ₹1,00,000'}
            </p>
          </div>
        </div>

        {/* Dynamic Alerts */}
        {(lang === 'kn' ? analysis.alertsKn : analysis.alertsEn).length > 0 && (
          <div className="rounded-xl bg-amber-950/40 border border-amber-500/45 p-4 space-y-2 text-xs text-amber-100">
            <div className="font-bold text-amber-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              {lang === 'kn' ? 'ನಿಮ್ಮ ಒಪ್ಪಂದದಲ್ಲಿ ಕಂಡುಬಂದ ಪ್ರಮುಖ ಎಚ್ಚರಿಕೆಗಳು:' : 'Key Risk Alerts Detected in Your Terms:'}
            </div>
            <ul className="list-disc pl-5 space-y-1.5 leading-relaxed">
              {(lang === 'kn' ? analysis.alertsKn : analysis.alertsEn).map((msg) => (
                <li key={msg}>{msg}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 8 Red-Flag Checklist + 5 Core Legal Questions */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 surface-panel p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-gold-300 font-bold text-sm sm:text-base">
              <FileCheck2 className="w-4 h-4 shrink-0" />
              <h4>
                {lang === 'kn'
                  ? 'ಸಹಿ ಮುನ್ನ 8 ಬಾಡಿಗೆ Red-Flag ತಪಾಸಣೆ'
                  : '8 Pre-Signing Rental Red-Flag Checks'}
              </h4>
            </div>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-semibold shrink-0">
              {verifiedCount}/{BLR_RENTAL_RED_FLAGS.length}
            </span>
          </div>

          <ul className="space-y-2 text-xs">
            {BLR_RENTAL_RED_FLAGS.map((flag) => {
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

          <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/30 p-3 text-[11px] text-emerald-200 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              {lang === 'kn'
                ? 'ಸಲಹೆ: ಬಾಡಿಗೆದಾರ ಮತ್ತು ಮನೆ ಮಾಲೀಕರಿಬ್ಬರೂ ಸಹಿ ಮಾಡಿದ ಮೂಲ ಒಪ್ಪಂದದ ಪ್ರತಿಯನ್ನು ಎರಡೂ ಕಡೆಯವರು ಇಟ್ಟುಕೊಳ್ಳಬೇಕು.'
                : 'Tip: Both tenant and landlord should retain a signed copy of the e-Stamped rental agreement.'}
            </span>
          </div>
        </section>

        <section className="lg:col-span-7 surface-panel p-5 space-y-4">
          <div className="flex items-center gap-2 text-gold-300 font-bold text-sm sm:text-base">
            <Scale className="w-4 h-4 shrink-0" />
            <h4>
              {lang === 'kn'
                ? 'ಬೆಂಗಳೂರು ಬಾಡಿಗೆ ಕಾನೂನು — 5 ಮೂಲಭೂತ ಪ್ರಶ್ನೆಗಳು'
                : 'Bengaluru Rental Law — The 5 Core Legal Questions'}
            </h4>
          </div>
          <div className="space-y-3">
            {BLR_RENTAL_FIVE_QUESTIONS.map((item) => (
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

      {/* Provenance Bar */}
      <section className="surface-card px-4 py-3.5 text-xs text-slateMuted flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2">
          <Landmark className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-ivory/90">{BLR_RENTAL_META.officialSourceName}</strong>
          </span>
        </div>
        <a
          href={BLR_RENTAL_META.officialUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-gold-300 hover:underline font-semibold shrink-0"
        >
          Kaveri 2.0 <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      <div className="flex items-center gap-2 text-[11px] text-slateMuted px-1">
        <Info className="w-3.5 h-3.5 text-gold-400 shrink-0" />
        <span>
          {lang === 'kn'
            ? 'ನಿಮ್ಮ ಬಾಡಿಗೆ ಮತ್ತು ಠೇವಣಿ ಲೆಕ್ಕಾಚಾರಗಳು 100% ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನಡೆಯುತ್ತವೆ.'
            : 'All rent and deposit checks run 100% locally inside your browser.'}
        </span>
      </div>
    </div>
  );
}