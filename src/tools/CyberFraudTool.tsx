import { useState } from 'react';
import { ShieldAlert, PhoneCall, ExternalLink } from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  assessFakeSummonsRisk,
  CYBER_META,
  FAKE_SUMMONS_RED_FLAGS,
  GOLDEN_HOUR_STEPS
} from '../data/cyberFraudRules';
import { AntiScamNoticeShield } from '../components/AntiScamNoticeShield';

export function CyberFraudTool({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState<string[]>([]);

  function toggleFlag(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const assessment = assessFakeSummonsRisk(selected);

  return (
    <div className="space-y-6">
      {/* Golden Hour Guide */}
      <div className="rounded-2xl bg-navy-900 border border-red-500/35 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <h3 className="w-full flex-1 min-w-0 text-base font-bold text-red-300 flex items-center gap-2 leading-[1.65] break-words">
            <PhoneCall className="w-5 h-5" />
            {lang === 'kn'
              ? 'ಸೈಬರ್ ವಂಚನೆ "ಗೋಲ್ಡನ್ ಅವರ್" ತುರ್ತು ಕ್ರಮಗಳು (1930)'
              : 'Cyber Fraud "Golden Hour" Emergency Action Guide (1930)'}
          </h3>
          <a
            href={CYBER_META.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="self-start shrink-0 inline-flex items-center gap-1 text-xs text-gold-300 hover:underline"
          >
            cybercrime.gov.in <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <ol className="space-y-2.5 text-xs md:text-sm">
          {GOLDEN_HOUR_STEPS.map((s) => (
            <li
              key={s.step}
              className="rounded-xl bg-navy-950/80 border border-ivory/10 p-3.5 flex items-start gap-3"
            >
              <span className="w-6 h-6 rounded-full bg-red-600/30 border border-red-400/50 text-red-200 font-bold text-xs flex items-center justify-center shrink-0">
                {s.step}
              </span>
              <span className="text-ivory/90 leading-relaxed">{lang === 'kn' ? s.kn : s.en}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Interactive Fake Summons / Digital Arrest Verifier */}
      <div className="rounded-2xl bg-navy-900 border border-gold-500/30 p-5 space-y-4">
        <h3 className="text-base font-bold text-gold-400 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5" />
          {lang === 'kn'
            ? '"ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಮತ್ತು ನಕಲಿ ಸಮನ್ಸ್ ಪತ್ತೆದಾರ (Red-Flag Verifier)'
            : '"Digital Arrest" & Fake Summons Scam Verifier'}
        </h3>
        <p className="text-xs text-ivory/75">
          {lang === 'kn'
            ? 'ನಿಮಗೆ ಬಂದಿರುವ ಕರೆ ಅಥವಾ ನೋಟಿಸ್‌ನಲ್ಲಿ ಕಂಡುಬರುವ ಅಂಶಗಳನ್ನು ಟಿಕ್ ಮಾಡಿ:'
            : 'Check any signs present in the call, video call, or WhatsApp notice you received:'}
        </p>

        <div className="space-y-2">
          {FAKE_SUMMONS_RED_FLAGS.map((f) => (
            <label
              key={f.id}
              className="flex items-start gap-3 rounded-xl bg-navy-950/70 border border-ivory/10 p-3 text-xs md:text-sm cursor-pointer hover:border-gold-500/40"
            >
              <input
                type="checkbox"
                checked={selected.includes(f.id)}
                onChange={() => toggleFlag(f.id)}
                className="mt-1"
              />
              <span className="text-ivory/90">{lang === 'kn' ? f.labelKn : f.labelEn}</span>
            </label>
          ))}
        </div>

        <div
          className={`rounded-xl p-4 border text-xs md:text-sm leading-relaxed ${
            assessment.level === 'CRITICAL_SCAM'
              ? 'bg-red-950/65 border-red-500 text-red-100'
              : assessment.level === 'SUSPICIOUS'
                ? 'bg-amber-950/55 border-amber-500 text-amber-100'
                : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
          }`}
        >
          <p className="font-bold mb-1">
            {lang === 'kn' ? 'ವಿಶ್ಲೇಷಣೆ:' : 'Assessment:'} ({assessment.level})
          </p>
          <p>{lang === 'kn' ? assessment.verdictKn : assessment.verdictEn}</p>
        </div>
        <p className="text-[11px] text-ivory/55">
          {CYBER_META.officialSourceName} • {lang === 'kn' ? 'ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ:' : 'Verified:'}{' '}
          {CYBER_META.lastVerifiedDate}
        </p>
      </div>
      <AntiScamNoticeShield lang={lang} />
    </div>
  );
}