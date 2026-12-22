import type { GlossaryPackTerm } from './types';

export const CONTRACT_TORTS_GLOSSARY_PACK: readonly GlossaryPackTerm[] = [
  {
    id: 'cnt-offer-acceptance',
    category: 'CONTRACT_FAMILY',
    termEn: 'Offer (Proposal) & Acceptance',
    termKn: 'ಪ್ರಸ್ತಾವನೆ ಮತ್ತು ಸಮ್ಮತಿ (Offer & Acceptance)',
    meaningKn: 'ಒಂದು ಕೆಲಸ ಮಾಡುವ ಅಥವಾ ಮಾಡದಿರುವ ಇಚ್ಛೆಯನ್ನು ಇನ್ನೊಬ್ಬರ ಒಪ್ಪಿಗೆ ಪಡೆಯುವ ಉದ್ದೇಶದಿಂದ ತಿಳಿಸುವುದು ಪ್ರಸ್ತಾವನೆ; ಅದಕ್ಕೆ ಷರತ್ತುರಹಿತವಾಗಿ ಒಪ್ಪಿಗೆ ನೀಡಿದಾಗ ಅದು ಬದ್ಧ ಭರವಸೆಯಾಗುತ್ತದೆ.',
    meaningEn: 'A proposal signifies willingness to do or abstain from doing something to obtain assent; once unconditionally accepted and communicated, it becomes a binding promise.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 2(a), 2(b) & 4'
  },
  {
    id: 'cnt-invitation-to-offer',
    category: 'CONTRACT_FAMILY',
    termEn: 'Invitation to Offer',
    termKn: 'ಪ್ರಸ್ತಾವನೆಗೆ ಆಹ್ವಾನ (Invitation to Offer)',
    meaningKn: 'ಅಂಗಡಿಯ ದರಪಟ್ಟಿ, ಜಾಹೀರಾತು, ಟೆಂಡರ್ ನೋಟಿಸ್ ಅಥವಾ ಹರಾಜು ಪ್ರಕಟಣೆಗಳು ನೇರ ಒಪ್ಪಂದದ ಪ್ರಸ್ತಾವನೆಯಲ್ಲ; ಗ್ರಾಹಕರು ಪ್ರಸ್ತಾವನೆ ಸಲ್ಲಿಸಲು ನೀಡುವ ಆಹ್ವಾನ ಮಾತ್ರ.',
    meaningEn: 'Display of priced goods, catalogues, advertisements, or tender notices are not binding offers but invitations for customers to make an offer.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 2(a); Harvey v. Facey (1893)'
  },
  {
    id: 'cnt-consideration',
    category: 'CONTRACT_FAMILY',
    termEn: 'Lawful Consideration',
    termKn: 'ಕಾನೂನುಬದ್ಧ ಪ್ರತಿಫಲ (Consideration)',
    meaningKn: 'ಭರವಸೆ ನೀಡುವವರ ಅಪೇಕ್ಷೆಯಂತೆ ಇನ್ನೊಂದು ಪಕ್ಷವು ಹಿಂದೆ ಮಾಡಿದ, ಈಗ ಮಾಡುತ್ತಿರುವ ಅಥವಾ ಮುಂದೆ ಮಾಡಲು ಒಪ್ಪುವ ಮೌಲ್ಯಯುತ ಕೃತ್ಯ ಅಥವಾ ಪಾವತಿ. ಪ್ರತಿಫಲವಿಲ್ಲದ ಒಪ್ಪಂದ ಸಾಮಾನ್ಯವಾಗಿ ಅಸಿಂಧು.',
    meaningEn: 'Something of value done, abstained from, or promised at the desire of the promisor in exchange for the promise; unlawful consideration renders an agreement void.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 2(d) & 23'
  },
  {
    id: 'cnt-privity-of-contract',
    category: 'CONTRACT_FAMILY',
    termEn: 'Privity of Contract',
    termKn: 'ಒಪ್ಪಂದದ ಪಕ್ಷಗಾರರ ಸೀಮಿತ ಹಕ್ಕು (Privity)',
    meaningKn: 'ಒಪ್ಪಂದಕ್ಕೆ ಸಹಿ ಹಾಕಿದ ಪಕ್ಷಗಾರರು ಮಾತ್ರ ಅದರ ಹಕ್ಕುಗಳನ್ನು ಜಾರಿಗೊಳಿಸಲು ದಾವೆ ಹೂಡಬಹುದು; ಒಪ್ಪಂದಕ್ಕೆ ಹೊರಗಿನವರಾದ ಮೂರನೇ ವ್ಯಕ್ತಿ ದಾವೆ ಹೂಡುವಂತಿಲ್ಲ (ಕುಟುಂಬ ಇತ್ಯರ್ಥ, ಟ್ರಸ್ಟ್ ಅಪವಾದ).',
    meaningEn: 'General rule that only parties to a contract can sue or be sued upon it; a stranger to the contract cannot enforce it except under recognised exceptions like trusts or family settlements.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 2(d); M.C. Chacko (1969)'
  },
  {
    id: 'cnt-competency-contract',
    category: 'CONTRACT_FAMILY',
    termEn: 'Competency to Contract',
    termKn: 'ಒಪ್ಪಂದ ಮಾಡಿಕೊಳ್ಳುವ ಕಾನೂನು ಅರ್ಹತೆ',
    meaningKn: '18 ವರ್ಷ ಪೂರ್ಣಗೊಳಿಸಿದ (ವಯಸ್ಕ), ಸ್ವಸ್ಥ ಮನಸ್ಸಿನ ಮತ್ತು ಯಾವುದೇ ಕಾನೂನಿನಿಂದ ಅನರ್ಹಗೊಳ್ಳದ ವ್ಯಕ್ತಿ ಮಾತ್ರ ಸಿಂಧುವಾದ ಒಪ್ಪಂದ ಮಾಡಿಕೊಳ್ಳಲು ಅರ್ಹರು.',
    meaningEn: 'Every person who has attained the age of majority (18 years), is of sound mind, and is not disqualified by law is competent to enter into a valid contract.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 11 & 12'
  },
  {
    id: 'cnt-free-consent',
    category: 'CONTRACT_FAMILY',
    termEn: 'Free Consent',
    termKn: 'ಮುಕ್ತ ಒಪ್ಪಿಗೆ (Free Consent)',
    meaningKn: 'ಬಲವಂತ, ಅನುಚಿತ ಪ್ರಭಾವ, ವಂಚನೆ, ತಪ್ಪು ನಿರೂಪಣೆ ಅಥವಾ ತಪ್ಪು ಕಲ್ಪನೆ ಇಲ್ಲದೆ ಸ್ವ-ಇಚ್ಛೆಯಿಂದ ನೀಡಿದ ಒಪ್ಪಿಗೆಯಿದ್ದರೆ ಮಾತ್ರ ಒಪ್ಪಂದ ಕಾನೂನುಬದ್ಧವಾಗಿ ಸಿಂಧುವಾಗುತ್ತದೆ.',
    meaningEn: 'Consent is free only when not caused by coercion, undue influence, fraud, misrepresentation, or operative mistake.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 13 & 14'
  },
  {
    id: 'cnt-coercion',
    category: 'CONTRACT_FAMILY',
    termEn: 'Coercion',
    termKn: 'ಬಲವಂತ / ಬೆದರಿಕೆ ಒತ್ತಡ (Coercion)',
    meaningKn: 'ಒಪ್ಪಂದಕ್ಕೆ ಸಹಿ ಪಡೆಯುವ ಉದ್ದೇಶದಿಂದ ಕ್ರಿಮಿನಲ್ ಅಪರಾಧ ಕೃತ್ಯ ಮಾಡುವುದು, ಮಾಡುವ ಬೆದರಿಕೆ ಹಾಕುವುದು ಅಥವಾ ಆಸ್ತಿಯನ್ನು ಅಕ್ರಮವಾಗಿ ತಡೆಹಿಡಿಯುವುದು.',
    meaningEn: 'Committing or threatening any act forbidden by Indian criminal law, or unlawfully detaining property, with intent to compel a person to enter into an agreement.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 15'
  },
  {
    id: 'cnt-undue-influence',
    category: 'CONTRACT_FAMILY',
    termEn: 'Undue Influence',
    termKn: 'ಅನುಚಿತ ಪ್ರಭಾವ (Undue Influence)',
    meaningKn: 'ಒಬ್ಬ ಪಕ್ಷವು ಇನ್ನೊಬ್ಬರ ಇಚ್ಛಾಶಕ್ತಿಯನ್ನು ನಿಯಂತ್ರಿಸುವ ಪ್ರಬಲ ಸ್ಥಾನದಲ್ಲಿದ್ದು (ಉದಾ: ವೈದ್ಯ–ರೋಗಿ, ಗುರು–ಶಿಷ್ಯ, ವೃದ್ಧ ಪೋಷಕರ ಮೇಲಿನ ಅವಲಂಬನೆ) ಆ ಸ್ಥಾನವನ್ನು ದುರುಪಯೋಗಪಡಿಸಿ ಅನ್ಯಾಯದ ಒಪ್ಪಂದ ಮಾಡಿಕೊಳ್ಳುವುದು.',
    meaningEn: 'Using a position of dominance or trust over another person’s will to obtain an unfair contractual advantage.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 16'
  },
  {
    id: 'cnt-fraud-contract',
    category: 'CONTRACT_FAMILY',
    termEn: 'Fraud (Contract Law)',
    termKn: 'ಒಪ್ಪಂದದಲ್ಲಿ ವಂಚನೆ (Fraud)',
    meaningKn: 'ಇನ್ನೊಂದು ಪಕ್ಷವನ್ನು ಮೋಸಗೊಳಿಸಿ ಒಪ್ಪಂದಕ್ಕೆ ಒಪ್ಪಿಸಲು ಸುಳ್ಳು ಸಂಗತಿ ಹೇಳುವುದು, ತಿಳಿದಿರುವ ದೋಷವನ್ನು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಮುಚ್ಚಿಡುವುದು ಅಥವಾ ಪಾಲಿಸುವ ಉದ್ದೇಶವಿಲ್ಲದೆ ಭರವಸೆ ನೀಡುವುದು.',
    meaningEn: 'Intentional false assertion, active concealment of a known fact, or promise made without intention of performing it in order to deceive a contracting party.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 17'
  },
  {
    id: 'cnt-misrepresentation',
    category: 'CONTRACT_FAMILY',
    termEn: 'Misrepresentation',
    termKn: 'ತಪ್ಪು ನಿರೂಪಣೆ (ಅನುದ್ದೇಶಿತ ತಪ್ಪು ಮಾಹಿತಿ)',
    meaningKn: 'ಮೋಸ ಮಾಡುವ ಉದ್ದೇಶವಿಲ್ಲದಿದ್ದರೂ, ಸತ್ಯವೆಂದು ತಪ್ಪಾಗಿ ನಂಬಿ ನೀಡಿದ ತಪ್ಪು ಮಾಹಿತಿಯಿಂದ ಇನ್ನೊಂದು ಪಕ್ಷ ಒಪ್ಪಂದಕ್ಕೆ ಒಪ್ಪಿದರೆ, ಆ ಪಕ್ಷ ಒಪ್ಪಂದವನ್ನು ರದ್ದುಪಡಿಸಬಹುದು.',
    meaningEn: 'Innocent false statement or unintentional breach of duty causing a party to err about the subject matter; renders the contract voidable without fraud damages.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 18'
  },
  {
    id: 'cnt-void-vs-voidable',
    category: 'CONTRACT_FAMILY',
    termEn: 'Void Agreement vs. Voidable Contract',
    termKn: 'ಶೂನ್ಯ ಒಪ್ಪಂದ ಮತ್ತು ರದ್ದುಪಡಿಸಬಹುದಾದ ಒಪ್ಪಂದ',
    meaningKn: 'ಕಾನೂನಿನಿಂದ ಜಾರಿಗೊಳಿಸಲಾಗದ ಒಪ್ಪಂದ "Void" (ಆರಂಭದಿಂದಲೇ ಅಸಿಂಧು); ಬಲವಂತ ಅಥವಾ ವಂಚನೆಗೊಳಗಾದ ಪಕ್ಷದ ಆಯ್ಕೆಯ ಮೇರೆಗೆ ರದ್ದುಪಡಿಸಬಹುದಾದ ಒಪ್ಪಂದ "Voidable".',
    meaningEn: 'A void agreement has no legal enforceability from inception; a voidable contract remains valid until rescinded at the option of the aggrieved party.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 2(g), 2(i) & 19'
  },
  {
    id: 'cnt-mistake-fact-law',
    category: 'CONTRACT_FAMILY',
    termEn: 'Bilateral Mistake of Fact vs. Mistake of Law',
    termKn: 'ವಾಸ್ತವಾಂಶದ ದ್ವಿಪಕ್ಷೀಯ ತಪ್ಪು ಮತ್ತು ಕಾನೂನಿನ ತಪ್ಪು',
    meaningKn: 'ಒಪ್ಪಂದದ ಮೂಲ ವಾಸ್ತವಾಂಶದ ಬಗ್ಗೆ ಎರಡೂ ಪಕ್ಷಗಳು ತಪ್ಪು ಕಲ್ಪನೆ ಹೊಂದಿದ್ದರೆ ಒಪ್ಪಂದ ಶೂನ್ಯವಾಗುತ್ತದೆ (Sec. 20); ಆದರೆ ಭಾರತೀಯ ಕಾನೂನಿನ ಅಜ್ಞಾನದಿಂದ ಒಪ್ಪಂದ ರದ್ದಾಗುವುದಿಲ್ಲ (Sec. 21).',
    meaningEn: 'Where both parties are under a mistake as to an essential fact, the agreement is void; a mistake regarding Indian law does not render a contract voidable.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 20–22'
  },
  {
    id: 'cnt-restraint-of-trade',
    category: 'CONTRACT_FAMILY',
    termEn: 'Agreement in Restraint of Trade (Non-Compete)',
    termKn: 'ವ್ಯಾಪಾರ ಅಥವಾ ಉದ್ಯೋಗ ನಿರ್ಬಂಧ ಒಪ್ಪಂದ',
    meaningKn: 'ಯಾವುದೇ ವ್ಯಕ್ತಿಯು ಕಾನೂನುಬದ್ಧ ವೃತ್ತಿ, ವ್ಯಾಪಾರ ಅಥವಾ ಉದ್ಯೋಗ ಮಾಡುವುದನ್ನು ನಿರ್ಬಂಧಿಸುವ ಒಪ್ಪಂದ (ಉದ್ಯೋಗ ಬಿಟ್ಟ ನಂತರದ Non-Compete ಷರತ್ತು ಸೇರಿ) ಭಾರತದಲ್ಲಿ ಶೂನ್ಯ (ವ್ಯಾಪಾರದ Goodwill ಮಾರಾಟ ಹೊರತುಪಡಿಸಿ).',
    meaningEn: 'Agreements restraining anyone from exercising a lawful profession, trade, or business (including post-employment non-compete clauses) are void, except upon sale of goodwill.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 27'
  },
  {
    id: 'cnt-restraint-legal-proceedings',
    category: 'CONTRACT_FAMILY',
    termEn: 'Restraint of Legal Proceedings',
    termKn: 'ಕಾನೂನು ಕ್ರಮ ತಡೆಯುವ ಷರತ್ತು ನಿಷೇಧ',
    meaningKn: 'ಒಪ್ಪಂದದ ಹಕ್ಕುಗಳನ್ನು ಜಾರಿಗೊಳಿಸಲು ನ್ಯಾಯಾಲಯಕ್ಕೆ ಹೋಗುವುದನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ತಡೆಯುವ ಅಥವಾ ಶಾಸನಬದ್ಧ ಕಾಲಮಿತಿಯನ್ನು ಕಡಿತಗೊಳಿಸುವ ಷರತ್ತುಗಳು ಶೂನ್ಯ (ಆರ್ಬಿಟ್ರೇಷನ್ ಷರತ್ತು ಅಪವಾದ).',
    meaningEn: 'Clauses completely barring a party from approaching courts or shortening the statutory limitation period are void, except valid arbitration clauses.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 28'
  },
  {
    id: 'cnt-wagering-agreement',
    category: 'CONTRACT_FAMILY',
    termEn: 'Wagering Agreement',
    termKn: 'ಬಾಜಿ / ಜೂಜಿನ ಒಪ್ಪಂದ',
    meaningKn: 'ಅನಿಶ್ಚಿತ ಭವಿಷ್ಯದ ಘಟನೆಯ ಫಲಿತಾಂಶದ ಮೇಲೆ ಹಣ ಗೆಲ್ಲುವ ಅಥವಾ ಸೋಲುವ ಬಾಜಿ ಒಪ್ಪಂದಗಳು ಕಾನೂನಿನಲ್ಲಿ ಶೂನ್ಯ; ಇಂತಹ ಹಣ ವಸೂಲಿಗೆ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದಾವೆ ಹೂಡುವಂತಿಲ್ಲ.',
    meaningEn: 'Agreements by way of wager or bet on an uncertain event are void, and no civil suit lies to recover money allegedly won on a wager.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 30'
  },
  {
    id: 'cnt-contingent-contract',
    category: 'CONTRACT_FAMILY',
    termEn: 'Contingent Contract',
    termKn: 'ಷರತ್ತುಬದ್ಧ ಒಪ್ಪಂದ (Contingent Contract)',
    meaningKn: 'ಒಂದು ನಿರ್ದಿಷ್ಟ ಅನಿಶ್ಚಿತ ಭವಿಷ್ಯದ ಘಟನೆ ನಡೆದರೆ ಅಥವಾ ನಡೆಯದಿದ್ದರೆ ಮಾತ್ರ ಜಾರಿಗೆ ಬರುವ ಒಪ್ಪಂದ (ಉದಾ: ಅಗ್ನಿ ವಿಮೆ ಅಥವಾ ಆರೋಗ್ಯ ವಿಮಾ ಪಾಲಿಸಿ).',
    meaningEn: 'A contract to do or not do something if some collateral uncertain future event happens or does not happen (e.g., indemnity and insurance policies).',
    lawRef: 'Indian Contract Act, 1872 — Secs. 31–36'
  },
  {
    id: 'cnt-anticipatory-breach',
    category: 'CONTRACT_FAMILY',
    termEn: 'Anticipatory Breach of Contract',
    termKn: 'ಅವಧಿಪೂರ್ವ ಒಪ್ಪಂದ ಉಲ್ಲಂಘನೆ',
    meaningKn: 'ಒಪ್ಪಂದ ನೆರವೇರಿಸಬೇಕಾದ ನಿಗದಿತ ದಿನಾಂಕ ಬರುವ ಮೊದಲೇ ಒಂದು ಪಕ್ಷವು ತಾನು ಒಪ್ಪಂದ ಪಾಲಿಸುವುದಿಲ್ಲ ಎಂದು ಸ್ಪಷ್ಟವಾಗಿ ನಿರಾಕರಿಸಿದರೆ, ಇನ್ನೊಂದು ಪಕ್ಷ ತಕ್ಷಣವೇ ಒಪ್ಪಂದ ರದ್ದುಪಡಿಸಿ ಪರಿಹಾರ ಕೇಳಬಹುದು.',
    meaningEn: 'Repudiation or refusal to perform contractual obligations before the scheduled due date, entitling the innocent party to rescind immediately or wait until due date.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 39'
  },
  {
    id: 'cnt-time-essence',
    category: 'CONTRACT_FAMILY',
    termEn: 'Time as Essence of Contract',
    termKn: 'ಒಪ್ಪಂದದಲ್ಲಿ ಸಮಯಪಾಲನೆಯ ಅನಿವಾರ್ಯತೆ',
    meaningKn: 'ನಿಗದಿತ ಸಮಯದೊಳಗೆ ಕೆಲಸ ಪೂರ್ಣಗೊಳಿಸುವುದು ಒಪ್ಪಂದದ ಮೂಲ ಷರತ್ತಾಗಿದ್ದರೆ, ವಿಳಂಬವಾದಾಗ ಇನ್ನೊಂದು ಪಕ್ಷ ಒಪ್ಪಂದ ರದ್ದುಗೊಳಿಸಬಹುದು (ಸ್ಥಿರಾಸ್ತಿ ಮಾರಾಟದಲ್ಲಿ ಸ್ಪಷ್ಟ ಷರತ್ತಿಲ್ಲದೆ ಸಮಯ ಸಾಮಾನ್ಯವಾಗಿ ಸಾರವಲ್ಲ).',
    meaningEn: 'Where timely performance is essential to the contract, delay makes it voidable at the promisee’s option; if not essential, the promisee may claim compensation for delay.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 55'
  },
  {
    id: 'cnt-frustration',
    category: 'CONTRACT_FAMILY',
    termEn: 'Doctrine of Frustration (Supervening Impossibility)',
    termKn: 'ಒಪ್ಪಂದದ ನಿಷ್ಫಲತೆ / ಅಸಾಧ್ಯತೆ ಸಿದ್ಧಾಂತ',
    meaningKn: 'ಒಪ್ಪಂದ ಮಾಡಿಕೊಂಡ ನಂತರ ಪಕ್ಷಗಾರರ ನಿಯಂತ್ರಣಕ್ಕೆ ಮೀರಿದ ಅನಿರೀಕ್ಷಿತ ಘಟನೆ ಅಥವಾ ಹೊಸ ಕಾನೂನಿನಿಂದ ಒಪ್ಪಂದ ಪಾಲನೆ ಸಂಪೂರ್ಣ ಅಸಾಧ್ಯ ಅಥವಾ ಕಾನೂನುಬಾಹಿರವಾದರೆ ಅದು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಶೂನ್ಯವಾಗುತ್ತದೆ.',
    meaningEn: 'Automatically discharges a contract when an unforeseen subsequent event or change in law renders performance impossible or fundamentally destroys the contract’s foundation.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 56; Satyabrata Ghose (1954)'
  },
  {
    id: 'cnt-force-majeure',
    category: 'CONTRACT_FAMILY',
    termEn: 'Force Majeure Clause',
    termKn: 'ಅನಿವಾರ್ಯ ಪ್ರಕೃತಿ ವಿಕೋಪ / ಫೋರ್ಸ್ ಮಜೂರ್ ಷರತ್ತು',
    meaningKn: 'ಪ್ರವಾಹ, ಭೂಕಂಪ, ಯುದ್ಧ ಅಥವಾ ಸರ್ಕಾರಿ ಲಾಕ್‌ಡೌನ್‌ನಂತಹ ಅಸಾಧಾರಣ ಸಂದರ್ಭಗಳಲ್ಲಿ ಒಪ್ಪಂದದ ಬಾಧ್ಯತೆಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ಮುಂದೂಡುವ ಅಥವಾ ವಿನಾಯಿತಿ ನೀಡುವ ಒಪ್ಪಂದದ ನಿರ್ದಿಷ್ಟ ಷರತ್ತು.',
    meaningEn: 'Express contractual clause governing suspension or discharge of obligations upon extraordinary events beyond party control (governed by Sec. 32 when expressly stipulated).',
    lawRef: 'Indian Contract Act, 1872 — Secs. 32 & 56; Energy Watchdog (2017)'
  },
  {
    id: 'cnt-novation-rescission',
    category: 'CONTRACT_FAMILY',
    termEn: 'Novation, Rescission & Alteration',
    termKn: 'ನವೀಕರಣ, ರದ್ದತಿ ಮತ್ತು ಬದಲಾವಣೆ',
    meaningKn: 'ಪಕ್ಷಗಾರರ ಪರಸ್ಪರ ಒಪ್ಪಿಗೆಯಿಂದ ಹಳೆಯ ಒಪ್ಪಂದದ ಬದಲು ಹೊಸ ಒಪ್ಪಂದ ಮಾಡಿಕೊಳ್ಳುವುದು "Novation", ಒಪ್ಪಂದ ರದ್ದುಪಡಿಸುವುದು "Rescission", ಮತ್ತು ಷರತ್ತು ತಿದ್ದುಪಡಿ ಮಾಡುವುದು "Alteration".',
    meaningEn: 'Mutual substitution of a new contract for an old one (novation), cancellation of a contract (rescission), or modification of terms (alteration), discharging the original agreement.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 62'
  },
  {
    id: 'cnt-quasi-contract',
    category: 'CONTRACT_FAMILY',
    termEn: 'Quasi-Contract (Unjust Enrichment)',
    termKn: 'ಅರ್ಧ-ಒಪ್ಪಂದ (ಅನ್ಯಾಯದ ಲಾಭ ತಡೆ)',
    meaningKn: 'ಪಕ್ಷಗಳ ನಡುವೆ ಔಪಚಾರಿಕ ಒಪ್ಪಂದ ಇಲ್ಲದಿದ್ದರೂ, ತಪ್ಪಾಗಿ ಇನ್ನೊಬ್ಬರ ಖಾತೆಗೆ ಹಣ ವರ್ಗಾವಣೆಯಾದಂತಹ ಸಂದರ್ಭದಲ್ಲಿ ಅನ್ಯಾಯದ ಲಾಭ ತಡೆಯಲು ಹಣ ಮರಳಿಸುವಂತೆ ಕಾನೂನು ವಿಧಿಸುವ ಬಾಧ್ಯತೆ.',
    meaningEn: 'Law-imposed obligation resembling a contract to prevent unjust enrichment—such as returning money paid by mistake or compensating for non-gratuitous benefits.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 68–72'
  },
  {
    id: 'cnt-quantum-meruit',
    category: 'CONTRACT_FAMILY',
    termEn: 'Quantum Meruit',
    termKn: 'ಮಾಡಿದ ಕೆಲಸಕ್ಕೆ ತಕ್ಕ ನ್ಯಾಯಯುತ ಪ್ರತಿಫಲ',
    meaningKn: '“ಎಷ್ಟು ಕೆಲಸ ಮಾಡಿದರೋ ಅಷ್ಟಕ್ಕೆ ತಕ್ಕ ಬೆಲೆ” — ಒಪ್ಪಂದ ಅರ್ಧದಲ್ಲೇ ರದ್ದಾದಾಗ ಅಥವಾ ನಿಗದಿತ ದರವಿಲ್ಲದೆ ಸೇವೆ ಪಡೆದಾಗ, ಈಗಾಗಲೇ ಪೂರೈಸಿದ ಕೆಲಸಕ್ಕೆ ಸಮಂಜಸ ಪರಿಹಾರ ಪಡೆಯುವ ಹಕ್ಕು.',
    meaningEn: '"As much as earned"—entitles a party who lawfully rendered services or work not intended to be gratuitous to recover reasonable remuneration.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 70'
  },
  {
    id: 'cnt-liquidated-damages',
    category: 'CONTRACT_FAMILY',
    termEn: 'Liquidated Damages vs. Penalty',
    termKn: 'ಪೂರ್ವನಿಗದಿತ ಪರಿಹಾರ ಮತ್ತು ದಂಡ',
    meaningKn: 'ಒಪ್ಪಂದ ಉಲ್ಲಂಘನೆಯಾದಾಗ ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತವನ್ನು ಒಪ್ಪಂದದಲ್ಲೇ ನಮೂದಿಸಿದ್ದರೂ, ಭಾರತೀಯ ಕಾನೂನಿನಡಿ ನ್ಯಾಯಾಲಯವು ನಮೂದಿಸಿದ ಗರಿಷ್ಠ ಮಿತಿಯೊಳಗೆ "ಸಮಂಜಸ ಪರಿಹಾರ" ಮಾತ್ರ ನೀಡುತ್ತದೆ.',
    meaningEn: 'Where a contract names a sum payable on breach (pre-estimated damages or penalty), Indian courts award reasonable compensation not exceeding the stipulated ceiling.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 74'
  },
  {
    id: 'cnt-unliquidated-damages',
    category: 'CONTRACT_FAMILY',
    termEn: 'Compensatory Damages & Remoteness',
    termKn: 'ನಷ್ಟ ಪರಿಹಾರ ಮತ್ತು ದೂರದ ನಷ್ಟದ ಮಿತಿ',
    meaningKn: 'ಒಪ್ಪಂದ ಉಲ್ಲಂಘನೆಯಿಂದ ಸಹಜವಾಗಿ ಉಂಟಾದ ನೇರ ನಷ್ಟಕ್ಕೆ ಮಾತ್ರ ಪರಿಹಾರ ಸಿಗುತ್ತದೆ; ಪರೋಕ್ಷ ಅಥವಾ ತೀರಾ ದೂರದ (Remote) ನಷ್ಟಕ್ಕೆ ಪರಿಹಾರ ಸಿಗುವುದಿಲ್ಲ.',
    meaningEn: 'Compensation for breach covers losses arising naturally in the usual course of things or contemplated by parties at contracting—not remote or indirect losses.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 73; Hadley v. Baxendale (1854)'
  },
  {
    id: 'cnt-indemnity',
    category: 'CONTRACT_FAMILY',
    termEn: 'Contract of Indemnity',
    termKn: 'ನಷ್ಟಭರ್ತಿ ಒಪ್ಪಂದ (Indemnity)',
    meaningKn: 'ಒಂದು ಪಕ್ಷದ ಅಥವಾ ಮೂರನೇ ವ್ಯಕ್ತಿಯ ನಡವಳಿಕೆಯಿಂದ ಉಂಟಾಗುವ ನಷ್ಟದಿಂದ ಇನ್ನೊಂದು ಪಕ್ಷವನ್ನು ರಕ್ಷಿಸಿ ಭರ್ತಿ ಮಾಡಿಕೊಡುವ ಭರವಸೆಯ ಒಪ್ಪಂದ (ಉದಾ: ವಾಹನ/ಅಗ್ನಿ ವಿಮೆ).',
    meaningEn: 'A contract by which one party promises to save the other from loss caused by the conduct of the promisor or any third person.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 124–125'
  },
  {
    id: 'cnt-guarantee-surety',
    category: 'CONTRACT_FAMILY',
    termEn: 'Contract of Guarantee & Surety',
    termKn: 'ಖಾತರಿ ಒಪ್ಪಂದ ಮತ್ತು ಜಾಮೀನುದಾರ (Guarantor)',
    meaningKn: 'ಮೂಲ ಸಾಲಗಾರರು ಹಣ ಪಾವತಿಸಲು ವಿಫಲರಾದರೆ ತಾನು ಆ ಬಾಧ್ಯತೆಯನ್ನು ಪಾವತಿಸುವುದಾಗಿ ಮೂರನೇ ವ್ಯಕ್ತಿ (Surety/Guarantor) ನೀಡುವ ತ್ರಿಪಕ್ಷೀಯ ಭರವಸೆ; ಜಾಮೀನುದಾರನ ಹೊಣೆ ಸಾಲಗಾರನ ಹೊಣೆಗೆ ಸಮಾನ.',
    meaningEn: 'Tripartite contract where a Surety undertakes to discharge a third person’s liability upon default; the surety’s liability is co-extensive with the principal debtor’s unless agreed otherwise.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 126–128'
  },
  {
    id: 'cnt-bailment',
    category: 'CONTRACT_FAMILY',
    termEn: 'Bailment (Bailor & Bailee)',
    termKn: 'ವಸ್ತು ಸುಪರ್ದಿ ಒಪ್ಪಂದ (Bailment)',
    meaningKn: 'ದುರಸ್ತಿ, ದಾಸ್ತಾನು ಅಥವಾ ಸಾಗಣೆಯಂತಹ ನಿರ್ದಿಷ್ಟ ಉದ್ದೇಶಕ್ಕಾಗಿ ವಸ್ತುವನ್ನು ಒಬ್ಬರು (Bailor) ಇನ್ನೊಬ್ಬರ (Bailee) ವಶಕ್ಕೆ ನೀಡಿ, ಕೆಲಸ ಮುಗಿದ ಮೇಲೆ ಮರಳಿ ಪಡೆಯುವ ಒಪ್ಪಂದ.',
    meaningEn: 'Delivery of movable goods by one person to another for a specific purpose upon a contract that they shall be returned or disposed of once the purpose is accomplished.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 148–171'
  },
  {
    id: 'cnt-pledge',
    category: 'CONTRACT_FAMILY',
    termEn: 'Pledge (Pawnor & Pawnee)',
    termKn: 'ಚರಾಸ್ತಿ ಅಡಮಾನ / ಗಿರವಿ (Pledge)',
    meaningKn: 'ಸಾಲ ಮರುಪಾವತಿಗೆ ಭದ್ರತೆಯಾಗಿ ಚಿನ್ನ, ಆಭರಣ ಅಥವಾ ಇತರ ಚರಾಸ್ತಿಯನ್ನು ಸಾಲದಾತರಿಗೆ ವಶಕ್ಕೆ ಒಪ್ಪಿಸುವ ವಿಶೇಷ ಬಗೆಯ ಬೇಲ್‌ಮೆಂಟ್ ಒಪ್ಪಂದ.',
    meaningEn: 'Bailment of movable goods (such as gold jewellery) as security for payment of a debt or performance of a promise, carrying right of sale upon notice after default.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 172–179'
  },
  {
    id: 'cnt-lien',
    category: 'CONTRACT_FAMILY',
    termEn: 'Particular Lien & General Lien',
    termKn: 'ನಿರ್ದಿಷ್ಟ ಮತ್ತು ಸಾಮಾನ್ಯ ವಶ-ಧಾರಣಾ ಹಕ್ಕು (Lien)',
    meaningKn: 'ದುರಸ್ತಿ ಅಥವಾ ಸೇವಾ ಶುಲ್ಕ ಪಾವತಿಸುವವರೆಗೆ ಆ ನಿರ್ದಿಷ್ಟ ವಸ್ತುವನ್ನು ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುವ ಹಕ್ಕು "Particular Lien"; ಬ್ಯಾಂಕರ್‌ಗಳು, ದಲ್ಲಾಳಿಗಳು ಮತ್ತು ವಕೀಲರಿಗೆ ಸಾಮಾನ್ಯ ಬಾಕಿಗೆ ವಸ್ತು ಹಿಡಿದಿಡುವ "General Lien" ಇರುತ್ತದೆ.',
    meaningEn: 'Particular lien lets a bailee retain specific goods until service charges for them are paid; general lien enables bankers, factors, and attorneys to retain goods for general balance of account.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 170–171'
  },
  {
    id: 'cnt-agency-ratification',
    category: 'CONTRACT_FAMILY',
    termEn: 'Contract of Agency & Ratification',
    termKn: 'ಪ್ರತಿನಿಧಿತ್ವ ಒಪ್ಪಂದ (Agency) ಮತ್ತು ಅನುಮೋದನೆ',
    meaningKn: 'ಮಾಲೀಕರ (Principal) ಪರವಾಗಿ ಮೂರನೇ ವ್ಯಕ್ತಿಗಳೊಂದಿಗೆ ವ್ಯವಹರಿಸಲು ಪ್ರತಿನಿಧಿಯನ್ನು (Agent) ನೇಮಿಸುವ ಸಂಬಂಧ; ಪೂರ್ವಾನುಮತಿಯಿಲ್ಲದೆ ಮಾಡಿದ ಕೆಲಸವನ್ನು ನಂತರ ಮಾಲೀಕರು ಒಪ್ಪಿಕೊಂಡರೆ ಅದು "Ratification".',
    meaningEn: 'Legal relationship where an Agent acts for and binds a Principal in dealings with third parties; subsequent approval of an unauthorised act operates retrospectively as Ratification.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 182 & 196'
  },
  {
    id: 'cnt-condition-warranty',
    category: 'CONTRACT_FAMILY',
    termEn: 'Condition vs. Warranty (Sale of Goods)',
    termKn: 'ಮುಖ್ಯ ಷರತ್ತು ಮತ್ತು ಪೂರಕ ಭರವಸೆ (Condition vs. Warranty)',
    meaningKn: 'ವಸ್ತು ಖರೀದಿಯ ಮೂಲ ಉದ್ದೇಶಕ್ಕೆ ಅತ್ಯಗತ್ಯವಾದ ಷರತ್ತು "Condition" (ಉಲ್ಲಂಘಿಸಿದರೆ ವಸ್ತು ಮರಳಿಸಿ ಒಪ್ಪಂದ ರದ್ದುಪಡಿಸಬಹುದು); ಪೂರಕ ಭರವಸೆ "Warranty" (ಉಲ್ಲಂಘಿಸಿದರೆ ಪರಿಹಾರ/ದುರಸ್ತಿ ಮಾತ್ರ ಕೇಳಬಹುದು).',
    meaningEn: 'Breach of a Condition (essential to the main purpose of sale) entitles the buyer to reject goods and repudiate the contract; breach of a Warranty gives a right to damages only.',
    lawRef: 'Sale of Goods Act, 1930 — Sec. 12'
  },
  {
    id: 'cnt-unpaid-seller',
    category: 'CONTRACT_FAMILY',
    termEn: 'Unpaid Seller’s Rights',
    termKn: 'ಹಣ ಪಡೆಯದ ಮಾರಾಟಗಾರನ ಹಕ್ಕುಗಳು',
    meaningKn: 'ಸರಕಿನ ಪೂರ್ಣ ಬೆಲೆ ಸಿಗದಿದ್ದಾಗ ಅಥವಾ ಚೆಕ್ ಬೌನ್ಸ್ ಆದಾಗ, ಮಾರಾಟಗಾರರಿಗೆ ಸರಕು ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುವ (Lien), ಸಾಗಣೆಯಲ್ಲೇ ತಡೆಯುವ (Stoppage in Transit) ಮತ್ತು ಮರುಮಾರಾಟ ಮಾಡುವ ಹಕ್ಕುಗಳಿರುತ್ತವೆ.',
    meaningEn: 'Statutory remedies of a seller who has not received full price—including lien over goods, stoppage in transit upon buyer’s insolvency, and limited right of resale.',
    lawRef: 'Sale of Goods Act, 1930 — Secs. 45–54'
  },
  {
    id: 'cnt-partnership-agency',
    category: 'CONTRACT_FAMILY',
    termEn: 'Partnership & Mutual Agency',
    termKn: 'ಪಾಲುದಾರಿಕೆ ಸಂಸ್ಥೆ ಮತ್ತು ಪರಸ್ಪರ ಪ್ರತಿನಿಧಿತ್ವ',
    meaningKn: 'ವ್ಯಾಪಾರದ ಲಾಭ ಹಂಚಿಕೊಳ್ಳಲು ಇಬ್ಬರು ಅಥವಾ ಹೆಚ್ಚು ವ್ಯಕ್ತಿಗಳ ಒಪ್ಪಂದ; ಪ್ರತಿ ಪಾಲುದಾರನೂ ಸಂಸ್ಥೆಯ ಮಾಲೀಕನೂ ಹೌದು ಮತ್ತು ಇತರ ಪಾಲುದಾರರ ಏಜೆಂಟ್ ಸಹ ಹೌದು (ಅನಿಯಮಿತ ಜಂಟಿ ಹೊಣೆಗಾರಿಕೆ).',
    meaningEn: 'Relation between persons agreeing to share business profits carried on by all or any acting for all; mutual agency binds all partners with joint and several unlimited liability.',
    lawRef: 'Indian Partnership Act, 1932 — Secs. 4, 18 & 25'
  },
  {
    id: 'cnt-llp',
    category: 'CONTRACT_FAMILY',
    termEn: 'Limited Liability Partnership (LLP)',
    termKn: 'ಸೀಮಿತ ಹೊಣೆಗಾರಿಕೆ ಪಾಲುದಾರಿಕೆ (LLP)',
    meaningKn: 'ಪ್ರತ್ಯೇಕ ಕಾನೂನು ಅಸ್ತಿತ್ವ ಹೊಂದಿರುವ ವ್ಯಾಪಾರ ಸಂಸ್ಥೆ; ಇಲ್ಲಿ ಪಾಲುದಾರರ ವೈಯಕ್ತಿಕ ಆಸ್ತಿ ಸುರಕ್ಷಿತವಾಗಿದ್ದು, ಒಬ್ಬ ಪಾಲುದಾರನ ತಪ್ಪು/ವಂಚನೆಗೆ ಇನ್ನೊಬ್ಬ ಪಾಲುದಾರ ವೈಯಕ್ತಿಕವಾಗಿ ಹೊಣೆಯಾಗುವುದಿಲ್ಲ.',
    meaningEn: 'A body corporate with separate legal personality where partners’ liability is limited to their agreed contribution, shielding them from another partner’s unauthorised misconduct.',
    lawRef: 'Limited Liability Partnership Act, 2008 — Secs. 3 & 28'
  },
  {
    id: 'cnt-tort-definition',
    category: 'CONTRACT_FAMILY',
    termEn: 'Tort (Civil Wrong)',
    termKn: 'ಟಾರ್ಟ್ / ಸಿವಿಲ್ ಅಪಕೃತ್ಯ (Tort)',
    meaningKn: 'ಒಪ್ಪಂದದ ಉಲ್ಲಂಘನೆಯಲ್ಲದಿದ್ದರೂ, ಕಾನೂನು ವಿಧಿಸಿದ ಸಾರ್ವತ್ರಿಕ ಕರ್ತವ್ಯವನ್ನು ಉಲ್ಲಂಘಿಸಿ ಇನ್ನೊಬ್ಬರ ಹಕ್ಕಿಗೆ ಧಕ್ಕೆ ತರುವ ಸಿವಿಲ್ ತಪ್ಪು; ಇದಕ್ಕೆ ಅನಿರ್ದಿಷ್ಟ ನಷ್ಟ ಪರಿಹಾರ (Unliquidated Damages) ಪಡೆಯಬಹುದು.',
    meaningEn: 'A civil wrong independent of contract arising from breach of a general legal duty towards persons generally, redressible primarily by an action for unliquidated damages.',
    lawRef: 'Law of Torts — General Principles'
  },
  {
    id: 'cnt-negligence-tort',
    category: 'CONTRACT_FAMILY',
    termEn: 'Tort of Negligence',
    termKn: 'ನಿರ್ಲಕ್ಷ್ಯದ ಸಿವಿಲ್ ಅಪಕೃತ್ಯ (Negligence)',
    meaningKn: 'ಕಾನೂನುಬದ್ಧ ಎಚ್ಚರಿಕೆಯ ಕರ್ತವ್ಯ (Duty of Care) ಹೊಂದಿದ್ದರೂ ಅದನ್ನು ಪಾಲಿಸದೆ ಅಜಾಗರೂಕತೆ ತೋರಿ, ಅದರಿಂದ ವಾದಿಗೆ ನೇರ ಹಾನಿಯಾದಾಗ ಪರಿಹಾರ ಹೊಣೆಗಾರಿಕೆ ಉಂಟಾಗುತ್ತದೆ.',
    meaningEn: 'Actionable tort established upon proving three elements: legal duty of care owed to the plaintiff, breach of that duty, and consequential foreseeable damage.',
    lawRef: 'Law of Torts; Donoghue v. Stevenson (1932)'
  },
  {
    id: 'cnt-contributory-negligence',
    category: 'CONTRACT_FAMILY',
    termEn: 'Contributory Negligence',
    termKn: 'ಸಂತ್ರಸ್ತನ ಸಹ-ನಿರ್ಲಕ್ಷ್ಯ (Contributory Negligence)',
    meaningKn: 'ಅಪಘಾತ ಅಥವಾ ಹಾನಿಗೆ ಪ್ರತಿವಾದಿಯ ಜೊತೆಗೆ ಸ್ವತಃ ವಾದಿಯ ಅಜಾಗರೂಕತೆಯೂ ಭಾಗಶಃ ಕಾರಣವಾಗಿದ್ದರೆ, ವಾದಿಯ ತಪ್ಪಿನ ಪ್ರಮಾಣಕ್ಕೆ ಅನುಗುಣವಾಗಿ ನಷ್ಟ ಪರಿಹಾರವನ್ನು ಕಡಿತಗೊಳಿಸಬಹುದು.',
    meaningEn: 'Partial defence where the plaintiff’s own failure to take reasonable personal care contributed to the injury, resulting in proportionate reduction of damages.',
    lawRef: 'Law of Torts — General Defences'
  },
  {
    id: 'cnt-strict-liability',
    category: 'CONTRACT_FAMILY',
    termEn: 'Strict Liability (Rylands v. Fletcher)',
    termKn: 'ಕಠಿಣ ಹೊಣೆಗಾರಿಕೆ ಸಿದ್ಧಾಂತ (Strict Liability)',
    meaningKn: 'ತನ್ನ ಭೂಮಿಯಲ್ಲಿ ಅಪಾಯಕಾರಿ ವಸ್ತುವನ್ನು ಸಂಗ್ರಹಿಸಿಟ್ಟು ಅದು ಹೊರಚೆಲ್ಲಿ ನೆರೆಯವರಿಗೆ ಹಾನಿಯಾದರೆ, ನಿರ್ಲಕ್ಷ್ಯ ಇಲ್ಲದಿದ್ದರೂ ಮಾಲೀಕ ಹೊಣೆಯಾಗುತ್ತಾನೆ (ಪ್ರಕೃತಿ ವಿಕೋಪ, ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಕೃತ್ಯ ಅಪವಾದ).',
    meaningEn: 'Imposes no-fault liability on a person who brings a dangerous thing onto land for non-natural use if it escapes and causes damage, subject to defences like Act of God.',
    lawRef: 'Law of Torts; Rylands v. Fletcher (1868)'
  },
  {
    id: 'cnt-absolute-liability',
    category: 'CONTRACT_FAMILY',
    termEn: 'Absolute Liability (M.C. Mehta Rule)',
    termKn: 'ಸಂಪೂರ್ಣ ಹೊಣೆಗಾರಿಕೆ ಸಿದ್ಧಾಂತ (Absolute Liability)',
    meaningKn: 'ಭಾರತೀಯ ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ರೂಪಿಸಿದ ಕಠಿಣ ನಿಯಮ: ಅಪಾಯಕಾರಿ ಅಥವಾ ವಿಷಕಾರಿ ಕೈಗಾರಿಕೆ ನಡೆಸುವ ಉದ್ಯಮದಿಂದ ಅನಿಲ ಸೋರಿಕೆ/ಹಾನಿಯಾದರೆ ಯಾವುದೇ ಅಪವಾದವಿಲ್ಲದೆ ಸಂಪೂರ್ಣ ಪರಿಹಾರ ನೀಡಲೇಬೇಕು.',
    meaningEn: 'Indian Supreme Court rule imposing unconditional, exception-free liability on enterprises engaged in hazardous or inherently dangerous industries, with damages linked to enterprise capacity.',
    lawRef: 'Law of Torts; M.C. Mehta v. Union of India (1987)'
  },
  {
    id: 'cnt-vicarious-liability',
    category: 'CONTRACT_FAMILY',
    termEn: 'Vicarious Liability',
    termKn: 'ಪರೋಕ್ಷ ಹೊಣೆಗಾರಿಕೆ (Vicarious Liability)',
    meaningKn: 'ನೌಕರ, ಏಜೆಂಟ್ ಅಥವಾ ಪಾಲುದಾರನು ತನ್ನ ಅಧಿಕೃತ ಕರ್ತವ್ಯದ ಅವಧಿಯಲ್ಲಿ ಮಾಡಿದ ಅಪಕೃತ್ಯದಿಂದ ಇನ್ನೊಬ್ಬರಿಗೆ ಹಾನಿಯಾದಾಗ, ಮಾಲೀಕ ಅಥವಾ ಸಂಸ್ಥೆಯ ಮೇಲೂ ಬೀಳುವ ಕಾನೂನು ಹೊಣೆಗಾರಿಕೆ.',
    meaningEn: 'Indirect legal responsibility imposed on an employer, principal, or partner for torts committed by an employee, agent, or co-partner in the course of employment/business.',
    lawRef: 'Law of Torts — Master–Servant & Agency'
  },
  {
    id: 'cnt-nuisance',
    category: 'CONTRACT_FAMILY',
    termEn: 'Private & Public Nuisance',
    termKn: 'ಖಾಸಗಿ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಉಪದ್ರವ (Nuisance)',
    meaningKn: 'ಅತಿಯಾದ ಶಬ್ದ, ಹೊಗೆ, ದುರ್ವಾಸನೆ ಅಥವಾ ಕೊಳಚೆಯ ಮೂಲಕ ನೆರೆಯವರ ಆಸ್ತಿ ಅನುಭೋಗಕ್ಕೆ ಅಡ್ಡಿಪಡಿಸುವುದು ಖಾಸಗಿ ಉಪದ್ರವ; ಇಡೀ ಸಾರ್ವಜನಿಕ ಸಮುದಾಯದ ಆರೋಗ್ಯ/ಸಂಚಾರಕ್ಕೆ ತೊಂದರೆ ಕೊಡುವುದು ಸಾರ್ವಜನಿಕ ಉಪದ್ರವ.',
    meaningEn: 'Unlawful interference with a person’s enjoyment of land (private nuisance) or an act causing common injury, danger, or annoyance to the public at large (public nuisance).',
    lawRef: 'Law of Torts; CPC Sec. 91; BNS, 2023 — Sec. 270'
  },
  {
    id: 'cnt-trespass-land-goods',
    category: 'CONTRACT_FAMILY',
    termEn: 'Trespass to Land & Goods',
    termKn: 'ಭೂಮಿ ಮತ್ತು ವಸ್ತುಗಳ ಮೇಲಿನ ಅತಿಕ್ರಮಣ',
    meaningKn: 'ಕಾನೂನುಬದ್ಧ ಅನುಮತಿಯಿಲ್ಲದೆ ಇನ್ನೊಬ್ಬರ ಸ್ವಾಧೀನದ ಭೂಮಿಗೆ ಪ್ರವೇಶಿಸುವುದು ಅಥವಾ ಅವರ ಚರಾಸ್ತಿಯಲ್ಲಿ ನೇರ ಹಸ್ತಕ್ಷೇಪ ಮಾಡುವುದು — ಇದರಿಂದ ಆರ್ಥಿಕ ನಷ್ಟವಾಗದಿದ್ದರೂ ದಾವೆ ಹೂಡಬಹುದು.',
    meaningEn: 'Direct, intentional, and unauthorised physical intrusion onto another’s land or interference with goods in their possession; actionable even without proof of actual damage.',
    lawRef: 'Law of Torts'
  },
  {
    id: 'cnt-assault-battery',
    category: 'CONTRACT_FAMILY',
    termEn: 'Assault & Battery (Tort)',
    termKn: 'ಹಲ್ಲೆಯ ಭೀತಿ (Assault) ಮತ್ತು ದೈಹಿಕ ಸ್ಪರ್ಶ (Battery)',
    meaningKn: 'ತಕ್ಷಣದ ದೈಹಿಕ ಬಲಪ್ರಯೋಗದ ಭಯ ಹುಟ್ಟಿಸುವ ಸನ್ನೆ ಅಥವಾ ಕೃತ್ಯ "Assault"; ಕಾನೂನುಬದ್ಧ ಕಾರಣವಿಲ್ಲದೆ ಇನ್ನೊಬ್ಬರ ದೇಹದ ಮೇಲೆ ಉದ್ದೇಶಪೂರ್ವಕ ಬಲಪ್ರಯೋಗ/ಹೊಡೆತ ನಡೆಸುವುದು "Battery".',
    meaningEn: 'Assault creates reasonable apprehension of imminent unlawful physical contact, whereas Battery is the actual intentional application of unlawful force to another person.',
    lawRef: 'Law of Torts'
  },
  {
    id: 'cnt-false-imprisonment',
    category: 'CONTRACT_FAMILY',
    termEn: 'False Imprisonment',
    termKn: 'ಕಾನೂನುಬಾಹಿರ ಬಂಧನದ ಸಿವಿಲ್ ಅಪಕೃತ್ಯ',
    meaningKn: 'ಯಾವುದೇ ಕಾನೂನುಬದ್ಧ ಅಧಿಕಾರವಿಲ್ಲದೆ ವ್ಯಕ್ತಿಯ ಸಂಚಾರ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ಅಲ್ಪಕಾಲವಾದರೂ ಸಂಪೂರ್ಣವಾಗಿ ನಿರ್ಬಂಧಿಸುವುದು; ಇದಕ್ಕೆ ಸಿವಿಲ್ ಪರಿಹಾರ ಮತ್ತು ಸಾಂವಿಧಾನಿಕ ಪರಿಹಾರ ಎರಡೂ ಲಭ್ಯ.',
    meaningEn: 'Total restraint of a person’s liberty of movement without lawful justification for any length of time; actionable in tort and via constitutional compensation.',
    lawRef: 'Law of Torts; Bhim Singh v. State of J&K (1985)'
  },
  {
    id: 'cnt-malicious-prosecution',
    category: 'CONTRACT_FAMILY',
    termEn: 'Malicious Prosecution',
    termKn: 'ದುರುದ್ದೇಶಪೂರಿತ ಮೊಕದ್ದಮೆ ಹೂಡುವಿಕೆ',
    meaningKn: 'ಸೂಕ್ತ ಕಾರಣವಿಲ್ಲದೆ ಕೇವಲ ದ್ವೇಷ ಅಥವಾ ಕಿರುಕುಳಕ್ಕಾಗಿ ಸುಳ್ಳು ಕ್ರಿಮಿನಲ್ ಕೇಸ್ ದಾಖಲಿಸಿ, ನಂತರ ಆರೋಪಿ ಖುಲಾಸೆಯಾದಾಗ ಗೌರವ ಹಾಗೂ ಹಣಕಾಸಿನ ನಷ್ಟಕ್ಕೆ ಪರಿಹಾರ ಕೋರಿ ಹೂಡುವ ಸಿವಿಲ್ ದಾವೆ.',
    meaningEn: 'Tort claim for damages where the defendant initiated criminal proceedings without reasonable and probable cause, with malice, and the proceedings ended in the plaintiff’s favour.',
    lawRef: 'Law of Torts; Limitation Act — Art. 74 (1 Year)'
  },
  {
    id: 'cnt-civil-defamation',
    category: 'CONTRACT_FAMILY',
    termEn: 'Civil Defamation (Libel & Slander)',
    termKn: 'ಸಿವಿಲ್ ಮಾನನಷ್ಟ (ಲಿಖಿತ ಮತ್ತು ಮೌಖಿಕ)',
    meaningKn: 'ಬರಹ, ಮುದ್ರಣ, ವೀಡಿಯೋ ಅಥವಾ ಸೋಶಿಯಲ್ ಮೀಡಿಯಾ ಪೋಸ್ಟ್‌ನಂತಹ ಶಾಶ್ವತ ರೂಪದ ಮಾನನಷ್ಟ "Libel", ಮತ್ತು ಮೌಖಿಕ ಮಾತಿನ ಮಾನನಷ್ಟ "Slander"; ಸತ್ಯ, ನ್ಯಾಯೋಚಿತ ಟೀಕೆ ಮತ್ತು ವಿಶೇಷಾಧಿಕಾರ ಇದಕ್ಕೆ ರಕ್ಷಣೆಗಳು.',
    meaningEn: 'False publication lowering a person’s reputation—permanent form (writing, video, online posts) is Libel and spoken form is Slander; truth and fair comment are defences.',
    lawRef: 'Law of Torts; Limitation Act — Arts. 75–76 (1 Year)'
  },
  {
    id: 'cnt-conversion-detinue',
    category: 'CONTRACT_FAMILY',
    termEn: 'Conversion (Trover) & Detinue',
    termKn: 'ಚರಾಸ್ತಿ ಅಕ್ರಮ ಸ್ವಾಧೀನ ಮತ್ತು ಮರಳಿಸದಿರುವಿಕೆ',
    meaningKn: 'ಇನ್ನೊಬ್ಬರ ಚರಾಸ್ತಿಯನ್ನು ತನ್ನದೇ ಆಸ್ತಿಯಂತೆ ಅಕ್ರಮವಾಗಿ ಬಳಸುವುದು ಅಥವಾ ಮಾರಾಟ ಮಾಡುವುದು "Conversion"; ಕೇಳಿದರೂ ವಸ್ತುವನ್ನು ಮರಳಿಸದೆ ಅಕ್ರಮವಾಗಿ ತಡೆಹಿಡಿಯುವುದು "Detinue".',
    meaningEn: 'Conversion is intentional dealing with another’s goods inconsistent with their ownership; Detinue is wrongful refusal to return goods upon lawful demand.',
    lawRef: 'Law of Torts; Specific Relief Act — Secs. 7–8'
  },
  {
    id: 'cnt-act-of-god',
    category: 'CONTRACT_FAMILY',
    termEn: 'Act of God (Vis Major) & Inevitable Accident',
    termKn: 'ಪ್ರಕೃತಿ ವಿಕೋಪ (Vis Major) ಮತ್ತು ಅನಿವಾರ್ಯ ಅಪಘಾತ',
    meaningKn: 'ಮಾನವನ ಹಸ್ತಕ್ಷೇಪವಿಲ್ಲದೆ ಸಂಭವಿಸಿದ ಅಸಾಧಾರಣ ಪ್ರಕೃತಿ ವಿಕೋಪ (ಚಂಡಮಾರುತ, ಭೂಕಂಪ) ಅಥವಾ ಎಲ್ಲಾ ಮುನ್ನೆಚ್ಚರಿಕೆ ವಹಿಸಿಯೂ ತಡೆಯಲಾಗದ ಅನಿವಾರ್ಯ ಅಪಘಾತ ಟಾರ್ಟ್ ಹೊಣೆಗಾರಿಕೆಯಿಂದ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ.',
    meaningEn: 'Extraordinary natural forces beyond human foresight (Vis Major) or an unavoidable accident occurring despite ordinary care serve as general defences in tort law.',
    lawRef: 'Law of Torts — General Defences'
  },
  {
    id: 'cnt-nervous-shock',
    category: 'CONTRACT_FAMILY',
    termEn: 'Nervous Shock & Remoteness of Damage',
    termKn: 'ತೀವ್ರ ಮಾನಸಿಕ ಆಘಾತ ಮತ್ತು ಹಾನಿಯ ನಿರೀಕ್ಷಿತತೆ',
    meaningKn: 'ಪ್ರತಿವಾದಿಯ ನಿರ್ಲಕ್ಷ್ಯದಿಂದ ಉಂಟಾದ ಭೀಕರ ದೃಶ್ಯ ಅಥವಾ ಘಟನೆಯಿಂದ ವೈದ್ಯಕೀಯವಾಗಿ ದೃಢಪಡುವ ಮಾನಸಿಕ ಆಘಾತ ಉಂಟಾಗಿ, ಆ ಹಾನಿ ಸಮಂಜಸವಾಗಿ ನಿರೀಕ್ಷಿಸಬಹುದಾದುದಾಗಿದ್ದರೆ ಪರಿಹಾರ ಪಡೆಯಬಹುದು.',
    meaningEn: 'Recognised psychiatric injury caused by negligent shock is compensable if it satisfies the test of reasonable foreseeability laid down in Wagon Mound.',
    lawRef: 'Law of Torts; Overseas Tankship (Wagon Mound, 1961)'
  }
];