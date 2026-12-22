import { ShieldCheck, Scale, FileCheck, ExternalLink, Lock, Info } from 'lucide-react';
import { BRAND, type Lang } from '../i18n/config';
import { KycCompliancePanels } from './KycCompliancePanels';
import { SubscriptionBillingPanel } from './SubscriptionBillingPanel';

const PRIMARY_SOURCES = [
  {
    name: 'India Code (Central Bare Acts)',
    descKn: 'ಕೇಂದ್ರ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಮೂಲ ಕಾಯ್ದೆಗಳು',
    descEn: 'Official repository of Central Bare Acts',
    url: 'https://indiacode.gov.in'
  },
  {
    name: 'Karnataka State Legal Services Authority (KSLSA)',
    descKn: 'ಕರ್ನಾಟಕ ಉಚಿತ ಕಾನೂನು ನೆರವು ಮತ್ತು ಲೋಕ ಅದಾಲತ್',
    descEn: 'Karnataka free legal aid & Lok Adalat',
    url: 'https://karnataka.nalsa.gov.in/'
  },
  {
    name: 'NALSA & Tele-Law Free Legal Aid',
    descKn: 'ರಾಷ್ಟ್ರೀಯ ಉಚಿತ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ (15100)',
    descEn: 'National Legal Services Authority (15100)',
    url: 'https://nalsa.gov.in'
  },
  {
    name: 'National Cyber Crime Reporting Portal (1930)',
    descKn: 'ಸೈಬರ್ ವಂಚನೆ ದೂರು ದಾಖಲಾತಿ ಪೋರ್ಟಲ್',
    descEn: 'Official cyber fraud reporting portal',
    url: 'https://cybercrime.gov.in'
  },
  {
    name: 'e-Jagriti Consumer Commission Portal',
    descKn: 'ಆನ್‌ಲೈನ್ ಗ್ರಾಹಕ ಆಯೋಗ ದೂರು ಸಲ್ಲಿಕೆ',
    descEn: 'Online consumer commission filing portal',
    url: 'https://e-jagriti.gov.in'
  },
  {
    name: 'Karnataka RTI Online Portal',
    descKn: 'ಕರ್ನಾಟಕ ಮಾಹಿತಿ ಹಕ್ಕು ಅರ್ಜಿ ಪೋರ್ಟಲ್',
    descEn: 'Karnataka state online RTI filing portal',
    url: 'https://rtionline.karnataka.gov.in'
  },
  {
    name: 'eCourts Services (CNR Case Verification)',
    descKn: 'ನ್ಯಾಯಾಲಯದ ಪ್ರಕರಣ ಸ್ಥಿತಿ ಮತ್ತು CNR ಪರಿಶೀಲನೆ',
    descEn: 'Court case status & CNR verification',
    url: 'https://services.ecourts.gov.in'
  }
] as const;

export function LegalHubView({ lang }: { lang: Lang }) {
  return (
    <div className="space-y-6">
      {/* Institutional Governance Header */}
      <section className="surface-panel p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
            <Scale className="w-5 h-5 text-gold-300" />
          </div>
          <div>
            <h2 className="text-base sm:text-xl font-bold text-gold-300 leading-snug">
              {lang === 'kn'
                ? 'ಗೌಪ್ಯತೆ, ಕಾನೂನು ನಿಯಮಗಳು & ಅಧಿಕೃತ ಮೂಲಗಳು'
                : 'Privacy Governance, Terms of Use & Official Sources'}
            </h2>
            <p className="text-xs text-slateMuted mt-0.5">
              {lang === 'kn'
                ? 'DPDP Act, 2023 • DPDP Rules, 2025 • BCI Rule 36 ಪಾರದರ್ಶಕತಾ ಮಾನದಂಡಗಳು'
                : 'DPDP Act, 2023 • DPDP Rules, 2025 • BCI Rule 36 Transparency Standards'}
            </p>
          </div>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-200 font-semibold">
          Last Verified: 2026-12-17
        </span>
      </section>

      {/* Symmetrical 2-Column Privacy & Terms Grid */}
      <div className="grid lg:grid-cols-2 gap-6 items-stretch">
        {/* Privacy Notice Card */}
        <section className="surface-panel border-emerald-500/30 p-6 flex flex-col justify-between gap-5 h-full">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-300 font-bold text-base">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3>
                {lang === 'kn'
                  ? 'ಗೌಪ್ಯತೆ ನೀತಿ — DPDP Act, 2023 & DPDP Rules, 2025 ಅನುಸರಣೆ'
                  : 'Privacy Notice — DPDP Act, 2023 & DPDP Rules, 2025 Aligned'}
              </h3>
            </div>

            <div className="gold-divider opacity-50" />

            <ul className="space-y-3 text-xs sm:text-sm text-ivory/90 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>
                  {lang === 'kn'
                    ? '100% ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆ: ನಿಮ್ಮ .nyayavault ಕೇಸ್ ವಿವರಗಳು ಮತ್ತು Document Wizard ಮಾಹಿತಿ ಯಾವುದೇ ಬಾಹ್ಯ ಸರ್ವರ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಆಗುವುದಿಲ್ಲ.'
                    : '100% Local-First Execution: Your .nyayavault records and Wizard drafts stay inside your browser and are never uploaded to external servers.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>
                  {lang === 'kn'
                    ? 'AES-256-GCM ಎನ್‌ಕ್ರಿಪ್ಷನ್: 24-ಪದಗಳ Recovery Key ಮತ್ತು .nyayavault ಬ್ಯಾಕಪ್ ಸುರಕ್ಷತೆ ನಿಮ್ಮ ಕೈಯಲ್ಲೇ ಇರುತ್ತದೆ.'
                    : 'AES-256-GCM Encryption: Safeguarding your 24-word Recovery Key and encrypted .nyayavault backup remains fully under your control.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>
                  {lang === 'kn'
                    ? '/vault ವಿಭಾಗದಲ್ಲಿ ಶೂನ್ಯ ಜಾಹೀರಾತು, ಶೂನ್ಯ ಕುಕೀ ಮತ್ತು ಶೂನ್ಯ ಥರ್ಡ್-ಪಾರ್ಟಿ ಟ್ರ್ಯಾಕರ್ ನಿಯಮ ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಪಾಲಿಸಲಾಗುತ್ತದೆ.'
                    : 'Zero ads, zero tracking cookies, and zero third-party scripts inside /vault.'}
                </span>
              </li>
            </ul>
          </div>

          <div className="surface-card px-3.5 py-2.5 text-[11px] text-emerald-200/90 border-emerald-500/25">
            {lang === 'kn'
              ? 'ಬಾಹ್ಯ AI ಸೇವೆಗಳಿಗೆ ನಿಮ್ಮ ವಾಲ್ಟ್ ಅಥವಾ ಅರ್ಜಿ ವಿವರಗಳನ್ನು ಎಂದಿಗೂ ಕಳುಹಿಸುವುದಿಲ್ಲ.'
              : 'Vault records and Wizard inputs are never transmitted to external AI services.'}
          </div>
        </section>

        {/* Terms of Use & BCI Rule 36 Card */}
        <section className="surface-panel border-gold-500/30 p-6 flex flex-col justify-between gap-5 h-full">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-gold-300 font-bold text-base">
              <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <h3>
                {lang === 'kn'
                  ? 'ಬಳಕೆಯ ನಿಯಮಗಳು & BCI Rule 36 ಪಾಲನೆ'
                  : 'Terms of Use & BCI Rule 36 Compliance'}
              </h3>
            </div>

            <div className="gold-divider opacity-50" />

            <ul className="space-y-3 text-xs sm:text-sm text-ivory/90 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>{lang === 'kn' ? BRAND.disclaimerKn : BRAND.disclaimerEn}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>
                  {lang === 'kn'
                    ? 'BCI Rule 36 & Advocates Act ಪಾಲನೆ: ನ್ಯಾಯ ದೇವತೆ ವಕೀಲರ ಜಾಹೀರಾತು, ಪಾವತಿಸಿದ ಪಟ್ಟಿಗಳು ಅಥವಾ ಲೀಡ್ ಮಾರಾಟ ಮಾಡುವುದಿಲ್ಲ.'
                    : 'BCI Rule 36 & Advocates Act: NYAYA DEVATE never sells lawyer leads, solicitations, or paid advocate listings.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>
                  {lang === 'kn'
                    ? 'ಇದು ಸರ್ಕಾರಿ ಇಲಾಖೆ ಅಥವಾ ಕಾನೂನು ಸಂಸ್ಥೆಯಲ್ಲ; ನ್ಯಾಯಾಲಯದ ತೀರ್ಪು ಊಹಿಸುವುದಿಲ್ಲ. ಗಂಭೀರ ಪ್ರಕರಣಗಳಿಗೆ ಅರ್ಹ ವಕೀಲರನ್ನು ಸಂಪರ್ಕಿಸಿ.'
                    : 'This is an independent public utility—not a government portal or law firm. It does not predict judicial outcomes; consult qualified counsel for formal representation.'}
                </span>
              </li>
            </ul>
          </div>

          <div className="surface-card px-3.5 py-2.5 text-[11px] text-gold-200/90 border-gold-500/25">
            {lang === 'kn'
              ? 'ಎಲ್ಲಾ ಕಾನೂನು ಕರಡುಗಳನ್ನು ಸಲ್ಲಿಸುವ ಮುನ್ನ ಅಧಿಕೃತ ಮೂಲಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿಕೊಳ್ಳಿ.'
              : 'Always verify drafted filings against current official notifications before submission.'}
          </div>
        </section>
      </div>

      {/* Official Primary Sources Directory */}
      <KycCompliancePanels lang={lang} />
      <SubscriptionBillingPanel lang={lang} />

      <section className="surface-panel p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-gold-300 font-bold text-base">
            <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h3>{lang === 'kn' ? 'ಅಧಿಕೃತ ಪ್ರಾಥಮಿಕ ಸರ್ಕಾರಿ ಮೂಲಗಳು' : 'Official Primary Government Sources'}</h3>
              <p className="text-[11px] font-normal text-slateMuted">
                {lang === 'kn'
                  ? 'ನೇರ ಪರಿಶೀಲನೆ ಮತ್ತು ಅಧಿಕೃತ ಸಲ್ಲಿಕೆಗಾಗಿ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು'
                  : 'Verified government portals for direct statutory lookup and filing'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PRIMARY_SOURCES.map((src) => (
            <a
              key={src.url}
              href={src.url}
              target="_blank"
              rel="noreferrer"
              className="group surface-card p-4 flex flex-col justify-between gap-2 h-full hover:border-gold-400/50 hover:bg-navy-800 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs sm:text-sm font-bold text-gold-300 group-hover:text-gold-200 leading-snug">
                  {src.name}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5 group-hover:translate-x-0.5 transition" />
              </div>
              <p className="text-[11px] text-slateMuted leading-relaxed">
                {lang === 'kn' ? src.descKn : src.descEn}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}