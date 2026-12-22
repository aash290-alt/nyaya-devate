import { useState } from 'react';
import { CalendarClock, AlertTriangle, ExternalLink } from 'lucide-react';
import type { Lang } from '../i18n/config';
import { calculateLimitation, LIMITATION_RULES } from '../data/limitationRules';
import { CalendarReminderBar } from '../components/CalendarReminderBar';
import { buildLimitationCalendarEvents } from '../utils/icsCalendar';

export function LimitationTool({ lang }: { lang: Lang }) {
  const [ruleId, setRuleId] = useState<string>(LIMITATION_RULES[0].id);
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().slice(0, 10));

  const calc = startDate ? calculateLimitation(ruleId, startDate) : null;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-navy-900 border border-gold-500/30 p-5 space-y-4">
        <div className="flex items-center gap-2 text-gold-400 font-bold text-base">
          <CalendarClock className="w-5 h-5" />
          <h3>
            {lang === 'kn'
              ? 'ಕಾನೂನು ಅವಧಿ ಲೆಕ್ಕಾಚಾರಕ (ವಿನಾಯಿತಿ ಮತ್ತು Condonation ಸಹಿತ)'
              : 'Statutory Limitation Calculator (With Mandatory Exceptions)'}
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <label className="space-y-1 text-xs">
            <span className="text-ivory/80">
              {lang === 'kn' ? 'ಪ್ರಕರಣದ ವಿಧ ಆಯ್ಕೆಮಾಡಿ' : 'Select Proceeding / Matter Type'}
            </span>
            <select
              value={ruleId}
              onChange={(e) => setRuleId(e.target.value)}
              className="w-full rounded-lg bg-navy-950 border border-gold-500/30 px-3 py-2.5 text-sm text-ivory"
            >
              {LIMITATION_RULES.map((r) => (
                <option key={r.id} value={r.id}>
                  {lang === 'kn' ? r.categoryKn : r.categoryEn}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-xs">
            <span className="text-ivory/80">
              {lang === 'kn' ? 'ಆರಂಭದ ದಿನಾಂಕ (Trigger / Cause of Action Date)' : 'Trigger / Cause of Action Date'}
            </span>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-lg bg-navy-950 border border-gold-500/30 px-3 py-2.5 text-sm text-ivory"
            />
          </label>
        </div>

        {calc && (
          <div className="space-y-4 pt-2">
            <div
              className={`rounded-xl p-4 border ${
                calc.isExpired
                  ? 'bg-red-950/45 border-red-500/50'
                  : 'bg-emerald-950/35 border-emerald-500/40'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-ivory/75">
                    {lang === 'kn' ? 'ಸಾಮಾನ್ಯ ಶಾಸನಬದ್ಧ ಕೊನೆಯ ದಿನಾಂಕ:' : 'Standard Statutory Deadline:'}
                  </p>
                  <p className="text-2xl font-bold text-gold-300 font-mono">{calc.deadlineDate}</p>
                </div>
                <span
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    calc.isExpired ? 'bg-red-600/30 text-red-200' : 'bg-emerald-600/30 text-emerald-200'
                  }`}
                >
                  {calc.isExpired
                    ? lang === 'kn'
                      ? `${Math.abs(calc.daysRemaining)} ದಿನ ಮೀರಿದೆ`
                      : `Expired ${Math.abs(calc.daysRemaining)} days ago`
                    : lang === 'kn'
                      ? `${calc.daysRemaining} ದಿನ ಬಾಕಿ ಇದೆ`
                      : `${calc.daysRemaining} days remaining`}
                </span>
              </div>
              <p className="text-xs text-ivory/85 mt-2">
                <strong>{calc.rule.actAndSection}</strong> —{' '}
                {lang === 'kn' ? calc.rule.triggerRuleKn : calc.rule.triggerRuleEn}
              </p>
            </div>

            {calc.chequeChain && (
              <div className="rounded-xl bg-navy-950 border border-gold-500/30 p-4 text-xs space-y-1.5">
                <p className="font-bold text-gold-300">
                  {lang === 'kn'
                    ? 'ಚೆಕ್ ಬೌನ್ಸ್ (Sec. 138) 3-ಹಂತದ ಗಡುವು ಸರಣಿ:'
                    : 'Cheque Bounce (Sec. 138) 3-Step Statutory Chain:'}
                </p>
                <p>
                  1. <strong>{lang === 'kn' ? 'ಲೀಗಲ್ ನೋಟಿಸ್ ಕೊನೆಯ ದಿನಾಂಕ (30 ದಿನ):' : 'Legal Notice Deadline (30 days):'}</strong>{' '}
                  <span className="font-mono text-gold-300">{calc.chequeChain.noticeDeadline}</span>
                </p>
                <p>
                  2. <strong>{lang === 'kn' ? 'ಪಾವತಿಗೆ 15 ದಿನಗಳ ಅವಕಾಶ (ನೋಟಿಸ್ ತಲುಪಿದ ದಿನಾಂಕದಿಂದ — ಅಂದಾಜು):' : '15-Day Payment Window (from receipt of notice — illustrative):'}</strong>{' '}
                  <span className="font-mono text-gold-300">{calc.chequeChain.examplePaymentWindowEnd}</span>
                </p>
                <p>
                  3. <strong>{lang === 'kn' ? 'ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಲು 1 ತಿಂಗಳ ಗಡುವು (ಅಂದಾಜು):' : '1-Month Court Complaint Window (illustrative):'}</strong>{' '}
                  <span className="font-mono text-gold-300">{calc.chequeChain.exampleComplaintDeadline}</span>
                </p>
              </div>
            )}

            {/* Mandatory Condonation & Exceptions Panel */}
            <div className="rounded-xl bg-amber-950/35 border border-amber-500/40 p-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'kn'
                    ? 'ವಿಳಂಬ ಮನ್ನಾ (Condonation) ಮತ್ತು ವಿಶೇಷ ವಿನಾಯಿತಿಗಳು'
                    : 'Condonation of Delay & Statutory Exceptions'}
                </span>
              </div>
              <p className="text-ivory/95 leading-relaxed">
                {lang === 'kn' ? calc.rule.condonationNoteKn : calc.rule.condonationNoteEn}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-ivory/85">
                {(lang === 'kn' ? calc.rule.exceptionsKn : calc.rule.exceptionsEn).map((ex) => (
                  <li key={ex}>{ex}</li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-500/20 text-[11px] text-ivory/70">
                <span>
                  {lang === 'kn' ? 'ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ:' : 'Last Verified:'} {calc.rule.lastVerifiedDate}
                </span>
                <a
                  href={calc.rule.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-gold-300 hover:underline"
                >
                  {calc.rule.officialSourceName} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
      {calc && (
        <CalendarReminderBar
          lang={lang}
          filenameStem={`nyaya-devate-${calc.rule.id}-${calc.deadlineDate}`}
          events={buildLimitationCalendarEvents(calc)}
        />
      )}
    </div>
  );
}