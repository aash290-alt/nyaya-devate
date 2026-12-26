import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Image as ImageIcon,
  Share2,
  Sparkles
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  DAILY_LEGAL_FACTS,
  getDailyLegalFact,
  type DailyFactTarget
} from '../data/studyPracticeData';
import {
  buildDailyFactShareText,
  downloadDailyFactPng,
  getStaticCardPath,
  shareDailyFactCard,
  type CardAspect
} from '../utils/dailyCardExporter';

interface DailyLegalFactCardProps {
  lang: Lang;
  onOpenTarget: (target: DailyFactTarget) => void;
}

export function DailyLegalFactCard({ lang, onOpenTarget }: DailyLegalFactCardProps) {
  const isKn = lang === 'kn';
  const [idx, setIdx] = useState(() => getDailyLegalFact().index);
  const [aspect, setAspect] = useState<CardAspect>('square');
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const fact = DAILY_LEGAL_FACTS[idx] ?? DAILY_LEGAL_FACTS[0];
  const staticCardUrl = getStaticCardPath(fact.day);
  const whatsappTextUrl = `https://wa.me/?text=${encodeURIComponent(buildDailyFactShareText(fact, lang))}`;

  const step = (delta: number) => {
    setIdx((prev) => (prev + delta + DAILY_LEGAL_FACTS.length) % DAILY_LEGAL_FACTS.length);
    setStatusMsg(null);
  };

  const handleDownloadPng = async () => {
    try {
      setBusy(true);
      await downloadDailyFactPng(fact, lang, aspect);
      setStatusMsg(
        isKn
          ? `PNG ಕಾರ್ಡ್ (${aspect === 'status' ? '9:16 Status' : '1:1 Post'}) ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ — WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ!`
          : `PNG card (${aspect === 'status' ? '9:16 Status' : '1:1 Post'}) downloaded — ready to share!`
      );
    } catch {
      setStatusMsg(isKn ? 'PNG ರಚಿಸಲು ಆಗಲಿಲ್ಲ — Static ಕಾರ್ಡ್ ಬಳಸಿ.' : 'PNG failed — use Static Card.');
    } finally {
      setBusy(false);
    }
  };

  const handleShareCard = async () => {
    try {
      setBusy(true);
      const outcome = await shareDailyFactCard(fact, lang, aspect);
      setStatusMsg(
        outcome === 'shared'
          ? isKn
            ? 'ಕಾರ್ಡ್ ಯಶಸ್ವಿಯಾಗಿ ಹಂಚಲಾಗಿದೆ!'
            : 'Card shared successfully!'
          : isKn
            ? 'PNG ಕಾರ್ಡ್ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ — WhatsApp/Status ನಲ್ಲಿ ಅಟ್ಯಾಚ್ ಮಾಡಿ ಹಂಚಿ!'
            : 'PNG card downloaded — attach directly on WhatsApp or Status!'
      );
    } catch {
      setStatusMsg(isKn ? 'ಹಂಚಿಕೆ ರದ್ದಾಗಿದೆ.' : 'Share cancelled.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-label={isKn ? 'ಇಂದಿನ ಕಾನೂನು' : 'Daily Legal Fact'} className="surface-panel min-w-0 max-w-full p-5 sm:p-6 border-gold-500/35 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-gold-300">
          <span className="w-7 h-7 rounded-lg bg-gold-500/15 border border-gold-400/40 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-gold-300" />
          </span>
          <span>{isKn ? 'ಇಂದಿನ ಕಾನೂನು' : 'Daily Legal Fact'} • #{fact.day}/{DAILY_LEGAL_FACTS.length}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 min-w-0 max-w-full">
          <span className="text-[11px] font-mono px-2.5 py-0.5 max-w-full min-w-0 whitespace-normal break-words leading-snug rounded-xl bg-navy-950/80 border border-gold-500/25 text-gold-200">
            {fact.lawRef}
          </span>
          <button type="button" onClick={() => step(-1)} aria-label={isKn ? 'ಹಿಂದಿನ ಕಾನೂನು ಅಂಶ' : 'Previous legal fact'} className="w-7 h-7 rounded-lg bg-navy-950/80 hover:bg-navy-800 border border-gold-500/25 text-gold-300 flex items-center justify-center">
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={isKn ? 'ಮುಂದಿನ ಕಾನೂನು ಅಂಶ' : 'Next legal fact'} className="w-7 h-7 rounded-lg bg-navy-950/80 hover:bg-navy-800 border border-gold-500/25 text-gold-300 flex items-center justify-center">
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-3xl">
          <h3 className="text-sm sm:text-base font-bold text-ivory leading-snug">{isKn ? fact.titleKn : fact.titleEn}</h3>
          <p className="text-xs sm:text-sm text-slateMuted leading-relaxed">{isKn ? fact.factKn : fact.factEn}</p>
        </div>
        <button type="button" onClick={() => onOpenTarget(fact.action)} className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/50 text-gold-200 text-xs font-bold shrink-0 transition">
          {isKn ? fact.actionLabelKn : fact.actionLabelEn}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="pt-3 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-1 rounded-xl bg-navy-950/75 border border-gold-500/20 p-0.5 text-[11px]">
          <button type="button" aria-pressed={aspect === 'square'} onClick={() => setAspect('square')} className={`px-2.5 py-1 rounded-lg font-semibold transition ${aspect === 'square' ? 'bg-gold-500/20 text-gold-200' : 'text-slateMuted hover:text-ivory'}`}>1:1 Post</button>
          <button type="button" aria-pressed={aspect === 'status'} onClick={() => setAspect('status')} className={`px-2.5 py-1 rounded-lg font-semibold transition ${aspect === 'status' ? 'bg-gold-500/20 text-gold-200' : 'text-slateMuted hover:text-ivory'}`}>9:16 Status</button>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 min-w-0 max-w-full">
          <button type="button" disabled={busy} onClick={handleDownloadPng} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy-950/85 hover:bg-navy-800 border border-gold-500/35 text-gold-200 text-xs font-semibold transition disabled:opacity-50">
            <Download className="w-3.5 h-3.5" />
            {isKn ? 'PNG ಕಾರ್ಡ್' : 'Download PNG'}
          </button>
          <button type="button" disabled={busy} onClick={handleShareCard} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 text-xs font-semibold transition disabled:opacity-50">
            <Share2 className="w-3.5 h-3.5" />
            {isKn ? 'ಚಿತ್ರ ಶೇರ್' : 'Share Card'}
          </button>
          <a href={whatsappTextUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy-950/85 hover:bg-navy-800 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition">WhatsApp</a>
          <a href={staticCardUrl} download={`nyaya-devate-static-${String(fact.day).padStart(2, '0')}.svg`} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy-950/85 hover:bg-navy-800 border border-ivory/20 text-ivory/85 text-xs font-medium transition">
            <ImageIcon className="w-3.5 h-3.5 text-gold-300" />
            {isKn ? 'Static ಕಾರ್ಡ್' : 'Static Card'}
          </a>
        </div>
      </div>

      {statusMsg && <p className="text-[11px] text-emerald-300 font-medium">{statusMsg}</p>}
    </section>
  );
}