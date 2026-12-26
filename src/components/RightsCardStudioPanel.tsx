import { useState } from 'react';
import {
  Download,
  Palette,
  PhoneCall,
  Share2,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { CollapsibleSection } from './CollapsibleSection';
import { ReadAloudButton } from './VoiceControls';
import { formatNarrationScript } from '../utils/voiceAssistant';
import {
  CITIZEN_RIGHTS_CARDS,
  RIGHTS_CARD_THEMES,
  buildRightsCardShareText,
  sanitizeSharedByLabel,
  type RightsCardAspect,
  type RightsCardThemeId
} from '../data/rightsCardsData';
import { downloadRightsCardPng, shareRightsCardPng } from '../utils/rightsCardCanvas';

interface RightsCardStudioPanelProps {
  lang: Lang;
}

const THEME_IDS: readonly RightsCardThemeId[] = [
  'navy-gold',
  'daylight-ivory',
  'urgent-crimson'
];

export function RightsCardStudioPanel({ lang }: RightsCardStudioPanelProps) {
  const isKn = lang === 'kn';
  const [selectedId, setSelectedId] = useState(CITIZEN_RIGHTS_CARDS[0].id);
  const [aspect, setAspect] = useState<RightsCardAspect>('square');
  const [themeId, setThemeId] = useState<RightsCardThemeId>(CITIZEN_RIGHTS_CARDS[0].defaultTheme);
  const [sharedBy, setSharedBy] = useState('');
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const card = CITIZEN_RIGHTS_CARDS.find((c) => c.id === selectedId) ?? CITIZEN_RIGHTS_CARDS[0];
  const theme = RIGHTS_CARD_THEMES[themeId];
  const points = isKn ? card.pointsKn : card.pointsEn;
  const cleanCredit = sanitizeSharedByLabel(sharedBy);
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    buildRightsCardShareText(card, lang, cleanCredit)
  )}`;

  const handleSelectCard = (id: string) => {
    setSelectedId(id);
    const found = CITIZEN_RIGHTS_CARDS.find((c) => c.id === id);
    if (found) setThemeId(found.defaultTheme);
    setStatusMsg(null);
  };

  const handleDownload = async () => {
    try {
      setBusy(true);
      await downloadRightsCardPng(card, lang, aspect, themeId, cleanCredit);
      setStatusMsg(
        isKn
          ? `PNG ಹಕ್ಕುಗಳ ಕಾರ್ಡ್ (${aspect === 'status' ? '9:16 Status' : '1:1 Post'}) ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ — WhatsApp ಗುಂಪಿನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ!`
          : `PNG Rights Card (${aspect === 'status' ? '9:16 Status' : '1:1 Post'}) downloaded — ready for WhatsApp!`
      );
    } catch {
      setStatusMsg(
        isKn
          ? 'PNG ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ — WhatsApp ಪಠ್ಯ ಶೇರ್ ಬಳಸಬಹುದು.'
          : 'Could not generate PNG — you can share via WhatsApp text.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    try {
      setBusy(true);
      const outcome = await shareRightsCardPng(card, lang, aspect, themeId, cleanCredit);
      setStatusMsg(
        outcome === 'shared'
          ? isKn
            ? 'ಕನ್ನಡ ಹಕ್ಕುಗಳ ಕಾರ್ಡ್ ಯಶಸ್ವಿಯಾಗಿ ಹಂಚಲಾಗಿದೆ!'
            : 'Rights card shared successfully!'
          : isKn
            ? 'PNG ಕಾರ್ಡ್ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ — WhatsApp ಅಥವಾ Status ನಲ್ಲಿ ನೇರವಾಗಿ ಅಟ್ಯಾಚ್ ಮಾಡಿ!'
            : 'PNG downloaded — attach directly on WhatsApp or Status!'
      );
    } catch {
      setStatusMsg(isKn ? 'ಹಂಚಿಕೆ ರದ್ದಾಗಿದೆ.' : 'Share cancelled.');
    } finally {
      setBusy(false);
    }
  };

  const isLightTheme = themeId === 'daylight-ivory';

  return (
    <CollapsibleSection
      id="kannada-rights-cards"
      lang={lang}
      fullScreenOnOpen
      backToHome
      defaultOpen={false}
      icon={<Palette className="w-5 h-5 text-gold-300" />}
      title={
        isKn
          ? 'WhatsApp ಕನ್ನಡ ಹಕ್ಕುಗಳ ಕಾರ್ಡ್ ಸ್ಟುಡಿಯೋ (1-ಕ್ಲಿಕ್ PNG)'
          : 'WhatsApp Citizen Rights Card Studio (1-Click PNG)'
      }
      subtitle={
        isKn
          ? 'ಪೊಲೀಸ್, ಸೈಬರ್ 1930, ಬಾಡಿಗೆ, ಮಹಿಳೆ, ಹಿರಿಯರು, ಗ್ರಾಹಕ, RTI & ಕರ್ನಾಟಕ ಆಸ್ತಿ ಹಕ್ಕುಗಳ 8 ಸುಂದರ ಕಾರ್ಡ್‌ಗಳನ್ನು ತಯಾರಿಸಿ ಹಂಚಿಕೊಳ್ಳಿ.'
          : 'Create & share 8 multi-point rights posters (Police, 1930 Cyber, Rent, Women, Seniors, Consumer, RTI & Property) as PNG.'
      }
      badge={isKn ? '8 ಪೋಸ್ಟರ್ • ₹0' : '8 Posters • Free'}
      badgeClassName="bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
    >
      {/* 8 Topic Pills — Horizontal Snap-Rail on Mobile, Wrapped on sm+ */}
      <div className="space-y-2 w-full max-w-full overflow-hidden min-w-0">
        <div className="sm:hidden flex items-center justify-between text-[11px] text-slateMuted px-0.5 min-w-0 gap-2">
          <span className="truncate">{isKn ? '8 ಹಕ್ಕುಗಳ ವಿಷಯಗಳು' : '8 citizen rights topics'}</span>
          <span className="text-gold-300/90 font-semibold shrink-0">
            {isKn ? 'ಬಲಕ್ಕೆ ಸ್ವೈಪ್ ಮಾಡಿ →' : 'Swipe right →'}
          </span>
        </div>

        <div className="relative w-full max-w-full min-w-0 overflow-hidden">
          <div className="snap-rail sm:flex-wrap sm:overflow-visible no-scrollbar gap-2 pb-1 sm:pb-0 pr-8 sm:pr-0 w-full max-w-full min-w-0 overflow-x-auto">
            {CITIZEN_RIGHTS_CARDS.map((item) => {
              const active = item.id === card.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectCard(item.id)}
                  className={`snap-rail-item sm:flex-shrink min-h-[44px] px-3.5 py-2 rounded-xl text-[13px] sm:text-xs font-semibold border whitespace-nowrap sm:whitespace-normal tactile-press ${
                    active
                      ? 'bg-gold-500/20 border-gold-400 text-gold-200 shadow-sm'
                      : 'bg-navy-950/80 border-ivory/15 text-ivory/85 hover:border-gold-500/45'
                  }`}
                >
                  {isKn ? item.badgeKn : item.badgeEn}
                </button>
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="rights-card-fade sm:hidden pointer-events-none absolute right-0 top-0 bottom-1 w-9 bg-gradient-to-l from-navy-900 to-transparent"
          />
        </div>
      </div>

      {/* Controls: Format + Theme + Optional "Shared By" */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        <div className="md:col-span-4 space-y-1.5">
          <span className="text-xs font-semibold text-gold-300 block">
            {isKn ? 'ಕಾರ್ಡ್ ಗಾತ್ರ (Format)' : 'Card Size (Format)'}
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['square', '1:1 Post'],
                ['status', '9:16 Status']
              ] as const
            ).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                aria-pressed={aspect === val}
                onClick={() => setAspect(val)}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold border tactile-press ${
                  aspect === val
                    ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                    : 'bg-navy-950/80 border-ivory/15 text-slateMuted hover:text-ivory'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 space-y-1.5">
          <span className="text-xs font-semibold text-gold-300 block">
            {isKn ? 'ಕಾರ್ಡ್ ಥೀಮ್ (Theme)' : 'Card Theme'}
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {THEME_IDS.map((tid) => {
              const sp = RIGHTS_CARD_THEMES[tid];
              const active = themeId === tid;
              return (
                <button
                  key={tid}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setThemeId(tid)}
                  className={`min-h-[44px] px-2 py-2 rounded-xl text-[11.5px] font-bold border tactile-press truncate ${
                    active
                      ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                      : 'bg-navy-950/80 border-ivory/15 text-slateMuted hover:text-ivory'
                  }`}
                >
                  {isKn ? sp.labelKn : sp.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        <div className="md:col-span-4 space-y-1.5">
          <label
            htmlFor="rights-card-shared-by"
            className="text-xs font-semibold text-gold-300 block"
          >
            {isKn ? 'ಹಂಚಿಕೊಂಡವರ ಹೆಸರು (ಐಚ್ಛಿಕ)' : 'Shared By Credit (Optional)'}
          </label>
          <input
            id="rights-card-shared-by"
            type="text"
            maxLength={40}
            value={sharedBy}
            onChange={(e) => setSharedBy(e.target.value)}
            placeholder={
              isKn ? 'ಉದಾ: ನಿಮ್ಮ ಹೆಸರು / ಸಂಘ / ಕಾಲೇಜು' : 'e.g. Your Name / Association / College'
            }
            className="surface-input text-xs"
          />
        </div>
      </div>

      {/* Live Visual Poster Preview */}
      <div className="flex justify-center w-full max-w-full min-w-0">
        <div
          data-poster-dark={!isLightTheme ? 'true' : undefined}
          className={`w-full max-w-full min-w-0 ${
            aspect === 'status' ? 'max-w-sm' : 'max-w-2xl'
          } rounded-2xl border-2 p-4 sm:p-6 space-y-4 shadow-2xl transition-all duration-200 ${theme.previewClasses}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full border ${
                isLightTheme
                  ? 'bg-white/90 border-amber-700/40 text-amber-900'
                  : 'bg-black/30 border-gold-400/45 text-gold-200'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              {isKn ? card.badgeKn : card.badgeEn}
            </span>
            <span
              className={`text-xs font-bold tracking-wide ${
                isLightTheme ? 'text-amber-900' : 'text-gold-300'
              }`}
            >
              ನ್ಯಾಯ ದೇವತೆ • NYAYA DEVATE
            </span>
          </div>

          <h4
            className={`text-base sm:text-lg font-extrabold leading-[1.38] break-words ${
              isLightTheme ? 'text-slate-950' : 'text-white'
            }`}
          >
            {isKn ? card.titleKn : card.titleEn}
          </h4>

          <div
            className={`rounded-xl px-3 py-2 text-[11.5px] font-mono font-semibold flex flex-wrap items-center justify-between gap-2 border ${
              isLightTheme
                ? 'bg-white/85 border-amber-700/30 text-amber-950'
                : 'bg-black/35 border-gold-400/30 text-gold-200'
            }`}
          >
            <span className="break-words">{card.lawRef}</span>
            {card.helpline && (
              <span className="inline-flex items-center gap-1 font-bold shrink-0">
                <PhoneCall className="w-3 h-3" />
                SOS: {card.helpline}
              </span>
            )}
          </div>

          <ol className="space-y-2.5">
            {points.map((pt, idx) => (
              <li
                key={pt}
                className={`rounded-xl p-3 flex items-start gap-2.5 text-[13px] leading-[1.6] border ${
                  isLightTheme
                    ? 'bg-white/90 border-amber-700/20 text-slate-900'
                    : 'bg-black/30 border-white/15 text-slate-100'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                    isLightTheme ? 'bg-amber-800 text-white' : 'bg-gold-400 text-slate-950'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="break-words">{pt}</span>
              </li>
            ))}
          </ol>

          <div
            className={`pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] ${
              isLightTheme
                ? 'border-amber-800/25 text-slate-700'
                : 'border-white/15 text-slate-300'
            }`}
          >
            <div className="space-y-0.5 min-w-0">
              {cleanCredit && (
                <div className={`font-bold ${isLightTheme ? 'text-amber-900' : 'text-gold-300'}`}>
                  {isKn ? `ಹಂಚಿಕೊಂಡವರು: ${cleanCredit}` : `Shared by: ${cleanCredit}`}
                </div>
              )}
              <div>
                {isKn
                  ? 'ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾತ್ರ • BCI Rule 36'
                  : 'Public legal awareness only • BCI Rule 36'}
              </div>
            </div>
            <span className={`font-serifLegal font-bold ${isLightTheme ? 'text-amber-900' : 'text-gold-300'}`}>
              nyayadevate.in
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons: Download PNG + Native Share + WhatsApp Text + Listen */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
        <button
          type="button"
          disabled={busy}
          onClick={handleDownload}
          className="btn-gold-luxury min-h-[44px] px-4 py-2.5 rounded-xl text-[13px] sm:text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>
            {busy
              ? isKn
                ? 'PNG ಸಿದ್ಧವಾಗುತ್ತಿದೆ...'
                : 'Generating PNG...'
              : isKn
                ? 'PNG ಕಾರ್ಡ್ ಡೌನ್‌ಲೋಡ್'
                : 'Download PNG Poster'}
          </span>
        </button>

        <button
          type="button"
          disabled={busy}
          onClick={handleShare}
          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 text-[13px] sm:text-xs font-bold inline-flex items-center justify-center gap-2 tactile-press disabled:opacity-50"
        >
          <Share2 className="w-4 h-4 shrink-0" />
          <span>{isKn ? 'ಚಿತ್ರ ಶೇರ್ ಮಾಡಿ' : 'Share PNG Card'}</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-navy-950/90 hover:bg-navy-800 border border-emerald-500/35 text-emerald-300 text-[13px] sm:text-xs font-bold inline-flex items-center justify-center gap-2 tactile-press"
        >
          <span>{isKn ? 'WhatsApp ಪಠ್ಯ ಶೇರ್' : 'Share WhatsApp Text'}</span>
        </a>

        <ReadAloudButton
          lang={lang}
          text={formatNarrationScript(lang, {
            title: isKn ? card.titleKn : card.titleEn,
            leadLabel: isKn ? 'ಕಾನೂನು ಆಧಾರ' : 'Legal basis',
            leadText: card.helpline
              ? isKn
                ? `${card.lawRef}. ತುರ್ತು ಸಹಾಯವಾಣಿ ${card.helpline}`
                : `${card.lawRef}. Emergency helpline ${card.helpline}`
              : card.lawRef,
            steps: points
          })}
        />
      </div>

      {statusMsg && (
        <p role="status" className="text-xs text-emerald-300 font-semibold">
          {statusMsg}
        </p>
      )}

      <div className="pt-1 border-t border-ivory/10 flex items-start gap-2 text-[11.5px] text-slateMuted leading-relaxed">
        <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
        <span>
          {isKn
            ? '100% ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ PNG ಚಿತ್ರ ತಯಾರಾಗುತ್ತದೆ — ಯಾವುದೇ ಹೆಸರು ಅಥವಾ ಡೇಟಾ ಸರ್ವರ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ.'
            : 'PNG posters are rendered 100% locally in your browser — zero names or inputs are uploaded.'}
        </span>
      </div>
    </CollapsibleSection>
  );
}