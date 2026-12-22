import type { Lang } from '../i18n/config';
import type { MoneyRecoveryInput, PauthiKhataInput, WizardId } from './types';

interface Week2WizardFormsProps {
  lang: Lang;
  activeWizard: WizardId;
  moneyRecovery: MoneyRecoveryInput;
  setMoneyRecovery: (next: MoneyRecoveryInput) => void;
  pauthiKhata: PauthiKhataInput;
  setPauthiKhata: (next: PauthiKhataInput) => void;
}

const INPUT_CLS =
  'w-full rounded-xl bg-navy-950/85 border border-gold-500/25 px-3 py-2 text-xs text-ivory placeholder:text-slateMuted/70 focus:outline-none focus:border-gold-400';

export function Week2WizardForms({
  lang,
  activeWizard,
  moneyRecovery,
  setMoneyRecovery,
  pauthiKhata,
  setPauthiKhata
}: Week2WizardFormsProps) {
  const isKn = lang === 'kn';

  if (activeWizard === 'money-recovery') {
    return (
      <div className="space-y-3 text-xs">
        <div className="grid sm:grid-cols-2 gap-3">
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ನಿಮ್ಮ ಹೆಸರು (ಸಾಲ ನೀಡಿದವರು)' : 'Your Name (Creditor)'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={moneyRecovery.senderName}
              onChange={(e) => setMoneyRecovery({ ...moneyRecovery, senderName: e.target.value })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' : 'Your Mobile'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={moneyRecovery.senderPhone}
              onChange={(e) => setMoneyRecovery({ ...moneyRecovery, senderPhone: e.target.value })}
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-gold-300 font-semibold">{isKn ? 'ನಿಮ್ಮ ಪೂರ್ಣ ವಿಳಾಸ' : 'Your Full Address'}</span>
          <input
            type="text"
            className={INPUT_CLS}
            value={moneyRecovery.senderAddress}
            onChange={(e) => setMoneyRecovery({ ...moneyRecovery, senderAddress: e.target.value })}
          />
        </label>

        <div className="grid sm:grid-cols-2 gap-3">
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಬಾಕಿದಾರರ ಹೆಸರು (Debtor)' : 'Debtor Full Name'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={moneyRecovery.debtorName}
              onChange={(e) => setMoneyRecovery({ ...moneyRecovery, debtorName: e.target.value })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ನಗರ / ಸ್ಥಳ' : 'City / Place'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={moneyRecovery.city}
              onChange={(e) => setMoneyRecovery({ ...moneyRecovery, city: e.target.value })}
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-gold-300 font-semibold">{isKn ? 'ಬಾಕಿದಾರರ ಪೂರ್ಣ ವಿಳಾಸ (RPAD ಗಾಗಿ)' : 'Debtor Full Address (for RPAD)'}</span>
          <input
            type="text"
            className={INPUT_CLS}
            value={moneyRecovery.debtorAddress}
            onChange={(e) => setMoneyRecovery({ ...moneyRecovery, debtorAddress: e.target.value })}
          />
        </label>

        <div className="grid sm:grid-cols-3 gap-3">
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ವಹಿವಾಟು ದಿನಾಂಕ' : 'Transaction Date'}</span>
            <input
              type="date"
              className={INPUT_CLS}
              value={moneyRecovery.transactionDate}
              onChange={(e) => setMoneyRecovery({ ...moneyRecovery, transactionDate: e.target.value })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಬಾಕಿ ಮೊತ್ತ (₹)' : 'Principal Due (₹)'}</span>
            <input
              type="number"
              min={0}
              className={INPUT_CLS}
              value={moneyRecovery.principalInr}
              onChange={(e) => setMoneyRecovery({ ...moneyRecovery, principalInr: Number(e.target.value) || 0 })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಗಡುವು (ದಿನಗಳು)' : 'Notice Days'}</span>
            <input
              type="number"
              min={7}
              max={30}
              className={INPUT_CLS}
              value={moneyRecovery.dueDays}
              onChange={(e) => setMoneyRecovery({ ...moneyRecovery, dueDays: Number(e.target.value) || 15 })}
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-gold-300 font-semibold">{isKn ? 'ವಾರ್ಷಿಕ ಬಡ್ಡಿ % (ಇಲ್ಲದಿದ್ದರೆ 0)' : 'Interest % p.a. (0 if none)'}</span>
          <input
            type="number"
            min={0}
            max={24}
            className={INPUT_CLS}
            value={moneyRecovery.interestPercent}
            onChange={(e) => setMoneyRecovery({ ...moneyRecovery, interestPercent: Number(e.target.value) || 0 })}
          />
        </label>

        <label className="block space-y-1">
          <span className="text-gold-300 font-semibold">
            {isKn ? 'ವಹಿವಾಟಿನ ಸಾಕ್ಷ್ಯ (UPI UTR / ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ / ಪ್ರಾಮಿಸರಿ ನೋಟ್)' : 'Transaction Proof (UPI UTR / Bank Transfer / Promissory Note)'}
          </span>
          <textarea
            rows={2}
            className={INPUT_CLS}
            value={moneyRecovery.transactionProof}
            onChange={(e) => setMoneyRecovery({ ...moneyRecovery, transactionProof: e.target.value })}
          />
        </label>
      </div>
    );
  }

  if (activeWizard === 'pauthi-khata') {
    return (
      <div className="space-y-3 text-xs">
        <label className="block space-y-1">
          <span className="text-gold-300 font-semibold">{isKn ? 'ಆಸ್ತಿಯ ಪ್ರಾಧಿಕಾರ ಆಯ್ಕೆ ಮಾಡಿ' : 'Select Karnataka Property Authority'}</span>
          <select
            className={INPUT_CLS}
            value={pauthiKhata.authorityType}
            onChange={(e) =>
              setPauthiKhata({
                ...pauthiKhata,
                authorityType: e.target.value as PauthiKhataInput['authorityType']
              })
            }
          >
            <option value="BHOOMI_RTC">{isKn ? 'ಕೃಷಿ ಭೂಮಿ — ಭೂಮಿ ಪಹಣಿ / RTC (ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿ)' : 'Agricultural Land — Bhoomi RTC (Tahsildar)'}</option>
            <option value="BBMP_EAASTHI">{isKn ? 'ಬೆಂಗಳೂರು ನಗರ — BBMP / GBA ಇ-ಆಸ್ತಿ (ARO)' : 'Bengaluru — BBMP / GBA e-Aasthi (ARO)'}</option>
            <option value="ULB_EAASTHI">{isKn ? 'ನಗರಸಭೆ / ಪುರಸಭೆ — ULB ಇ-ಆಸ್ತಿ (Form 2/3)' : 'Municipal ULB — e-Aasthi (Form 2/3)'}</option>
            <option value="GP_ESWATHU">{isKn ? 'ಗ್ರಾಮ ಪಂಚಾಯತಿ — ಇ-ಸ್ವತ್ತು (Form 9 & 11B / PDO)' : 'Gram Panchayat — e-Swathu (Form 9 & 11B)'}</option>
          </select>
        </label>

        <div className="grid sm:grid-cols-2 gap-3">
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಅರ್ಜಿದಾರರ ಹೆಸರು' : 'Applicant Name'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={pauthiKhata.applicantName}
              onChange={(e) => setPauthiKhata({ ...pauthiKhata, applicantName: e.target.value })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಮೃತ ಖಾತೆದಾರರೊಂದಿಗಿನ ಸಂಬಂಧ' : 'Relation to Deceased'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={pauthiKhata.applicantRelation}
              onChange={(e) => setPauthiKhata({ ...pauthiKhata, applicantRelation: e.target.value })}
            />
          </label>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಮೃತ ಖಾತೆದಾರರ ಹೆಸರು' : 'Deceased Khata-Holder Name'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={pauthiKhata.deceasedOwnerName}
              onChange={(e) => setPauthiKhata({ ...pauthiKhata, deceasedOwnerName: e.target.value })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಮರಣ ದಿನಾಂಕ' : 'Date of Death'}</span>
            <input
              type="date"
              className={INPUT_CLS}
              value={pauthiKhata.dateOfDeath}
              onChange={(e) => setPauthiKhata({ ...pauthiKhata, dateOfDeath: e.target.value })}
            />
          </label>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ ಸಂಖ್ಯೆ' : 'Death Certificate Number'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={pauthiKhata.deathCertNumber}
              onChange={(e) => setPauthiKhata({ ...pauthiKhata, deathCertNumber: e.target.value })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಜಿಲ್ಲೆ' : 'District'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={pauthiKhata.district}
              onChange={(e) => setPauthiKhata({ ...pauthiKhata, district: e.target.value })}
            />
          </label>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ತಾಲ್ಲೂಕು / ವಾರ್ಡ್' : 'Taluk / Ward'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={pauthiKhata.talukOrWard}
              onChange={(e) => setPauthiKhata({ ...pauthiKhata, talukOrWard: e.target.value })}
            />
          </label>
          <label className="space-y-1">
            <span className="text-gold-300 font-semibold">{isKn ? 'ಗ್ರಾಮ / ಬಡಾವಣೆ' : 'Village / Locality'}</span>
            <input
              type="text"
              className={INPUT_CLS}
              value={pauthiKhata.villageOrArea}
              onChange={(e) => setPauthiKhata({ ...pauthiKhata, villageOrArea: e.target.value })}
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-gold-300 font-semibold">
            {isKn ? 'ಆಸ್ತಿ ಗುರುತು ಸಂಖ್ಯೆ (ಸರ್ವೇ ನಂ. / EPID / ಖಾತಾ ನಂ. / ಇ-ಸ್ವತ್ತು ನಂ.)' : 'Property ID (Survey No. / EPID / Khata No. / e-Swathu ID)'}
          </span>
          <input
            type="text"
            className={INPUT_CLS}
            value={pauthiKhata.propertyIdDetails}
            onChange={(e) => setPauthiKhata({ ...pauthiKhata, propertyIdDetails: e.target.value })}
          />
        </label>

        <label className="block space-y-1">
          <span className="text-gold-300 font-semibold">{isKn ? 'ಎಲ್ಲಾ ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರ ಹೆಸರು ಮತ್ತು ಸಂಬಂಧ' : 'All Legal Heirs (Names & Relationships)'}</span>
          <textarea
            rows={2}
            className={INPUT_CLS}
            value={pauthiKhata.legalHeirsList}
            onChange={(e) => setPauthiKhata({ ...pauthiKhata, legalHeirsList: e.target.value })}
          />
        </label>

        <label className="inline-flex items-center gap-2 text-ivory/90 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={pauthiKhata.hasFamilyTree}
            onChange={(e) => setPauthiKhata({ ...pauthiKhata, hasFamilyTree: e.target.checked })}
          />
          {isKn ? 'ನಾಡಕಚೇರಿ ಅಧಿಕೃತ ವಂಶವೃಕ್ಷ (Family Tree) ಸಿದ್ಧವಿದೆ' : 'Official Nadakacheri Family Tree (Vamshavruksha) is ready'}
        </label>
      </div>
    );
  }

  return null;
}