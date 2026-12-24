import { useState } from 'react';
import {
  Briefcase,
  Building2,
  Calculator,
  ExternalLink,
  HeartHandshake,
  Info,
  Percent,
  ShieldCheck,
  ShoppingBag,
  Scale,
  Landmark
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { HinduSuccessionPanel } from './HinduSuccessionPanel';
import { KaCourtFeeReraPanel } from './KaCourtFeeReraPanel';
import { useLastVisitedHubItem } from '../hooks/useLastVisitedHubItem';
import { useNyayaHistoryValue } from '../hooks/useNyayaHistoryValue';
import {
  PHASE4A_VERIFIED_DATE,
  calculateConsumerForumFee,
  calculateKarnatakaStampDuty,
  calculateLegalInterest,
  calculateMaintenanceWorksheet,
  calculateStatutoryGratuity,
  type GratuityExitReason,
  type InterestPreset,
  type KaAreaZone,
  type KaInstrumentType,
  type MaintenanceTrack
} from '../data/calculatorsData';

export type CalculatorTabId = 'stamp' | 'consumer' | 'gratuity' | 'interest' | 'maintenance' | 'succession' | 'court-rera';
const CALCULATOR_TABS: readonly CalculatorTabId[] = [
  'stamp',
  'consumer',
  'gratuity',
  'interest',
  'maintenance',
  'succession',
  'court-rera'
];

interface CalculatorsHubViewProps {
  lang: Lang;
  initialTab?: CalculatorTabId;
}

const formatInr = (val: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Math.round(val));

export function CalculatorsHubView({ lang, initialTab }: CalculatorsHubViewProps) {
  const isKn = lang === 'kn';
  const [activeTab, setActiveTab, backToCalculators] = useNyayaHistoryValue(
    'calculatorTab',
    CALCULATOR_TABS,
    initialTab ?? null
  );
  const [lastVisited, rememberVisited] = useLastVisitedHubItem('nyaya-last-calculator', CALCULATOR_TABS);

  // 1. Karnataka Stamp Duty state
  const [instrument, setInstrument] = useState<KaInstrumentType>('sale-general');
  const [areaZone, setAreaZone] = useState<KaAreaZone>('urban-bbmp');
  const [consideration, setConsideration] = useState('6000000');
  const [guidance, setGuidance] = useState('5500000');

  // 2. Consumer Forum state
  const [consumerPaid, setConsumerPaid] = useState('450000');

  // 3. Gratuity state
  const [basicDa, setBasicDa] = useState('52000');
  const [serviceYears, setServiceYears] = useState('6');
  const [serviceMonths, setServiceMonths] = useState('7');
  const [exitReason, setExitReason] = useState<GratuityExitReason>('resignation_retirement');
  const [isCovered, setIsCovered] = useState(true);

  // 4. Interest state
  const [principal, setPrincipal] = useState('250000');
  const [interestPreset, setInterestPreset] = useState<InterestPreset>('ni-sec80');
  const [customRate, setCustomRate] = useState('12');
  const [startDate, setStartDate] = useState('2025-12-18');
  const [endDate, setEndDate] = useState('2026-12-18');

  // 5. Maintenance Worksheet state
  const [maintTrack, setMaintTrack] = useState<MaintenanceTrack>('matrimonial-child');
  const [appIncome, setAppIncome] = useState('10000');
  const [housingRent, setHousingRent] = useState('12000');
  const [foodUtilities, setFoodUtilities] = useState('10000');
  const [medicalCare, setMedicalCare] = useState('3000');
  const [childEducation, setChildEducation] = useState('6000');
  const [respIncome, setRespIncome] = useState('85000');
  const [respOutflow, setRespOutflow] = useState('25000');

  const stampRes = calculateKarnatakaStampDuty({
    instrument,
    areaZone,
    considerationValue: Number(consideration) || 0,
    guidanceValue: Number(guidance) || 0
  });

  const consumerRes = calculateConsumerForumFee(Number(consumerPaid) || 0);

  const gratuityRes = calculateStatutoryGratuity({
    lastDrawnBasicPlusDa: Number(basicDa) || 0,
    years: Number(serviceYears) || 0,
    months: Number(serviceMonths) || 0,
    exitReason,
    isCoveredEstablishment: isCovered
  });

  const interestRes = calculateLegalInterest({
    principal: Number(principal) || 0,
    annualRatePercent: Number(customRate) || 0,
    startDateIso: startDate,
    endDateIso: endDate,
    preset: interestPreset
  });

  const maintRes = calculateMaintenanceWorksheet({
    track: maintTrack,
    applicantMonthlyIncome: Number(appIncome) || 0,
    housingRent: Number(housingRent) || 0,
    foodUtilities: Number(foodUtilities) || 0,
    medicalCare: Number(medicalCare) || 0,
    childEducationCare: maintTrack === 'senior-citizen' ? 0 : Number(childEducation) || 0,
    respondentMonthlyIncome: Number(respIncome) || 0,
    respondentMandatoryOutflow: Number(respOutflow) || 0
  });

  const tabs: Array<{ id: CalculatorTabId; icon: typeof Building2; kn: string; en: string }> = [
    { id: 'stamp', icon: Building2, kn: 'ಕರ್ನಾಟಕ ಸ್ಟ್ಯಾಂಪ್ ಡ್ಯೂಟಿ', en: 'KA Stamp Duty' },
    { id: 'consumer', icon: ShoppingBag, kn: 'ಗ್ರಾಹಕ ಆಯೋಗ ಶುಲ್ಕ', en: 'Consumer Fee' },
    { id: 'gratuity', icon: Briefcase, kn: 'ಗ್ರ್ಯಾಚುಟಿ ಲೆಕ್ಕ', en: 'Gratuity' },
    { id: 'interest', icon: Percent, kn: 'ಕಾನೂನು ಬಡ್ಡಿ', en: 'Legal Interest' },
    { id: 'maintenance', icon: HeartHandshake, kn: 'ಜೀವನಾಂಶ ವರ್ಕ್‌ಶೀಟ್', en: 'Maintenance Sheet' },
    {
      id: 'succession',
      kn: 'ಹಿಂದೂ ಆಸ್ತಿ ಹಂಚಿಕೆ',
      en: 'Hindu Succession',
      icon: Scale
    },
    {
      id: 'court-rera',
      kn: 'ಕೋರ್ಟ್ ಶುಲ್ಕ & RERA',
      en: 'KA Court Fee & RERA',
      icon: Landmark
    }
  ];

  return (
    <section className="space-y-6">
      {activeTab === null ? (
      <div className="surface-panel p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-medium text-gold-300">
            <Calculator className="w-4 h-4" />
            <span>{isKn ? 'ಪ್ರಾಯೋಗಿಕ ಕಾನೂನು ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು' : 'Practical Legal Calculators'}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs text-slateMuted">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              {isKn ? `ಪರಿಶೀಲಿತ ದಿನಾಂಕ: ${PHASE4A_VERIFIED_DATE}` : `Verified: ${PHASE4A_VERIFIED_DATE}`}
            </span>
          </div>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gold-300">
            {isKn ? 'ಪ್ರಾಯೋಗಿಕ ಕಾನೂನು ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು' : 'Practical Legal Calculators'}
          </h2>
          <p className="text-xs sm:text-sm text-ivory/80 mt-1 leading-relaxed">
            {isKn
              ? 'ಎಲ್ಲಾ ಲೆಕ್ಕಾಚಾರಗಳು ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ (100% ಆಫ್‌ಲೈನ್) ನಡೆಯುತ್ತವೆ — ಯಾವುದೇ ಹಣಕಾಸು ಅಥವಾ ವೈಯಕ್ತಿಕ ವಿವರ ಸರ್ವರ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ.'
              : 'All calculations run 100% locally in your browser—zero financial or personal figures ever leave your device.'}
          </p>
        </div>

        {/* Sub-Tabs */}
        <div className="hub-spoke-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 pt-1">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  rememberVisited(t.id);
                  setActiveTab(t.id);
                }}
                className={`hub-spoke-card min-h-[72px] flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold border transition ${
                  active
                    ? 'bg-gold-500 text-navy-950 border-gold-300'
                    : 'bg-navy-950/75 text-ivory/85 border-gold-500/20 hover:border-gold-400/50'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="min-w-0 text-left leading-[1.65]">{isKn ? t.kn : t.en}</span>
                {lastVisited === t.id && (
                  <span className="last-visited-pill">{isKn ? 'ಕೊನೆಯದು' : 'Last'}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      ) : (
        <button
          type="button"
          onClick={backToCalculators}
          className="hub-spoke-back tactile-press"
        >
          {isKn ? '← ಹಿಂದಕ್ಕೆ' : '← Back to Calculators'}
        </button>
      )}

      {/* 1. KARNATAKA STAMP DUTY */}
      {activeTab === 'succession' && <HinduSuccessionPanel lang={lang} />}

      {activeTab === 'court-rera' && <KaCourtFeeReraPanel lang={lang} />}

      {activeTab === 'stamp' && (
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 surface-panel p-5 space-y-4">
            <h3 className="text-base font-bold text-gold-300">
              {isKn ? 'ಆಸ್ತಿ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ' : 'Enter Property Details'}
            </h3>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-ivory/85 block">
                {isKn ? 'ದಾಖಲೆಯ ಪ್ರಕಾರ (Instrument Type)' : 'Instrument Type'}
              </label>
              <select
                value={instrument}
                onChange={(e) => setInstrument(e.target.value as KaInstrumentType)}
                className="surface-input"
              >
                <option value="sale-general">
                  {isKn
                    ? 'ಸಾಮಾನ್ಯ ಕ್ರಯಪತ್ರ / ಪ್ಲಾಟ್ / ಮರುಮಾರಾಟ (Art. 20 — 5%)'
                    : 'General Sale Deed / Plot / Resale (Art. 20 — 5%)'}
                </option>
                <option value="sale-first-flat">
                  {isKn
                    ? 'ಮೊದಲ ಬಾರಿಯ ವಸತಿ ಫ್ಲ್ಯಾಟ್ (Art. 20(1) Proviso — 2%/3%/5%)'
                    : 'First-Time Residential Flat (Art. 20(1) Proviso — 2%/3%/5%)'}
                </option>
                <option value="gift-family">
                  {isKn
                    ? 'ಕುಟುಂಬ ಸದಸ್ಯರಿಗೆ ದಾನಪತ್ರ (Art. 28(b) — ನಿಗದಿತ ಶುಲ್ಕ)'
                    : 'Gift Deed to Family Member (Art. 28(b) — Fixed Duty)'}
                </option>
                <option value="gift-non-family">
                  {isKn
                    ? 'ಕುಟುಂಬೇತರರಿಗೆ ದಾನಪತ್ರ (Art. 28(a) — 5%)'
                    : 'Gift Deed to Non-Family (Art. 28(a) — 5%)'}
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-ivory/85 block">
                {isKn ? 'ಆಸ್ತಿ ಪ್ರದೇಶ (Area / Jurisdiction)' : 'Property Area / Local Body'}
              </label>
              <select
                value={areaZone}
                onChange={(e) => setAreaZone(e.target.value as KaAreaZone)}
                className="surface-input"
              >
                <option value="urban-bbmp">
                  {isKn ? 'BBMP / BDA / ಮಹಾನಗರ ಪಾಲಿಕೆ (2% ಸರ್ಚಾರ್ಜ್)' : 'BBMP / BDA / City Corporation (2% Surcharge)'}
                </option>
                <option value="urban-municipal">
                  {isKn ? 'ನಗರಸಭೆ / ಪುರಸಭೆ / ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ (2% ಸರ್ಚಾರ್ಜ್)' : 'CMC / TMC / Town Panchayat (2% Surcharge)'}
                </option>
                <option value="rural-gp">
                  {isKn ? 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ / ಗ್ರಾಮೀಣ (3% ಸರ್ಚಾರ್ಜ್)' : 'Gram Panchayat / Rural Area (3% Surcharge)'}
                </option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-ivory/85 block">
                  {isKn ? 'ಮಾರಾಟ / ಒಪ್ಪಂದದ ಬೆಲೆ (₹)' : 'Sale Consideration (₹)'}
                </label>
                <input
                  type="number"
                  min={0}
                  value={consideration}
                  onChange={(e) => setConsideration(e.target.value)}
                  className="surface-input"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-ivory/85 block">
                  {isKn ? 'ಸರ್ಕಾರಿ ಮಾರ್ಗಸೂಚಿ ದರ (₹)' : 'Govt Guidance / SR Value (₹)'}
                </label>
                <input
                  type="number"
                  min={0}
                  value={guidance}
                  onChange={(e) => setGuidance(e.target.value)}
                  className="surface-input"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 surface-panel p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-gold-300">
                {isKn ? 'ಅಂದಾಜು ಶುಲ್ಕ ವಿವರ' : 'Estimated Duty & Registration Breakdown'}
              </h3>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 font-semibold">
                {isKn ? 'ಒಟ್ಟು:' : 'Total:'} {formatInr(stampRes.grandTotal)}
              </span>
            </div>

            <dl className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಲೆಕ್ಕಾಚಾರದ ಮೌಲ್ಯ (Max — Sec. 45A)' : 'Assessable Value (Max — Sec. 45A)'}</dt>
                <dd className="font-semibold text-ivory">{formatInr(stampRes.assessableValue)}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">
                  {isKn ? 'ಮೂಲ ಮುದ್ರಾಂಕ ಶುಲ್ಕ' : 'Base Stamp Duty'}
                  {stampRes.baseStampRatePercent !== null ? ` (${stampRes.baseStampRatePercent}%)` : ''}
                </dt>
                <dd className="font-semibold text-ivory">{formatInr(stampRes.baseStampDuty)}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಸೆಸ್ (ಶುಲ್ಕದ 10%)' : 'Cess (10% on Duty)'}</dt>
                <dd className="text-ivory">{formatInr(stampRes.cessAmount)}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">
                  {isKn
                    ? `ಸರ್ಚಾರ್ಜ್ (ಶುಲ್ಕದ ${stampRes.surchargeRateOnDutyPercent}%)`
                    : `Surcharge (${stampRes.surchargeRateOnDutyPercent}% on Duty)`}
                </dt>
                <dd className="text-ivory">{formatInr(stampRes.surchargeAmount)}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="font-semibold text-gold-300">
                  {isKn ? 'ಒಟ್ಟು ಮುದ್ರಾಂಕ ಶುಲ್ಕ' : 'Total Stamp Duty'}
                  {stampRes.effectiveStampPercent !== null ? ` (${stampRes.effectiveStampPercent}%)` : ''}
                </dt>
                <dd className="font-bold text-gold-300">{formatInr(stampRes.totalStampDuty)}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">
                  {isKn ? 'ನೋಂದಣಿ ಶುಲ್ಕ' : 'Registration Fee'}
                  {stampRes.registrationFeeRatePercent !== null
                    ? ` (${stampRes.registrationFeeRatePercent}%)`
                    : isKn
                      ? ' (ಅಂದಾಜು ನಿಗದಿತ)'
                      : ' (Est. Fixed)'}
                </dt>
                <dd className="font-semibold text-ivory">{formatInr(stampRes.registrationFee)}</dd>
              </div>
            </dl>

            <div className="rounded-xl bg-navy-950/70 border border-gold-500/20 p-3 text-xs text-ivory/80 space-y-2">
              <p>{isKn ? stampRes.noteKn : stampRes.noteEn}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slateMuted">
                <span>{stampRes.lawRef}</span>
                <a
                  href={stampRes.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold-300 hover:underline font-semibold"
                >
                  <span>Kaveri 2.0</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. CONSUMER COMMISSION FEE */}
      {activeTab === 'consumer' && (
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 surface-panel p-5 space-y-4">
            <h3 className="text-base font-bold text-gold-300">
              {isKn ? 'ವಸ್ತು / ಸೇವೆಗೆ ಪಾವತಿಸಿದ ಮೊತ್ತ' : 'Consideration Actually Paid'}
            </h3>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-ivory/85 block">
                {isKn ? 'ಪಾವತಿಸಿದ ಬೆಲೆ (₹ — ಪರಿಹಾರದ ಮೊತ್ತವಲ್ಲ)' : 'Amount Actually Paid (₹ — Not Damages Claimed)'}
              </label>
              <input
                type="number"
                min={0}
                value={consumerPaid}
                onChange={(e) => setConsumerPaid(e.target.value)}
                className="surface-input"
              />
            </div>

            <div className="rounded-xl bg-navy-950/60 border border-gold-500/15 p-3 text-xs text-slateMuted space-y-1">
              <p className="font-semibold text-ivory">{isKn ? '2021ರ ಹಣಕಾಸು ವ್ಯಾಪ್ತಿ ಮಿತಿಗಳು:' : '2021 Pecuniary Limits:'}</p>
              <p>• ≤ ₹50 {isKn ? 'ಲಕ್ಷ → ಜಿಲ್ಲಾ ಆಯೋಗ (₹5 ಲಕ್ಷದವರೆಗೆ ಶುಲ್ಕ ₹0)' : 'Lakh → District Commission (Free up to ₹5L)'}</p>
              <p>• ₹50 {isKn ? 'ಲಕ್ಷ – ₹2 ಕೋಟಿ → ರಾಜ್ಯ ಆಯೋಗ' : 'Lakh – ₹2 Crore → State Commission'}</p>
              <p>• &gt; ₹2 {isKn ? 'ಕೋಟಿ → ರಾಷ್ಟ್ರೀಯ ಆಯೋಗ (NCDRC)' : 'Crore → National Commission (NCDRC)'}</p>
            </div>
          </div>

          <div className="lg:col-span-7 surface-panel p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-gold-300">
                {isKn ? consumerRes.forumNameKn : consumerRes.forumNameEn}
              </h3>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 font-bold">
                {isKn ? 'ದೂರು ಶುಲ್ಕ:' : 'Filing Fee:'}{' '}
                {consumerRes.filingFee === 0 ? (isKn ? '₹0 (ಉಚಿತ)' : '₹0 (Free)') : formatInr(consumerRes.filingFee)}
              </span>
            </div>

            <dl className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಕಾಲಮಿತಿ (Limitation — Sec. 69)' : 'Limitation Period (Sec. 69)'}</dt>
                <dd className="font-semibold text-ivory">{isKn ? '2 ವರ್ಷಗಳು' : '2 Years from Cause of Action'}</dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಮೇಲ್ಮನವಿ ವೇದಿಕೆ' : 'Appeal Forum'}</dt>
                <dd className="text-right font-medium text-ivory">
                  {isKn ? consumerRes.appealForumKn : consumerRes.appealForumEn}
                </dd>
              </div>
            </dl>

            <div className="rounded-xl bg-navy-950/70 border border-gold-500/20 p-3 text-xs text-ivory/80 space-y-2">
              <p>{isKn ? consumerRes.noteKn : consumerRes.noteEn}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slateMuted">
                <span>{consumerRes.lawRef}</span>
                <a
                  href={consumerRes.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold-300 hover:underline font-semibold"
                >
                  <span>e-Jagriti Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. GRATUITY CALCULATOR */}
      {activeTab === 'gratuity' && (
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 surface-panel p-5 space-y-4">
            <h3 className="text-base font-bold text-gold-300">
              {isKn ? 'ವೇತನ ಮತ್ತು ಸೇವಾ ಅವಧಿ' : 'Salary & Service Period'}
            </h3>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-ivory/85 block">
                {isKn ? 'ಕೊನೆಯ ಮಾಸಿಕ ಮೂಲ ವೇತನ + DA (₹)' : 'Last Drawn Monthly Basic + DA (₹)'}
              </label>
              <input
                type="number"
                min={0}
                value={basicDa}
                onChange={(e) => setBasicDa(e.target.value)}
                className="surface-input"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-ivory/85 block">
                  {isKn ? 'ಪೂರ್ಣಗೊಂಡ ವರ್ಷಗಳು' : 'Completed Years'}
                </label>
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={serviceYears}
                  onChange={(e) => setServiceYears(e.target.value)}
                  className="surface-input"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-ivory/85 block">
                  {isKn ? 'ಹೆಚ್ಚುವರಿ ತಿಂಗಳುಗಳು (0–11)' : 'Extra Months (0–11)'}
                </label>
                <input
                  type="number"
                  min={0}
                  max={11}
                  value={serviceMonths}
                  onChange={(e) => setServiceMonths(e.target.value)}
                  className="surface-input"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-ivory/85 block">
                  {isKn ? 'ನಿರ್ಗಮನದ ಕಾರಣ' : 'Exit Reason'}
                </label>
                <select
                  value={exitReason}
                  onChange={(e) => setExitReason(e.target.value as GratuityExitReason)}
                  className="surface-input"
                >
                  <option value="resignation_retirement">
                    {isKn ? 'ರಾಜೀನಾಮೆ / ನಿವೃತ್ತಿ' : 'Resignation / Retirement'}
                  </option>
                  <option value="death_disablement">
                    {isKn ? 'ಮರಣ / ಅಂಗವೈಕಲ್ಯ (5 ವರ್ಷ ವಿನಾಯಿತಿ)' : 'Death / Disablement (5-Yr Waived)'}
                  </option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-ivory/85 block">
                  {isKn ? 'ಸಂಸ್ಥೆಯ ವ್ಯಾಪ್ತಿ' : 'Establishment Coverage'}
                </label>
                <select
                  value={isCovered ? 'covered' : 'uncovered'}
                  onChange={(e) => setIsCovered(e.target.value === 'covered')}
                  className="surface-input"
                >
                  <option value="covered">{isKn ? '10+ ಸಿಬ್ಬಂದಿ (ಕಾಯ್ದೆ ವ್ಯಾಪ್ತಿ — 15/26)' : '10+ Employees (Act Covered — 15/26)'}</option>
                  <option value="uncovered">{isKn ? '10 ಕ್ಕಿಂತ ಕಡಿಮೆ (15/30 ಮಾದರಿ)' : 'Under 10 Employees (15/30 Formula)'}</option>
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 surface-panel p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-gold-300">
                {isKn ? 'ಗ್ರ್ಯಾಚುಟಿ ಫಲಿತಾಂಶ' : 'Statutory Gratuity Estimate'}
              </h3>
              <span
                className={`text-xs px-3 py-1 rounded-full border font-bold ${
                  gratuityRes.eligible
                    ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                    : 'bg-amber-500/15 border-amber-400/35 text-amber-200'
                }`}
              >
                {gratuityRes.eligible
                  ? formatInr(gratuityRes.payableStatutoryGratuity)
                  : isKn
                    ? 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ'
                    : 'Check Eligibility'}
              </span>
            </div>

            <dl className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಬಳಸಿದ ಸೂತ್ರ' : 'Formula Applied'}</dt>
                <dd className="font-mono text-xs text-gold-200">{gratuityRes.formulaLabel}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಲೆಕ್ಕಕ್ಕೆ ಪರಿಗಣಿಸಿದ ವರ್ಷಗಳು' : 'Counted Service Years'}</dt>
                <dd className="font-semibold text-ivory">{gratuityRes.effectiveYears}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಸೂತ್ರದ ಒಟ್ಟು ಮೊತ್ತ (ಮಿತಿ ರಹಿತ)' : 'Uncapped Formula Amount'}</dt>
                <dd className="font-semibold text-ivory">{formatInr(gratuityRes.rawGratuity)}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಶಾಸನಬದ್ಧ ಗರಿಷ್ಠ ಮಿತಿ (Sec. 4(3))' : 'Statutory Cap (Sec. 4(3))'}</dt>
                <dd className="font-semibold text-gold-300">{formatInr(gratuityRes.statutoryCap)}</dd>
              </div>
            </dl>

            <div className="rounded-xl bg-navy-950/70 border border-gold-500/20 p-3 text-xs text-ivory/85 space-y-2">
              <p>{isKn ? gratuityRes.statusKn : gratuityRes.statusEn}</p>
              {gratuityRes.exceedsStatutoryCap && (
                <p className="text-amber-300">
                  {isKn
                    ? 'ಸೂಚನೆ: ನಿಮ್ಮ ಲೆಕ್ಕಾಚಾರವು ₹20 ಲಕ್ಷದ ಶಾಸನಬದ್ಧ ಮಿತಿಯನ್ನು ದಾಟಿದೆ; ಉದ್ಯೋಗ ಒಪ್ಪಂದ ಉತ್ತಮ ನಿಯಮ ಹೊಂದಿದ್ದರೆ Sec. 4(5) ಅಡಿ ಹೆಚ್ಚಿನ ಮೊತ್ತ ಪಡೆಯಬಹುದು.'
                    : 'Note: Formula exceeds the ₹20 lakh statutory cap under Sec. 4(3); higher gratuity remains payable if your employment contract grants better terms under Sec. 4(5).'}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slateMuted">
                <span>{gratuityRes.lawRef}</span>
                <a
                  href={gratuityRes.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold-300 hover:underline font-semibold"
                >
                  <span>Ministry of Labour</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. LEGAL INTEREST CALCULATOR */}
      {activeTab === 'interest' && (
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 surface-panel p-5 space-y-4">
            <h3 className="text-base font-bold text-gold-300">
              {isKn ? 'ಅಸಲು, ಬಡ್ಡಿ ವಿಧಾನ ಮತ್ತು ಅವಧಿ' : 'Principal, Statutory Rate & Period'}
            </h3>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-ivory/85 block">
                {isKn ? 'ಬಡ್ಡಿ ನಿಯಮ (Preset)' : 'Statutory / Contractual Preset'}
              </label>
              <select
                value={interestPreset}
                onChange={(e) => setInterestPreset(e.target.value as InterestPreset)}
                className="surface-input"
              >
                <option value="ni-sec80">
                  {isKn ? 'NI Act Sec. 80 — 18% ವಾರ್ಷಿಕ (ಚೆಕ್ / ಪ್ರಾಮಿಸರಿ ನೋಟ್)' : 'NI Act Sec. 80 — 18% p.a. (Cheque / Promissory Note)'}
                </option>
                <option value="cpc-sec34">
                  {isKn ? 'CPC Sec. 34 — 6% ವಾರ್ಷಿಕ (ಸಿವಿಲ್ ಡಿಕ್ರಿ ಭವಿಷ್ಯದ ಬಡ್ಡಿ)' : 'CPC Sec. 34 — 6% p.a. (Non-Commercial Decree Cap)'}
                </option>
                <option value="custom-simple">
                  {isKn ? 'ಕಸ್ಟಮ್ ಒಪ್ಪಂದ ದರ (ಸರಳ ಬಡ್ಡಿ)' : 'Custom Contractual Rate (Simple Interest)'}
                </option>
                <option value="custom-compound">
                  {isKn ? 'ಕಸ್ಟಮ್ ಒಪ್ಪಂದ ದರ (ವಾರ್ಷಿಕ ಚಕ್ರಬಡ್ಡಿ)' : 'Custom Contractual Rate (Annual Compounding)'}
                </option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-ivory/85 block">
                  {isKn ? 'ಅಸಲು ಮೊತ್ತ (Principal ₹)' : 'Principal Amount (₹)'}
                </label>
                <input
                  type="number"
                  min={0}
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  className="surface-input"
                />
              </div>

              {(interestPreset === 'custom-simple' || interestPreset === 'custom-compound') && (
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-ivory/85 block">
                    {isKn ? 'ವಾರ್ಷಿಕ ಬಡ್ಡಿ ದರ (%)' : 'Annual Rate (%)'}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="0.25"
                    value={customRate}
                    onChange={(e) => setCustomRate(e.target.value)}
                    className="surface-input"
                  />
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-ivory/85 block">
                  {isKn ? 'ಆರಂಭದ ದಿನಾಂಕ' : 'Start Date'}
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="surface-input"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-ivory/85 block">
                  {isKn ? 'ಅಂತಿಮ ದಿನಾಂಕ' : 'End Date'}
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="surface-input"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 surface-panel p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-gold-300">
                {isKn ? 'ಬಡ್ಡಿ ಲೆಕ್ಕಾಚಾರದ ಸಾರಾಂಶ' : 'Interest Breakdown'}
              </h3>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 font-bold">
                {isKn ? 'ಒಟ್ಟು ಪಾವತಿ:' : 'Total Due:'} {formatInr(interestRes.totalPayable)}
              </span>
            </div>

            <dl className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಅನ್ವಯಿಸಿದ ಬಡ್ಡಿ ದರ' : 'Applied Annual Rate'}</dt>
                <dd className="font-semibold text-gold-300">{interestRes.appliedRatePercent}% p.a.</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಒಟ್ಟು ದಿನಗಳು' : 'Exact Day Count'}</dt>
                <dd className="font-semibold text-ivory">
                  {interestRes.totalDays} {isKn ? 'ದಿನಗಳು' : 'days'} ({interestRes.yearsApprox} {isKn ? 'ವರ್ಷ' : 'yrs'})
                </dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ದಿನದ ಸರಳ ಬಡ್ಡಿ' : 'Per-Day Simple Interest'}</dt>
                <dd className="text-ivory">₹{interestRes.dailyInterest}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="font-semibold text-gold-300">{isKn ? 'ಒಟ್ಟು ಬಡ್ಡಿ ಮೊತ್ತ' : 'Total Interest Accrued'}</dt>
                <dd className="font-bold text-gold-300">{formatInr(interestRes.interestAmount)}</dd>
              </div>
            </dl>

            <div className="rounded-xl bg-navy-950/70 border border-gold-500/20 p-3 text-xs text-ivory/80 space-y-2">
              <p>{isKn ? interestRes.noteKn : interestRes.noteEn}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slateMuted">
                <span>{interestRes.lawRef}</span>
                <a
                  href={interestRes.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold-300 hover:underline font-semibold"
                >
                  <span>{interestPreset === 'cpc-sec34' ? 'CPC, 1908 (Official)' : interestPreset === 'ni-sec80' ? 'India Code (NI Act)' : 'India Code (Contract Act)'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. MAINTENANCE WORKSHEET (RAJNESH v. NEHA & MWPSC) */}
      {activeTab === 'maintenance' && (
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 surface-panel p-5 space-y-4">
            <h3 className="text-base font-bold text-gold-300">
              {isKn ? 'ಮಾಸಿಕ ಆದಾಯ & ಅಗತ್ಯ ವೆಚ್ಚದ ವರ್ಕ್‌ಶೀಟ್' : 'Monthly Income & Essential Needs Worksheet'}
            </h3>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMaintTrack('matrimonial-child')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  maintTrack === 'matrimonial-child'
                    ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                    : 'bg-navy-950/70 border-gold-500/15 text-slateMuted'
                }`}
              >
                {isKn ? 'ಪತ್ನಿ / ಮಕ್ಕಳ ಜೀವನಾಂಶ (BNSS 144 / HMA)' : 'Spouse / Child (BNSS 144 / HMA)'}
              </button>
              <button
                type="button"
                onClick={() => setMaintTrack('senior-citizen')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  maintTrack === 'senior-citizen'
                    ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                    : 'bg-navy-950/70 border-gold-500/15 text-slateMuted'
                }`}
              >
                {isKn ? 'ಹಿರಿಯ ನಾಗರಿಕರು / ಪೋಷಕರು (MWPSC 2007)' : 'Senior Citizens / Parents (MWPSC 2007)'}
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-ivory/85 block">{isKn ? 'ಅರ್ಜಿದಾರರ ಮಾಸಿಕ ಆದಾಯ (₹)' : 'Applicant Monthly Income (₹)'}</label>
                <input type="number" min={0} value={appIncome} onChange={(e) => setAppIncome(e.target.value)} className="surface-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-ivory/85 block">{isKn ? 'ವಸತಿ / ಬಾಡಿಗೆ ವೆಚ್ಚ (₹)' : 'Housing / Rent (₹)'}</label>
                <input type="number" min={0} value={housingRent} onChange={(e) => setHousingRent(e.target.value)} className="surface-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-ivory/85 block">{isKn ? 'ಆಹಾರ & ಬಿಲ್‌ಗಳು (₹)' : 'Food & Utilities (₹)'}</label>
                <input type="number" min={0} value={foodUtilities} onChange={(e) => setFoodUtilities(e.target.value)} className="surface-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-ivory/85 block">{isKn ? 'ವೈದ್ಯಕೀಯ ವೆಚ್ಚ (₹)' : 'Medical Care (₹)'}</label>
                <input type="number" min={0} value={medicalCare} onChange={(e) => setMedicalCare(e.target.value)} className="surface-input" />
              </div>
              {maintTrack === 'matrimonial-child' && (
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs text-ivory/85 block">{isKn ? 'ಮಕ್ಕಳ ಶಿಕ್ಷಣ & ಪಾಲನೆ (₹)' : 'Child Education & Care (₹)'}</label>
                  <input type="number" min={0} value={childEducation} onChange={(e) => setChildEducation(e.target.value)} className="surface-input" />
                </div>
              )}
              <div className="space-y-1">
                <label className="text-xs text-ivory/85 block">{isKn ? 'ಪ್ರತಿವಾದಿಯ ಅಂದಾಜು ನಿವ್ವಳ ಆದಾಯ (₹)' : 'Respondent Est. Net Income (₹)'}</label>
                <input type="number" min={0} value={respIncome} onChange={(e) => setRespIncome(e.target.value)} className="surface-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-ivory/85 block">{isKn ? 'ಪ್ರತಿವಾದಿಯ ಕಡ್ಡಾಯ ಬಾಧ್ಯತೆ/EMI (₹)' : 'Respondent Mandatory EMIs/Outflow (₹)'}</label>
                <input type="number" min={0} value={respOutflow} onChange={(e) => setRespOutflow(e.target.value)} className="surface-input" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 surface-panel p-5 space-y-4">
            <h3 className="text-base font-bold text-gold-300">
              {isKn ? 'ನ್ಯಾಯಾಲಯ ಸಿದ್ಧತಾ ಸಾರಾಂಶ (Rajnesh v. Neha)' : 'Court Preparation Summary (Rajnesh v. Neha)'}
            </h3>

            <dl className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಒಟ್ಟು ಮಾಸಿಕ ಅಗತ್ಯ ವೆಚ್ಚ' : 'Total Essential Monthly Needs'}</dt>
                <dd className="font-semibold text-ivory">{formatInr(maintRes.totalEssentialExpenses)}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="font-semibold text-gold-300">{isKn ? 'ಅರ್ಜಿದಾರರ ಮಾಸಿಕ ಕೊರತೆ (Net Deficit)' : 'Applicant Documented Monthly Deficit'}</dt>
                <dd className="font-bold text-gold-300">{formatInr(maintRes.applicantNetDeficit)}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                <dt className="text-slateMuted">{isKn ? 'ಪ್ರತಿವಾದಿಯ ನಿವ್ವಳ ಉಳಿತಾಯ ಸಾಮರ್ಥ್ಯ' : 'Respondent Estimated Disposable Surplus'}</dt>
                <dd className="font-semibold text-emerald-300">{formatInr(maintRes.respondentDisposableSurplus)}</dd>
              </div>
              {maintTrack === 'senior-citizen' && (
                <div className="flex justify-between py-1.5 border-b border-gold-500/15">
                  <dt className="text-slateMuted">{isKn ? 'MWPSC ಟ್ರಿಬ್ಯುನಲ್ ಶಾಸನಬದ್ಧ ಮಿತಿ' : 'MWPSC Tribunal Statutory Cap'}</dt>
                  <dd className="font-semibold text-amber-300">{formatInr(maintRes.mwpscStatutoryCap)} / {isKn ? 'ತಿಂಗಳು' : 'month'}</dd>
                </div>
              )}
            </dl>

            <div className="rounded-xl bg-navy-950/75 border border-gold-500/20 p-3.5 text-xs space-y-2">
              <div className="flex items-start gap-2 text-ivory/90">
                <Info className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-gold-300 block mb-0.5">
                    {isKn ? 'ಸೂಕ್ತ ವೇದಿಕೆ:' : 'Applicable Forum:'}
                  </strong>
                  <span>{isKn ? maintRes.recommendedForumKn : maintRes.recommendedForumEn}</span>
                </div>
              </div>
              <p className="text-ivory/80 leading-relaxed">{isKn ? maintRes.guidanceKn : maintRes.guidanceEn}</p>
              <p className="text-[11px] text-slateMuted">
                {isKn
                  ? 'ಕಡ್ಡಾಯ ದಾಖಲೆಗಳು (Rajnesh v. Neha): 3 ವರ್ಷದ ITR, 3 ವರ್ಷದ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, ವೇತನ ಚೀಟಿ, ಬಾಡಿಗೆ/ಶಾಲೆ/ಆಸ್ಪತ್ರೆ ರಶೀದಿಗಳು.'
                  : 'Key Supporting Records (Rajnesh v. Neha): 3 years ITR, 3 years bank statements, salary slips, rent/school/medical bills.'}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slateMuted">
                <span>{maintRes.lawRef}</span>
                <a
                  href={maintRes.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold-300 hover:underline font-semibold"
                >
                  <span>India Code (BNSS)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}