import { useState } from 'react';
import { BellRing, CalendarPlus, CheckCircle2 } from 'lucide-react';
import type { Lang } from '../i18n/config';
import { downloadIcsFile, type CalendarDeadlineEvent } from '../utils/icsCalendar';

interface CalendarReminderBarProps {
  lang: Lang;
  filenameStem: string;
  events: CalendarDeadlineEvent[];
  headingKn?: string;
  headingEn?: string;
}

export function CalendarReminderBar({
  lang,
  filenameStem,
  events,
  headingKn,
  headingEn
}: CalendarReminderBarProps) {
  const [downloaded, setDownloaded] = useState(false);

  if (!events.length) return null;

  function handleDownload() {
    const ok = downloadIcsFile(filenameStem, events, lang);
    if (ok) {
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3000);
    }
  }

  return (
    <div className="no-print rounded-2xl bg-navy-950/85 border border-emerald-500/35 p-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-start gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center shrink-0 mt-0.5">
          <BellRing className="w-4 h-4 text-emerald-300" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-emerald-200">
            {lang === 'kn'
              ? headingKn ?? `ಕ್ಯಾಲೆಂಡರ್ ಗಡುವು ರಿಮೈಂಡರ್ (.ics — ${events.length} ದಿನಾಂಕ)`
              : headingEn ?? `Save Statutory Deadline Reminder (.ics — ${events.length} Event${events.length > 1 ? 's' : ''})`}
          </p>
          <p className="text-[11px] text-slateMuted leading-relaxed mt-0.5">
            {lang === 'kn'
              ? 'Google / Apple / ಫೋನ್ ಕ್ಯಾಲೆಂಡರ್‌ನಲ್ಲಿ 7 ದಿನ ಮುಂಚೆ, 2 ದಿನ ಮುಂಚೆ & ಕೊನೆಯ ದಿನ ಸ್ವಯಂ ಎಚ್ಚರಿಕೆ — 100% ಆಫ್‌ಲೈನ್.'
              : 'Adds 7-day, 2-day & due-day alerts to Google / Apple / Phone Calendar — 100% browser-local offline file.'}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleDownload}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-xs font-bold text-emerald-100 transition shrink-0"
      >
        {downloaded ? <CheckCircle2 className="w-3.5 h-3.5" /> : <CalendarPlus className="w-3.5 h-3.5" />}
        {downloaded
          ? lang === 'kn'
            ? '.ics ಸೇವ್ ಆಗಿದೆ ✓'
            : '.ics Saved ✓'
          : lang === 'kn'
            ? 'ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ (.ics)'
            : 'Add to Calendar (.ics)'}
      </button>
    </div>
  );
}