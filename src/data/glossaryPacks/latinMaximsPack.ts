import type { GlossaryPackTerm } from './types';

export const LATIN_MAXIMS_GLOSSARY_PACK: readonly GlossaryPackTerm[] = [
  {
    id: 'maxim-audi-alteram-partem',
    category: 'LATIN_MAXIMS',
    termEn: 'Audi Alteram Partem',
    termKn: 'ಇನ್ನೊಂದು ಪಕ್ಷದ ಮಾತನ್ನೂ ಕೇಳು',
    meaningKn: 'ಯಾವುದೇ ವ್ಯಕ್ತಿಯ ವಿರುದ್ಧ ಪ್ರತಿಕೂಲ ಆದೇಶ ನೀಡುವ ಮುನ್ನ ಆತನಿಗೆ ನೋಟಿಸ್ ನೀಡಿ ತನ್ನ ವಾದ ಮಂಡಿಸಲು ನ್ಯಾಯೋಚಿತ ಅವಕಾಶ ನೀಡಲೇಬೇಕು ಎಂಬ ನೈಸರ್ಗಿಕ ನ್ಯಾಯದ ತತ್ವ.',
    meaningEn: '"Hear the other side"—no person should be condemned or subjected to an adverse order without notice and a fair opportunity of being heard.',
    lawRef: 'Natural Justice; Maneka Gandhi (1978)'
  },
  {
    id: 'maxim-nemo-judex',
    category: 'LATIN_MAXIMS',
    termEn: 'Nemo Judex in Causa Sua',
    termKn: 'ತನ್ನದೇ ಪ್ರಕರಣದಲ್ಲಿ ಯಾರೂ ನ್ಯಾಯಾಧೀಶರಾಗುವಂತಿಲ್ಲ',
    meaningKn: 'ಯಾವುದೇ ಪ್ರಕರಣದಲ್ಲಿ ವೈಯಕ್ತಿಕ ಅಥವಾ ಆರ್ಥಿಕ ಹಿತಾಸಕ್ತಿ ಇರುವ ವ್ಯಕ್ತಿಯು ಆ ಪ್ರಕರಣದ ತೀರ್ಪುಗಾರನಾಗಿರಬಾರದು ಎಂಬ ಪಕ್ಷಪಾತ ವಿರೋಧಿ (Rule against Bias) ತತ್ವ.',
    meaningEn: '"No one should be a judge in their own cause"—the foundational rule against personal, pecuniary, or institutional bias.',
    lawRef: 'Natural Justice; A.K. Kraipak (1969)'
  },
  {
    id: 'maxim-ignorantia-juris',
    category: 'LATIN_MAXIMS',
    termEn: 'Ignorantia Juris Non Excusat',
    termKn: 'ಕಾನೂನಿನ ಅಜ್ಞಾನವು ಕ್ಷಮಾರ್ಹವಲ್ಲ',
    meaningKn: 'ದೇಶದ ಕಾನೂನು ತನಗೆ ಗೊತ್ತಿರಲಿಲ್ಲ ಎಂಬ ಕಾರಣ ನೀಡಿ ಯಾರೂ ಕ್ರಿಮಿನಲ್ ಅಥವಾ ಸಿವಿಲ್ ಹೊಣೆಗಾರಿಕೆಯಿಂದ ತಪ್ಪಿಸಿಕೊಳ್ಳುವಂತಿಲ್ಲ (ಆದರೆ ವಾಸ್ತವಾಂಶದ ಪ್ರಾಮಾಣಿಕ ತಪ್ಪಿಗೆ ಸೀಮಿತ ವಿನಾಯಿತಿ ಇದೆ).',
    meaningEn: '"Ignorance of law is no excuse"—mistake of law does not absolve liability, though honest mistake of fact can be a defence.',
    lawRef: 'BNS, 2023 — Secs. 14 & 17'
  },
  {
    id: 'maxim-actus-reus',
    category: 'LATIN_MAXIMS',
    termEn: 'Actus Reus',
    termKn: 'ಅಪರಾಧ ಕೃತ್ಯ (ಬಾಹ್ಯ ಕ್ರಿಯೆ)',
    meaningKn: 'ಕಾನೂನಿನಿಂದ ನಿಷೇಧಿಸಲ್ಪಟ್ಟ ಬಾಹ್ಯ ಕ್ರಿಯೆ ಅಥವಾ ಕಾನೂನುಬದ್ಧ ಕರ್ತವ್ಯದ ಉಲ್ಲಂಘನೆ. ಕೇವಲ ಮನಸ್ಸಿನ ಯೋಚನೆ ಅಪರಾಧವಾಗುವುದಿಲ್ಲ; ಕೃತ್ಯ ನಡೆದಿರಬೇಕು.',
    meaningEn: 'The physical act or unlawful omission constituting the external element of a criminal offence.',
    lawRef: 'Criminal Law — General Principles (BNS, 2023)'
  },
  {
    id: 'maxim-mens-rea',
    category: 'LATIN_MAXIMS',
    termEn: 'Mens Rea',
    termKn: 'ದುರುದ್ದೇಶ (ಅಪರಾಧ ಮನಃಸ್ಥಿತಿ)',
    meaningKn: 'ಅಪರಾಧ ಮಾಡುವಾಗ ವ್ಯಕ್ತಿಯಲ್ಲಿದ್ದ ಕೆಟ್ಟ ಉದ್ದೇಶ, ಅರಿವು, ನಿರ್ಲಕ್ಷ್ಯ ಅಥವಾ ವಂಚನೆಯ ಮನಃಸ್ಥಿತಿ.',
    meaningEn: 'The guilty mind, wrongful intention, knowledge, or culpable recklessness accompanying an unlawful act.',
    lawRef: 'Criminal Law — General Principles (BNS, 2023)'
  },
  {
    id: 'maxim-actus-non-facit',
    category: 'LATIN_MAXIMS',
    termEn: 'Actus Non Facit Reum Nisi Mens Sit Rea',
    termKn: 'ದುರುದ್ದೇಶವಿಲ್ಲದೆ ಕೇವಲ ಕೃತ್ಯವು ಅಪರಾಧವಾಗದು',
    meaningKn: 'ವ್ಯಕ್ತಿಯ ಮನಸ್ಸಿನಲ್ಲಿ ಅಪರಾಧದ ಉದ್ದೇಶ (Mens Rea) ಇಲ್ಲದೆ ಕೇವಲ ಬಾಹ್ಯ ಕೃತ್ಯ ಮಾತ್ರ ನಡೆದರೆ ಸಾಮಾನ್ಯವಾಗಿ ಅದು ಅಪರಾಧವಾಗುವುದಿಲ್ಲ (Strict Liability ಕಾಯ್ದೆಗಳು ಹೊರತುಪಡಿಸಿ).',
    meaningEn: '"An act does not make a person guilty unless the mind is also guilty"—requiring both Actus Reus and Mens Rea unless excluded by statute.',
    lawRef: 'Criminal Law; State of Maharashtra v. M.H. George (1965)'
  },
  {
    id: 'maxim-ubi-jus-ibi-remedium',
    category: 'LATIN_MAXIMS',
    termEn: 'Ubi Jus Ibi Remedium',
    termKn: 'ಎಲ್ಲಿ ಹಕ್ಕಿದೆಯೋ ಅಲ್ಲಿ ಪರಿಹಾರವಿದೆ',
    meaningKn: 'ಕಾನೂನು ಒಬ್ಬ ವ್ಯಕ್ತಿಗೆ ಒಂದು ಹಕ್ಕನ್ನು ಮಾನ್ಯ ಮಾಡಿದಾಗ, ಆ ಹಕ್ಕಿನ ಉಲ್ಲಂಘನೆಯಾದರೆ ನ್ಯಾಯಾಲಯದ ಮೂಲಕ ಪರಿಹಾರ ಪಡೆಯುವ ಮಾರ್ಗವೂ ಇದ್ದೇ ಇರುತ್ತದೆ.',
    meaningEn: '"Where there is a legal right, there is a legal remedy"—courts provide redress whenever a recognised legal right is infringed.',
    lawRef: 'Law of Torts & CPC, 1908 — Sec. 9'
  },
  {
    id: 'maxim-injuria-sine-damno',
    category: 'LATIN_MAXIMS',
    termEn: 'Injuria Sine Damno',
    termKn: 'ಆರ್ಥಿಕ ನಷ್ಟವಿಲ್ಲದಿದ್ದರೂ ಕಾನೂನು ಹಕ್ಕಿನ ಉಲ್ಲಂಘನೆ',
    meaningKn: 'ವ್ಯಕ್ತಿಗೆ ಹಣಕಾಸಿನ ನಷ್ಟವಾಗದಿದ್ದರೂ ಆತನ ಕಾನೂನು ಹಕ್ಕು ಉಲ್ಲಂಘನೆಯಾದರೆ (ಉದಾ: ಮತದಾನ ತಡೆಯುವುದು ಅಥವಾ ಅಕ್ರಮ ಬಂಧನ) ಅದು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದಾವೆ ಹೂಡಲು ಅರ್ಹ.',
    meaningEn: 'Violation of a legal right without actual pecuniary loss—still actionable in tort (e.g., wrongful denial of voting right in Ashby v. White).',
    lawRef: 'Law of Torts; Ashby v. White (1703); Bhim Singh (1985)'
  },
  {
    id: 'maxim-damnum-sine-injuria',
    category: 'LATIN_MAXIMS',
    termEn: 'Damnum Sine Injuria',
    termKn: 'ಕಾನೂನು ಹಕ್ಕಿನ ಉಲ್ಲಂಘನೆಯಿಲ್ಲದ ನಷ್ಟ',
    meaningKn: 'ಕಾನೂನುಬದ್ಧ ವ್ಯಾಪಾರ ಸ್ಪರ್ಧೆಯಂತಹ ಕ್ರಿಯೆಯಿಂದ ಒಬ್ಬರಿಗೆ ಆರ್ಥಿಕ ನಷ್ಟವಾದರೂ ಯಾವುದೇ ಕಾನೂನು ಹಕ್ಕು ಉಲ್ಲಂಘನೆಯಾಗದಿದ್ದರೆ ಪರಿಹಾರ ಕೇಳುವಂತಿಲ್ಲ.',
    meaningEn: 'Actual financial loss suffered without infringement of any legal right—not actionable in law (e.g., lawful business competition).',
    lawRef: 'Law of Torts; Gloucester Grammar School Case'
  },
  {
    id: 'maxim-volenti-non-fit',
    category: 'LATIN_MAXIMS',
    termEn: 'Volenti Non Fit Injuria',
    termKn: 'ಸ್ವ-ಇಚ್ಛೆಯಿಂದ ಒಪ್ಪಿದ ಅಪಾಯಕ್ಕೆ ಪರಿಹಾರವಿಲ್ಲ',
    meaningKn: 'ಅಪಾಯವನ್ನು ಅರಿತು ಸ್ವ-ಇಚ್ಛೆಯಿಂದ ಒಪ್ಪಿಕೊಂಡ ವ್ಯಕ್ತಿಯು ನಂತರ ಆ ಅಪಾಯದಿಂದ ಉಂಟಾದ ಹಾನಿಗೆ ಟಾರ್ಟ್ ಪರಿಹಾರ ಕೇಳುವಂತಿಲ್ಲ (ಅಕ್ರಮ ಕೃತ್ಯ ಅಥವಾ ರಕ್ಷಣಾ ಪ್ರಕರಣಗಳು ಹೊರತುಪಡಿಸಿ).',
    meaningEn: '"To a willing person, no injury is done"—voluntary assumption of a known risk serves as a defence in tort law.',
    lawRef: 'Law of Torts & BNS, 2023 — Secs. 25–28'
  },
  {
    id: 'maxim-res-ipsa-loquitur',
    category: 'LATIN_MAXIMS',
    termEn: 'Res Ipsa Loquitur',
    termKn: 'ಸಂಗತಿಯೇ ಸ್ವತಃ ಮಾತನಾಡುತ್ತದೆ',
    meaningKn: 'ಘಟನೆಯ ಸ್ವರೂಪವೇ ನಿರ್ಲಕ್ಷ್ಯವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸುತ್ತಿದ್ದರೆ (ಉದಾ: ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯ ನಂತರ ರೋಗಿಯ ಹೊಟ್ಟೆಯಲ್ಲಿ ಕತ್ತರಿ ಉಳಿಯುವುದು), ನಿರ್ಲಕ್ಷ್ಯ ಇರಲಿಲ್ಲವೆಂದು ಸಾಬೀತುಪಡಿಸುವ ಹೊಣೆ ಪ್ರತಿವಾದಿಯ ಮೇಲೆ ಬೀಳುತ್ತದೆ.',
    meaningEn: '"The thing speaks for itself"—a rule of evidence in negligence where the accident itself raises a strong inference of negligence.',
    lawRef: 'Law of Torts & BSA, 2023 — Sec. 119'
  },
  {
    id: 'maxim-res-judicata',
    category: 'LATIN_MAXIMS',
    termEn: 'Res Judicata',
    termKn: 'ಈಗಾಗಲೇ ತೀರ್ಮಾನವಾದ ವಿಷಯ',
    meaningKn: 'ಸಕ್ಷಮ ನ್ಯಾಯಾಲಯವು ಎರಡು ಪಕ್ಷಗಳ ನಡುವೆ ಒಮ್ಮೆ ಅಂತಿಮವಾಗಿ ತೀರ್ಮಾನಿಸಿದ ಅದೇ ವಿವಾದವನ್ನು ಮತ್ತೆ ಹೊಸ ಸಿವಿಲ್ ದಾವೆಯಾಗಿ ಹೂಡುವಂತಿಲ್ಲ.',
    meaningEn: '"A matter already judged"—bars re-litigation of the same issue between the same parties once finally decided by a competent court.',
    lawRef: 'CPC, 1908 — Sec. 11'
  },
  {
    id: 'maxim-res-sub-judice',
    category: 'LATIN_MAXIMS',
    termEn: 'Res Sub Judice',
    termKn: 'ವಿಚಾರಣಾಧೀನ ವಿಷಯ',
    meaningKn: 'ಅದೇ ಪಕ್ಷಗಳ ನಡುವೆ ಅದೇ ವಿವಾದದ ಕುರಿತು ಹಿಂದಿನ ದಾವೆ ಈಗಾಗಲೇ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಬಾಕಿ ಇರುವಾಗ, ನಂತರ ಹೂಡಿದ ಸಮಾನಾಂತರ ಸಿವಿಲ್ ದಾವೆಯ ವಿಚಾರಣೆಯನ್ನು ತಡೆಹಿಡಿಯುವ ನಿಯಮ.',
    meaningEn: '"Matter under judicial consideration"—requires stay of a subsequently instituted civil suit involving the exact same matter in issue between the same parties.',
    lawRef: 'CPC, 1908 — Sec. 10'
  },
  {
    id: 'maxim-ratio-decidendi',
    category: 'LATIN_MAXIMS',
    termEn: 'Ratio Decidendi',
    termKn: 'ತೀರ್ಪಿನ ಬದ್ಧ ಕಾನೂನು ತತ್ವ',
    meaningKn: 'ಪ್ರಕರಣದ ಮುಖ್ಯ ಕಾನೂನು ಪ್ರಶ್ನೆಯನ್ನು ತೀರ್ಮಾನಿಸಲು ನ್ಯಾಯಾಲಯ ರೂಪಿಸಿದ ಆಧಾರಭೂತ ನಿಯಮ. ಇದೇ ಭಾಗವು ಮುಂದಿನ ನ್ಯಾಯಾಲಯಗಳಿಗೆ ಬದ್ಧ ಪೂರ್ವನಿದರ್ಶನವಾಗುತ್ತದೆ.',
    meaningEn: '"Reason for the decision"—the binding legal principle necessary to decide the dispute, carrying precedential authority.',
    lawRef: 'Constitution of India — Art. 141'
  },
  {
    id: 'maxim-obiter-dictum',
    category: 'LATIN_MAXIMS',
    termEn: 'Obiter Dictum',
    termKn: 'ನ್ಯಾಯಾಧೀಶರ ಪೂರಕ ಅಭಿಪ್ರಾಯ',
    meaningKn: 'ತೀರ್ಪಿನ ನಡುವೆ ನ್ಯಾಯಾಧೀಶರು ಪ್ರಾಸಂಗಿಕವಾಗಿ ವ್ಯಕ್ತಪಡಿಸಿದ ಸಲಹೆ, ಉದಾಹರಣೆ ಅಥವಾ ಅವಲೋಕನ. ಇದು ಗೌರವಾರ್ಹವಾಗಿದ್ದರೂ ಕಡ್ಡಾಯವಾಗಿ ಬದ್ಧವಲ್ಲ.',
    meaningEn: '"Said by the way"—incidental judicial observations or illustrations not essential to the final holding; persuasive rather than strictly binding.',
    lawRef: 'Law of Precedent'
  },
  {
    id: 'maxim-stare-decisis',
    category: 'LATIN_MAXIMS',
    termEn: 'Stare Decisis',
    termKn: 'ಪೂರ್ವನಿದರ್ಶನಕ್ಕೆ ಬದ್ಧವಾಗಿರುವ ತತ್ವ',
    meaningKn: 'ಕಾನೂನಿನಲ್ಲಿ ಸ್ಥಿರತೆ ಮತ್ತು ನಿಶ್ಚಿತತೆ ಕಾಪಾಡಲು ಉನ್ನತ ನ್ಯಾಯಾಲಯಗಳು ಹಿಂದೆ ನೀಡಿದ ಸಮಾನ ಪ್ರಕರಣಗಳ ತೀರ್ಪುಗಳನ್ನು ಅನುಸರಿಸುವ ನಿಯಮ.',
    meaningEn: '"To stand by things decided"—doctrine promoting legal certainty by obliging courts to follow established binding precedents.',
    lawRef: 'Constitution of India — Art. 141'
  },
  {
    id: 'maxim-per-incuriam',
    category: 'LATIN_MAXIMS',
    termEn: 'Per Incuriam',
    termKn: 'ಪ್ರಮುಖ ಕಾನೂನು ಗಮನಿಸದೆ ನೀಡಿದ ತೀರ್ಪು',
    meaningKn: 'ಸಂಬಂಧಿತ ಶಾಸನಬದ್ಧ ಕಲಂ ಅಥವಾ ಮೇಲ್ಪೀಠದ ಬದ್ಧ ತೀರ್ಪನ್ನು ಗಮನಿಸದೆ ಅಜಾಗರೂಕತೆಯಿಂದ ನೀಡಿದ ತೀರ್ಪು; ಇದಕ್ಕೆ ಬದ್ಧ ಪೂರ್ವನಿದರ್ಶನದ ಬಲವಿರುವುದಿಲ್ಲ.',
    meaningEn: '"Through lack of care"—a judgment delivered in ignorance of a relevant statutory provision or binding precedent, losing precedential value.',
    lawRef: 'Law of Precedent; Hyder Consulting (2015)'
  },
  {
    id: 'maxim-caveat-emptor',
    category: 'LATIN_MAXIMS',
    termEn: 'Caveat Emptor',
    termKn: 'ಖರೀದಿದಾರರು ಎಚ್ಚರವಹಿಸಬೇಕು',
    meaningKn: 'ವಸ್ತು ಅಥವಾ ಆಸ್ತಿ ಖರೀದಿಸುವ ಮುನ್ನ ಅದರ ಗುಣಮಟ್ಟ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸುವ ಜವಾಬ್ದಾರಿ ಖರೀದಿದಾರರದ್ದು (ವಂಚನೆ ಅಥವಾ ಸ್ಪಷ್ಟ ಭರವಸೆ ಉಲ್ಲಂಘನೆಗೆ ಅಪವಾದವಿದೆ).',
    meaningEn: '"Let the buyer beware"—buyer bears responsibility to inspect goods or title before purchase, subject to statutory exceptions for fraud and implied conditions.',
    lawRef: 'Sale of Goods Act, 1930 — Sec. 16'
  },
  {
    id: 'maxim-nemo-dat',
    category: 'LATIN_MAXIMS',
    termEn: 'Nemo Dat Quod Non Habet',
    termKn: 'ತನ್ನಲ್ಲಿ ಇಲ್ಲದ ಹಕ್ಕನ್ನು ಯಾರೂ ವರ್ಗಾಯಿಸಲಾರರು',
    meaningKn: 'ಯಾವುದೇ ಆಸ್ತಿ ಅಥವಾ ವಸ್ತುವಿನ ನಿಜವಾದ ಮಾಲೀಕತ್ವ ಇಲ್ಲದ ವ್ಯಕ್ತಿಯು ಅದರ ಮಾಲೀಕತ್ವವನ್ನು ಇನ್ನೊಬ್ಬರಿಗೆ ಕಾನೂನುಬದ್ಧವಾಗಿ ವರ್ಗಾಯಿಸಲಾರ.',
    meaningEn: '"No one can give what they do not have"—a seller without valid title cannot pass better title to a buyer, subject to narrow statutory exceptions.',
    lawRef: 'Sale of Goods Act, 1930 — Sec. 27; TPA, 1882 — Sec. 7'
  },
  {
    id: 'maxim-pacta-sunt-servanda',
    category: 'LATIN_MAXIMS',
    termEn: 'Pacta Sunt Servanda',
    termKn: 'ಮಾಡಿಕೊಂಡ ಒಪ್ಪಂದಗಳನ್ನು ಪಾಲಿಸಬೇಕು',
    meaningKn: 'ಕಾನೂನುಬದ್ಧವಾಗಿ ಮಾಡಿಕೊಂಡ ಒಪ್ಪಂದಗಳು ಪಕ್ಷಗಾರರ ಮೇಲೆ ಬದ್ಧವಾಗಿರುತ್ತವೆ ಮತ್ತು ಅವುಗಳನ್ನು ಪ್ರಾಮಾಣಿಕವಾಗಿ ಪಾಲಿಸಬೇಕು ಎಂಬ ಮೂಲ ಒಪ್ಪಂದ ಕಾನೂನು ತತ್ವ.',
    meaningEn: '"Agreements must be kept"—foundational rule of contract and international law binding parties to honour valid promises.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 37'
  },
  {
    id: 'maxim-consensus-ad-idem',
    category: 'LATIN_MAXIMS',
    termEn: 'Consensus Ad Idem',
    termKn: 'ಒಂದೇ ವಿಷಯದ ಮೇಲೆ ಸಮಾನ ಒಪ್ಪಿಗೆ',
    meaningKn: 'ಸಿಂಧುವಾದ ಒಪ್ಪಂದ ರಚನೆಯಾಗಲು ಎರಡೂ ಪಕ್ಷಗಳು ಒಂದೇ ವಿಷಯವನ್ನು ಒಂದೇ ಅರ್ಥದಲ್ಲಿ ಅರ್ಥಮಾಡಿಕೊಂಡು ಒಪ್ಪಿರಬೇಕು.',
    meaningEn: '"Meeting of the minds"—both parties must agree upon the exact same thing in the exact same sense for valid consent.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 13'
  },
  {
    id: 'maxim-nudum-pactum',
    category: 'LATIN_MAXIMS',
    termEn: 'Nudum Pactum',
    termKn: 'ಪ್ರತಿಫಲವಿಲ್ಲದ (ಬರೀ) ಒಪ್ಪಂದ',
    meaningKn: 'ಯಾವುದೇ ಪ್ರತಿಫಲವಿಲ್ಲದೆ (Consideration ಇಲ್ಲದೆ) ಮಾಡಿಕೊಂಡ ಬರೀ ಭರವಸೆ — ಇದು ಕಲಂ 25 ರ ಸೀಮಿತ ಅಪವಾದಗಳನ್ನು ಹೊರತುಪಡಿಸಿ ಸಾಮಾನ್ಯವಾಗಿ ಅಸಿಂಧು.',
    meaningEn: '"Bare promise"—an agreement without lawful consideration, generally void unless covered by statutory exceptions under Sec. 25.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 25'
  },
  {
    id: 'maxim-quid-pro-quo',
    category: 'LATIN_MAXIMS',
    termEn: 'Quid Pro Quo',
    termKn: 'ಪ್ರತಿಫಲಕ್ಕೆ ಪ್ರತಿಯಾಗಿ ಪ್ರತಿಫಲ',
    meaningKn: 'ಒಪ್ಪಂದದಲ್ಲಿ ಒಬ್ಬರು ನೀಡುವ ಭರವಸೆ ಅಥವಾ ಸೇವೆಗೆ ಪ್ರತಿಯಾಗಿ ಇನ್ನೊಬ್ಬರು ನೀಡುವ ಕಾನೂನುಬದ್ಧ ಮೌಲ್ಯ ಅಥವಾ ಪ್ರತಿಫಲ (Consideration).',
    meaningEn: '"Something in return for something"—captures the legal requirement of reciprocal consideration in a valid contract.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 2(d)'
  },
  {
    id: 'maxim-uberrima-fides',
    category: 'LATIN_MAXIMS',
    termEn: 'Uberrima Fides',
    termKn: 'ಪರಮ ಸದ್ಭಾವನೆ (ಸಂಪೂರ್ಣ ಸತ್ಯ ಬಹಿರಂಗ)',
    meaningKn: 'ವಿಮಾ ಒಪ್ಪಂದಗಳಂತಹ (Insurance) ಪ್ರಕರಣಗಳಲ್ಲಿ ಎರಡೂ ಪಕ್ಷಗಳು ಎಲ್ಲಾ ಪ್ರಮುಖ ಸತ್ಯಾಂಶಗಳನ್ನು ಮುಚ್ಚಿಡದೆ ಸಂಪೂರ್ಣ ಪ್ರಾಮಾಣಿಕತೆಯಿಂದ ಬಹಿರಂಗಪಡಿಸಬೇಕಾದ ಕರ್ತವ್ಯ.',
    meaningEn: '"Utmost good faith"—strict duty of full material disclosure required in contracts such as life, health, and motor insurance.',
    lawRef: 'Insurance & Contract Law'
  },
  {
    id: 'maxim-qui-facit-per-alium',
    category: 'LATIN_MAXIMS',
    termEn: 'Qui Facit Per Alium Facit Per Se',
    termKn: 'ಇನ್ನೊಬ್ಬರ ಮೂಲಕ ಮಾಡಿಸಿದ್ದು ತಾನೇ ಮಾಡಿದಂತೆ',
    meaningKn: 'ಒಬ್ಬ ವ್ಯಕ್ತಿ ತನ್ನ ಏಜೆಂಟ್ ಅಥವಾ ಪ್ರತಿನಿಧಿಯ ಮೂಲಕ ಕಾನೂನುಬದ್ಧ ಕೆಲಸ ಮಾಡಿಸಿದರೆ, ಅದನ್ನು ಆತನೇ ಸ್ವತಃ ಮಾಡಿದಂತೆ ಕಾನೂನು ಪರಿಗಣಿಸುತ್ತದೆ.',
    meaningEn: '"He who acts through another does the act himself"—core maxim behind the law of agency and vicarious liability.',
    lawRef: 'Indian Contract Act, 1872 — Secs. 182 & 226'
  },
  {
    id: 'maxim-respondeat-superior',
    category: 'LATIN_MAXIMS',
    termEn: 'Respondeat Superior',
    termKn: 'ಮಾಲೀಕನ ಅಥವಾ ಮೇಲಧಿಕಾರಿಯ ಹೊಣೆಗಾರಿಕೆ',
    meaningKn: 'ನೌಕರನು ತನ್ನ ಕರ್ತವ್ಯದ ಅವಧಿಯಲ್ಲಿ (Course of Employment) ಮಾಡಿದ ತಪ್ಪು ಕೃತ್ಯದಿಂದ ಮೂರನೇ ವ್ಯಕ್ತಿಗೆ ಹಾನಿಯಾದರೆ ಮಾಲೀಕನೂ ಹೊಣೆಗಾರನಾಗುತ್ತಾನೆ.',
    meaningEn: '"Let the master answer"—establishes an employer’s vicarious liability for wrongful acts committed by an employee within the course of employment.',
    lawRef: 'Law of Torts — Vicarious Liability'
  },
  {
    id: 'maxim-de-minimis',
    category: 'LATIN_MAXIMS',
    termEn: 'De Minimis Non Curat Lex',
    termKn: 'ಅತ್ಯಲ್ಪ ಕ್ಷುಲ್ಲಕ ವಿಷಯಗಳನ್ನು ಕಾನೂನು ಪರಿಗಣಿಸದು',
    meaningKn: 'ಸಾಮಾನ್ಯ ವಿವೇಕವುಳ್ಳ ವ್ಯಕ್ತಿಯು ದೂರು ನೀಡದಷ್ಟು ಅತ್ಯಲ್ಪ ಹಾನಿ ಉಂಟುಮಾಡುವ ಕೃತ್ಯವು ಅಪರಾಧವಾಗುವುದಿಲ್ಲ.',
    meaningEn: '"The law does not concern itself with trifles"—acts causing harm so slight that no person of ordinary sense and temper would complain are not offences.',
    lawRef: 'BNS, 2023 — Sec. 33 (formerly IPC Sec. 95)'
  },
  {
    id: 'maxim-doli-incapax',
    category: 'LATIN_MAXIMS',
    termEn: 'Doli Incapax',
    termKn: 'ಅಪರಾಧ ಮಾಡಲು ಅಸಮರ್ಥ (7 ವರ್ಷದೊಳಗಿನ ಮಗು)',
    meaningKn: '7 ವರ್ಷದೊಳಗಿನ ಮಗುವು ಮಾಡಿದ ಯಾವುದೇ ಕೃತ್ಯವು ಅಪರಾಧವಾಗುವುದಿಲ್ಲ ಎಂಬ ಸಂಪೂರ್ಣ ಕಾನೂನು ವಿನಾಯಿತಿ (7–12 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಪರಿಪಕ್ವತೆಯ ಪರೀಕ್ಷೆ ಅನ್ವಯ).',
    meaningEn: '"Incapable of evil/crime"—absolute criminal immunity for children under 7 years of age under Indian criminal law.',
    lawRef: 'BNS, 2023 — Secs. 20 & 21 (formerly IPC Secs. 82 & 83)'
  },
  {
    id: 'maxim-locus-standi',
    category: 'LATIN_MAXIMS',
    termEn: 'Locus Standi',
    termKn: 'ದಾವೆ ಅಥವಾ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಕಾನೂನು ಅರ್ಹತೆ',
    meaningKn: 'ಒಂದು ಪ್ರಕರಣದಲ್ಲಿ ನ್ಯಾಯಾಲಯದ ಮುಂದೆ ಹಾಜರಾಗಿ ಪರಿಹಾರ ಕೋರಲು ವ್ಯಕ್ತಿಗೆ ಇರುವ ಕಾನೂನುಬದ್ಧ ಹಕ್ಕು ಅಥವಾ ಸಂಬಂಧ (PIL ನಲ್ಲಿ ಈ ನಿಯಮವನ್ನು ಸಡಿಲಿಸಲಾಗಿದೆ).',
    meaningEn: 'The legal standing or right of a party to bring an action or be heard before a court (relaxed in Public Interest Litigation).',
    lawRef: 'Constitutional & Procedural Law'
  },
  {
    id: 'maxim-suo-motu',
    category: 'LATIN_MAXIMS',
    termEn: 'Suo Motu',
    termKn: 'ಸ್ವಯಂಪ್ರೇರಿತ ಕ್ರಮ',
    meaningKn: 'ಯಾರೂ ಔಪಚಾರಿಕ ಅರ್ಜಿ ಸಲ್ಲಿಸದಿದ್ದರೂ, ಸಾರ್ವಜನಿಕ ಮಹತ್ವದ ಗಂಭೀರ ವಿಷಯವನ್ನು ಗಮನಿಸಿ ನ್ಯಾಯಾಲಯ ಅಥವಾ ಆಯೋಗವು ತಾನೇ ಸ್ವಯಂಪ್ರೇರಿತವಾಗಿ ವಿಚಾರಣೆ ಕೈಗೆತ್ತಿಕೊಳ್ಳುವುದು.',
    meaningEn: '"On its own motion"—action taken by a court, tribunal, or statutory authority on its own initiative without a formal petition.',
    lawRef: 'Constitution of India — Arts. 32 & 226'
  },
  {
    id: 'maxim-amicus-curiae',
    category: 'LATIN_MAXIMS',
    termEn: 'Amicus Curiae',
    termKn: 'ನ್ಯಾಯಾಲಯದ ಮಿತ್ರ',
    meaningKn: 'ಪ್ರಕರಣದ ಪಕ್ಷಗಾರನಲ್ಲದಿದ್ದರೂ, ಸಂಕೀರ್ಣ ಕಾನೂನು ಪ್ರಶ್ನೆಯಲ್ಲಿ ನ್ಯಾಯಾಲಯಕ್ಕೆ ನಿಷ್ಪಕ್ಷಪಾತ ಸಹಾಯ ನೀಡಲು ನ್ಯಾಯಾಲಯವೇ ನೇಮಿಸುವ ಹಿರಿಯ ವಕೀಲರು ಅಥವಾ ತಜ್ಞರು.',
    meaningEn: '"Friend of the court"—an impartial advocate or expert appointed or permitted by the court to assist on complex legal or public-interest issues.',
    lawRef: 'Court Practice & Procedure'
  },
  {
    id: 'maxim-prima-facie',
    category: 'LATIN_MAXIMS',
    termEn: 'Prima Facie',
    termKn: 'ಮೇಲ್ನೋಟಕ್ಕೆ ಕಂಡುಬರುವ ಸಾಕ್ಷ್ಯ',
    meaningKn: 'ಮೊದಲ ನೋಟದಲ್ಲೇ ಪ್ರಕರಣಕ್ಕೆ ಸಾಕಷ್ಟು ಆಧಾರವಿದೆ ಎಂದು ಕಂಡುಬರುವ ಹಂತ (ಮಧ್ಯಂತರ ತಡೆಯಾಜ್ಞೆ, ಜಾಮೀನು ಅಥವಾ ಆರೋಪ ನಿಗದಿಯಲ್ಲಿ ಈ ಮಾನದಂಡ ಬಳಕೆಯಾಗುತ್ತದೆ).',
    meaningEn: '"At first sight"—evidence sufficient on its face to establish a fact or raise a triable case unless disproved later.',
    lawRef: 'Procedural & Evidence Law'
  },
  {
    id: 'maxim-bona-fide',
    category: 'LATIN_MAXIMS',
    termEn: 'Bona Fide',
    termKn: 'ಸದ್ಭಾವನೆಯಿಂದ (ಪ್ರಾಮಾಣಿಕವಾಗಿ)',
    meaningKn: 'ಯಾವುದೇ ವಂಚನೆ ಅಥವಾ ದುರುದ್ದೇಶವಿಲ್ಲದೆ, ಸೂಕ್ತ ಎಚ್ಚರಿಕೆ ಮತ್ತು ಗಮನದಿಂದ ಮಾಡಿದ ಪ್ರಾಮಾಣಿಕ ಕಾರ್ಯ.',
    meaningEn: '"In good faith"—honestly, without fraud or deceit; under BNS Sec. 2(11), requires due care and attention.',
    lawRef: 'BNS, 2023 — Sec. 2(11); General Clauses Act — Sec. 3(22)'
  },
  {
    id: 'maxim-mala-fide',
    category: 'LATIN_MAXIMS',
    termEn: 'Mala Fide',
    termKn: 'ದುರುದ್ದೇಶದಿಂದ',
    meaningKn: 'ಕಪಟ, ದ್ವೇಷ, ಪಕ್ಷಪಾತ ಅಥವಾ ಅಕ್ರಮ ಉದ್ದೇಶದಿಂದ ಮಾಡಿದ ಆಡಳಿತಾತ್ಮಕ ಅಥವಾ ವೈಯಕ್ತಿಕ ಕ್ರಮ. ಇಂತಹ ಆದೇಶಗಳನ್ನು ನ್ಯಾಯಾಲಯ ರದ್ದುಗೊಳಿಸಬಹುದು.',
    meaningEn: '"In bad faith"—done with dishonest intent, malice, or improper motive, rendering administrative actions vulnerable to judicial quashing.',
    lawRef: 'Administrative & Civil Law'
  },
  {
    id: 'maxim-ab-initio',
    category: 'LATIN_MAXIMS',
    termEn: 'Void Ab Initio',
    termKn: 'ಆರಂಭದಿಂದಲೇ ಶೂನ್ಯ (ಅಸಿಂಧು)',
    meaningKn: 'ಮಾಡಿಕೊಂಡ ಮೊದಲ ಕ್ಷಣದಿಂದಲೇ ಕಾನೂನಿನ ದೃಷ್ಟಿಯಲ್ಲಿ ಯಾವುದೇ ಮಾನ್ಯತೆ ಇಲ್ಲದ ಒಪ್ಪಂದ (ಉದಾ: ಅಪ್ರಾಪ್ತ ವಯಸ್ಕರೊಂದಿಗೆ ಮಾಡಿಕೊಂಡ ಒಪ್ಪಂದ).',
    meaningEn: '"Void from the very beginning"—having no legal effect from inception, such as a contract with a minor.',
    lawRef: 'Indian Contract Act, 1872 — Sec. 11; Mohori Bibee (1903)'
  },
  {
    id: 'maxim-ex-parte',
    category: 'LATIN_MAXIMS',
    termEn: 'Ex Parte',
    termKn: 'ಏಕಪಕ್ಷೀಯ ವಿಚಾರಣೆ ಅಥವಾ ಆದೇಶ',
    meaningKn: 'ಸಮನ್ಸ್ ತಲುಪಿದ ನಂತರವೂ ಪ್ರತಿವಾದಿ ನ್ಯಾಯಾಲಯಕ್ಕೆ ಹಾಜರಾಗದಿದ್ದಾಗ ಅಥವಾ ತೀವ್ರ ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಒಂದು ಪಕ್ಷದ ವಾದ ಕೇಳಿ ನ್ಯಾಯಾಲಯ ನೀಡುವ ಆದೇಶ.',
    meaningEn: 'Proceeding or order passed in the absence of the opposite party (upon non-appearance after service or in urgent interim relief).',
    lawRef: 'CPC, 1908 — Order IX Rules 6 & 13'
  },
  {
    id: 'maxim-inter-alia',
    category: 'LATIN_MAXIMS',
    termEn: 'Inter Alia',
    termKn: 'ಇತರ ವಿಷಯಗಳ ಜೊತೆಗೆ',
    meaningKn: 'ಕಾನೂನು ದಾಖಲೆ, ಅರ್ಜಿ ಅಥವಾ ತೀರ್ಪಿನಲ್ಲಿ ಹಲವು ಅಂಶಗಳಲ್ಲಿ ಕೆಲವು ಪ್ರಮುಖ ಅಂಶಗಳನ್ನು ಮಾತ್ರ ಉಲ್ಲೇಖಿಸುವಾಗ ಬಳಸುವ ಪದ.',
    meaningEn: '"Among other things"—used in pleadings, contracts, and judgments to show that listed points are not exhaustive.',
    lawRef: 'Legal Drafting & Interpretation'
  },
  {
    id: 'maxim-mutatis-mutandis',
    category: 'LATIN_MAXIMS',
    termEn: 'Mutatis Mutandis',
    termKn: 'ಅಗತ್ಯ ಬದಲಾವಣೆಗಳೊಂದಿಗೆ ಅನ್ವಯ',
    meaningKn: 'ಒಂದು ಕಾಯ್ದೆ ಅಥವಾ ನಿಯಮವನ್ನು ಇನ್ನೊಂದು ಸಂದರ್ಭಕ್ಕೆ ಅನ್ವಯಿಸುವಾಗ, ಮೂಲ ತತ್ವ ಉಳಿಸಿಕೊಂಡು ಅಗತ್ಯವಿರುವ ಹೆಸರು/ವಿವರಗಳನ್ನು ಮಾತ್ರ ತಕ್ಕಂತೆ ಬದಲಾಯಿಸಿಕೊಳ್ಳುವುದು.',
    meaningEn: '"With the necessary changes having been made"—applying an existing rule to a new context with appropriate adjustments to details.',
    lawRef: 'Statutory Drafting & Interpretation'
  },
  {
    id: 'maxim-lis-pendens',
    category: 'LATIN_MAXIMS',
    termEn: 'Lis Pendens',
    termKn: 'ದಾವೆ ಬಾಕಿ ಇರುವಾಗ ಆಸ್ತಿ ವರ್ಗಾವಣೆ ನಿರ್ಬಂಧ',
    meaningKn: 'ಸ್ಥಿರಾಸ್ತಿಯ ಹಕ್ಕಿನ ಕುರಿತು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದಾವೆ ಬಾಕಿ ಇರುವಾಗ ಆ ಆಸ್ತಿಯನ್ನು ಮಾರಾಟ ಅಥವಾ ವರ್ಗಾವಣೆ ಮಾಡಿದರೆ, ಖರೀದಿದಾರರು ನ್ಯಾಯಾಲಯದ ಅಂತಿಮ ತೀರ್ಪಿಗೆ ಬದ್ಧರಾಗಿರಬೇಕು.',
    meaningEn: '"Pending litigation"—any transfer of immovable property during pendency of a title suit is subservient to the court’s final decree.',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 52'
  },
  {
    id: 'maxim-res-gestae',
    category: 'LATIN_MAXIMS',
    termEn: 'Res Gestae',
    termKn: 'ಒಂದೇ ಘಟನೆಯ ಅವಿಭಾಜ್ಯ ಸಂಗತಿಗಳು',
    meaningKn: 'ಮುಖ್ಯ ಘಟನೆಯೊಂದಿಗೆ ನೇರವಾಗಿ ಬೆಸೆದುಕೊಂಡು ಅದೇ ಸಮಯದಲ್ಲಿ ಅಥವಾ ತಕ್ಷಣವೇ ನಡೆದ ಮಾತುಗಳು ಮತ್ತು ಕ್ರಿಯೆಗಳು (ಉದಾ: ಘಟನೆಯ ಕ್ಷಣದಲ್ಲಿ ಕೇಳಿಸಿದ ಕಿರುಚಾಟ) ಪ್ರಸ್ತುತ ಸಾಕ್ಷ್ಯವಾಗುತ್ತವೆ.',
    meaningEn: '"Things done"—spontaneous statements or acts so closely connected with the main event as to form part of the same transaction, admissible as relevant facts.',
    lawRef: 'BSA, 2023 — Sec. 4 (formerly IEA Sec. 6)'
  }
];