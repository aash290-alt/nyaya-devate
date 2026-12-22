export type ExtendedGlossaryCategory =
  | 'CRIMINAL'
  | 'CIVIL_COURT'
  | 'PROPERTY_KA'
  | 'CONSUMER_RTI'
  | 'EVIDENCE_ADR'
  | 'CONSTITUTIONAL'
  | 'CONTRACT_FAMILY'
  | 'LATIN_MAXIMS';

export interface GlossaryPackTerm {
  id: string;
  category: ExtendedGlossaryCategory;
  termEn: string;
  termKn: string;
  meaningKn: string;
  meaningEn: string;
  lawRef: string;
}