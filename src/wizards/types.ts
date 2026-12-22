import type { Lang } from '../i18n/config';

export type WizardId =
  | 'police-bnss'
  | 'rti'
  | 'consumer'
  | 'rental-11m'
  | 'cheque-138'
  | 'rti-second-appeal'
  | 'senior-citizen'
  | 'simple-will'
  | 'special-poa'
  | 'money-recovery'
  | 'pauthi-khata';

export interface DocumentSection {
  heading: string;
  paragraphs: string[];
}

export interface GeneratedDocument {
  wizardId: WizardId;
  lang: Lang;
  fileStem: string;
  title: string;
  subtitle: string;
  statutoryBasis: string;
  officialUrl: string;
  lastVerifiedDate: string;
  sections: DocumentSection[];
  checklist: string[];
  linterWarnings: string[];
  disclaimer: string;
}

export interface PoliceComplaintInput {
  mode: 'STATION_COMPLAINT' | 'SP_ESCALATION';
  complainantName: string;
  complainantAddress: string;
  complainantPhone: string;
  policeStation: string;
  district: string;
  spOfficeName: string;
  previousComplaintDate: string;
  incidentDate: string;
  incidentPlace: string;
  accusedDetails: string;
  facts: string;
  evidenceList: string;
}

export interface RtiInput {
  mode: 'RTI_APPLICATION' | 'RTI_FIRST_APPEAL';
  jurisdiction: 'KARNATAKA_STATE' | 'CENTRAL_GOVT';
  applicantName: string;
  applicantAddress: string;
  applicantPhone: string;
  departmentName: string;
  officeAddress: string;
  isBpl: boolean;
  feeDetails: string;
  infoPoints: string;
  originalRtiDate: string;
  appealGround: string;
}

export interface ConsumerInput {
  complainantName: string;
  complainantAddress: string;
  complainantPhone: string;
  oppositePartyName: string;
  oppositePartyAddress: string;
  district: string;
  purchaseDate: string;
  amountPaidInr: number;
  compensationClaimedInr: number;
  productOrService: string;
  defectDetails: string;
  priorNoticeDate: string;
  evidenceList: string;
}

// --- PHASE 4C NEW WIZARD INPUT INTERFACES ---

export interface Rental11mInput {
  landlordName: string;
  landlordAddress: string;
  tenantName: string;
  tenantAddress: string;
  propertyAddress: string;
  city: string;
  startDate: string;
  monthlyRentInr: number;
  securityDepositInr: number;
  maintenanceInr: number;
  noticePeriodDays: number;
  rentDueDay: number;
  paintingDeductionClause: boolean;
}

export interface Cheque138Input {
  payeeName: string;
  payeeAddress: string;
  payeePhone: string;
  drawerName: string;
  drawerAddress: string;
  chequeNumber: string;
  chequeDate: string;
  chequeAmountInr: number;
  draweeBankBranch: string;
  returnMemoDate: string;
  dishonourReason: string;
  underlyingDebtDetails: string;
}

export interface RtiSecondAppealInput {
  jurisdiction: 'KARNATAKA_STATE' | 'CENTRAL_GOVT';
  appellantName: string;
  appellantAddress: string;
  appellantPhone: string;
  publicAuthorityName: string;
  pioDetails: string;
  faaDetails: string;
  originalRtiDate: string;
  firstAppealDate: string;
  faaOrderDate: string;
  infoSoughtSummary: string;
  groundsOfAppeal: string;
  seekSec20Penalty: boolean;
}

export interface SeniorCitizenInput {
  applicantName: string;
  applicantAge: number;
  applicantAddress: string;
  applicantPhone: string;
  subDivisionName: string;
  district: string;
  respondentName: string;
  respondentRelation: string;
  respondentAddress: string;
  monthlyClaimInr: number;
  ownMonthlyIncomeInr: number;
  neglectFacts: string;
  includeSec23Relief: boolean;
  transferDeedDetails: string;
  hasMaintenanceConditionInDeed: boolean;
}

export interface SimpleWillInput {
  testatorName: string;
  testatorAge: number;
  testatorAddress: string;
  city: string;
  executionDate: string;
  executorName: string;
  executorAddress: string;
  beneficiariesAndShares: string;
  selfAcquiredAssetsList: string;
  witness1Name: string;
  witness2Name: string;
}

export interface SpecialPoaInput {
  principalName: string;
  principalAge: number;
  principalAddress: string;
  attorneyName: string;
  attorneyRelation: string;
  attorneyAddress: string;
  city: string;
  executionDate: string;
  specificPurpose: string;
  authorityOrBankName: string;
  validUntilDate: string;
}

// --- WEEK 2 NEW WIZARD INPUT INTERFACES (TOTAL 11 WIZARDS) ---

export interface MoneyRecoveryInput {
  senderName: string;
  senderAddress: string;
  senderPhone: string;
  debtorName: string;
  debtorAddress: string;
  transactionDate: string;
  principalInr: number;
  interestPercent: number;
  transactionProof: string;
  dueDays: number;
  city: string;
}

export interface PauthiKhataInput {
  authorityType: 'BHOOMI_RTC' | 'BBMP_EAASTHI' | 'ULB_EAASTHI' | 'GP_ESWATHU';
  applicantName: string;
  applicantRelation: string;
  applicantAddress: string;
  applicantPhone: string;
  deceasedOwnerName: string;
  dateOfDeath: string;
  deathCertNumber: string;
  district: string;
  talukOrWard: string;
  villageOrArea: string;
  propertyIdDetails: string;
  legalHeirsList: string;
  hasFamilyTree: boolean;
}
