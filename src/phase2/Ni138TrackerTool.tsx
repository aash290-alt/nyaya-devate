import { useState } from 'react';
import {
  CalendarClock,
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
  NI138_CHECKLIST,
  NI138_FIVE_QUESTIONS,
  NI138_META,
  calculateNi138Timeline,
  type StageStatus
} from '../data/ni138Rules';
import { CalendarReminderBar } from '../components/CalendarReminderBar';
import { buildNi138CalendarEvents } from '../utils/icsCalendar';

function badgeStyle(status: StageStatus): string {
  switch (status) {
    case 'OK':
      return 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300';
    case 'WARNING':
      return 'bg-amber-500/15 border-amber-500/45 text-amber-300';
    case 'EXPIRED':
      return 'bg-red-500/15 border-red-500/45 text-red-300';
    default:
      return 'bg-gold-500/15 border-gold-500/35 text-gold-300';
  }
}

export function Ni138TrackerTool({ lang }: { lang: Lang }) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const [chequeDate, setChequeDate] = useState(todayIso);
  const [returnMemoDate, setReturnMemoDate] = useState(todayIso);
  const [noticeSentDate, setNoticeSentDate] = useState('');
  const [noticeReceivedDate, setNoticeReceivedDate] = useState('');
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const result = calculateNi138Timeline({
    chequeDate,
    returnMemoDate,
    noticeSentDate: noticeSentDate || undefined,
    noticeReceivedDate: noticeReceivedDate || undefined,
    todayIso
  });

  const toggleCheck = (idx: number) =>
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="space-y-6">
      {/* Input Panel */}
      <section className="surface-panel p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
              <CalendarClock className="w-5 h-5 text-gold-300" />
            </div>
            <div className="w-full flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gold-300 leading-[1.65] break-words">
                {lang === 'kn'
                  ? 'Sec. 138 NI Act — ಚೆಕ್ ಬೌನ್ಸ್ ಕಾಲಮಿತಿ ಟ್ರ್ಯಾಕರ್'
                  : 'Sec. 138 NI Act — Cheque Bounce Statutory Timeline Tracker'}
              </h3>
              <p className="text-xs text-slateMuted mt-0.5">
                {lang === 'kn'
                  ? '3 ತಿಂಗಳು (ಚೆಕ್) → 30 ದಿನ (ನೋಟಿಸ್) → 15 ದಿನ (ಪಾವತಿ) → 1 ತಿಂಗಳು (ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ದೂರು)'
                  : '3 Months (Cheque) → 30 Days (Notice) → 15 Days (Payment) → 1 Month (Complaint)'}
              </p>
            </div>
          </div>
          <span className="self-start shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-navy-950/80 border border-gold-500/25 text-slateMuted">
            {lang === 'kn' ? 'ಪರಿಶೀಲನೆ:' : 'Verified:'} {NI138_META.lastVerifiedDate}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
          <label className="space-y-1.5">
            <span className="font-semibold text-ivory/90 block">
              {lang === 'kn' ? '1. ಚೆಕ್ ಮೇಲಿನ ದಿನಾಂಕ *' : '1. Date on Cheque *'}
            </span>
            <input
              type="date"
              value={chequeDate}
              onChange={(e) => setChequeDate(e.target.value)}
              className="surface-input"
            />
          </label>

          <label className="space-y-1.5">
            <span className="font-semibold text-ivory/90 block">
              {lang === 'kn' ? '2. ಬ್ಯಾಂಕ್ Return Memo ದಿನಾಂಕ *' : '2. Bank Return Memo Date *'}
            </span>
            <input
              type="date"
              value={returnMemoDate}
              onChange={(e) => setReturnMemoDate(e.target.value)}
              className="surface-input"
            />
          </label>

          <label className="space-y-1.5">
            <span className="font-semibold text-ivory/90 block">
              {lang === 'kn' ? '3. ನೋಟಿಸ್ ಕಳುಹಿಸಿದ ದಿನ (ಐಚ್ಛಿಕ)' : '3. Notice Sent Date (Optional)'}
            </span>
            <input
              type="date"
              value={noticeSentDate}
              onChange={(e) => setNoticeSentDate(e.target.value)}
              className="surface-input"
            />
          </label>

          <label className="space-y-1.5">
            <span className="font-semibold text-ivory/90 block">
              {lang === 'kn' ? '4. ಎದುರುದಾರರಿಗೆ ನೋಟಿಸ್ ತಲುಪಿದ ದಿನ' : '4. Notice Receipt Date (Drawer)'}
            </span>
            <input
              type="date"
              value={noticeReceivedDate}
              onChange={(e) => setNoticeReceivedDate(e.target.value)}
              className="surface-input"
            />
          </label>
        </div>

        {!result.presentedWithinValidity && (
          <div className="rounded-xl bg-red-950/45 border border-red-500/45 p-3.5 text-xs text-red-200 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>
              {lang === 'kn'
                ? `ಎಚ್ಚರಿಕೆ: Return Memo ದಿನಾಂಕ (${returnMemoDate}) ಚೆಕ್‌ನ 3 ತಿಂಗಳ ಮಾನ್ಯತಾ ಅವಧಿ (${result.chequeExpiryDate}) ಮೀರಿದೆ. ಅವಧಿ ಮೀರಿದ ಚೆಕ್‌ಗೆ Sec. 138 ಅನ್ವಯಿಸುವುದಿಲ್ಲ (ಸಿವಿಲ್ ವಸೂಲಿ ದಾವೆ ಪರಿಶೀಲಿಸಿ).`
                : `Warning: Return Memo date (${returnMemoDate}) is after the 3-month cheque validity (${result.chequeExpiryDate}). Stale cheques do not trigger Sec. 138 (evaluate civil recovery options).`}
            </span>
          </div>
        )}
      </section>

      {/* 4-Stage Computed Timeline Cards */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stage 1: Cheque Validity */}
        <div className="surface-panel p-4 flex flex-col justify-between gap-3 h-full">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-gold-400">STAGE 01</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${
                  result.presentedWithinValidity ? badgeStyle('OK') : badgeStyle('EXPIRED')
                }`}
              >
                {result.presentedWithinValidity
                  ? lang === 'kn'
                    ? 'ಮಾನ್ಯ'
                    : 'VALID'
                  : lang === 'kn'
                    ? 'ಅವಧಿ ಮೀರಿದೆ'
                    : 'STALE'}
              </span>
            </div>
            <h4 className="text-sm font-bold text-ivory">
              {lang === 'kn' ? 'ಚೆಕ್ ಮಾನ್ಯತೆ (3 ತಿಂಗಳು)' : 'Cheque Validity (3 Mo.)'}
            </h4>
            <p className="text-lg font-bold text-gold-300 font-serifLegal">{result.chequeExpiryDate}</p>
          </div>
          <p className="text-[11px] text-slateMuted">
            {lang === 'kn'
              ? 'Sec. 138(a) + RBI ನಿಯಮ: ಚೆಕ್ ದಿನಾಂಕದಿಂದ 3 ತಿಂಗಳೊಳಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ಹಾಜರುಪಡಿಸಬೇಕು.'
              : 'Sec. 138(a) + RBI Rule: Must be presented within 3 months of cheque date.'}
          </p>
        </div>

        {/* Stage 2: 30-Day Statutory Demand Notice */}
        <div className="surface-panel p-4 flex flex-col justify-between gap-3 h-full">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-gold-400">STAGE 02</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${badgeStyle(result.noticeStatus)}`}
              >
                {noticeSentDate
                  ? result.noticeStatus === 'OK'
                    ? lang === 'kn'
                      ? 'ಸಕಾಲದಲ್ಲಿ ಕಳುಹಿಸಲಾಗಿದೆ'
                      : 'SENT ON TIME'
                    : lang === 'kn'
                      ? '30 ದಿನ ಮೀರಿದೆ'
                      : 'SENT LATE'
                  : result.noticeDaysRemaining >= 0
                    ? `${result.noticeDaysRemaining} ${lang === 'kn' ? 'ದಿನ ಬಾಕಿ' : 'days left'}`
                    : lang === 'kn'
                      ? 'ಅವಧಿ ಮುಗಿದಿದೆ'
                      : 'EXPIRED'}
              </span>
            </div>
            <h4 className="text-sm font-bold text-ivory">
              {lang === 'kn' ? 'ನೋಟಿಸ್ ಕೊನೆ ದಿನ (30 ದಿನ)' : 'Demand Notice Deadline'}
            </h4>
            <p className="text-lg font-bold text-gold-300 font-serifLegal">{result.noticeDeadlineDate}</p>
          </div>
          <p className="text-[11px] text-slateMuted">
            {lang === 'kn'
              ? 'Sec. 138(b): ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ಸಿಕ್ಕ 30 ದಿನದೊಳಗೆ ಲಿಖಿತ ನೋಟಿಸ್ ಕಳುಹಿಸುವುದು ಕಡ್ಡಾಯ.'
              : 'Sec. 138(b): Mandatory written demand notice within 30 days of return memo.'}
          </p>
        </div>

        {/* Stage 3: 15-Day Payment Window */}
        <div className="surface-panel p-4 flex flex-col justify-between gap-3 h-full">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-gold-400">STAGE 03</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${badgeStyle('PENDING')}`}>
                {result.paymentWindowEndDate
                  ? lang === 'kn'
                    ? 'ಲೆಕ್ಕಿಸಲಾಗಿದೆ'
                    : 'COMPUTED'
                  : lang === 'kn'
                    ? 'ದಿನಾಂಕ ಹಾಕಿ'
                    : 'ENTER RECEIPT'}
              </span>
            </div>
            <h4 className="text-sm font-bold text-ivory">
              {lang === 'kn' ? 'ಪಾವತಿ ಅವಧಿ (15 ದಿನ)' : '15-Day Payment Window'}
            </h4>
            <p className="text-lg font-bold text-gold-300 font-serifLegal">
              {result.paymentWindowEndDate || '—'}
            </p>
          </div>
          <p className="text-[11px] text-slateMuted">
            {result.causeOfActionDate
              ? lang === 'kn'
                ? `ದಾವೆ ಹಕ್ಕು (Cause of Action) ಆರಂಭ: ${result.causeOfActionDate} (16ನೇ ದಿನ)`
                : `Cause of action arises: ${result.causeOfActionDate} (16th day)`
              : lang === 'kn'
                ? 'ಎದುರುದಾರರಿಗೆ ನೋಟಿಸ್ ತಲುಪಿದ ದಿನ ನಮೂದಿಸಿದರೆ 15 ದಿನಗಳ ಲೆಕ್ಕ ಸಿಗುತ್ತದೆ.'
                : 'Enter notice receipt date above to compute the 15-day statutory wait.'}
          </p>
        </div>

        {/* Stage 4: 1-Month Complaint Window */}
        <div className="surface-panel p-4 flex flex-col justify-between gap-3 h-full">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-gold-400">STAGE 04</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${badgeStyle(result.complaintStatus)}`}
              >
                {result.complaintDaysRemaining === null
                  ? lang === 'kn'
                    ? 'ನಿರೀಕ್ಷೆ'
                    : 'AWAITING'
                  : result.complaintDaysRemaining >= 0
                    ? `${result.complaintDaysRemaining} ${lang === 'kn' ? 'ದಿನ ಬಾಕಿ' : 'days left'}`
                    : lang === 'kn'
                      ? 'ವಿಳಂಬ (Sec. 142)'
                      : 'OVERDUE'}
              </span>
            </div>
            <h4 className="text-sm font-bold text-ivory">
              {lang === 'kn' ? 'ನ್ಯಾಯಾಲಯ ದೂರು (1 ತಿಂಗಳು)' : 'Court Filing Deadline (1 Mo.)'}
            </h4>
            <p className="text-lg font-bold text-gold-300 font-serifLegal">
              {result.complaintDeadlineDate || '—'}
            </p>
          </div>
          <p className="text-[11px] text-slateMuted">
            {lang === 'kn'
              ? 'Sec. 142(1)(b): ಕೊನೆ ದಿನದವರೆಗೆ ಕಾಯದೆ ಕನಿಷ್ಠ 5–7 ದಿನ ಮುಂಚಿತವಾಗಿ ವಕೀಲರ ಮೂಲಕ ದೂರು ಸಲ್ಲಿಸಿ.'
              : 'Sec. 142(1)(b): File well before the final day through counsel; delay condonation is discretionary.'}
          </p>
        </div>
      </section>

      {/* Split Section: Preparation Checklist + 5 Non-Negotiable Questions */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Evidence & Filing Readiness Checklist */}
        <section className="lg:col-span-5 surface-panel p-5 space-y-4">
          <div className="flex items-center gap-2 text-gold-300 font-bold text-sm sm:text-base">
            <FileCheck2 className="w-4 h-4 shrink-0" />
            <h4>
              {lang === 'kn'
                ? 'ವಕೀಲರನ್ನು ಭೇಟಿಯಾಗುವ ಮುನ್ನ ದಾಖಲೆ ಚೆಕ್‌ಲಿಸ್ಟ್'
                : 'Pre-Filing Document Checklist'}
            </h4>
          </div>
          <ul className="space-y-2.5 text-xs">
            {NI138_CHECKLIST.map((item, idx) => (
              <li key={item.en}>
                <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-navy-950/70 border border-gold-500/15 cursor-pointer hover:border-gold-400/40 transition">
                  <input
                    type="checkbox"
                    checked={Boolean(checkedItems[idx])}
                    onChange={() => toggleCheck(idx)}
                    className="mt-0.5 shrink-0"
                  />
                  <span className={checkedItems[idx] ? 'line-through text-slateMuted' : 'text-ivory/90 leading-relaxed'}>
                    {lang === 'kn' ? item.kn : item.en}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/30 p-3 text-[11px] text-emerald-200 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              {lang === 'kn'
                ? 'ಸಲಹೆ: ಚೆಕ್ ಬೌನ್ಸ್ ಪ್ರಕರಣದಲ್ಲಿ ಲೋಕ ಅದಾಲತ್ / ಮಧ್ಯಸ್ಥಿಕೆ (Sec. 147) ಮೂಲಕ ರಾಜಿ ಮಾಡಿಕೊಳ್ಳುವುದು ಅತ್ಯಂತ ವೇಗದ ಮತ್ತು ಕಡಿಮೆ ವೆಚ್ಚದ ಕಾನೂನುಬದ್ಧ ದಾರಿಯಾಗಿದೆ.'
                : 'Tip: Settlement/compounding via Lok Adalat or Mediation (Sec. 147) is lawful at any stage and often saves years of litigation.'}
            </span>
          </div>
        </section>

        {/* The 5 Non-Negotiable Questions */}
        <section className="lg:col-span-7 surface-panel p-5 space-y-4">
          <div className="flex items-center gap-2 text-gold-300 font-bold text-sm sm:text-base">
            <Scale className="w-4 h-4 shrink-0" />
            <h4>
              {lang === 'kn'
                ? 'Sec. 138 NI Act — 5 ಮೂಲಭೂತ ಕಾನೂನು ಪ್ರಶ್ನೆಗಳು'
                : 'Sec. 138 NI Act — The 5 Core Legal Questions'}
            </h4>
          </div>
          <div className="space-y-3">
            {NI138_FIVE_QUESTIONS.map((item) => (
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

      {/* Jurisdiction & Official Provenance Bar */}
      <section className="surface-card px-4 py-3.5 text-xs text-slateMuted flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2">
          <Landmark className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-ivory/90">{NI138_META.officialSourceName}</strong> —{' '}
            {lang === 'kn'
              ? 'ಇದು ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಸಾಧನ; ನ್ಯಾಯಾಲಯದ ತೀರ್ಪು ಊಹಿಸುವುದಿಲ್ಲ.'
              : 'Public legal awareness utility; does not predict judicial outcomes.'}
          </span>
        </div>
        <a
          href={NI138_META.officialUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-gold-300 hover:underline font-semibold shrink-0"
        >
          India Code <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      <div className="flex items-center gap-2 text-[11px] text-slateMuted px-1">
        <Info className="w-3.5 h-3.5 text-gold-400 shrink-0" />
        <span>
          {lang === 'kn'
            ? 'ಕಾಲಮಿತಿ ಲೆಕ್ಕಾಚಾರವು ಬ್ರೌಸರ್‌ನ ಒಳಗೇ ನಡೆಯುತ್ತದೆ — ನಿಮ್ಮ ಯಾವುದೇ ದಿನಾಂಕ ಅಥವಾ ಚೆಕ್ ವಿವರ ಸರ್ವರ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ.'
            : 'All timeline calculations execute locally inside your browser — zero data leaves your device.'}
        </span>
      </div>
      <CalendarReminderBar
        lang={lang}
        filenameStem={`nyaya-devate-ni138-${result.noticeDeadlineDate}`}
        events={buildNi138CalendarEvents(result)}
        headingKn="ಚೆಕ್ ಬೌನ್ಸ್ (NI 138) ಎಲ್ಲಾ ಗಡುವುಗಳನ್ನು ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ (.ics)"
        headingEn="Save All NI Sec. 138 Deadlines to Calendar (.ics)"
      />
    </div>
  );
}