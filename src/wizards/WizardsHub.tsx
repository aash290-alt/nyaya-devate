import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import {
  FileText,
  Printer,
  FileDown,
  AlertTriangle,
  CheckCircle2,
  Check,
  Copy,
  PenLine,
  Eye,
} from 'lucide-react';
import { BRAND, BRAND_ASSETS, PHASE1_MODULES, type Lang } from '../i18n/config';
import { AdvocateBriefPanel } from '../components/AdvocateBriefPanel';
import type {
  Cheque138Input,
  ConsumerInput,
  PoliceComplaintInput,
  Rental11mInput,
  RtiInput,
  RtiSecondAppealInput,
  SeniorCitizenInput,
  SimpleWillInput,
  MoneyRecoveryInput,
  PauthiKhataInput,
  SpecialPoaInput,
  WizardId
} from './types';
import {
  buildConsumerComplaintDoc,
  buildPoliceComplaintDoc,
  buildRtiApplicationDoc
} from './templates';
import {
  PHASE4C_WIZARDS,
  buildCheque138NoticeDoc,
  buildRental11mDoc,
  buildRtiSecondAppealDoc,
  buildSeniorCitizenDoc,
  buildSimpleWillDoc,
  buildSpecialPoaDoc
} from './phase4cTemplates';
import { Phase4cWizardForms } from './Phase4cWizardForms';
import { WEEK2_WIZARDS, buildMoneyRecoveryNoticeDoc, buildPauthiKhataDoc } from './week2Templates';
import { Week2WizardForms } from './Week2WizardForms';
import { buildPrintPageCss, DOCUMENT_LAYOUT_SPECS, inferDefaultLayout, type DocumentLayoutMode, downloadDocumentAsDocx } from './docxExporter';
import { FullScreenSpokeView } from '../components/FullScreenSpokeView';
import { ProUpgradeButton } from '../components/ProUpgradeButton';
import { useProPassEntitlement } from '../hooks/useProPassEntitlement';
import { requestProPassView } from '../navigationHistory';
import { createFreeDraftPreview } from './freeDraftPreview';
import { DraftPreviewBody } from './DraftPreviewBody';

interface WizardsHubProps {
  lang: Lang;
  activeWizard: WizardId;
  moduleOpen: boolean;
  onSelectWizard: (id: WizardId) => void;
  onBackToHub: () => void;
  children?: ReactNode;
}

const DEFAULT_DISTRICT = { kn: 'ಬೆಂಗಳೂರು ನಗರ', en: 'Bengaluru Urban' } as const;
const DEFAULT_CITY = { kn: 'ಬೆಂಗಳೂರು', en: 'Bengaluru' } as const;
const DEFAULT_SP_OFFICE = { kn: 'DCP ದಕ್ಷಿಣ ವಿಭಾಗ', en: 'DCP South Division' } as const;
const DEFAULT_RTI_FEE = {
  kn: '₹10 ಭಾರತೀಯ ಅಂಚೆ ಆದೇಶ (IPO) ಸಂಖ್ಯೆ ____',
  en: '₹10 Indian Postal Order No. ____'
} as const;

export function WizardsHub({
  lang,
  activeWizard,
  moduleOpen,
  onSelectWizard,
  onBackToHub,
  children
}: WizardsHubProps) {
  const [exporting, setExporting] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const hasProPass = useProPassEntitlement();
  const [layoutMode, setLayoutMode] = useState<DocumentLayoutMode>('standard');
  const [mobilePane, setMobilePane] = useState<'form' | 'preview'>('form');
  const todayIso = new Date().toISOString().slice(0, 10);

  const [police, setPolice] = useState<PoliceComplaintInput>({
    mode: 'STATION_COMPLAINT',
    complainantName: '',
    complainantAddress: '',
    complainantPhone: '',
    policeStation: '',
    district: DEFAULT_DISTRICT[lang],
    spOfficeName: DEFAULT_SP_OFFICE[lang],
    previousComplaintDate: '',
    incidentDate: todayIso,
    incidentPlace: '',
    accusedDetails: '',
    facts: '',
    evidenceList: ''
  });

  const [rti, setRti] = useState<RtiInput>({
    mode: 'RTI_APPLICATION',
    jurisdiction: 'KARNATAKA_STATE',
    applicantName: '',
    applicantAddress: '',
    applicantPhone: '',
    departmentName: '',
    officeAddress: '',
    isBpl: false,
    feeDetails: DEFAULT_RTI_FEE[lang],
    infoPoints: '',
    originalRtiDate: '',
    appealGround: ''
  });

  const [consumer, setConsumer] = useState<ConsumerInput>({
    complainantName: '',
    complainantAddress: '',
    complainantPhone: '',
    oppositePartyName: '',
    oppositePartyAddress: '',
    district: DEFAULT_DISTRICT[lang],
    purchaseDate: todayIso,
    amountPaidInr: 25000,
    compensationClaimedInr: 10000,
    productOrService: '',
    defectDetails: '',
    priorNoticeDate: '',
    evidenceList: ''
  });

  const [rental, setRental] = useState<Rental11mInput>({
    landlordName: '',
    landlordAddress: '',
    tenantName: '',
    tenantAddress: '',
    propertyAddress: '',
    city: DEFAULT_CITY[lang],
    startDate: todayIso,
    monthlyRentInr: 18000,
    securityDepositInr: 80000,
    maintenanceInr: 2000,
    noticePeriodDays: 30,
    rentDueDay: 5,
    paintingDeductionClause: false
  });

  const [cheque, setCheque] = useState<Cheque138Input>({
    payeeName: '',
    payeeAddress: '',
    payeePhone: '',
    drawerName: '',
    drawerAddress: '',
    chequeNumber: '',
    chequeDate: todayIso,
    chequeAmountInr: 100000,
    draweeBankBranch: '',
    returnMemoDate: todayIso,
    dishonourReason: 'Funds Insufficient',
    underlyingDebtDetails: ''
  });

  const [rti2, setRti2] = useState<RtiSecondAppealInput>({
    jurisdiction: 'KARNATAKA_STATE',
    appellantName: '',
    appellantAddress: '',
    appellantPhone: '',
    publicAuthorityName: '',
    pioDetails: '',
    faaDetails: '',
    originalRtiDate: '',
    firstAppealDate: '',
    faaOrderDate: '',
    infoSoughtSummary: '',
    groundsOfAppeal: '',
    seekSec20Penalty: true
  });

  const [senior, setSenior] = useState<SeniorCitizenInput>({
    applicantName: '',
    applicantAge: 68,
    applicantAddress: '',
    applicantPhone: '',
    subDivisionName: '',
    district: DEFAULT_DISTRICT[lang],
    respondentName: '',
    respondentRelation: lang === 'kn' ? 'ಮಗ / ಮಗಳು' : 'Son / Daughter',
    respondentAddress: '',
    monthlyClaimInr: 10000,
    ownMonthlyIncomeInr: 0,
    neglectFacts: '',
    includeSec23Relief: false,
    transferDeedDetails: '',
    hasMaintenanceConditionInDeed: false
  });

  const [willDoc, setWillDoc] = useState<SimpleWillInput>({
    testatorName: '',
    testatorAge: 58,
    testatorAddress: '',
    city: DEFAULT_CITY[lang],
    executionDate: todayIso,
    executorName: '',
    executorAddress: '',
    beneficiariesAndShares: '',
    selfAcquiredAssetsList: '',
    witness1Name: '',
    witness2Name: ''
  });

  const [poa, setPoa] = useState<SpecialPoaInput>({
    principalName: '',
    principalAge: 42,
    principalAddress: '',
    attorneyName: '',
    attorneyRelation: '',
    attorneyAddress: '',
    city: DEFAULT_CITY[lang],
    executionDate: todayIso,
    specificPurpose: '',
    authorityOrBankName: '',
    validUntilDate: ''
  });

  // Sync untouched default placeholders cleanly when switching Kannada <-> English
  useEffect(() => {
    setPolice((prev) => ({
      ...prev,
      district:
        prev.district === DEFAULT_DISTRICT.kn || prev.district === DEFAULT_DISTRICT.en
          ? DEFAULT_DISTRICT[lang]
          : prev.district,
      spOfficeName:
        prev.spOfficeName === DEFAULT_SP_OFFICE.kn || prev.spOfficeName === DEFAULT_SP_OFFICE.en
          ? DEFAULT_SP_OFFICE[lang]
          : prev.spOfficeName
    }));
    setRti((prev) => ({
      ...prev,
      feeDetails:
        prev.feeDetails === DEFAULT_RTI_FEE.kn || prev.feeDetails === DEFAULT_RTI_FEE.en
          ? DEFAULT_RTI_FEE[lang]
          : prev.feeDetails
    }));
    setConsumer((prev) => ({
      ...prev,
      district:
        prev.district === DEFAULT_DISTRICT.kn || prev.district === DEFAULT_DISTRICT.en
          ? DEFAULT_DISTRICT[lang]
          : prev.district
    }));
    setRental((prev) => ({
      ...prev,
      city: prev.city === DEFAULT_CITY.kn || prev.city === DEFAULT_CITY.en ? DEFAULT_CITY[lang] : prev.city
    }));
    setSenior((prev) => ({
      ...prev,
      district:
        prev.district === DEFAULT_DISTRICT.kn || prev.district === DEFAULT_DISTRICT.en
          ? DEFAULT_DISTRICT[lang]
          : prev.district
    }));
    setWillDoc((prev) => ({
      ...prev,
      city: prev.city === DEFAULT_CITY.kn || prev.city === DEFAULT_CITY.en ? DEFAULT_CITY[lang] : prev.city
    }));
    setPoa((prev) => ({
      ...prev,
      city: prev.city === DEFAULT_CITY.kn || prev.city === DEFAULT_CITY.en ? DEFAULT_CITY[lang] : prev.city
    }));
  }, [lang]);

  const [moneyRecovery, setMoneyRecovery] = useState<MoneyRecoveryInput>({
    senderName: '',
    senderAddress: '',
    senderPhone: '',
    debtorName: '',
    debtorAddress: '',
    transactionDate: new Date().toISOString().slice(0, 10),
    principalInr: 50000,
    interestPercent: 0,
    transactionProof: '',
    dueDays: 15,
    city: lang === 'kn' ? DEFAULT_CITY.kn : DEFAULT_CITY.en
  });

  const [pauthiKhata, setPauthiKhata] = useState<PauthiKhataInput>({
    authorityType: 'BHOOMI_RTC',
    applicantName: '',
    applicantRelation: lang === 'kn' ? 'ಮಗ / ಮಗಳು' : 'Son / Daughter',
    applicantAddress: '',
    applicantPhone: '',
    deceasedOwnerName: '',
    dateOfDeath: '',
    deathCertNumber: '',
    district: lang === 'kn' ? DEFAULT_DISTRICT.kn : DEFAULT_DISTRICT.en,
    talukOrWard: '',
    villageOrArea: '',
    propertyIdDetails: '',
    legalHeirsList: '',
    hasFamilyTree: true
  });

  const allWizardTabs: Array<{ id: WizardId; kn: string; en: string }> = [
    ...PHASE1_MODULES.wizards.map((w) => ({ id: w.id as WizardId, kn: w.kn, en: w.en })),
    ...PHASE4C_WIZARDS,
    ...WEEK2_WIZARDS
  ];

  const generated =
    activeWizard === 'police-bnss'
      ? buildPoliceComplaintDoc(police, lang)
      : activeWizard === 'rti'
        ? buildRtiApplicationDoc(rti, lang)
        : activeWizard === 'consumer'
          ? buildConsumerComplaintDoc(consumer, lang)
          : activeWizard === 'rental-11m'
            ? buildRental11mDoc(rental, lang)
            : activeWizard === 'cheque-138'
              ? buildCheque138NoticeDoc(cheque, lang)
              : activeWizard === 'rti-second-appeal'
                ? buildRtiSecondAppealDoc(rti2, lang)
                : activeWizard === 'senior-citizen'
                  ? buildSeniorCitizenDoc(senior, lang)
                  : activeWizard === 'simple-will'
                    ? buildSimpleWillDoc(willDoc, lang)
                    : activeWizard === 'money-recovery'
                      ? buildMoneyRecoveryNoticeDoc(moneyRecovery, lang)
                      : activeWizard === 'pauthi-khata'
                        ? buildPauthiKhataDoc(pauthiKhata, lang)
                        : buildSpecialPoaDoc(poa, lang);

  const previewDocument = hasProPass ? generated : createFreeDraftPreview(generated);

  async function handleDocxDownload() {
    if (!hasProPass) {
      requestProPassView();
      return;
    }
    setExporting(true);
    try {
      await downloadDocumentAsDocx(generated, layoutMode);
    } finally {
      setExporting(false);
    }
  }

  function handlePdfDownload() {
    if (!hasProPass) {
      requestProPassView();
      return;
    }
    window.print();
  }

  async function handleCopyDraft() {
    if (!hasProPass) {
      requestProPassView();
      return;
    }
    const draftText = [
      generated.title,
      generated.subtitle,
      ...generated.sections.flatMap((section) => [
        section.heading,
        ...section.paragraphs
      ]),
      generated.statutoryBasis
    ].filter(Boolean).join('\n\n');
    try {
      await navigator.clipboard.writeText(draftText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 1800);
    } catch {
      setCopyError(true);
    }
  }

  const isWeek2Wizard = activeWizard === 'money-recovery' || activeWizard === 'pauthi-khata';
  const isPhase4cWizard =
    activeWizard !== 'police-bnss' && activeWizard !== 'rti' && activeWizard !== 'consumer' && !isWeek2Wizard;

  useEffect(() => {
    setLayoutMode(inferDefaultLayout(generated));
  }, [generated.fileStem, generated.statutoryBasis]);

  return (
    <div className="space-y-6">
      {!moduleOpen && (
      /* Wizard Selector Bar (11 Bilingual Wizards — Snap-Rail on Mobile, 3-Col Grid on Desktop) */
      <div className="no-print surface-panel p-4 sm:p-5 space-y-3.5 overflow-hidden min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 flex items-center gap-2.5 text-gold-300 font-bold text-[15px] sm:text-lg">
            <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-gold-400" />
            </div>
            <h2 className="leading-snug break-words">
              {lang === 'kn' ? '11 ಬ್ರೌಸರ್-ಲೋಕಲ್ ಕನ್ನಡ & ಇಂಗ್ಲಿಷ್ DOCX Wizards' : '11 Browser-Local Bilingual Document Wizards'}
            </h2>
          </div>
          <span className="self-start shrink-0 pt-1 text-[11px] text-slateMuted">
            {lang === 'kn' ? 'ಸ್ಥಳೀಯವಾಗಿ ಸಿದ್ಧ • PDF / DOCX' : 'Prepared on-device • PDF / DOCX'}
          </span>
        </div>

        {/* 11 numbered wizard cards */}
        <div className="relative min-w-0">
          <div className="snap-rail md:grid md:grid-cols-3 md:overflow-visible gap-2.5 no-scrollbar pb-1 md:pb-0 pr-8 md:pr-0 w-full min-w-0 hub-spoke-grid">
            {allWizardTabs.map((w, idx) => {
              const active = moduleOpen && activeWizard === w.id;
              const numLabel = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={w.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    onSelectWizard(w.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`hub-spoke-card snap-rail-item md:flex-shrink min-w-0 md:min-w-0 min-h-[52px] h-full flex items-center gap-2.5 p-3 rounded-xl text-left border tactile-press ${
                    active
                      ? 'bg-gold-500 text-navy-950 border-gold-300 shadow-lg shadow-gold-500/20'
                      : 'bg-navy-950/85 text-ivory/90 border-gold-500/20 hover:border-gold-400/50 hover:bg-navy-800/90'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-[11px] font-bold shrink-0 ${
                      active
                        ? 'bg-navy-950/20 text-navy-950'
                        : 'bg-gold-500/15 text-gold-300 border border-gold-500/25'
                    }`}
                  >
                    {numLabel}
                  </span>
                  <span className="text-[13px] md:text-xs font-semibold leading-snug break-words">
                    {lang === 'kn' ? w.kn : w.en}
                  </span>
                </button>
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="hub-spoke-fade md:hidden pointer-events-none absolute right-0 top-0 bottom-1 w-9 bg-gradient-to-l from-navy-900 to-transparent"
          />
        </div>
      </div>
      )}

      {moduleOpen && (
      <FullScreenSpokeView
        lang={lang}
        title={lang === 'kn'
          ? allWizardTabs.find((item) => item.id === activeWizard)?.kn ?? 'ದಾಖಲೆ ವಿಸರ್ಡ್'
          : allWizardTabs.find((item) => item.id === activeWizard)?.en ?? 'Document Wizard'}
        onBack={onBackToHub}
      >
        {children}
        {/* Mobile Segmented Switcher: Form <-> Live Preview */}
        <div
          role="tablist"
          aria-label={lang === 'kn' ? 'ಫಾರ್ಮ್ ಮತ್ತು ಪ್ರಿವ್ಯೂ ಬದಲಾವಣೆ' : 'Switch between form and preview'}
          className="lg:hidden grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-navy-950/90 border border-gold-500/25"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === 'form'}
            onClick={() => setMobilePane('form')}
            className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-bold border tactile-press ${
              mobilePane === 'form'
                ? 'bg-gold-500/20 border-gold-400 text-gold-200 shadow-sm'
                : 'bg-transparent border-transparent text-slateMuted hover:text-ivory'
            }`}
          >
            <PenLine className="w-4 h-4 shrink-0" />
            <span>{lang === 'kn' ? '1. ವಿವರ ಭರ್ತಿ' : '1. Edit Form'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === 'preview'}
            onClick={() => setMobilePane('preview')}
            className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-bold border tactile-press ${
              mobilePane === 'preview'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 shadow-sm'
                : 'bg-transparent border-transparent text-slateMuted hover:text-ivory'
            }`}
          >
            <Eye className="w-4 h-4 shrink-0" />
            <span>{lang === 'kn' ? '2. ಪೂರ್ವವೀಕ್ಷಣೆ' : '2. Preview'}</span>
          </button>
        </div>
      {/* Main Split Workspace */}
      <div className="no-print grid lg:grid-cols-12 gap-6 items-start">
        <div
          className={`${
            mobilePane === 'form' ? 'block' : 'hidden lg:block'
          } lg:col-span-5 lg:sticky lg:top-20 surface-panel p-5 space-y-3.5 text-xs`}
        >
          {activeWizard === 'police-bnss' && (
            <>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['STATION_COMPLAINT', lang === 'kn' ? 'ಠಾಣೆ ದೂರು (173)' : 'SHO Complaint'],
                    ['SP_ESCALATION', lang === 'kn' ? 'SP/DCP ಮೇಲ್ಮನವಿ' : 'SP/DCP Escalation']
                  ] as const
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={police.mode === m}
                    onClick={() => setPolice({ ...police, mode: m })}
                    className={`min-h-[44px] py-2 px-2.5 rounded-xl border text-[13px] sm:text-xs font-semibold tactile-press ${
                      police.mode === m
                        ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                        : 'bg-navy-950 border-gold-500/15 text-slateMuted'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={police.complainantName}
                onChange={(e) => setPolice({ ...police, complainantName: e.target.value })}
                placeholder={lang === 'kn' ? 'ದೂರುದಾರರ ಪೂರ್ಣ ಹೆಸರು' : 'Complainant Full Name'}
                className="surface-input"
              />
              <input
                type="text"
                value={police.complainantAddress}
                onChange={(e) => setPolice({ ...police, complainantAddress: e.target.value })}
                placeholder={lang === 'kn' ? 'ನಿಮ್ಮ ಪೂರ್ಣ ವಿಳಾಸ' : 'Your Full Address'}
                className="surface-input"
              />
              <input
                type="text"
                value={police.complainantPhone}
                onChange={(e) => setPolice({ ...police, complainantPhone: e.target.value })}
                placeholder={lang === 'kn' ? 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' : 'Mobile Number'}
                className="surface-input"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={police.policeStation}
                  onChange={(e) => setPolice({ ...police, policeStation: e.target.value })}
                  placeholder={lang === 'kn' ? 'ಪೊಲೀಸ್ ಠಾಣೆ' : 'Police Station'}
                  className="surface-input"
                />
                <input
                  type="text"
                  value={police.district}
                  onChange={(e) => setPolice({ ...police, district: e.target.value })}
                  placeholder={lang === 'kn' ? 'ಜಿಲ್ಲೆ' : 'District'}
                  className="surface-input"
                />
              </div>
              {police.mode === 'SP_ESCALATION' && (
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={police.spOfficeName}
                    onChange={(e) => setPolice({ ...police, spOfficeName: e.target.value })}
                    placeholder={lang === 'kn' ? 'SP/DCP ಕಚೇರಿ' : 'SP/DCP Office'}
                    className="surface-input"
                  />
                  <input
                    type="date"
                    value={police.previousComplaintDate}
                    onChange={(e) => setPolice({ ...police, previousComplaintDate: e.target.value })}
                    className="surface-input"
                  />
                </div>
              )}
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="date"
                  value={police.incidentDate}
                  onChange={(e) => setPolice({ ...police, incidentDate: e.target.value })}
                  className="surface-input"
                />
                <input
                  type="text"
                  value={police.incidentPlace}
                  onChange={(e) => setPolice({ ...police, incidentPlace: e.target.value })}
                  placeholder={lang === 'kn' ? 'ಘಟನೆ ಸ್ಥಳ' : 'Incident Place'}
                  className="surface-input"
                />
              </div>
              <input
                type="text"
                value={police.accusedDetails}
                onChange={(e) => setPolice({ ...police, accusedDetails: e.target.value })}
                placeholder={lang === 'kn' ? 'ಆರೋಪಿ ವಿವರ (ಅಥವಾ ಅಪರಿಚಿತ)' : 'Accused Details (or Unknown)'}
                className="surface-input"
              />
              <textarea
                rows={4}
                value={police.facts}
                onChange={(e) => setPolice({ ...police, facts: e.target.value })}
                placeholder={lang === 'kn' ? 'ಘಟನೆಯ ಸ್ಪಷ್ಟ ವಿವರ (ದಿನಾಂಕ, ಸಮಯ, ಏನಾಯಿತು?)...' : 'Clear chronological facts of incident...'}
                className="surface-input"
              />
              <textarea
                rows={2}
                value={police.evidenceList}
                onChange={(e) => setPolice({ ...police, evidenceList: e.target.value })}
                placeholder={lang === 'kn' ? 'ಸಾಕ್ಷ್ಯಗಳ ಪಟ್ಟಿ (ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು)' : 'Evidence enclosures (one per line)'}
                className="surface-input"
              />
            </>
          )}

          {activeWizard === 'rti' && (
            <>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['RTI_APPLICATION', lang === 'kn' ? 'RTI ಅರ್ಜಿ (Sec. 6)' : 'RTI Application'],
                    ['RTI_FIRST_APPEAL', lang === 'kn' ? 'ಪ್ರಥಮ ಮೇಲ್ಮನವಿ' : 'First Appeal']
                  ] as const
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={rti.mode === m}
                    onClick={() => setRti({ ...rti, mode: m })}
                    className={`min-h-[44px] py-2 px-2.5 rounded-xl border text-[13px] sm:text-xs font-semibold tactile-press ${
                      rti.mode === m
                        ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                        : 'bg-navy-950 border-gold-500/15 text-slateMuted'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <select
                value={rti.jurisdiction}
                onChange={(e) => setRti({ ...rti, jurisdiction: e.target.value as RtiInput['jurisdiction'] })}
                className="surface-input"
              >
                <option value="KARNATAKA_STATE">
                  {lang === 'kn' ? 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಸರ್ಕಾರಿ ಇಲಾಖೆ' : 'Karnataka State Public Authority'}
                </option>
                <option value="CENTRAL_GOVT">
                  {lang === 'kn' ? 'ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಇಲಾಖೆ' : 'Central Govt Public Authority'}
                </option>
              </select>
              <input
                type="text"
                value={rti.applicantName}
                onChange={(e) => setRti({ ...rti, applicantName: e.target.value })}
                placeholder={lang === 'kn' ? 'ಅರ್ಜಿದಾರರ ಹೆಸರು' : 'Applicant Full Name'}
                className="surface-input"
              />
              <input
                type="text"
                value={rti.applicantAddress}
                onChange={(e) => setRti({ ...rti, applicantAddress: e.target.value })}
                placeholder={lang === 'kn' ? 'ಪತ್ರ ವ್ಯವಹಾರದ ವಿಳಾಸ' : 'Postal Address'}
                className="surface-input"
              />
              <input
                type="text"
                value={rti.applicantPhone}
                onChange={(e) => setRti({ ...rti, applicantPhone: e.target.value })}
                placeholder={lang === 'kn' ? 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' : 'Phone Number'}
                className="surface-input"
              />
              <input
                type="text"
                value={rti.departmentName}
                onChange={(e) => setRti({ ...rti, departmentName: e.target.value })}
                placeholder={lang === 'kn' ? 'ಇಲಾಖೆ / ಪ್ರಾಧಿಕಾರದ ಹೆಸರು' : 'Department / Authority Name'}
                className="surface-input"
              />
              <input
                type="text"
                value={rti.officeAddress}
                onChange={(e) => setRti({ ...rti, officeAddress: e.target.value })}
                placeholder={lang === 'kn' ? 'ಕಚೇರಿಯ ವಿಳಾಸ' : 'Office Address'}
                className="surface-input"
              />
              {rti.mode === 'RTI_FIRST_APPEAL' && (
                <>
                  <input
                    type="date"
                    value={rti.originalRtiDate}
                    onChange={(e) => setRti({ ...rti, originalRtiDate: e.target.value })}
                    className="surface-input"
                  />
                  <input
                    type="text"
                    value={rti.appealGround}
                    onChange={(e) => setRti({ ...rti, appealGround: e.target.value })}
                    placeholder={lang === 'kn' ? 'ಮೇಲ್ಮನವಿ ಕಾರಣ' : 'Appeal Ground'}
                    className="surface-input"
                  />
                </>
              )}
              <textarea
                rows={4}
                value={rti.infoPoints}
                onChange={(e) => setRti({ ...rti, infoPoints: e.target.value })}
                placeholder={lang === 'kn' ? 'ಕೋರುವ ನಿರ್ದಿಷ್ಟ ದಾಖಲೆ/ಪ್ರತಿಗಳು (ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು)...' : 'Specific records requested (one per line)...'}
                className="surface-input"
              />
              {rti.mode === 'RTI_APPLICATION' && (
                <>
                  <label className="inline-flex items-center gap-2 text-ivory/90 pt-1">
                    <input
                      type="checkbox"
                      checked={rti.isBpl}
                      onChange={(e) => setRti({ ...rti, isBpl: e.target.checked })}
                    />
                    {lang === 'kn' ? 'BPL ಕಾರ್ಡ್ ಹೊಂದಿದ್ದೇನೆ (ಶುಲ್ಕ ರಹಿತ — Sec. 7(5))' : 'BPL Card Holder (Fee Exempt — Sec. 7(5))'}
                  </label>
                  {!rti.isBpl && (
                    <input
                      type="text"
                      value={rti.feeDetails}
                      onChange={(e) => setRti({ ...rti, feeDetails: e.target.value })}
                      placeholder={lang === 'kn' ? '₹10 IPO / DD / ಚಲನ್ ವಿವರ' : '₹10 IPO / DD / Challan Details'}
                      className="surface-input"
                    />
                  )}
                </>
              )}
            </>
          )}

          {activeWizard === 'consumer' && (
            <>
              <input
                type="text"
                value={consumer.complainantName}
                onChange={(e) => setConsumer({ ...consumer, complainantName: e.target.value })}
                placeholder={lang === 'kn' ? 'ದೂರುದಾರರ (ಗ್ರಾಹಕರ) ಹೆಸರು' : 'Complainant (Consumer) Name'}
                className="surface-input"
              />
              <input
                type="text"
                value={consumer.complainantAddress}
                onChange={(e) => setConsumer({ ...consumer, complainantAddress: e.target.value })}
                placeholder={lang === 'kn' ? 'ನಿಮ್ಮ ವಿಳಾಸ' : 'Your Address'}
                className="surface-input"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={consumer.complainantPhone}
                  onChange={(e) => setConsumer({ ...consumer, complainantPhone: e.target.value })}
                  placeholder={lang === 'kn' ? 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' : 'Mobile'}
                  className="surface-input"
                />
                <input
                  type="text"
                  value={consumer.district}
                  onChange={(e) => setConsumer({ ...consumer, district: e.target.value })}
                  placeholder={lang === 'kn' ? 'ಜಿಲ್ಲೆ' : 'District'}
                  className="surface-input"
                />
              </div>
              <input
                type="text"
                value={consumer.oppositePartyName}
                onChange={(e) => setConsumer({ ...consumer, oppositePartyName: e.target.value })}
                placeholder={lang === 'kn' ? 'ಎದುರುದಾರ ಕಂಪನಿ / ಮಾರಾಟಗಾರರ ಹೆಸರು' : 'Opposite Party Name'}
                className="surface-input"
              />
              <input
                type="text"
                value={consumer.oppositePartyAddress}
                onChange={(e) => setConsumer({ ...consumer, oppositePartyAddress: e.target.value })}
                placeholder={lang === 'kn' ? 'ಕಂಪನಿ / ಮಾರಾಟಗಾರರ ವಿಳಾಸ' : 'Opposite Party Address'}
                className="surface-input"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <label className="space-y-1">
                  <span className="text-slateMuted">{lang === 'kn' ? 'ಪಾವತಿಸಿದ ಮೊತ್ತ (₹)' : 'Amount Paid (₹)'}</span>
                  <input
                    type="number"
                    min={0}
                    value={consumer.amountPaidInr}
                    onChange={(e) => setConsumer({ ...consumer, amountPaidInr: Number(e.target.value) || 0 })}
                    className="surface-input"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-slateMuted">{lang === 'kn' ? 'ಕೋರುವ ಪರಿಹಾರ (₹)' : 'Compensation (₹)'}</span>
                  <input
                    type="number"
                    min={0}
                    value={consumer.compensationClaimedInr}
                    onChange={(e) => setConsumer({ ...consumer, compensationClaimedInr: Number(e.target.value) || 0 })}
                    className="surface-input"
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <label className="space-y-1">
                  <span className="text-slateMuted">{lang === 'kn' ? 'ಖರೀದಿ ದಿನಾಂಕ' : 'Purchase Date'}</span>
                  <input
                    type="date"
                    value={consumer.purchaseDate}
                    onChange={(e) => setConsumer({ ...consumer, purchaseDate: e.target.value })}
                    className="surface-input"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-slateMuted">{lang === 'kn' ? 'ನೋಟಿಸ್ ದಿನಾಂಕ' : 'Prior Notice Date'}</span>
                  <input
                    type="date"
                    value={consumer.priorNoticeDate}
                    onChange={(e) => setConsumer({ ...consumer, priorNoticeDate: e.target.value })}
                    className="surface-input"
                  />
                </label>
              </div>
              <input
                type="text"
                value={consumer.productOrService}
                onChange={(e) => setConsumer({ ...consumer, productOrService: e.target.value })}
                placeholder={lang === 'kn' ? 'ವಸ್ತು ಅಥವಾ ಸೇವೆಯ ಹೆಸರು' : 'Product / Service Name'}
                className="surface-input"
              />
              <textarea
                rows={3}
                value={consumer.defectDetails}
                onChange={(e) => setConsumer({ ...consumer, defectDetails: e.target.value })}
                placeholder={lang === 'kn' ? 'ದೋಷ ಅಥವಾ ಸೇವಾ ಲೋಪದ ವಿವರ...' : 'Defect or deficiency details...'}
                className="surface-input"
              />
              <textarea
                rows={2}
                value={consumer.evidenceList}
                onChange={(e) => setConsumer({ ...consumer, evidenceList: e.target.value })}
                placeholder={lang === 'kn' ? 'ಲಗತ್ತುಗಳ ಪಟ್ಟಿ (ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು)' : 'Annexures list (one per line)'}
                className="surface-input"
              />
            </>
          )}

          {isWeek2Wizard && (
            <Week2WizardForms
              lang={lang}
              activeWizard={activeWizard}
              moneyRecovery={moneyRecovery}
              setMoneyRecovery={setMoneyRecovery}
              pauthiKhata={pauthiKhata}
              setPauthiKhata={setPauthiKhata}
            />
          )}

          {isPhase4cWizard && (
            <Phase4cWizardForms
              lang={lang}
              activeWizard={activeWizard}
              rental={rental}
              setRental={setRental}
              cheque={cheque}
              setCheque={setCheque}
              rti2={rti2}
              setRti2={setRti2}
              senior={senior}
              setSenior={setSenior}
              willDoc={willDoc}
              setWillDoc={setWillDoc}
              poa={poa}
              setPoa={setPoa}
            />
          )}

          <button
            type="button"
            onClick={() => setMobilePane('preview')}
            className="lg:hidden btn-gold-luxury w-full py-2.5 rounded-xl text-[13px] flex items-center justify-center gap-1.5"
          >
            <Eye className="w-4 h-4" />
            {lang === 'kn' ? 'ಲೈವ್ ಪ್ರಿವ್ಯೂ & PDF/DOCX ನೋಡಿ →' : 'View Live Preview & Export →'}
          </button>
        </div>

        {/* Sticky Live Preview Column */}
        <div
          className={`${
            mobilePane === 'preview' ? 'block' : 'hidden lg:block'
          } lg:col-span-7 lg:sticky lg:top-20 lg:pr-1 space-y-4`}
        >
          {hasProPass && (
            generated.linterWarnings.length > 0 ? (
              <div className="rounded-xl bg-amber-950/45 border border-amber-500/45 p-4 space-y-1.5 text-xs text-amber-100">
                <div className="font-bold text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {lang === 'kn' ? 'ಡೌನ್‌ಲೋಡ್ ಮುನ್ನ ಪರಿಶೀಲಿಸಿ (Completeness Linter):' : 'Completeness Linter Warnings:'}
                </div>
                <ul className="list-disc pl-5 space-y-0.5">
                  {generated.linterWarnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-xl bg-emerald-950/45 border border-emerald-500/45 px-4 py-2.5 text-xs text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                {lang === 'kn'
                  ? 'ಎಲ್ಲಾ ಮುಖ್ಯ ಕ್ಷೇತ್ರಗಳು ಭರ್ತಿಯಾಗಿವೆ — PDF ಅಥವಾ DOCX ಡೌನ್‌ಲೋಡ್‌ಗೆ ಸಿದ್ಧವಾಗಿದೆ!'
                  : 'All core fields completed — ready for PDF or DOCX export!'}
              </div>
            )
          )}

          <style>{buildPrintPageCss(layoutMode)}</style>

          {/* Court-Grade A4 & Karnataka e-Stamp Print/DOCX Layout Selector */}
          <div className="no-print rounded-xl bg-navy-900/90 border border-gold-500/25 p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="font-bold text-gold-300">
                {lang === 'kn'
                  ? 'ಪ್ರಿಂಟ್ / DOCX ಪುಟ ವಿನ್ಯಾಸ (A4 & ಇ-ಸ್ಟ್ಯಾಂಪ್):'
                  : 'Print / DOCX Page Layout (A4 & e-Stamp):'}
              </span>
              <span className="text-slateMuted">
                {lang === 'kn'
                  ? DOCUMENT_LAYOUT_SPECS[layoutMode].hintKn
                  : DOCUMENT_LAYOUT_SPECS[layoutMode].hintEn}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['standard', 'court', 'estamp'] as const).map((mode) => {
                const sp = DOCUMENT_LAYOUT_SPECS[mode];
                const active = layoutMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLayoutMode(mode)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border tactile-press ${
                      active
                        ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                        : 'bg-navy-950/75 border-ivory/15 text-slateMuted hover:text-ivory'
                    }`}
                  >
                    {lang === 'kn' ? sp.labelKn : sp.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="no-print flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handlePdfDownload}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-[13px] sm:text-xs tactile-press"
            >
              <Printer className="w-4 h-4 shrink-0" />
              {hasProPass
                ? lang === 'kn'
                  ? 'ಕೋರ್ಟ್-ಸಿದ್ಧ PDF / ಪ್ರಿಂಟ್'
                  : 'Court-Ready PDF / Print'
                : lang === 'kn'
                  ? 'PDF ಡೌನ್‌ಲೋಡ್ — ₹99 Pro'
                  : 'Download PDF — ₹99 Pro'}
            </button>
            <button
              type="button"
              disabled={exporting}
              onClick={handleDocxDownload}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-900/70 hover:bg-emerald-800/70 border border-emerald-500/50 text-emerald-100 font-bold text-[13px] sm:text-xs tactile-press disabled:opacity-50"
            >
              <FileDown className="w-4 h-4 shrink-0" />
              {exporting
                ? lang === 'kn'
                  ? 'DOCX ಸಿದ್ಧವಾಗುತ್ತಿದೆ...'
                  : 'Generating DOCX...'
                : hasProPass
                  ? lang === 'kn'
                    ? 'Word (.docx) ಡೌನ್‌ಲೋಡ್'
                    : 'Download Editable (.docx)'
                  : lang === 'kn'
                    ? 'DOCX ಡೌನ್‌ಲೋಡ್ — ₹99 Pro'
                    : 'Download DOCX — ₹99 Pro'}
            </button>
            <button
              type="button"
              onClick={() => {
                setCopyError(false);
                void handleCopyDraft();
              }}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy-950 border border-gold-500/35 text-gold-200 font-bold text-[13px] sm:text-xs tactile-press"
            >
              {copiedDraft ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedDraft
                ? lang === 'kn' ? 'ಕರಡು ಕಾಪಿ ಆಯಿತು' : 'Draft Copied'
                : lang === 'kn' ? 'ಪೂರ್ಣ ಕರಡು ಕಾಪಿ' : 'Copy Full Draft'}
            </button>
            {copyError && (
              <span role="status" className="self-center text-xs font-semibold text-rose-300">
                {lang === 'kn' ? 'ಕರಡು ಕಾಪಿ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.' : 'Could not copy the draft.'}
              </span>
            )}
            <div className="hidden lg:block">
              <ProUpgradeButton lang={lang} />
            </div>
          </div>
          <div
            className={`print-doc-sheet rounded-2xl bg-white text-slate-900 p-5 sm:p-7 shadow-2xl border border-gold-500/30 space-y-4 text-xs sm:text-sm leading-relaxed ${
              layoutMode === 'court' ? 'sm:pl-12 border-l-4 border-l-gold-500/70' : ''
            }`}
          >
            {layoutMode === 'estamp' && (
              <div className="no-print h-28 sm:h-36 rounded-xl border-2 border-dashed border-amber-500/70 bg-amber-50/90 flex flex-col items-center justify-center text-center px-4">
                <span className="text-xs font-bold text-amber-900">
                  {lang === 'kn'
                    ? 'ಕರ್ನಾಟಕ ಇ-ಸ್ಟ್ಯಾಂಪ್ ಪ್ರಮಾಣಪತ್ರದ ಖಾಲಿ ಜಾಗ (3.8 in / ~9.6 cm)'
                    : 'Karnataka e-Stamp Certificate Blank Header Zone (3.8 in / ~9.6 cm)'}
                </span>
                <span className="text-[11px] text-amber-800 mt-1">
                  {lang === 'kn'
                    ? 'ಪ್ರಿಂಟ್ / PDF / Word (.docx) ನಲ್ಲಿ ಈ ಬಾಕ್ಸ್ ಕಾಣಿಸದೆ ಪುಟ 1 ರ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಶುದ್ಧ ಖಾಲಿ ಜಾಗ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.'
                    : 'This guide hides automatically when printing or exporting — leaving clean blank space on Page 1 only.'}
                </span>
              </div>
            )}
            <DraftPreviewBody document={previewDocument} lang={lang} layoutMode={layoutMode} />
          </div>

          {!hasProPass && (
            <section className="rounded-2xl border-2 border-amber-500 bg-white p-4 sm:p-5 text-slate-950 shadow-xl space-y-3 min-w-0 max-w-full">
              <div aria-hidden="true" className="space-y-2 opacity-40">
                <div className="h-2.5 w-11/12 rounded bg-slate-400" />
                <div className="h-2.5 w-4/5 rounded bg-slate-400" />
                <div className="h-2.5 w-9/12 rounded bg-slate-400" />
              </div>
              <p className="font-extrabold text-sm sm:text-base leading-snug break-words">
                {lang === 'kn'
                  ? '🔒 ಪೂರ್ಣ ಕಾನೂನು ಕರಡು (Prayer, ಸೆಕ್ಷನ್‌ಗಳು & ಸಹಿ ಭಾಗ) + PDF / DOCX ಡೌನ್‌ಲೋಡ್ — ₹99 / 1 ವರ್ಷದ Pro ಪಾಸ್‌ನಲ್ಲಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ'
                  : '🔒 Full legal draft (Prayer, sections & signature) + PDF / DOCX download — unlock with the ₹99 / 1-Year Pro Pass'}
              </p>
              <button
                type="button"
                onClick={requestProPassView}
                className="min-h-[44px] w-full rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-amber-300"
              >
                {lang === 'kn' ? '₹99 Pro ಅನ್‌ಲಾಕ್ ಮಾಡಿ' : 'Unlock ₹99 Pro'}
              </button>
            </section>
          )}

          {hasProPass && <div className="surface-panel p-4 space-y-2 text-xs">
            <h4 className="font-bold text-gold-300">
              {lang === 'kn' ? 'ಸಲ್ಲಿಕೆ ಪೂರ್ವ ಚೆಕ್‌ಲಿಸ್ಟ್ (Pre-Filing Checklist):' : 'Pre-Filing Checklist:'}
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-ivory/85">
              {previewDocument.checklist.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>}
        </div>
      </div>

      {/* Mobile Sticky Export & Form/Preview Bar (sits cleanly above MobileBottomNav) */}
      <div
        aria-label={lang === 'kn' ? 'ತ್ವರಿತ ದಾಖಲೆ ಡೌನ್‌ಲೋಡ್ ಬಾರ್' : 'Quick document export bar'}
        className="no-print lg:hidden sticky bottom-[70px] z-30 rounded-2xl bg-navy-900/95 backdrop-blur-xl border border-gold-500/40 shadow-2xl p-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5 min-w-0"
      >
        <button
          type="button"
          onClick={() => setMobilePane((p) => (p === 'form' ? 'preview' : 'form'))}
          className="min-h-[44px] px-2 py-2 rounded-xl bg-navy-950/90 border border-gold-500/35 text-gold-200 text-[11.5px] font-bold inline-flex items-center justify-center gap-1 tactile-press truncate"
        >
          {mobilePane === 'form' ? (
            <>
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{lang === 'kn' ? 'ಪ್ರಿವ್ಯೂ' : 'Preview'}</span>
            </>
          ) : (
            <>
              <PenLine className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{lang === 'kn' ? 'ಫಾರ್ಮ್' : 'Edit'}</span>
            </>
          )}
        </button>

        <button
          type="button"
          disabled={exporting}
          onClick={handleDocxDownload}
          className="min-h-[44px] px-2 py-2 rounded-xl bg-emerald-900/80 border border-emerald-400/55 text-emerald-100 text-[11.5px] font-bold inline-flex items-center justify-center gap-1 tactile-press disabled:opacity-50 truncate"
        >
          <FileDown className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {exporting
              ? '...'
              : hasProPass
                ? '.docx'
                : lang === 'kn'
                  ? '₹99 DOCX'
                  : '₹99 DOCX'}
          </span>
        </button>

        <button
          type="button"
          onClick={handlePdfDownload}
          className="min-h-[44px] px-2 py-2 rounded-xl bg-gold-500 text-navy-950 text-[11.5px] font-bold inline-flex items-center justify-center gap-1 tactile-press truncate"
        >
          <Printer className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {hasProPass
              ? lang === 'kn'
                ? 'PDF ಪ್ರಿಂಟ್'
                : 'Print PDF'
              : lang === 'kn'
                ? '₹99 PDF'
                : '₹99 PDF'}
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            setCopyError(false);
            void handleCopyDraft();
          }}
          className="min-h-[44px] px-2 py-2 rounded-xl bg-navy-950/90 border border-gold-500/35 text-gold-200 text-[11.5px] font-bold inline-flex items-center justify-center gap-1 tactile-press truncate"
        >
          {copiedDraft ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
          <span className="truncate">{lang === 'kn' ? 'ಪೂರ್ಣ ಕರಡು ಕಾಪಿ' : 'Copy Full Draft'}</span>
        </button>
        {!hasProPass && (
          <div className="col-span-2 sm:col-span-4 flex justify-end">
            <ProUpgradeButton lang={lang} />
          </div>
        )}
      </div>

      <div className="no-print">
        <AdvocateBriefPanel lang={lang} />
      </div>

      {/* PRINT-ONLY OFFICIAL FORMATTED SHEET */}
      {hasProPass && <div className="hidden print:block p-6 text-black bg-white space-y-4 text-sm leading-relaxed">
        <div className="flex items-center gap-4 border-b-2 border-black pb-3">
          <img src={BRAND_ASSETS.officialSeal} alt="Seal" className="w-14 h-14 rounded-full" />
          <div>
            <h1 className="text-lg font-bold">{previewDocument.title}</h1>
            <p className="text-xs">
              {previewDocument.subtitle} • {previewDocument.statutoryBasis}
            </p>
          </div>
        </div>
        {previewDocument.sections.map((sec) => (
          <div key={sec.heading} className="space-y-1">
            <h2 className="font-bold">{sec.heading}</h2>
            {sec.paragraphs.map((p, i) => (
              <p key={`${sec.heading}-${i}`} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
        ))}
        <p className="text-[10px] border-t border-gray-400 pt-2 text-gray-700">
          {BRAND.knName} ({BRAND.enName}) — {previewDocument.disclaimer}
        </p>
      </div>}
      </FullScreenSpokeView>
      )}
    </div>
  );
}