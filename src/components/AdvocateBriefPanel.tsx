import { useState } from 'react';
import {
  Briefcase,
  Check,
  Copy,
  FileDown,
  Plus,
  ShieldCheck,
  Trash2
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { CollapsibleSection } from './CollapsibleSection';
import { downloadDocumentAsDocx, type DocumentLayoutMode } from '../wizards/docxExporter';
import {
  buildAdvocateBriefDoc,
  buildAdvocateBriefText,
  type AdvocateBriefInput,
  type BriefTimelineItem
} from '../utils/advocateBrief';

const INPUT_CLS =
  'w-full rounded-xl bg-navy-950/90 border border-gold-500/25 px-3 py-2 text-xs text-ivory placeholder:text-slateMuted/70 focus:outline-none focus:border-gold-400';

export function AdvocateBriefPanel({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [layout, setLayout] = useState<DocumentLayoutMode>('standard');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const [form, setForm] = useState<AdvocateBriefInput>({
    clientName: '',
    cityDistrict: isKn ? 'ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ' : 'Bengaluru, Karnataka',
    matterCategory: isKn ? 'ಆಸ್ತಿ / ಬಾಡಿಗೆ / ಹಣ ವಸೂಲಾತಿ' : 'Property / Rental / Recovery',
    oppositeParty: '',
    disputeAmount: '',
    urgentDeadline: '',
    summaryText: '',
    timeline: [
      { id: 't1', date: '', event: '' },
      { id: 't2', date: '', event: '' }
    ],
    availableDocuments: '',
    questionsForAdvocate: ''
  });

  const generatedBrief = buildAdvocateBriefDoc(form, lang);

  function updateTimeline(id: string, field: keyof Omit<BriefTimelineItem, 'id'>, value: string) {
    setForm((prev) => ({
      ...prev,
      timeline: prev.timeline.map((t) => (t.id === id ? { ...t, [field]: value } : t))
    }));
  }

  function addTimelineRow() {
    setForm((prev) => ({
      ...prev,
      timeline: [...prev.timeline, { id: `t${Date.now()}`, date: '', event: '' }]
    }));
  }

  function removeTimelineRow(id: string) {
    setForm((prev) => ({
      ...prev,
      timeline: prev.timeline.length > 1 ? prev.timeline.filter((t) => t.id !== id) : prev.timeline
    }));
  }

  async function handleDownloadDocx() {
    setDownloading(true);
    try {
      await downloadDocumentAsDocx(generatedBrief, layout);
    } finally {
      setDownloading(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(buildAdvocateBriefText(generatedBrief));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in headless audits
    }
  }

  return (
    <CollapsibleSection
      id="advocate-brief-builder"
      lang={lang}
      icon={<Briefcase className="w-4 h-4 text-gold-300" />}
      title={
        isKn
          ? 'ವಕೀಲರ ಭೇಟಿಗೆ 1-ಪುಟದ ಕೇಸ್ ಸಾರಾಂಶ (Advocate Brief .docx)'
          : '1-Page "Talk to Your Lawyer" Case Briefing Sheet (.docx)'
      }
      subtitle={
        isKn
          ? 'ವಕೀಲರ ಸಮಾಲೋಚನೆಗೆ ಮುನ್ನ ನಿಮ್ಮ ಘಟನೆಗಳ ದಿನಾಂಕ, ಸಾಕ್ಷ್ಯ ಪಟ್ಟಿ & ಪ್ರಶ್ನೆಗಳನ್ನು ಅಚ್ಚುಕಟ್ಟಾದ Word (.docx) ಬ್ರೀಫ್ ಆಗಿ ಸಿದ್ಧಪಡಿಸಿ.'
          : 'Organize dates, proofs & questions into a crisp bilingual .docx briefing sheet to save time during advocate consultations.'
      }
      badge={isKn ? 'ವಕೀಲರ ಮಿತ್ರ • .docx' : 'Advocate-Friendly • .docx'}
    >
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="space-y-3.5">
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="space-y-1 text-xs">
              <span className="text-gold-300 font-semibold">{isKn ? 'ನಿಮ್ಮ ಹೆಸರು (Client)' : 'Your Name (Client)'}</span>
              <input
                type="text"
                className={INPUT_CLS}
                placeholder={isKn ? 'ಉದಾ: ಸುರೇಶ್ ಗೌಡ' : 'e.g., Suresh Gowda'}
                value={form.clientName}
                onChange={(e) => setForm((f) => ({ ...f, clientName: e.target.value }))}
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="text-gold-300 font-semibold">{isKn ? 'ಊರು / ಜಿಲ್ಲೆ' : 'City / District'}</span>
              <input
                type="text"
                className={INPUT_CLS}
                value={form.cityDistrict}
                onChange={(e) => setForm((f) => ({ ...f, cityDistrict: e.target.value }))}
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <label className="space-y-1 text-xs">
              <span className="text-gold-300 font-semibold">{isKn ? 'ವಿಷಯ ವರ್ಗ' : 'Matter Category'}</span>
              <input
                type="text"
                className={INPUT_CLS}
                value={form.matterCategory}
                onChange={(e) => setForm((f) => ({ ...f, matterCategory: e.target.value }))}
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="text-gold-300 font-semibold">{isKn ? 'ಎದುರು ಪಕ್ಷಕಾರರು' : 'Opposite Party'}</span>
              <input
                type="text"
                className={INPUT_CLS}
                placeholder={isKn ? 'ಹೆಸರು / ಕಂಪನಿ / ಕಚೇರಿ' : 'Name / Company / Office'}
                value={form.oppositeParty}
                onChange={(e) => setForm((f) => ({ ...f, oppositeParty: e.target.value }))}
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <label className="space-y-1 text-xs">
              <span className="text-gold-300 font-semibold">{isKn ? 'ವಿವಾದದ ಮೊತ್ತ / ಆಸ್ತಿ' : 'Dispute Value / Asset'}</span>
              <input
                type="text"
                className={INPUT_CLS}
                placeholder={isKn ? 'ಉದಾ: ₹2,50,000 ಬಾಕಿ' : 'e.g., ₹2,50,000 unpaid'}
                value={form.disputeAmount}
                onChange={(e) => setForm((f) => ({ ...f, disputeAmount: e.target.value }))}
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="text-gold-300 font-semibold">{isKn ? 'ತಿಳಿದಿರುವ ತುರ್ತು ಗಡುವು' : 'Known Urgent Deadline'}</span>
              <input
                type="text"
                className={INPUT_CLS}
                placeholder={isKn ? 'ಉದಾ: ನೋಟಿಸ್ 15 ದಿನದ ಗಡುವು' : 'e.g., 15-day notice expiry'}
                value={form.urgentDeadline}
                onChange={(e) => setForm((f) => ({ ...f, urgentDeadline: e.target.value }))}
              />
            </label>
          </div>

          <label className="block space-y-1 text-xs">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಸಮಸ್ಯೆಯ 3–4 ಸಾಲಿನ ಸಾರಾಂಶ' : '3–4 Line Fact Summary'}</span>
            <textarea
              rows={3}
              className={INPUT_CLS}
              placeholder={isKn ? 'ಏನಾಯಿತು ಎಂಬುದನ್ನು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ಬರೆಯಿರಿ...' : 'Briefly summarize what happened without emotional clutter...'}
              value={form.summaryText}
              onChange={(e) => setForm((f) => ({ ...f, summaryText: e.target.value }))}
            />
          </label>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gold-300">
                {isKn ? 'ಕಾಲಾನುಕ್ರಮ ಘಟನೆಗಳು (List of Dates)' : 'Chronological Timeline (List of Dates)'}
              </span>
              <button
                type="button"
                onClick={addTimelineRow}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-navy-950 border border-gold-500/35 text-[11px] font-semibold text-gold-200 hover:border-gold-400"
              >
                <Plus className="w-3 h-3" />
                {isKn ? 'ದಿನಾಂಕ ಸೇರಿಸಿ' : 'Add Date'}
              </button>
            </div>
            <div className="space-y-2">
              {form.timeline.map((row) => (
                <div key={row.id} className="flex flex-wrap sm:flex-nowrap gap-2">
                  <input
                    type="date"
                    className={`${INPUT_CLS} sm:w-36 shrink-0`}
                    value={row.date}
                    onChange={(e) => updateTimeline(row.id, 'date', e.target.value)}
                  />
                  <input
                    type="text"
                    className={`${INPUT_CLS} flex-1`}
                    placeholder={isKn ? 'ಆ ದಿನ ನಡೆದ ಪ್ರಮುಖ ಘಟನೆ' : 'Key event on this date'}
                    value={row.event}
                    onChange={(e) => updateTimeline(row.id, 'event', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeTimelineRow(row.id)}
                    aria-label="Remove row"
                    className="p-2 rounded-xl bg-navy-950 border border-rose-500/30 text-rose-300 hover:bg-rose-950/30 shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <label className="space-y-1 text-xs">
              <span className="text-gold-300 font-semibold">{isKn ? 'ಲಭ್ಯವಿರುವ ದಾಖಲೆಗಳು (ಪ್ರತಿ ಸಾಲಿಗೆ 1)' : 'Available Proofs (1 per line)'}</span>
              <textarea
                rows={3}
                className={INPUT_CLS}
                placeholder={isKn ? 'ಬಾಡಿಗೆ ಒಪ್ಪಂದ\nUPI ಪಾವತಿ ರಸೀದಿ\nWhatsApp ಚಾಟ್' : 'Rental agreement\nUPI payment receipt\nWhatsApp export'}
                value={form.availableDocuments}
                onChange={(e) => setForm((f) => ({ ...f, availableDocuments: e.target.value }))}
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="text-gold-300 font-semibold">{isKn ? 'ವಕೀಲರಿಗೆ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು (ಪ್ರತಿ ಸಾಲಿಗೆ 1)' : 'Questions for Advocate (1 per line)'}</span>
              <textarea
                rows={3}
                className={INPUT_CLS}
                placeholder={isKn ? 'ನೋಟಿಸ್ ಕಳುಹಿಸಬೇಕೇ?\nಕಾಲಮಿತಿ ಎಷ್ಟಿದೆ?' : 'Should we send notice first?\nWhat is the limitation?'}
                value={form.questionsForAdvocate}
                onChange={(e) => setForm((f) => ({ ...f, questionsForAdvocate: e.target.value }))}
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl bg-navy-950/85 border border-gold-500/30 p-4 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-ivory/10">
              <span className="text-xs font-bold text-gold-300">
                {isKn ? '1-ಪುಟದ ಬ್ರೀಫ್ ಪ್ರಿವ್ಯೂ' : '1-Page Briefing Preview'}
              </span>
              <select
                value={layout}
                onChange={(e) => setLayout(e.target.value as DocumentLayoutMode)}
                className="rounded-lg bg-navy-900 border border-gold-500/30 px-2.5 py-1 text-[11px] text-gold-200"
              >
                <option value="standard">{isKn ? 'ಸಾಮಾನ್ಯ A4 (1.0")' : 'Standard A4 (1.0")'}</option>
                <option value="court">{isKn ? 'ಕೋರ್ಟ್ ಮಾರ್ಜಿನ್ (1.5" ಎಡ)' : 'Court Margin (1.5" Left)'}</option>
              </select>
            </div>

            <pre className="rounded-xl bg-navy-900/90 border border-ivory/10 p-3 text-[11px] text-ivory/90 font-mono whitespace-pre-wrap break-words max-h-80 overflow-y-auto leading-relaxed">
              {buildAdvocateBriefText(generatedBrief)}
            </pre>
          </div>

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadDocx}
                disabled={downloading}
                className="btn-gold-luxury px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
              >
                <FileDown className="w-3.5 h-3.5" />
                {downloading
                  ? isKn
                    ? 'DOCX ಸಿದ್ಧವಾಗುತ್ತಿದೆ...'
                    : 'Generating DOCX...'
                  : isKn
                    ? 'Word (.docx) ಡೌನ್‌ಲೋಡ್'
                    : 'Download Word (.docx)'}
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 border border-gold-500/35 hover:border-gold-400 text-gold-200 text-xs font-semibold transition"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? (isKn ? 'ಕಾಪಿ ಆಗಿದೆ ✓' : 'Copied ✓') : isKn ? 'ಪಠ್ಯ ಕಾಪಿ' : 'Copy Brief Text'}
              </button>
            </div>

            <div className="flex items-start gap-1.5 text-[11px] text-slateMuted leading-relaxed">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
              <span>
                {isKn
                  ? '100% ಬ್ರೌಸರ್-ಲೋಕಲ್: ನಿಮ್ಮ ಕೇಸ್ ವಿವರ ಸರ್ವರ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ. ಇದು ವಕೀಲರ ಭೇಟಿಗೆ ಪೂರ್ವಸಿದ್ಧತಾ ಟಿಪ್ಪಣಿ ಮಾತ್ರ (BCI Rule 36).'
                  : '100% browser-local: zero case facts uploaded. Consultation preparation sheet only (BCI Rule 36).'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </CollapsibleSection>
  );
}