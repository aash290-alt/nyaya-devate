import { useState } from 'react';
import { Scale, CheckCircle2, Info, ExternalLink } from 'lucide-react';
import type { Lang } from '../i18n/config';
import { KarnatakaDlsaDirectoryPanel } from '../components/CitizenSupportPanels';
import {
  evaluateLegalAidEligibility,
  KARNATAKA_INCOME_LIMIT_INR,
  LEGAL_AID_META,
  SEC12_UNCONDITIONAL_CATEGORIES,
  SUPREME_COURT_INCOME_LIMIT_INR
} from '../data/legalAidRules';

export function LegalAidTool({ lang }: { lang: Lang }) {
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [income, setIncome] = useState<string>('250000');
  const [courtLevel, setCourtLevel] = useState<'KARNATAKA_COURTS' | 'SUPREME_COURT'>(
    'KARNATAKA_COURTS'
  );

  function toggleCat(id: string) {
    setSelectedCats((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const parsedIncome = Number(income) || 0;
  const result = evaluateLegalAidEligibility({
    selectedCategories: selectedCats,
    annualIncomeInr: parsedIncome,
    courtLevel
  });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-navy-900 border border-gold-500/30 p-5 space-y-5">
        <div className="flex items-center gap-2 text-gold-400 font-bold text-base">
          <Scale className="w-5 h-5" />
          <h3>
            {lang === 'kn'
              ? 'ಉಚಿತ ಕಾನೂನು ನೆರವು ಅರ್ಹತಾ ಪರಿಶೀಲಕ (Sec. 12 LSA Act & KSLSA)'
              : 'Official Free Legal Aid Eligibility Checker (Sec. 12 LSA Act)'}
          </h3>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-gold-300">
            {lang === 'kn'
              ? '1. ಆದಾಯ ಮಿತಿಯಿಲ್ಲದ ಅರ್ಹತಾ ವರ್ಗಗಳು (ಅನ್ವಯಿಸುವುದನ್ನು ಟಿಕ್ ಮಾಡಿ):'
              : '1. Unconditional Categories (No Income Limit — Tick if Applicable):'}
          </p>
          <div className="grid sm:grid-cols-2 gap-2">
            {SEC12_UNCONDITIONAL_CATEGORIES.map((c) => (
              <label
                key={c.id}
                className="flex items-start gap-2.5 rounded-xl bg-navy-950/75 border border-ivory/10 p-3 text-xs cursor-pointer hover:border-gold-500/40"
              >
                <input
                  type="checkbox"
                  checked={selectedCats.includes(c.id)}
                  onChange={() => toggleCat(c.id)}
                  className="mt-0.5"
                />
                <span>
                  <strong className="text-gold-400 mr-1">{c.clause}:</strong>
                  {lang === 'kn' ? c.labelKn : c.labelEn}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-ivory/10">
          <label className="space-y-1 text-xs">
            <span className="text-ivory/80">
              {lang === 'kn' ? '2. ನ್ಯಾಯಾಲಯದ ಹಂತ' : '2. Court Level'}
            </span>
            <select
              value={courtLevel}
              onChange={(e) => setCourtLevel(e.target.value as 'KARNATAKA_COURTS' | 'SUPREME_COURT')}
              className="w-full rounded-lg bg-navy-950 border border-gold-500/30 px-3 py-2 text-sm text-ivory"
            >
              <option value="KARNATAKA_COURTS">
                {lang === 'kn'
                  ? `ಕರ್ನಾಟಕದ ನ್ಯಾಯಾಲಯಗಳು / ಹೈಕೋರ್ಟ್ (ಮಿತಿ ₹${KARNATAKA_INCOME_LIMIT_INR.toLocaleString('en-IN')})`
                  : `Karnataka Courts / High Court (Limit ₹${KARNATAKA_INCOME_LIMIT_INR.toLocaleString('en-IN')})`}
              </option>
              <option value="SUPREME_COURT">
                {lang === 'kn'
                  ? `ಸುಪ್ರೀಂ ಕೋರ್ಟ್ (ಮಿತಿ ₹${SUPREME_COURT_INCOME_LIMIT_INR.toLocaleString('en-IN')})`
                  : `Supreme Court of India (Limit ₹${SUPREME_COURT_INCOME_LIMIT_INR.toLocaleString('en-IN')})`}
              </option>
            </select>
          </label>
          <label className="space-y-1 text-xs">
            <span className="text-ivory/80">
              {lang === 'kn' ? '3. ವಾರ್ಷಿಕ ಆದಾಯ (₹ ರೂಪಾಯಿಗಳಲ್ಲಿ)' : '3. Annual Income (in ₹ INR)'}
            </span>
            <input
              type="number"
              min={0}
              step={10000}
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className="w-full rounded-lg bg-navy-950 border border-gold-500/30 px-3 py-2 text-sm text-ivory"
            />
          </label>
        </div>

        {/* Result Box */}
        <div
          className={`rounded-xl p-4 border space-y-2 text-xs md:text-sm ${
            result.eligible
              ? 'bg-emerald-950/45 border-emerald-500/50 text-emerald-100'
              : 'bg-navy-950 border-gold-500/35 text-ivory/90'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {result.eligible ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <Info className="w-5 h-5 text-gold-400 shrink-0" />
            )}
            <span>{lang === 'kn' ? result.headlineKn : result.headlineEn}</span>
          </div>
          <p className="text-xs leading-relaxed">
            {lang === 'kn' ? result.detailsKn : result.detailsEn}
          </p>
          <p className="text-[11px] text-amber-200/90 pt-1">
            {lang === 'kn' ? result.sec13NoteKn : result.sec13NoteEn}
          </p>
        </div>

        {/* Official Directory Links */}
        <div className="rounded-xl bg-navy-950/75 border border-ivory/10 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="space-y-0.5">
            <p className="font-bold text-gold-300">
              {lang === 'kn' ? 'ಅಧಿಕೃತ ಉಚಿತ ಕಾನೂನು ಸೇವಾ ಸಂಪರ್ಕಗಳು:' : 'Official Free Legal Aid Portals:'}
            </p>
            <p className="text-ivory/75">
              NALSA Helpline: <strong className="text-gold-400">15100</strong> •{' '}
              {lang === 'kn' ? 'ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ:' : 'Verified:'} {LEGAL_AID_META.lastVerifiedDate}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://karnataka.nalsa.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-gold-300 hover:underline"
            >
              KSLSA (Karnataka) <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://nalsa.gov.in"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-gold-300 hover:underline"
            >
              NALSA <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.tele-law.in"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-gold-300 hover:underline"
            >
              Tele-Law <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      <KarnatakaDlsaDirectoryPanel lang={lang} />
    </div>
  );
}