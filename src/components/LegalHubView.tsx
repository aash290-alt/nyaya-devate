import {
  ArrowRight,
  ExternalLink,
  FileCheck,
  Info,
  Lock,
  Scale,
  ShieldCheck
} from 'lucide-react';
import { BRAND, type Lang } from '../i18n/config';
import { useNyayaHistoryValue } from '../hooks/useNyayaHistoryValue';
import { KarnatakaDlsaDirectoryPanel } from './CitizenSupportPanels';
import { FullScreenSpokeView } from './FullScreenSpokeView';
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

const LEGAL_SECTIONS = ['courts', 'privacy', 'terms', 'plans'] as const;
type LegalSectionId = (typeof LEGAL_SECTIONS)[number];

export function LegalHubView({
  lang,
  onOpenProPass
}: {
  lang: Lang;
  onOpenProPass: () => void;
}) {
  const isKn = lang === 'kn';
  const [activeSection, setActiveSection, backToLegal] = useNyayaHistoryValue(
    'legalSection',
    LEGAL_SECTIONS
  );
  const activeTitle = activeSection
    ? {
        courts: isKn ? 'ಕರ್ನಾಟಕ ನ್ಯಾಯಾಲಯಗಳು & ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು' : 'Karnataka Courts & Official Portals',
        privacy: isKn ? 'ಗೌಪ್ಯತಾ ನೀತಿ & DPDP 2023' : 'Privacy Policy & DPDP 2023',
        terms: isKn ? 'ಬಳಕೆಯ ನಿಯಮಗಳು & BCI ನಿಯಮ 36' : 'Terms of Use & BCI Rule 36',
        plans: isKn ? 'ದರ ಪಟ್ಟಿ, ಪಾವತಿ & ನೆರವು' : 'Plans, Payments & Support'
      }[activeSection]
    : '';

  if (activeSection) {
    return (
      <FullScreenSpokeView
        lang={lang}
        title={activeTitle}
        onBack={backToLegal}
      >
        <div className="w-full max-w-full min-w-0 space-y-5">
          {activeSection === 'courts' && (
            <section id="karnataka-courts" className="space-y-4">
              <div className="surface-panel p-4 sm:p-6 space-y-2">
                <h2 className="text-base sm:text-lg font-bold text-gold-300 leading-[1.65] break-words">
                  {activeTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slateMuted leading-relaxed break-words">
                  {isKn
                    ? 'ಹೈಕೋರ್ಟ್, 31 ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳು ಮತ್ತು ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರಗಳ ಅಧಿಕೃತ ಲಿಂಕ್‌ಗಳನ್ನು ಇಲ್ಲಿ ಹುಡುಕಿ.'
                    : 'Find official High Court, 31 District Courts, legal services authorities, and government portal links.'}
                </p>
              </div>
              <KarnatakaDlsaDirectoryPanel lang={lang} showHighCourtLinks />
              <section className="surface-panel p-4 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
                    <FileCheck className="w-4 h-4 text-gold-300" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-gold-300 leading-[1.6] break-words">
                      {isKn ? 'ಇತರೆ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಮೂಲಗಳು' : 'Other Official Government Sources'}
                    </h3>
                    <p className="text-xs text-slateMuted mt-0.5">
                      {isKn
                        ? 'ನೇರ ಪರಿಶೀಲನೆ ಮತ್ತು ಅಧಿಕೃತ ಸಲ್ಲಿಕೆಗಾಗಿ'
                        : 'For direct statutory lookup and official filing'}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {PRIMARY_SOURCES.map((source) => (
                    <a
                      key={source.url}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group surface-card min-w-0 w-full p-4 flex items-start justify-between gap-3 hover:border-gold-400/50 hover:bg-navy-800 transition"
                    >
                      <span className="min-w-0">
                        <span className="block text-xs sm:text-sm font-bold text-gold-300 leading-[1.6] break-words">
                          {source.name}
                        </span>
                        <span className="mt-1 block text-[11px] text-slateMuted leading-relaxed break-words">
                          {isKn ? source.descKn : source.descEn}
                        </span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                    </a>
                  ))}
                </div>
              </section>
            </section>
          )}

          {activeSection === 'privacy' && (
            <section className="surface-panel border-emerald-500/30 p-4 sm:p-6 space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-emerald-300" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-bold text-emerald-200 leading-[1.65] break-words">
                    {activeTitle}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slateMuted leading-relaxed">
                    {isKn
                      ? 'ನಿಮ್ಮ ಕಾನೂನು ಕರಡುಗಳು ಮತ್ತು ವಾಲ್ಟ್ ದಾಖಲೆಗಳ ನಿಯಂತ್ರಣ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತದೆ.'
                      : 'Your legal drafts and vault records stay under your control on your device.'}
                  </p>
                </div>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-ivory/90 leading-relaxed">
                <li className="surface-card p-4 flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {isKn
                      ? 'ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆ: ವಾಲ್ಟ್ ಕೇಸ್‌ಗಳು ಮತ್ತು ವಿಝಾರ್ಡ್ ಕರಡುಗಳನ್ನು ಬಾಹ್ಯ ಸರ್ವರ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡುವುದಿಲ್ಲ.'
                      : 'Local storage: Vault cases and wizard drafts are not uploaded to an external server.'}
                  </span>
                </li>
                <li className="surface-card p-4 flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {isKn
                      ? 'ವಾಲ್ಟ್ AES-256-GCM ಎನ್‌ಕ್ರಿಪ್ಷನ್ ಬಳಸುತ್ತದೆ; ನಿಮ್ಮ 4-ಅಂಕಿಯ PIN ಮತ್ತು .nyayavault ಬ್ಯಾಕಪ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಡುವುದು ನಿಮ್ಮ ಹೊಣೆ.'
                      : 'The vault uses AES-256-GCM encryption; keep your 4-digit PIN and .nyayavault backups secure.'}
                  </span>
                </li>
                <li className="surface-card p-4 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {isKn
                      ? 'DPDP Act, 2023 ಮತ್ತು DPDP Rules, 2025 ಅರಿವು: ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಉದ್ದೇಶಕ್ಕೆ ಮಿತಿಗೊಳಿಸಿ; ಹಂಚಿಕೊಳ್ಳುವ ಮೊದಲು ದಾಖಲೆಗಳಿಂದ ಗುರುತು ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.'
                      : 'DPDP Act, 2023 and DPDP Rules, 2025 awareness: limit personal information to what is needed and review identifying details before sharing documents.'}
                  </span>
                </li>
                <li className="surface-card p-4 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {isKn
                      ? 'ಬಳಕೆದಾರ ನಿಯಂತ್ರಣ: ವಾಲ್ಟ್ ದಾಖಲೆಗಳನ್ನು ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ನೋಡಬಹುದು, ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು ಮತ್ತು ಅಳಿಸಬಹುದು; ಬ್ರೌಸರ್ ಸ್ಥಳೀಯ ಡೇಟಾ ಅಳಿಸುವುದರಿಂದ ಉಳಿದ ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆಯೂ ತೆರವಾಗಬಹುದು.'
                      : 'User control: view, correct, and delete vault records in the app; clearing browser site data may also remove remaining local records.'}
                  </span>
                </li>
                <li className="surface-card p-4 flex items-start gap-2.5 md:col-span-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {isKn
                      ? 'ಶೂನ್ಯ ಜಾಹೀರಾತು, ಶೂನ್ಯ ಟ್ರ್ಯಾಕಿಂಗ್ ಕುಕೀ ಮತ್ತು ಶೂನ್ಯ ಬಾಹ್ಯ AI ಸೇವೆಗಳಿಗೆ ಖಾಸಗಿ ಕರಡು ಕಳುಹಿಸುವಿಕೆ.'
                      : 'No ads, tracking cookies, or transmission of private drafts to external AI services.'}
                  </span>
                </li>
              </ul>
            </section>
          )}

          {activeSection === 'terms' && (
            <section className="surface-panel border-gold-500/30 p-4 sm:p-6 space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
                  <Scale className="w-5 h-5 text-gold-300" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-bold text-gold-300 leading-[1.65] break-words">
                    {activeTitle}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slateMuted leading-relaxed">
                    {isKn
                      ? 'ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮತ್ತು ಸ್ವಯಂ-ಸಹಾಯ ಸಾಫ್ಟ್‌ವೇರ್‌ನ ವ್ಯಾಪ್ತಿ.'
                      : 'Scope and limits of this public legal-awareness and self-help software.'}
                  </p>
                </div>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-ivory/90 leading-relaxed">
                <li className="surface-card p-4 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>{isKn ? BRAND.disclaimerKn : BRAND.disclaimerEn}</span>
                </li>
                <li className="surface-card p-4 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>
                    {isKn
                      ? 'BCI Rule 36 ಮತ್ತು Advocates Act ಅನುಸಾರ, ವಕೀಲರ ಜಾಹೀರಾತು, ಪಾವತಿಸಿದ ಪಟ್ಟಿ ಅಥವಾ ಲೀಡ್ ಮಾರಾಟ ಇಲ್ಲ.'
                      : 'Under BCI Rule 36 and the Advocates Act, this service does not advertise advocates, sell paid listings, or sell leads.'}
                  </span>
                </li>
                <li className="surface-card p-4 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>
                    {isKn
                      ? 'ಇದು ಸರ್ಕಾರಿ ಇಲಾಖೆ ಅಥವಾ ಕಾನೂನು ಸಂಸ್ಥೆಯಲ್ಲ; ವಕೀಲ–ಕಕ್ಷಿದಾರ ಸಂಬಂಧ ಅಥವಾ ಕಾನೂನು ಪ್ರತಿನಿಧಿತ್ವ ಸೃಷ್ಟಿಸುವುದಿಲ್ಲ.'
                      : 'This is not a government department or law firm and creates no advocate–client relationship or legal representation.'}
                  </span>
                </li>
                <li className="surface-card p-4 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>
                    {isKn
                      ? 'ಕರಡು ಸಲ್ಲಿಸುವ ಮೊದಲು ಪ್ರಸ್ತುತ ಅಧಿಕೃತ ಮೂಲಗಳಿಂದ ಪರಿಶೀಲಿಸಿ; ಗಂಭೀರ ಪ್ರಕರಣಕ್ಕೆ ಅರ್ಹ ವಕೀಲರನ್ನು ಸಂಪರ್ಕಿಸಿ.'
                      : 'Verify drafts against current official sources before filing; consult a qualified advocate for serious matters.'}
                  </span>
                </li>
              </ul>
            </section>
          )}

          {activeSection === 'plans' && (
            <section className="w-full max-w-full min-w-0 space-y-5">
              <div className="surface-panel p-4 sm:p-6">
                <h2 className="text-base sm:text-lg font-bold text-gold-300 leading-[1.65] break-words">
                  {activeTitle}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slateMuted leading-relaxed">
                  {isKn
                    ? 'ಉಚಿತ ಮತ್ತು ವಾರ್ಷಿಕ ಸಾಫ್ಟ್‌ವೇರ್ ಯೋಜನೆ, ಪಾಸ್ ಪರಿಶೀಲನೆ, ರಸೀದಿ, ಮರುಪಾವತಿ ಮತ್ತು ಕುಂದುಕೊರತೆ ನೆರವು.'
                    : 'Free and annual software plans, pass verification, receipts, refunds, and grievance support.'}
                </p>
              </div>
              <KycCompliancePanels lang={lang} />
              <SubscriptionBillingPanel lang={lang} />
            </section>
          )}
        </div>
      </FullScreenSpokeView>
    );
  }

  const petals: Array<{
    id: LegalSectionId;
    title: string;
    subtitle: string;
    Icon: typeof Scale;
    accent: string;
  }> = [
    {
      id: 'courts',
      title: isKn ? 'ಕರ್ನಾಟಕ ನ್ಯಾಯಾಲಯಗಳು & ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು' : 'Karnataka Courts & Official Portals',
      subtitle: isKn ? 'ಹೈಕೋರ್ಟ್, 31 ಜಿಲ್ಲೆಗಳು, DLSA ಮತ್ತು ಸರ್ಕಾರಿ ಲಿಂಕ್‌ಗಳು' : 'High Court, 31 districts, DLSA, and government links',
      Icon: Scale,
      accent: 'text-gold-300 bg-gold-500/15 border-gold-500/35'
    },
    {
      id: 'privacy',
      title: isKn ? 'ಗೌಪ್ಯತಾ ನೀತಿ & DPDP 2023' : 'Privacy Policy & DPDP 2023',
      subtitle: isKn ? 'ಸ್ಥಳೀಯ ಡೇಟಾ, ಎನ್‌ಕ್ರಿಪ್ಷನ್ ಮತ್ತು ಬಳಕೆದಾರ ನಿಯಂತ್ರಣ' : 'Local data, encryption, and user control',
      Icon: Lock,
      accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/35'
    },
    {
      id: 'terms',
      title: isKn ? 'ಬಳಕೆಯ ನಿಯಮಗಳು & BCI ನಿಯಮ 36' : 'Terms of Use & BCI Rule 36',
      subtitle: isKn ? 'ಸಾರ್ವಜನಿಕ ಅರಿವು, ಸಲಹೆಯ ಮಿತಿ ಮತ್ತು ವಕೀಲರ ಸೂಚನೆ' : 'Public awareness scope, advice limits, and advocate notice',
      Icon: Info,
      accent: 'text-blue-300 bg-blue-500/15 border-blue-500/35'
    },
    {
      id: 'plans',
      title: isKn ? 'ದರ ಪಟ್ಟಿ, ಪಾವತಿ & ನೆರವು' : 'Plans, Payments & Support',
      subtitle: isKn ? '₹0/₹99 ಯೋಜನೆ, ರಸೀದಿ, ಮರುಪಾವತಿ ಮತ್ತು ಸಂಪರ್ಕ' : '₹0/₹99 plans, receipts, refunds, and support',
      Icon: FileCheck,
      accent: 'text-violet-300 bg-violet-500/15 border-violet-500/35'
    }
  ];

  return (
    <div className="w-full max-w-full min-w-0 space-y-5">
      <section className="surface-panel p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0">
            <h1 className="text-lg sm:text-xl font-bold text-gold-300 leading-[1.65] break-words">
              {isKn ? 'ನಿಯಮಗಳು & ಗೌಪ್ಯತೆ' : 'Legal & Privacy'}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slateMuted leading-relaxed">
              {isKn
                ? 'ನಿಮಗೆ ಬೇಕಾದ ಅಧಿಕೃತ ಲಿಂಕ್, ಗೌಪ್ಯತಾ ಮಾಹಿತಿ ಅಥವಾ ಸೇವಾ ನಿಯಮವನ್ನು ಆಯ್ಕೆಮಾಡಿ.'
                : 'Choose the official links, privacy information, or service terms you need.'}
            </p>
          </div>
          <span className="self-start shrink-0 text-[11px] px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-200 font-semibold">
            DPDP • BCI Rule 36
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {petals.map(({ id, title, subtitle, Icon, accent }) => (
          <button
            key={id}
            type="button"
            onClick={() => (id === 'plans' ? onOpenProPass() : setActiveSection(id))}
            className="petal-card w-full max-w-full min-w-0 min-h-[148px] p-4 sm:p-5 text-left flex flex-col justify-between gap-4 tactile-press"
          >
            <span className="flex items-start gap-3 min-w-0">
              <span className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${accent}`}>
                <Icon className="w-5 h-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm sm:text-base font-bold text-ivory leading-[1.65] break-words">
                  {title}
                </span>
                <span className="mt-1 block text-xs text-slateMuted leading-relaxed break-words">
                  {subtitle}
                </span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-300">
              {isKn ? 'ವಿಭಾಗ ತೆರೆಯಿರಿ' : 'Open section'}
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
