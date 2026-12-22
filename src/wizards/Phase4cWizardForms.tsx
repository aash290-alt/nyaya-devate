import type { Lang } from '../i18n/config';
import type {
  Cheque138Input,
  Rental11mInput,
  RtiSecondAppealInput,
  SeniorCitizenInput,
  SimpleWillInput,
  SpecialPoaInput,
  WizardId
} from './types';

interface Phase4cFormsProps {
  lang: Lang;
  activeWizard: WizardId;
  rental: Rental11mInput;
  setRental: (v: Rental11mInput) => void;
  cheque: Cheque138Input;
  setCheque: (v: Cheque138Input) => void;
  rti2: RtiSecondAppealInput;
  setRti2: (v: RtiSecondAppealInput) => void;
  senior: SeniorCitizenInput;
  setSenior: (v: SeniorCitizenInput) => void;
  willDoc: SimpleWillInput;
  setWillDoc: (v: SimpleWillInput) => void;
  poa: SpecialPoaInput;
  setPoa: (v: SpecialPoaInput) => void;
}

export function Phase4cWizardForms({
  lang,
  activeWizard,
  rental,
  setRental,
  cheque,
  setCheque,
  rti2,
  setRti2,
  senior,
  setSenior,
  willDoc,
  setWillDoc,
  poa,
  setPoa
}: Phase4cFormsProps) {
  const isKn = lang === 'kn';

  if (activeWizard === 'rental-11m') {
    return (
      <>
        <input
          type="text"
          value={rental.landlordName}
          onChange={(e) => setRental({ ...rental, landlordName: e.target.value })}
          placeholder={isKn ? 'ಮನೆ ಮಾಲೀಕರ ಪೂರ್ಣ ಹೆಸರು' : 'Landlord Full Name'}
          className="surface-input"
        />
        <input
          type="text"
          value={rental.landlordAddress}
          onChange={(e) => setRental({ ...rental, landlordAddress: e.target.value })}
          placeholder={isKn ? 'ಮಾಲೀಕರ ವಿಳಾಸ' : 'Landlord Address'}
          className="surface-input"
        />
        <input
          type="text"
          value={rental.tenantName}
          onChange={(e) => setRental({ ...rental, tenantName: e.target.value })}
          placeholder={isKn ? 'ಬಾಡಿಗೆದಾರರ ಪೂರ್ಣ ಹೆಸರು' : 'Tenant Full Name'}
          className="surface-input"
        />
        <input
          type="text"
          value={rental.tenantAddress}
          onChange={(e) => setRental({ ...rental, tenantAddress: e.target.value })}
          placeholder={isKn ? 'ಬಾಡಿಗೆದಾರರ ಶಾಶ್ವತ ವಿಳಾಸ' : 'Tenant Permanent Address'}
          className="surface-input"
        />
        <textarea
          rows={2}
          value={rental.propertyAddress}
          onChange={(e) => setRental({ ...rental, propertyAddress: e.target.value })}
          placeholder={isKn ? 'ಬಾಡಿಗೆ ಮನೆಯ ಪೂರ್ಣ ವಿಳಾಸ (ಮನೆ ಸಂಖ್ಯೆ, ಮಹಡಿ, ಏರಿಯಾ)' : 'Rented Premises Full Address'}
          className="surface-input"
        />
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="text"
            value={rental.city}
            onChange={(e) => setRental({ ...rental, city: e.target.value })}
            placeholder={isKn ? 'ನಗರ' : 'City'}
            className="surface-input"
          />
          <input
            type="date"
            value={rental.startDate}
            onChange={(e) => setRental({ ...rental, startDate: e.target.value })}
            className="surface-input"
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'ಬಾಡಿಗೆ (₹)' : 'Rent (₹)'}</span>
            <input
              type="number"
              min={0}
              value={rental.monthlyRentInr}
              onChange={(e) => setRental({ ...rental, monthlyRentInr: Number(e.target.value) || 0 })}
              className="surface-input"
            />
          </label>
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'ಠೇವಣಿ (₹)' : 'Deposit (₹)'}</span>
            <input
              type="number"
              min={0}
              value={rental.securityDepositInr}
              onChange={(e) => setRental({ ...rental, securityDepositInr: Number(e.target.value) || 0 })}
              className="surface-input"
            />
          </label>
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'ನಿರ್ವಹಣೆ (₹)' : 'Maint. (₹)'}</span>
            <input
              type="number"
              min={0}
              value={rental.maintenanceInr}
              onChange={(e) => setRental({ ...rental, maintenanceInr: Number(e.target.value) || 0 })}
              className="surface-input"
            />
          </label>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'ನೋಟಿಸ್ ಅವಧಿ (ದಿನ)' : 'Notice Period (days)'}</span>
            <input
              type="number"
              min={15}
              value={rental.noticePeriodDays}
              onChange={(e) => setRental({ ...rental, noticePeriodDays: Number(e.target.value) || 30 })}
              className="surface-input"
            />
          </label>
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'ಬಾಡಿಗೆ ಕೊನೆಯ ದಿನ' : 'Rent Due Day (1–28)'}</span>
            <input
              type="number"
              min={1}
              max={28}
              value={rental.rentDueDay}
              onChange={(e) => setRental({ ...rental, rentDueDay: Number(e.target.value) || 5 })}
              className="surface-input"
            />
          </label>
        </div>
        <label className="inline-flex items-center gap-2 text-ivory/90 pt-1">
          <input
            type="checkbox"
            checked={rental.paintingDeductionClause}
            onChange={(e) => setRental({ ...rental, paintingDeductionClause: e.target.checked })}
          />
          {isKn
            ? 'ವಾಸ್ತವಿಕ ಪೇಂಟಿಂಗ್ ವೆಚ್ಚ (ಬಿಲ್ ಸಹಿತ, ಗರಿಷ್ಠ 1 ತಿಂಗಳ ಬಾಡಿಗೆ) ಷರತ್ತು ಸೇರಿಸಿ'
            : 'Include bill-backed painting adjustment clause (capped at 1 month rent)'}
        </label>
      </>
    );
  }

  if (activeWizard === 'cheque-138') {
    return (
      <>
        <input
          type="text"
          value={cheque.payeeName}
          onChange={(e) => setCheque({ ...cheque, payeeName: e.target.value })}
          placeholder={isKn ? 'ನೋಟಿಸ್ ಕಳುಹಿಸುವವರ (Payee) ಪೂರ್ಣ ಹೆಸರು' : 'Payee (Your) Full Name'}
          className="surface-input"
        />
        <input
          type="text"
          value={cheque.payeeAddress}
          onChange={(e) => setCheque({ ...cheque, payeeAddress: e.target.value })}
          placeholder={isKn ? 'ನಿಮ್ಮ ಪೂರ್ಣ ವಿಳಾಸ' : 'Your Full Address'}
          className="surface-input"
        />
        <input
          type="text"
          value={cheque.payeePhone}
          onChange={(e) => setCheque({ ...cheque, payeePhone: e.target.value })}
          placeholder={isKn ? 'ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' : 'Your Phone Number'}
          className="surface-input"
        />
        <input
          type="text"
          value={cheque.drawerName}
          onChange={(e) => setCheque({ ...cheque, drawerName: e.target.value })}
          placeholder={isKn ? 'ಚೆಕ್ ನೀಡಿದವರ (Drawer) ಹೆಸರು' : 'Drawer (Accused) Full Name'}
          className="surface-input"
        />
        <input
          type="text"
          value={cheque.drawerAddress}
          onChange={(e) => setCheque({ ...cheque, drawerAddress: e.target.value })}
          placeholder={isKn ? 'ಚೆಕ್ ನೀಡಿದವರ ಪೂರ್ಣ ವಿಳಾಸ' : 'Drawer Full Postal Address'}
          className="surface-input"
        />
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="text"
            value={cheque.chequeNumber}
            onChange={(e) => setCheque({ ...cheque, chequeNumber: e.target.value })}
            placeholder={isKn ? 'ಚೆಕ್ ಸಂಖ್ಯೆ (6 ಅಂಕೆ)' : 'Cheque Number'}
            className="surface-input"
          />
          <input
            type="number"
            min={0}
            value={cheque.chequeAmountInr}
            onChange={(e) => setCheque({ ...cheque, chequeAmountInr: Number(e.target.value) || 0 })}
            placeholder={isKn ? 'ಚೆಕ್ ಮೊತ್ತ (₹)' : 'Cheque Amount (₹)'}
            className="surface-input"
          />
        </div>
        <input
          type="text"
          value={cheque.draweeBankBranch}
          onChange={(e) => setCheque({ ...cheque, draweeBankBranch: e.target.value })}
          placeholder={isKn ? 'ಚೆಕ್ ಬ್ಯಾಂಕ್ ಮತ್ತು ಶಾಖೆ' : 'Drawee Bank & Branch'}
          className="surface-input"
        />
        <div className="grid grid-cols-2 gap-2.5">
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'ಚೆಕ್ ದಿನಾಂಕ' : 'Cheque Date'}</span>
            <input
              type="date"
              value={cheque.chequeDate}
              onChange={(e) => setCheque({ ...cheque, chequeDate: e.target.value })}
              className="surface-input"
            />
          </label>
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ದಿನಾಂಕ' : 'Bank Return Memo Date'}</span>
            <input
              type="date"
              value={cheque.returnMemoDate}
              onChange={(e) => setCheque({ ...cheque, returnMemoDate: e.target.value })}
              className="surface-input"
            />
          </label>
        </div>
        <select
          value={cheque.dishonourReason}
          onChange={(e) => setCheque({ ...cheque, dishonourReason: e.target.value })}
          className="surface-input"
        >
          <option value="Funds Insufficient">Funds Insufficient</option>
          <option value="Payment Stopped by Drawer">Payment Stopped by Drawer</option>
          <option value="Account Closed">Account Closed</option>
          <option value="Exceeds Arrangement">Exceeds Arrangement</option>
          <option value="Drawer Signature Differs">Drawer Signature Differs</option>
        </select>
        <textarea
          rows={3}
          value={cheque.underlyingDebtDetails}
          onChange={(e) => setCheque({ ...cheque, underlyingDebtDetails: e.target.value })}
          placeholder={isKn ? 'ಚೆಕ್ ಯಾವ ಕಾನೂನುಬದ್ಧ ಸಾಲ / ಬಿಲ್ / ಸೇವೆಗಾಗಿ ನೀಡಲಾಗಿತ್ತು?' : 'Details of underlying legally enforceable debt / invoice...'}
          className="surface-input"
        />
      </>
    );
  }

  if (activeWizard === 'rti-second-appeal') {
    return (
      <>
        <select
          value={rti2.jurisdiction}
          onChange={(e) => setRti2({ ...rti2, jurisdiction: e.target.value as RtiSecondAppealInput['jurisdiction'] })}
          className="surface-input"
        >
          <option value="KARNATAKA_STATE">
            {isKn ? 'ಕರ್ನಾಟಕ ಮಾಹಿತಿ ಆಯೋಗ (KSIC — ರಾಜ್ಯ ಇಲಾಖೆ)' : 'Karnataka Information Commission (KSIC)'}
          </option>
          <option value="CENTRAL_GOVT">
            {isKn ? 'ಕೇಂದ್ರ ಮಾಹಿತಿ ಆಯೋಗ (CIC — ಕೇಂದ್ರ ಇಲಾಖೆ)' : 'Central Information Commission (CIC)'}
          </option>
        </select>
        <input
          type="text"
          value={rti2.appellantName}
          onChange={(e) => setRti2({ ...rti2, appellantName: e.target.value })}
          placeholder={isKn ? 'ಮೇಲ್ಮನವಿದಾರರ ಪೂರ್ಣ ಹೆಸರು' : 'Appellant Full Name'}
          className="surface-input"
        />
        <input
          type="text"
          value={rti2.appellantAddress}
          onChange={(e) => setRti2({ ...rti2, appellantAddress: e.target.value })}
          placeholder={isKn ? 'ವಿಳಾಸ' : 'Postal Address'}
          className="surface-input"
        />
        <input
          type="text"
          value={rti2.appellantPhone}
          onChange={(e) => setRti2({ ...rti2, appellantPhone: e.target.value })}
          placeholder={isKn ? 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' : 'Mobile Number'}
          className="surface-input"
        />
        <input
          type="text"
          value={rti2.publicAuthorityName}
          onChange={(e) => setRti2({ ...rti2, publicAuthorityName: e.target.value })}
          placeholder={isKn ? 'ಸಾರ್ವಜನಿಕ ಪ್ರಾಧಿಕಾರ / ಇಲಾಖೆ ಹೆಸರು' : 'Public Authority / Department Name'}
          className="surface-input"
        />
        <input
          type="text"
          value={rti2.pioDetails}
          onChange={(e) => setRti2({ ...rti2, pioDetails: e.target.value })}
          placeholder={isKn ? 'PIO ಹುದ್ದೆ ಮತ್ತು ಕಚೇರಿ ವಿಳಾಸ' : 'PIO Designation & Office Address'}
          className="surface-input"
        />
        <input
          type="text"
          value={rti2.faaDetails}
          onChange={(e) => setRti2({ ...rti2, faaDetails: e.target.value })}
          placeholder={isKn ? 'ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಅಧಿಕಾರಿ (FAA) ವಿವರ' : 'First Appellate Authority (FAA) Details'}
          className="surface-input"
        />
        <div className="grid grid-cols-3 gap-2">
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'ಮೂಲ RTI ದಿನಾಂಕ' : 'Original RTI'}</span>
            <input
              type="date"
              value={rti2.originalRtiDate}
              onChange={(e) => setRti2({ ...rti2, originalRtiDate: e.target.value })}
              className="surface-input"
            />
          </label>
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? '1ನೇ ಮೇಲ್ಮನವಿ' : '1st Appeal'}</span>
            <input
              type="date"
              value={rti2.firstAppealDate}
              onChange={(e) => setRti2({ ...rti2, firstAppealDate: e.target.value })}
              className="surface-input"
            />
          </label>
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'FAA ಆದೇಶ (ಇದ್ದರೆ)' : 'FAA Order'}</span>
            <input
              type="date"
              value={rti2.faaOrderDate}
              onChange={(e) => setRti2({ ...rti2, faaOrderDate: e.target.value })}
              className="surface-input"
            />
          </label>
        </div>
        <textarea
          rows={2}
          value={rti2.infoSoughtSummary}
          onChange={(e) => setRti2({ ...rti2, infoSoughtSummary: e.target.value })}
          placeholder={isKn ? 'ಮೂಲ RTI ನಲ್ಲಿ ಕೋರಿದ ಮಾಹಿತಿಯ ಸಾರಾಂಶ...' : 'Brief summary of information requested...'}
          className="surface-input"
        />
        <textarea
          rows={3}
          value={rti2.groundsOfAppeal}
          onChange={(e) => setRti2({ ...rti2, groundsOfAppeal: e.target.value })}
          placeholder={isKn ? 'ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿಯ ಕಾರಣಗಳು (ಉದಾ: 45 ದಿನ ಕಳೆದರೂ ಉತ್ತರ ಬಂದಿಲ್ಲ / ಅಪೂರ್ಣ ಮಾಹಿತಿ)...' : 'Specific grounds of Second Appeal...'}
          className="surface-input"
        />
        <label className="inline-flex items-center gap-2 text-ivory/90 pt-1">
          <input
            type="checkbox"
            checked={rti2.seekSec20Penalty}
            onChange={(e) => setRti2({ ...rti2, seekSec20Penalty: e.target.checked })}
          />
          {isKn ? 'PIO ವಿರುದ್ಧ ಕಲಂ 20 ದಂಡ (₹25,000 ವರೆಗೆ) ಪ್ರಾರ್ಥನೆ ಸೇರಿಸಿ' : 'Include Sec. 20 penalty prayer against erring PIO'}
        </label>
      </>
    );
  }

  if (activeWizard === 'senior-citizen') {
    return (
      <>
        <div className="grid grid-cols-3 gap-2">
          <input
            type="text"
            value={senior.applicantName}
            onChange={(e) => setSenior({ ...senior, applicantName: e.target.value })}
            placeholder={isKn ? 'ಅರ್ಜಿದಾರರ ಹೆಸರು' : 'Applicant Name'}
            className="col-span-2 surface-input"
          />
          <input
            type="number"
            min={18}
            max={120}
            value={senior.applicantAge}
            onChange={(e) => setSenior({ ...senior, applicantAge: Number(e.target.value) || 65 })}
            placeholder={isKn ? 'ವಯಸ್ಸು' : 'Age'}
            className="surface-input"
          />
        </div>
        <input
          type="text"
          value={senior.applicantAddress}
          onChange={(e) => setSenior({ ...senior, applicantAddress: e.target.value })}
          placeholder={isKn ? 'ಅರ್ಜಿದಾರರ ವಿಳಾಸ' : 'Applicant Address'}
          className="surface-input"
        />
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="text"
            value={senior.subDivisionName}
            onChange={(e) => setSenior({ ...senior, subDivisionName: e.target.value })}
            placeholder={isKn ? 'AC ಉಪ-ವಿಭಾಗ (ಉದಾ: ಬೆಂಗಳೂರು ದಕ್ಷಿಣ)' : 'AC Sub-Division'}
            className="surface-input"
          />
          <input
            type="text"
            value={senior.district}
            onChange={(e) => setSenior({ ...senior, district: e.target.value })}
            placeholder={isKn ? 'ಜಿಲ್ಲೆ' : 'District'}
            className="surface-input"
          />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="text"
            value={senior.respondentName}
            onChange={(e) => setSenior({ ...senior, respondentName: e.target.value })}
            placeholder={isKn ? 'ಎದುರುದಾರರ ಹೆಸರು (ಮಗ/ಮಗಳು)' : 'Respondent Name'}
            className="surface-input"
          />
          <input
            type="text"
            value={senior.respondentRelation}
            onChange={(e) => setSenior({ ...senior, respondentRelation: e.target.value })}
            placeholder={isKn ? 'ಸಂಬಂಧ' : 'Relation'}
            className="surface-input"
          />
        </div>
        <input
          type="text"
          value={senior.respondentAddress}
          onChange={(e) => setSenior({ ...senior, respondentAddress: e.target.value })}
          placeholder={isKn ? 'ಎದುರುದಾರರ ವಿಳಾಸ' : 'Respondent Address'}
          className="surface-input"
        />
        <div className="grid grid-cols-2 gap-2.5">
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'ಕೋರುವ ಮಾಸಿಕ ಭತ್ಯೆ (₹, ಗರಿಷ್ಠ 10,000)' : 'Monthly Claim (₹, Cap 10,000)'}</span>
            <input
              type="number"
              min={0}
              value={senior.monthlyClaimInr}
              onChange={(e) => setSenior({ ...senior, monthlyClaimInr: Number(e.target.value) || 0 })}
              className="surface-input"
            />
          </label>
          <label className="space-y-1">
            <span className="text-slateMuted">{isKn ? 'ಸ್ವಂತ ಮಾಸಿಕ ಆದಾಯ (₹)' : 'Own Monthly Income (₹)'}</span>
            <input
              type="number"
              min={0}
              value={senior.ownMonthlyIncomeInr}
              onChange={(e) => setSenior({ ...senior, ownMonthlyIncomeInr: Number(e.target.value) || 0 })}
              className="surface-input"
            />
          </label>
        </div>
        <textarea
          rows={3}
          value={senior.neglectFacts}
          onChange={(e) => setSenior({ ...senior, neglectFacts: e.target.value })}
          placeholder={isKn ? 'ಪೋಷಣೆ ನಿರಾಕರಣೆ, ಆಹಾರ, ವಸತಿ ಮತ್ತು ವೈದ್ಯಕೀಯ ವೆಚ್ಚದ ವಿವರ...' : 'Facts of neglect and monthly medical/living needs...'}
          className="surface-input"
        />
        <label className="inline-flex items-center gap-2 text-ivory/90 pt-1">
          <input
            type="checkbox"
            checked={senior.includeSec23Relief}
            onChange={(e) => setSenior({ ...senior, includeSec23Relief: e.target.checked })}
          />
          {isKn ? 'ಕಲಂ 23 ಷರತ್ತುಬದ್ಧ ದಾನಪತ್ರ ರದ್ದತಿ ಮನವಿ ಸೇರಿಸಿ' : 'Include Sec. 23 conditional gift/transfer cancellation prayer'}
        </label>
        {senior.includeSec23Relief && (
          <>
            <input
              type="text"
              value={senior.transferDeedDetails}
              onChange={(e) => setSenior({ ...senior, transferDeedDetails: e.target.value })}
              placeholder={isKn ? 'ದಾನಪತ್ರ / ವರ್ಗಾವಣೆ ನೋಂದಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ದಿನಾಂಕ' : 'Gift / Transfer Deed Reg. No. & Date'}
              className="surface-input"
            />
            <label className="inline-flex items-center gap-2 text-amber-200/90">
              <input
                type="checkbox"
                checked={senior.hasMaintenanceConditionInDeed}
                onChange={(e) => setSenior({ ...senior, hasMaintenanceConditionInDeed: e.target.checked })}
              />
              {isKn ? 'ಆ ದಾಖಲೆಯಲ್ಲಿ ಆರೈಕೆ ನೀಡುವ ಷರತ್ತು ಸ್ಪಷ್ಟವಾಗಿದೆ' : 'Transfer deed contains/evidences condition of basic care'}
            </label>
          </>
        )}
      </>
    );
  }

  if (activeWizard === 'simple-will') {
    return (
      <>
        <div className="grid grid-cols-3 gap-2">
          <input
            type="text"
            value={willDoc.testatorName}
            onChange={(e) => setWillDoc({ ...willDoc, testatorName: e.target.value })}
            placeholder={isKn ? 'ಉಯಿಲು ಬರೆಯುವವರ ಹೆಸರು' : 'Testator Full Name'}
            className="col-span-2 surface-input"
          />
          <input
            type="number"
            min={18}
            max={120}
            value={willDoc.testatorAge}
            onChange={(e) => setWillDoc({ ...willDoc, testatorAge: Number(e.target.value) || 55 })}
            placeholder={isKn ? 'ವಯಸ್ಸು' : 'Age'}
            className="surface-input"
          />
        </div>
        <input
          type="text"
          value={willDoc.testatorAddress}
          onChange={(e) => setWillDoc({ ...willDoc, testatorAddress: e.target.value })}
          placeholder={isKn ? 'ಪೂರ್ಣ ವಿಳಾಸ' : 'Full Residential Address'}
          className="surface-input"
        />
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="text"
            value={willDoc.city}
            onChange={(e) => setWillDoc({ ...willDoc, city: e.target.value })}
            placeholder={isKn ? 'ನಗರ' : 'City'}
            className="surface-input"
          />
          <input
            type="date"
            value={willDoc.executionDate}
            onChange={(e) => setWillDoc({ ...willDoc, executionDate: e.target.value })}
            className="surface-input"
          />
        </div>
        <textarea
          rows={3}
          value={willDoc.selfAcquiredAssetsList}
          onChange={(e) => setWillDoc({ ...willDoc, selfAcquiredAssetsList: e.target.value })}
          placeholder={isKn ? 'ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಗಳ ವಿವರ (ಸರ್ವೆ/ಖಾತಾ, ಬ್ಯಾಂಕ್, FD, ಷೇರು)...' : 'List of self-acquired assets (property, bank accounts, FDs)...'}
          className="surface-input"
        />
        <textarea
          rows={3}
          value={willDoc.beneficiariesAndShares}
          onChange={(e) => setWillDoc({ ...willDoc, beneficiariesAndShares: e.target.value })}
          placeholder={isKn ? 'ಫಲಾನುಭವಿಗಳ ಹೆಸರು, ಸಂಬಂಧ ಮತ್ತು ಪಾಲಿನ ವಿವರ...' : 'Beneficiaries, relationship, and exact shares...'}
          className="surface-input"
        />
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="text"
            value={willDoc.executorName}
            onChange={(e) => setWillDoc({ ...willDoc, executorName: e.target.value })}
            placeholder={isKn ? 'ಕಾರ್ಯನಿರ್ವಾಹಕರ (Executor) ಹೆಸರು' : 'Executor Name'}
            className="surface-input"
          />
          <input
            type="text"
            value={willDoc.executorAddress}
            onChange={(e) => setWillDoc({ ...willDoc, executorAddress: e.target.value })}
            placeholder={isKn ? 'ಕಾರ್ಯನಿರ್ವಾಹಕರ ವಿಳಾಸ' : 'Executor Address'}
            className="surface-input"
          />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="text"
            value={willDoc.witness1Name}
            onChange={(e) => setWillDoc({ ...willDoc, witness1Name: e.target.value })}
            placeholder={isKn ? 'ಸ್ವತಂತ್ರ ಸಾಕ್ಷಿ 1 (ಕಡ್ಡಾಯ)' : 'Independent Witness 1 (Req.)'}
            className="surface-input"
          />
          <input
            type="text"
            value={willDoc.witness2Name}
            onChange={(e) => setWillDoc({ ...willDoc, witness2Name: e.target.value })}
            placeholder={isKn ? 'ಸ್ವತಂತ್ರ ಸಾಕ್ಷಿ 2 (ಕಡ್ಡಾಯ)' : 'Independent Witness 2 (Req.)'}
            className="surface-input"
          />
        </div>
      </>
    );
  }

  // special-poa
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        <input
          type="text"
          value={poa.principalName}
          onChange={(e) => setPoa({ ...poa, principalName: e.target.value })}
          placeholder={isKn ? 'ಅಧಿಕಾರ ನೀಡುವವರ ಹೆಸರು' : 'Principal Full Name'}
          className="col-span-2 surface-input"
        />
        <input
          type="number"
          min={18}
          max={120}
          value={poa.principalAge}
          onChange={(e) => setPoa({ ...poa, principalAge: Number(e.target.value) || 40 })}
          placeholder={isKn ? 'ವಯಸ್ಸು' : 'Age'}
          className="surface-input"
        />
      </div>
      <input
        type="text"
        value={poa.principalAddress}
        onChange={(e) => setPoa({ ...poa, principalAddress: e.target.value })}
        placeholder={isKn ? 'ಅಧಿಕಾರ ನೀಡುವವರ ವಿಳಾಸ' : 'Principal Address'}
        className="surface-input"
      />
      <div className="grid grid-cols-2 gap-2.5">
        <input
          type="text"
          value={poa.attorneyName}
          onChange={(e) => setPoa({ ...poa, attorneyName: e.target.value })}
          placeholder={isKn ? 'ಪ್ರತಿನಿಧಿಯ (Attorney) ಹೆಸರು' : 'Attorney Full Name'}
          className="surface-input"
        />
        <input
          type="text"
          value={poa.attorneyRelation}
          onChange={(e) => setPoa({ ...poa, attorneyRelation: e.target.value })}
          placeholder={isKn ? 'ಸಂಬಂಧ (ಉದಾ: ಸಹೋದರ / ಪತ್ನಿ)' : 'Relation (e.g., Brother / Spouse)'}
          className="surface-input"
        />
      </div>
      <input
        type="text"
        value={poa.attorneyAddress}
        onChange={(e) => setPoa({ ...poa, attorneyAddress: e.target.value })}
        placeholder={isKn ? 'ಪ್ರತಿನಿಧಿಯ ವಿಳಾಸ' : 'Attorney Address'}
        className="surface-input"
      />
      <input
        type="text"
        value={poa.authorityOrBankName}
        onChange={(e) => setPoa({ ...poa, authorityOrBankName: e.target.value })}
        placeholder={isKn ? 'ಸಂಬಂಧಿತ ಬ್ಯಾಂಕ್ / ಬಿಬಿಎಂಪಿ / ಕಚೇರಿ ಹೆಸರು' : 'Relevant Bank / Office / Authority'}
        className="surface-input"
      />
      <textarea
        rows={3}
        value={poa.specificPurpose}
        onChange={(e) => setPoa({ ...poa, specificPurpose: e.target.value })}
        placeholder={isKn ? 'ನಿರ್ದಿಷ್ಟ ಕಾರ್ಯ (ಆಸ್ತಿ ಮಾರಾಟ ರಹಿತ — ಉದಾ: ಸಾಲ ಮುಗಿದ ಮೂಲ ದಾಖಲೆ ಪಡೆಯುವುದು, ಖಾತಾ ಅರ್ಜಿ)...' : 'Specific non-transfer purpose (e.g., collecting bank loan closure docs, filing Khata application)...'}
        className="surface-input"
      />
      <div className="grid grid-cols-3 gap-2">
        <input
          type="text"
          value={poa.city}
          onChange={(e) => setPoa({ ...poa, city: e.target.value })}
          placeholder={isKn ? 'ನಗರ' : 'City'}
          className="surface-input"
        />
        <input
          type="date"
          value={poa.executionDate}
          onChange={(e) => setPoa({ ...poa, executionDate: e.target.value })}
          className="surface-input"
        />
        <input
          type="date"
          value={poa.validUntilDate}
          onChange={(e) => setPoa({ ...poa, validUntilDate: e.target.value })}
          title={isKn ? 'ಮಾನ್ಯತೆ ಕೊನೆಯ ದಿನ (ಐಚ್ಛಿಕ)' : 'Valid until date (optional)'}
          className="surface-input"
        />
      </div>
    </>
  );
}