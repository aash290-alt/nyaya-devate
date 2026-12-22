import type { GlossaryPackTerm } from './types';

export const CRIMINAL_GLOSSARY_PACK: readonly GlossaryPackTerm[] = [
  {
    id: 'crim-common-intention',
    category: 'CRIMINAL',
    termEn: 'Common Intention',
    termKn: 'ಸಮಾನ ಉದ್ದೇಶ (ಜಂಟಿ ಹೊಣೆಗಾರಿಕೆ)',
    meaningKn: 'ಹಲವು ವ್ಯಕ್ತಿಗಳು ಒಂದೇ ಸಮಾನ ಉದ್ದೇಶದಿಂದ ಅಪರಾಧ ಕೃತ್ಯ ಮಾಡಿದಾಗ, ಆ ಕೃತ್ಯವನ್ನು ಪ್ರತಿಯೊಬ್ಬರೂ ತಾವೇ ಮಾಡಿದಂತೆ ಎಲ್ಲರೂ ಸಮಾನ ಕ್ರಿಮಿನಲ್ ಹೊಣೆಗಾರರಾಗುತ್ತಾರೆ.',
    meaningEn: 'When a criminal act is done by several persons in furtherance of the common intention of all, each person is liable as if the act were done by them alone.',
    lawRef: 'BNS, 2023 — Sec. 3(5)'
  },
  {
    id: 'crim-community-service',
    category: 'CRIMINAL',
    termEn: 'Community Service (Punishment)',
    termKn: 'ಸಮುದಾಯ ಸೇವೆ ಶಿಕ್ಷೆ',
    meaningKn: 'BNS, 2023 ರಲ್ಲಿ ಮೊದಲ ಬಾರಿಗೆ ಸೇರಿಸಲಾದ ಹೊಸ ಶಿಕ್ಷಾ ವಿಧಾನ; ಸಣ್ಣ ಪ್ರಮಾಣದ ಕಳ್ಳತನ, ಮಾನನಷ್ಟ ಮುಂತಾದ ನಿರ್ದಿಷ್ಟ ಅಪರಾಧಗಳಲ್ಲಿ ಜೈಲಿನ ಬದಲು ವೇತನರಹಿತ ಸಮಾಜ ಸೇವೆ ವಿಧಿಸಬಹುದು.',
    meaningEn: 'A new form of punishment introduced under BNS, 2023 for specified minor offences, requiring unpaid work beneficial to the community instead of incarceration.',
    lawRef: 'BNS, 2023 — Sec. 4(f); BNSS, 2023 — Sec. 23'
  },
  {
    id: 'crim-private-defence',
    category: 'CRIMINAL',
    termEn: 'Right of Private Defence',
    termKn: 'ಆತ್ಮರಕ್ಷಣೆಯ ಹಕ್ಕು',
    meaningKn: 'ಕಾನೂನುಬಾಹಿರ ದಾಳಿಯಿಂದ ತಮ್ಮ ಅಥವಾ ಇತರರ ದೇಹ ಮತ್ತು ಆಸ್ತಿಯನ್ನು ರಕ್ಷಿಸಿಕೊಳ್ಳಲು ಸಮಂಜಸವಾದ ಬಲ ಬಳಸುವ ಹಕ್ಕು (ಸರ್ಕಾರಿ ನೆರವು ಪಡೆಯಲು ಸಮಯವಿದ್ದರೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ).',
    meaningEn: 'Right to use proportionate force to defend one’s own or another’s body and property against unlawful aggression when state protection cannot be immediately sought.',
    lawRef: 'BNS, 2023 — Secs. 34–44'
  },
  {
    id: 'crim-abetment',
    category: 'CRIMINAL',
    termEn: 'Abetment',
    termKn: 'ಅಪರಾಧಕ್ಕೆ ಪ್ರಚೋದನೆ / ಕುಮ್ಮಕ್ಕು',
    meaningKn: 'ಯಾವುದೇ ಅಪರಾಧ ಮಾಡಲು ಇನ್ನೊಬ್ಬರನ್ನು ಪ್ರಚೋದಿಸುವುದು, ಸಂಚಿನಲ್ಲಿ ಭಾಗಿಯಾಗುವುದು ಅಥವಾ ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಸಹಾಯ ಮಾಡುವುದು.',
    meaningEn: 'Instigating any person to commit an offence, engaging in a conspiracy to do it, or intentionally aiding its commission.',
    lawRef: 'BNS, 2023 — Secs. 45–60'
  },
  {
    id: 'crim-conspiracy',
    category: 'CRIMINAL',
    termEn: 'Criminal Conspiracy',
    termKn: 'ಕ್ರಿಮಿನಲ್ ಒಳಸಂಚು',
    meaningKn: 'ಇಬ್ಬರು ಅಥವಾ ಹೆಚ್ಚು ವ್ಯಕ್ತಿಗಳು ಕಾನೂನುಬಾಹಿರ ಕೃತ್ಯ ಮಾಡಲು ಅಥವಾ ಕಾನೂನುಬದ್ಧ ಕೃತ್ಯವನ್ನು ಅಕ್ರಮ ಮಾರ್ಗದಿಂದ ಮಾಡಲು ಒಪ್ಪಂದ ಮಾಡಿಕೊಳ್ಳುವುದು.',
    meaningEn: 'An agreement between two or more persons to commit an illegal act, or a legal act by illegal means.',
    lawRef: 'BNS, 2023 — Sec. 61'
  },
  {
    id: 'crim-attempt',
    category: 'CRIMINAL',
    termEn: 'Attempt to Commit Offence',
    termKn: 'ಅಪರಾಧ ಮಾಡಲು ಯತ್ನ',
    meaningKn: 'ಅಪರಾಧ ಮಾಡುವ ಉದ್ದೇಶದಿಂದ ಸಿದ್ಧತೆಯ ಹಂತ ದಾಟಿ ನೇರ ಕೃತ್ಯಕ್ಕೆ ಕೈಹಾಕಿ, ಕಾರಣಾಂತರಗಳಿಂದ ಅಪರಾಧ ಪೂರ್ಣವಾಗದೆ ಹೋದರೂ ಅದು ಶಿಕ್ಷಾರ್ಹ.',
    meaningEn: 'An intentional, direct step beyond mere preparation towards committing an offence that falls short of completion.',
    lawRef: 'BNS, 2023 — Sec. 62'
  },
  {
    id: 'crim-culpable-homicide',
    category: 'CRIMINAL',
    termEn: 'Culpable Homicide',
    termKn: 'ಶಿಕ್ಷಾರ್ಹ ನರಹತ್ಯೆ',
    meaningKn: 'ಸಾವು ಸಂಭವಿಸುವ ಉದ್ದೇಶದಿಂದ ಅಥವಾ ಸಾವು ಉಂಟಾಗಬಹುದೆಂಬ ಅರಿವಿನೊಂದಿಗೆ ಮಾಡಿದ ಕೃತ್ಯದಿಂದ ವ್ಯಕ್ತಿಯ ಪ್ರಾಣಹಾನಿಯಾಗುವುದು (ಕೊಲೆ ಇದರ ಅತ್ಯಂತ ಗಂಭೀರ ರೂಪ).',
    meaningEn: 'Causing death by doing an act with the intention of causing death, or bodily injury likely to cause death, or knowledge that it is likely to cause death.',
    lawRef: 'BNS, 2023 — Secs. 100 & 105'
  },
  {
    id: 'crim-death-negligence',
    category: 'CRIMINAL',
    termEn: 'Causing Death by Negligence',
    termKn: 'ನಿರ್ಲಕ್ಷ್ಯದಿಂದ ಸಾವು ಉಂಟುಮಾಡುವುದು',
    meaningKn: 'ಅತಿವೇಗ ಅಥವಾ ಅಜಾಗರೂಕ ಕೃತ್ಯದಿಂದ (ಉದಾ: ರಸ್ತೆ ಅಪಘಾತ) ವ್ಯಕ್ತಿಯ ಸಾವು ಸಂಭವಿಸಿದಾಗ ವಿಧಿಸುವ ಶಿಕ್ಷೆ; ಅಪಘಾತ ಮಾಡಿ ವರದಿ ಮಾಡದೆ ಪರಾರಿಯಾದರೆ (Hit-and-Run) ಕಲಂ 106(2) ಅಡಿ ಕಠಿಣ ಶಿಕ್ಷೆ ಇದೆ.',
    meaningEn: 'Causing death by any rash or negligent act not amounting to culpable homicide; Sec. 106(2) prescribes enhanced punishment for escaping and failing to report.',
    lawRef: 'BNS, 2023 — Sec. 106'
  },
  {
    id: 'crim-organised-crime',
    category: 'CRIMINAL',
    termEn: 'Organised Crime',
    termKn: 'ಸಂಘಟಿತ ಅಪರಾಧ',
    meaningKn: 'ಅಪರಾಧ ಸಿಂಡಿಕೇಟ್ ಮೂಲಕ ನಿರಂತರವಾಗಿ ನಡೆಸುವ ಅಪಹರಣ, ಸುಲಿಗೆ, ಸೈಬರ್ ವಂಚನೆ, ಮಾನವ/ಮಾದಕವಸ್ತು ಕಳ್ಳಸಾಗಣೆ ಮುಂತಾದ ಗಂಭೀರ ಅಕ್ರಮ ಚಟುವಟಿಕೆಗಳು.',
    meaningEn: 'Continuing unlawful activity such as kidnapping, extortion, cyber-crimes, or trafficking committed by a syndicate for direct or indirect material benefit.',
    lawRef: 'BNS, 2023 — Sec. 111'
  },
  {
    id: 'crim-petty-organised',
    category: 'CRIMINAL',
    termEn: 'Petty Organised Crime',
    termKn: 'ಸಣ್ಣ ಪ್ರಮಾಣದ ಸಂಘಟಿತ ಅಪರಾಧ',
    meaningKn: 'ಗುಂಪಾಗಿ ನಡೆಸುವ ವಾಹನ ಕಳ್ಳತನ, ಪಿಕ್‌ಪಾಕೆಟ್, ಟಿಕೆಟ್ ಕಾಳಸಂತೆ ಅಥವಾ ಪರೀಕ್ಷಾ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ ಮಾರಾಟದಂತಹ ಸಾರ್ವಜನಿಕ ಅಶಾಂತಿ ತರುವ ಅಪರಾಧಗಳು.',
    meaningEn: 'Group-operated offences causing public insecurity such as vehicle theft, pickpocketing, snatching, or unlawful sale of exam papers.',
    lawRef: 'BNS, 2023 — Sec. 112'
  },
  {
    id: 'crim-terrorist-act',
    category: 'CRIMINAL',
    termEn: 'Terrorist Act (BNS)',
    termKn: 'ಭಯೋತ್ಪಾದಕ ಕೃತ್ಯ',
    meaningKn: 'ದೇಶದ ಏಕತೆ, ಸಮಗ್ರತೆ, ಸಾರ್ವಭೌಮತ್ವ ಅಥವಾ ಆರ್ಥಿಕ ಭದ್ರತೆಗೆ ಧಕ್ಕೆ ತರುವ ಹಾಗೂ ಜನರಲ್ಲಿ ಭೀತಿ ಹುಟ್ಟಿಸುವ ಉದ್ದೇಶದಿಂದ ಮಾಡುವ ಹಿಂಸಾತ್ಮಕ ಅಥವಾ ವಿಧ್ವಂಸಕ ಕೃತ್ಯ.',
    meaningEn: 'Acts intended to threaten the unity, integrity, sovereignty, security, or economic security of India or strike terror in the people.',
    lawRef: 'BNS, 2023 — Sec. 113'
  },
  {
    id: 'crim-grievous-hurt',
    category: 'CRIMINAL',
    termEn: 'Grievous Hurt',
    termKn: 'ಗಂಭೀರ ಗಾಯ (ಘೋರ ಪೆಟ್ಟು)',
    meaningKn: 'ಕಣ್ಣು/ಕಿವಿ ಶಾಶ್ವತ ಹಾನಿ, ಮೂಳೆ ಮುರಿತ, ಮುಖ ವಿರೂಪಗೊಳಿಸುವಿಕೆ ಅಥವಾ 15 ದಿನಗಳ ಕಾಲ ತೀವ್ರ ನೋವು/ದೈನಂದಿನ ಕೆಲಸಕ್ಕೆ ಅಸಮರ್ಥತೆ ಉಂಟುಮಾಡುವ ಗಂಭೀರ ದೈಹಿಕ ಗಾಯ.',
    meaningEn: 'Severe bodily injury including fracture, permanent loss of sight/hearing, facial disfiguration, or hurt causing severe pain/inability to follow ordinary pursuits for 15 days.',
    lawRef: 'BNS, 2023 — Secs. 116 & 117'
  },
  {
    id: 'crim-wrongful-restraint',
    category: 'CRIMINAL',
    termEn: 'Wrongful Restraint & Confinement',
    termKn: 'ಅಕ್ರಮ ತಡೆ ಮತ್ತು ಅಕ್ರಮ ಬಂಧನ',
    meaningKn: 'ಒಬ್ಬರು ಹೋಗಲು ಹಕ್ಕಿರುವ ಒಂದು ದಿಕ್ಕನ್ನು ತಡೆದರೆ ಅಕ್ರಮ ತಡೆ (Sec. 126); ಎಲ್ಲಾ ದಿಕ್ಕುಗಳಲ್ಲೂ ಚಲಿಸದಂತೆ ಕೂಡಿಹಾಕಿದರೆ ಅಕ್ರಮ ಬಂಧನ (Sec. 127).',
    meaningEn: 'Voluntarily obstructing a person from proceeding in a direction they have a right to go (restraint), or restricting them within circumscribing limits (confinement).',
    lawRef: 'BNS, 2023 — Secs. 126–127'
  },
  {
    id: 'crim-kidnapping-abduction',
    category: 'CRIMINAL',
    termEn: 'Kidnapping & Abduction',
    termKn: 'ಅಪಹರಣ ಮತ್ತು ಬಲವಂತದ ಕರೆದೊಯ್ಯುವಿಕೆ',
    meaningKn: 'ಕಾನೂನುಬದ್ಧ ಪೋಷಕರ ಒಪ್ಪಿಗೆಯಿಲ್ಲದೆ 18 ವರ್ಷದೊಳಗಿನ ಮಗುವನ್ನು ಕರೆದೊಯ್ಯುವುದು ಕಿಡ್ನ್ಯಾಪಿಂಗ್ (Sec. 137); ಬಲಪ್ರಯೋಗ ಅಥವಾ ವಂಚನೆಯಿಂದ ಯಾರನ್ನಾದರೂ ಸ್ಥಳದಿಂದ ಕರೆದೊಯ್ಯುವುದು ಅಬ್ಡಕ್ಷನ್ (Sec. 138).',
    meaningEn: 'Taking a minor under 18 out of lawful guardianship without consent is kidnapping; compelling by force or deceitful inducement to move from any place is abduction.',
    lawRef: 'BNS, 2023 — Secs. 137–138'
  },
  {
    id: 'crim-unlawful-assembly',
    category: 'CRIMINAL',
    termEn: 'Unlawful Assembly & Common Object',
    termKn: 'ಕಾನೂನುಬಾಹಿರ ಗುಂಪು ಮತ್ತು ಸಮಾನ ಗುರಿ',
    meaningKn: '5 ಅಥವಾ ಹೆಚ್ಚು ವ್ಯಕ್ತಿಗಳು ಅಪರಾಧ, ಬಲಪ್ರಯೋಗ ಅಥವಾ ಕಾನೂನುಬಾಹಿರ ಉದ್ದೇಶಕ್ಕಾಗಿ ಸೇರಿದರೆ ಅದು ಅಕ್ರಮ ಗುಂಪು; ಗುಂಪಿನ ಸಮಾನ ಗುರಿಗೆ ಮಾಡಿದ ಅಪರಾಧಕ್ಕೆ ಎಲ್ಲಾ ಸದಸ್ಯರೂ ಹೊಣೆ.',
    meaningEn: 'Assembly of five or more persons with a specified unlawful common object; every member is constructively liable for offences committed in prosecution of that object.',
    lawRef: 'BNS, 2023 — Secs. 189–190'
  },
  {
    id: 'crim-rioting',
    category: 'CRIMINAL',
    termEn: 'Rioting',
    termKn: 'ದೊಂಬಿ / ಗಲಭೆ',
    meaningKn: 'ಕಾನೂನುಬಾಹಿರ ಗುಂಪಿನ (5+ ಜನರು) ಯಾವುದೇ ಸದಸ್ಯನು ಗುಂಪಿನ ಸಮಾನ ಉದ್ದೇಶಕ್ಕಾಗಿ ಬಲಪ್ರಯೋಗ ಅಥವಾ ಹಿಂಸಾಚಾರ ನಡೆಸಿದರೆ ಅದು ದೊಂಬಿ ಅಪರಾಧವಾಗುತ್ತದೆ.',
    meaningEn: 'Whenever force or violence is used by an unlawful assembly, or any member thereof, in prosecution of its common object.',
    lawRef: 'BNS, 2023 — Sec. 191'
  },
  {
    id: 'crim-affray',
    category: 'CRIMINAL',
    termEn: 'Affray',
    termKn: 'ಸಾರ್ವಜನಿಕ ಸ್ಥಳದಲ್ಲಿ ಹೊಡೆದಾಟ',
    meaningKn: 'ಇಬ್ಬರು ಅಥವಾ ಹೆಚ್ಚು ವ್ಯಕ್ತಿಗಳು ಸಾರ್ವಜನಿಕ ಸ್ಥಳದಲ್ಲಿ ಜಗಳವಾಡಿ ಸಾರ್ವಜನಿಕ ಶಾಂತಿಗೆ ಭಂಗ ತರುವ ಅಪರಾಧ.',
    meaningEn: 'When two or more persons disturb the public peace by fighting in a public place.',
    lawRef: 'BNS, 2023 — Sec. 194'
  },
  {
    id: 'crim-snatching',
    category: 'CRIMINAL',
    termEn: 'Theft & Snatching',
    termKn: 'ಕಳ್ಳತನ ಮತ್ತು ಕಸಿದುಕೊಳ್ಳುವಿಕೆ (Snatching)',
    meaningKn: 'ಮಾಲೀಕರ ಒಪ್ಪಿಗೆಯಿಲ್ಲದೆ ಚರಾಸ್ತಿ ತೆಗೆದುಕೊಳ್ಳುವುದು ಕಳ್ಳತನ (Sec. 303); ದಿಢೀರ್ ಬಲಪ್ರಯೋಗದಿಂದ ಮೊಬೈಲ್, ಸರ ಇತ್ಯಾದಿ ಕಸಿದುಕೊಳ್ಳುವುದಕ್ಕೆ BNS ನಲ್ಲಿ ಪ್ರತ್ಯೇಕ ಕಲಂ 304 ಸೇರಿಸಲಾಗಿದೆ.',
    meaningEn: 'Dishonest taking of movable property without consent is theft; sudden, quick, or forcible grabbing of property from a person is separately penalised as snatching.',
    lawRef: 'BNS, 2023 — Secs. 303 & 304'
  },
  {
    id: 'crim-extortion',
    category: 'CRIMINAL',
    termEn: 'Extortion',
    termKn: 'ಬೆದರಿಸಿ ಹಣ/ಆಸ್ತಿ ಸುಲಿಗೆ',
    meaningKn: 'ಯಾವುದೇ ವ್ಯಕ್ತಿಗೆ ಹಾನಿ ಮಾಡುವ ಭಯ ಹುಟ್ಟಿಸಿ, ಆತನಿಂದ ಹಣ, ಆಸ್ತಿ ಅಥವಾ ಸಹಿ ಮಾಡಿದ ದಾಖಲೆಗಳನ್ನು ಅಪ್ರಾಮಾಣಿಕವಾಗಿ ಪಡೆಯುವುದು.',
    meaningEn: 'Intentionally putting any person in fear of injury and thereby dishonestly inducing them to deliver property or valuable security.',
    lawRef: 'BNS, 2023 — Sec. 308'
  },
  {
    id: 'crim-robbery',
    category: 'CRIMINAL',
    termEn: 'Robbery',
    termKn: 'ದರೋಡೆ (ರಾಬರಿ)',
    meaningKn: 'ಕಳ್ಳತನ ಅಥವಾ ಸುಲಿಗೆಯ ಸಂದರ್ಭದಲ್ಲಿ ತಕ್ಷಣದ ಸಾವು, ಗಾಯ ಅಥವಾ ಅಕ್ರಮ ಬಂಧನದ ಭಯ ಅಥವಾ ಹಿಂಸೆ ಬಳಸಿದಾಗ ಅದು ರಾಬರಿ ಅಪರಾಧವಾಗುತ್ತದೆ.',
    meaningEn: 'Aggravated form of theft or extortion involving violence or threat of instant death, hurt, or wrongful restraint.',
    lawRef: 'BNS, 2023 — Sec. 309'
  },
  {
    id: 'crim-dacoity',
    category: 'CRIMINAL',
    termEn: 'Dacoity',
    termKn: 'ಡಕಾಯಿತಿ (5+ ಜನರ ಗುಂಪು ದರೋಡೆ)',
    meaningKn: '5 ಅಥವಾ ಹೆಚ್ಚು ವ್ಯಕ್ತಿಗಳು ಒಟ್ಟಾಗಿ ದರೋಡೆ (Robbery) ಮಾಡಿದರೆ ಅಥವಾ ಮಾಡಲು ಯತ್ನಿಸಿದರೆ ಅದು ಡಕಾಯಿತಿ ಎಂಬ ಅತ್ಯಂತ ಗಂಭೀರ ಅಪರಾಧವಾಗುತ್ತದೆ.',
    meaningEn: 'When five or more persons conjointly commit or attempt to commit robbery.',
    lawRef: 'BNS, 2023 — Sec. 310'
  },
  {
    id: 'crim-misappropriation',
    category: 'CRIMINAL',
    termEn: 'Dishonest Misappropriation of Property',
    termKn: 'ಆಸ್ತಿಯ ಅಪ್ರಾಮಾಣಿಕ ದುರುಪಯೋಗ',
    meaningKn: 'ದಾರಿಯಲ್ಲಿ ಸಿಕ್ಕ ಅಥವಾ ಆಕಸ್ಮಿಕವಾಗಿ ಕೈಸೇರಿದ ಬೇರೆಯವರ ಚರಾಸ್ತಿಯನ್ನು ನಿಜವಾದ ಮಾಲೀಕರನ್ನು ಪತ್ತೆಹಚ್ಚುವ ಪ್ರಯತ್ನ ಮಾಡದೆ ಸ್ವಂತ ಬಳಕೆಗೆ ಅಪ್ರಾಮಾಣಿಕವಾಗಿ ಬಳಸಿಕೊಳ್ಳುವುದು.',
    meaningEn: 'Dishonestly converting another’s movable property that came into one’s possession innocently or by chance to one’s own use.',
    lawRef: 'BNS, 2023 — Sec. 314'
  },
  {
    id: 'crim-stolen-property',
    category: 'CRIMINAL',
    termEn: 'Stolen Property',
    termKn: 'ಕಳವು ಮಾಡಿದ ಆಸ್ತಿ',
    meaningKn: 'ಕಳ್ಳತನ, ಸುಲಿಗೆ, ದರೋಡೆ, ವಂಚನೆ ಅಥವಾ ನಂಬಿಕೆ ದ್ರೋಹದ ಮೂಲಕ ಪಡೆದ ಆಸ್ತಿ; ಇದನ್ನು ತಿಳಿದೂ ಖರೀದಿಸುವುದು ಅಥವಾ ಇಟ್ಟುಕೊಳ್ಳುವುದು ಶಿಕ್ಷಾರ್ಹ.',
    meaningEn: 'Property whose possession was transferred by theft, extortion, robbery, cheating, or criminal breach of trust; dishonestly receiving it is an offence.',
    lawRef: 'BNS, 2023 — Sec. 317'
  },
  {
    id: 'crim-mischief',
    category: 'CRIMINAL',
    termEn: 'Mischief',
    termKn: 'ಆಸ್ತಿ ನಾಶ / ದುಷ್ಕೃತ್ಯ (Mischief)',
    meaningKn: 'ಸಾರ್ವಜನಿಕರಿಗೆ ಅಥವಾ ವ್ಯಕ್ತಿಗೆ ಅಕ್ರಮ ನಷ್ಟ ಉಂಟುಮಾಡುವ ಉದ್ದೇಶದಿಂದ ಆಸ್ತಿಯನ್ನು ನಾಶಪಡಿಸುವುದು ಅಥವಾ ಅದರ ಮೌಲ್ಯ/ಉಪಯುಕ್ತತೆ ಕಡಿಮೆ ಮಾಡುವುದು.',
    meaningEn: 'Intentionally or knowingly causing destruction or change in any property so as to diminish its value or utility and cause wrongful loss.',
    lawRef: 'BNS, 2023 — Sec. 324'
  },
  {
    id: 'crim-trespass',
    category: 'CRIMINAL',
    termEn: 'Criminal Trespass & House-Trespass',
    termKn: 'ಅಕ್ರಮ ಪ್ರವೇಶ ಮತ್ತು ಮನೆ ಅತಿಕ್ರಮಣ',
    meaningKn: 'ಅಪರಾಧ ಮಾಡುವ, ಬೆದರಿಸುವ ಅಥವಾ ಅವಮಾನಿಸುವ ಉದ್ದೇಶದಿಂದ ಇನ್ನೊಬ್ಬರ ಸ್ವಾಧೀನದಲ್ಲಿರುವ ಆಸ್ತಿ ಅಥವಾ ವಾಸದ ಮನೆಯೊಳಗೆ ಅಕ್ರಮವಾಗಿ ಪ್ರವೇಶಿಸುವುದು.',
    meaningEn: 'Entering into or unlawfully remaining upon property or a dwelling in another’s possession with intent to commit an offence, intimidate, insult, or annoy.',
    lawRef: 'BNS, 2023 — Secs. 329–330'
  },
  {
    id: 'crim-forgery',
    category: 'CRIMINAL',
    termEn: 'Forgery',
    termKn: 'ನಕಲಿ ದಾಖಲೆ ಸೃಷ್ಟಿ (ಫೋರ್ಜರಿ)',
    meaningKn: 'ವಂಚನೆ, ಹಾನಿ ಅಥವಾ ಅಕ್ರಮ ಹಕ್ಕು ಸಾಧಿಸುವ ಉದ್ದೇಶದಿಂದ ಸುಳ್ಳು ದಾಖಲೆ ಅಥವಾ ಸುಳ್ಳು ಎಲೆಕ್ಟ್ರಾನಿಕ್ ದಾಖಲೆ/ಸಹಿ ತಯಾರಿಸುವುದು.',
    meaningEn: 'Making a false document or false electronic record with intent to cause damage, support a fraudulent claim, or commit fraud.',
    lawRef: 'BNS, 2023 — Sec. 336'
  },
  {
    id: 'crim-intimidation',
    category: 'CRIMINAL',
    termEn: 'Criminal Intimidation',
    termKn: 'ಕ್ರಿಮಿನಲ್ ಬೆದರಿಕೆ',
    meaningKn: 'ಯಾವುದೇ ವ್ಯಕ್ತಿಯ ದೇಹ, ಗೌರವ ಅಥವಾ ಆಸ್ತಿಗೆ ಹಾನಿ ಮಾಡುವುದಾಗಿ ಬೆದರಿಕೆ ಹಾಕಿ ಭೀತಿ ಹುಟ್ಟಿಸುವುದು ಅಥವಾ ಕಾನೂನುಬಾಹಿರ ಕೆಲಸ ಮಾಡಲು ಒತ್ತಾಯಿಸುವುದು.',
    meaningEn: 'Threatening another with injury to their person, reputation, or property with intent to cause alarm or compel an unlawful act.',
    lawRef: 'BNS, 2023 — Sec. 351'
  },
  {
    id: 'crim-defamation',
    category: 'CRIMINAL',
    termEn: 'Criminal Defamation',
    termKn: 'ಕ್ರಿಮಿನಲ್ ಮಾನನಷ್ಟ',
    meaningKn: 'ವ್ಯಕ್ತಿಯ ಗೌರವಕ್ಕೆ ಧಕ್ಕೆ ತರುವ ಉದ್ದೇಶದಿಂದ ಮಾತು, ಬರಹ ಅಥವಾ ದೃಶ್ಯಗಳ ಮೂಲಕ ಸುಳ್ಳು ಆರೋಪ ಪ್ರಕಟಿಸುವುದು (BNS ನಲ್ಲಿ ಜೈಲು, ದಂಡ ಅಥವಾ ಸಮುದಾಯ ಸೇವೆ ಶಿಕ್ಷೆ ಇದೆ).',
    meaningEn: 'Publishing an imputation concerning a person intending to harm their reputation, subject to ten statutory exceptions; punishable with imprisonment, fine, or community service.',
    lawRef: 'BNS, 2023 — Sec. 356'
  },
  {
    id: 'crim-summons-warrant-case',
    category: 'CRIMINAL',
    termEn: 'Summons Case vs. Warrant Case',
    termKn: 'ಸಮನ್ಸ್ ಕೇಸ್ ಮತ್ತು ವಾರಂಟ್ ಕೇಸ್',
    meaningKn: 'ಮರಣದಂಡನೆ, ಜೀವಾವಧಿ ಅಥವಾ 2 ವರ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು ಜೈಲು ಶಿಕ್ಷೆ ಇರುವ ಪ್ರಕರಣ "ವಾರಂಟ್ ಕೇಸ್"; 2 ವರ್ಷ ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಶಿಕ್ಷೆಯ ಪ್ರಕರಣ "ಸಮನ್ಸ್ ಕೇಸ್".',
    meaningEn: 'A warrant case relates to an offence punishable with death, life imprisonment, or imprisonment exceeding two years; a summons case is any offence not being a warrant case.',
    lawRef: 'BNSS, 2023 — Sec. 2(1)(x) & 2(1)(z)'
  },
  {
    id: 'crim-bailable-nonbailable',
    category: 'CRIMINAL',
    termEn: 'Bailable vs. Non-Bailable Offence',
    termKn: 'ಜಾಮೀನು ಸಹಿತ ಮತ್ತು ಜಾಮೀನು ರಹಿತ ಅಪರಾಧ',
    meaningKn: 'ಜಾಮೀನು ಸಹಿತ ಅಪರಾಧದಲ್ಲಿ ಜಾಮೀನು ಪಡೆಯುವುದು ಆರೋಪಿಯ ಹಕ್ಕು (ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲೇ ಸಿಗುತ್ತದೆ); ಜಾಮೀನು ರಹಿತ ಅಪರಾಧದಲ್ಲಿ ನ್ಯಾಯಾಲಯದ ವಿವೇಚನೆಯಿಂದ ಜಾಮೀನು ಪಡೆಯಬೇಕು.',
    meaningEn: 'In bailable offences, bail is a matter of right from police or court; in non-bailable offences, grant of bail lies within judicial discretion.',
    lawRef: 'BNSS, 2023 — Sec. 2(1)(c) & Sec. 478'
  },
  {
    id: 'crim-default-bail',
    category: 'CRIMINAL',
    termEn: 'Default Bail (Statutory Bail)',
    termKn: 'ಶಾಸನಬದ್ಧ ಕಡ್ಡಾಯ ಜಾಮೀನು (Default Bail)',
    meaningKn: 'ಆರೋಪಿಯನ್ನು ಬಂಧಿಸಿದ 60 ದಿನಗಳಲ್ಲಿ (ಗಂಭೀರ ಅಪರಾಧಗಳಲ್ಲಿ 90 ದಿನಗಳಲ್ಲಿ) ಪೊಲೀಸರು ಚಾರ್ಜ್‌ಶೀಟ್ ಸಲ್ಲಿಸದಿದ್ದರೆ, ಆರೋಪಿಗೆ ಜಾಮೀನು ಪಡೆಯುವ ಅನಿರ್ಬಂಧಿತ ಹಕ್ಕು ಉಂಟಾಗುತ್ತದೆ.',
    meaningEn: 'Indefeasible statutory right of an accused to be released on bail if police fail to file the chargesheet within 60 days (or 90 days for grave offences) of detention.',
    lawRef: 'BNSS, 2023 — Sec. 187(3)'
  },
  {
    id: 'crim-police-judicial-custody',
    category: 'CRIMINAL',
    termEn: 'Police Custody vs. Judicial Custody',
    termKn: 'ಪೊಲೀಸ್ ಕಸ್ಟಡಿ ಮತ್ತು ನ್ಯಾಯಾಂಗ ಬಂಧನ',
    meaningKn: 'ತನಿಖೆಗಾಗಿ ಆರೋಪಿಯನ್ನು ಪೊಲೀಸರ ವಶಕ್ಕೆ ನೀಡುವುದು ಪೊಲೀಸ್ ಕಸ್ಟಡಿ (BNSS ಅಡಿ ಆರಂಭಿಕ 40/60 ದಿನಗಳಲ್ಲಿ ಗರಿಷ್ಠ 15 ದಿನ); ನ್ಯಾಯಾಧೀಶರ ಆದೇಶದಂತೆ ಜೈಲಿನಲ್ಲಿಡುವುದು ನ್ಯಾಯಾಂಗ ಬಂಧನ.',
    meaningEn: 'Police custody places the accused with investigating police (up to 15 days in parts during the first 40/60 days); judicial custody keeps the accused in prison under court control.',
    lawRef: 'BNSS, 2023 — Sec. 187'
  },
  {
    id: 'crim-sec183-statement',
    category: 'CRIMINAL',
    termEn: 'Magistrate Recorded Statement (Sec. 183 BNSS)',
    termKn: 'ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ದಾಖಲಿಸಿದ ಹೇಳಿಕೆ',
    meaningKn: 'ತನಿಖೆಯ ಅವಧಿಯಲ್ಲಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಸ್ವ-ಇಚ್ಛೆಯಿಂದ ನೀಡುವ ಸಾಕ್ಷಿ ಹೇಳಿಕೆ ಅಥವಾ ತಪ್ಪೊಪ್ಪಿಗೆ (ಹಿಂದಿನ CrPC Sec. 164). ಇದಕ್ಕೆ ಹೆಚ್ಚಿನ ಸಾಕ್ಷ್ಯ ಮೌಲ್ಯವಿರುತ್ತದೆ.',
    meaningEn: 'Confession or witness statement recorded voluntarily before a Magistrate during investigation (formerly CrPC Sec. 164), carrying higher evidentiary sanctity.',
    lawRef: 'BNSS, 2023 — Sec. 183'
  },
  {
    id: 'crim-sec180-statement',
    category: 'CRIMINAL',
    termEn: 'Police Witness Statement (Sec. 180 BNSS)',
    termKn: 'ಪೊಲೀಸ್ ತನಿಖಾ ಹೇಳಿಕೆ (Sec. 180)',
    meaningKn: 'ತನಿಖಾಧಿಕಾರಿ ಸಾಕ್ಷಿಗಳನ್ನು ವಿಚಾರಿಸಿ ಬರೆದುಕೊಳ್ಳುವ ಹೇಳಿಕೆ (ಹಿಂದಿನ CrPC Sec. 161). ಇದಕ್ಕೆ ಸಾಕ್ಷಿಯ ಸಹಿ ಪಡೆಯುವಂತಿಲ್ಲ; ವಿಚಾರಣೆಯಲ್ಲಿ ವಿರೋಧಾಭಾಸ ತೋರಿಸಲು ಮಾತ್ರ ಬಳಸಬಹುದು.',
    meaningEn: 'Statement of witnesses recorded by police during investigation (formerly CrPC Sec. 161); unsigned and usable at trial primarily to contradict the witness.',
    lawRef: 'BNSS, 2023 — Secs. 180–181'
  },
  {
    id: 'crim-closure-b-report',
    category: 'CRIMINAL',
    termEn: 'Closure Report (B-Report / Final Report)',
    termKn: 'ಬಿ-ರಿಪೋರ್ಟ್ / ಮುಕ್ತಾಯ ವರದಿ',
    meaningKn: 'ಪೊಲೀಸ್ ತನಿಖೆಯಲ್ಲಿ ಸಾಕ್ಷ್ಯ ಸಿಗದಿದ್ದಾಗ ಅಥವಾ ದೂರು ಸುಳ್ಳು/ಸಿವಿಲ್ ಸ್ವರೂಪದ್ದು ಎಂದು ಕಂಡುಬಂದಾಗ ಪ್ರಕರಣ ಮುಕ್ತಾಯಗೊಳಿಸಲು ನ್ಯಾಯಾಲಯಕ್ಕೆ ಸಲ್ಲಿಸುವ ಅಂತಿಮ ವರದಿ.',
    meaningEn: 'Final police report concluding insufficient evidence or false/civil dispute, submitted to the Magistrate to close the criminal investigation.',
    lawRef: 'BNSS, 2023 — Sec. 193'
  },
  {
    id: 'crim-protest-petition',
    category: 'CRIMINAL',
    termEn: 'Protest Petition',
    termKn: 'ಪ್ರತಿಭಟನಾ ಅರ್ಜಿ (Protest Petition)',
    meaningKn: 'ಪೊಲೀಸರು ಸಲ್ಲಿಸಿದ ಬಿ-ರಿಪೋರ್ಟ್ (ಮುಕ್ತಾಯ ವರದಿ) ಅನ್ಯಾಯವಾಗಿದೆ ಎಂದು ದೂರುದಾರರು ಆಕ್ಷೇಪಿಸಿ, ಮರುತನಿಖೆ ಅಥವಾ ಖಾಸಗಿ ದೂರಿನಂತೆ ವಿಚಾರಣೆ ನಡೆಸಲು ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್‌ಗೆ ಸಲ್ಲಿಸುವ ಅರ್ಜಿ.',
    meaningEn: 'Objection petition filed by an informant before the Magistrate challenging a police Closure/B-Report and seeking further investigation or cognizance.',
    lawRef: 'BNSS, 2023 — Secs. 193 & 210'
  },
  {
    id: 'crim-inquest-panchnama',
    category: 'CRIMINAL',
    termEn: 'Inquest Report (Panchnama)',
    termKn: 'ಮರಣೋತ್ತರ ಮಹಜರು (ಇನ್‌ಕ್ವೆಸ್ಟ್ ವರದಿ)',
    meaningKn: 'ಆತ್ಮಹತ್ಯೆ, ಅಪಘಾತ ಅಥವಾ ಅನುಮಾನಾಸ್ಪದ ಸಾವು ಸಂಭವಿಸಿದಾಗ ಸ್ಥಳದಲ್ಲೇ ಸಾಕ್ಷಿಗಳ (ಪಂಚರ) ಸಮ್ಮುಖದಲ್ಲಿ ಮೇಲ್ನೋಟದ ಸಾವಿನ ಕಾರಣ ದಾಖಲಿಸುವ ವರದಿ.',
    meaningEn: 'Preliminary inquiry report prepared by police or Executive Magistrate in the presence of independent witnesses to ascertain the apparent cause of an unnatural or suspicious death.',
    lawRef: 'BNSS, 2023 — Sec. 194'
  },
  {
    id: 'crim-search-seizure-av',
    category: 'CRIMINAL',
    termEn: 'Mandatory Audio-Video Search & Seizure',
    termKn: 'ಶೋಧ ಮತ್ತು ಜಪ್ತಿಯ ಕಡ್ಡಾಯ ಆಡಿಯೋ-ವೀಡಿಯೋ ದಾಖಲೆ',
    meaningKn: 'BNSS ಕಲಂ 105 ರ ಪ್ರಕಾರ ಪೊಲೀಸರು ನಡೆಸುವ ಸ್ಥಳ ಶೋಧ ಮತ್ತು ವಸ್ತು ಜಪ್ತಿ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಮೊಬೈಲ್/ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಧನದಲ್ಲಿ ಆಡಿಯೋ-ವೀಡಿಯೋ ಚಿತ್ರೀಕರಿಸಿ ತಕ್ಷಣ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್‌ಗೆ ಕಳುಹಿಸಬೇಕು.',
    meaningEn: 'Mandatory statutory safeguard under BNSS requiring audio-video recording of search, seizure, and preparation of seizure lists, forwarded without delay to the Magistrate.',
    lawRef: 'BNSS, 2023 — Secs. 96 & 105'
  },
  {
    id: 'crim-proclaimed-offender',
    category: 'CRIMINAL',
    termEn: 'Proclaimed Offender & Attachment',
    termKn: 'ತಲೆಮರೆಸಿಕೊಂಡ ಅಪರಾಧಿ ಘೋಷಣೆ ಮತ್ತು ಆಸ್ತಿ ಜಪ್ತಿ',
    meaningKn: 'ಬಂಧನ ವಾರಂಟ್ ತಪ್ಪಿಸಿಕೊಂಡು ತಲೆಮರೆಸಿಕೊಂಡಿರುವ ಆರೋಪಿಗೆ ನ್ಯಾಯಾಲಯ ಸಾರ್ವಜನಿಕ ಪ್ರಕಟಣೆ (Proclamation) ನೀಡಿ, ಹಾಜರಾಗದಿದ್ದರೆ ಆತನ ಆಸ್ತಿಯನ್ನು ಮುಟ್ಟುಗೋಲು ಹಾಕಿಕೊಳ್ಳುವ ಕ್ರಮ.',
    meaningEn: 'Court proclamation requiring an absconding accused to appear within a specified period, followed by attachment of movable or immovable property upon non-appearance.',
    lawRef: 'BNSS, 2023 — Secs. 84–85'
  },
  {
    id: 'crim-maintenance-144',
    category: 'CRIMINAL',
    termEn: 'Maintenance Order (Sec. 144 BNSS)',
    termKn: 'ಜೀವನಾಂಶ ಆದೇಶ (Sec. 144 BNSS)',
    meaningKn: 'ತಮ್ಮನ್ನು ತಾವೇ ಪೋಷಿಸಿಕೊಳ್ಳಲು ಅಸಮರ್ಥರಾದ ಪತ್ನಿ, ಮಕ್ಕಳು ಅಥವಾ ವೃದ್ಧ ತಂದೆ-ತಾಯಿಗಳಿಗೆ ತಿಂಗಳ ಜೀವನಾಂಶ ನೀಡುವಂತೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನೀಡುವ ಶೀಘ್ರ ಪರಿಹಾರ ಆದೇಶ (ಹಿಂದಿನ CrPC 125).',
    meaningEn: 'Summary, religion-neutral remedy enabling a neglected wife, children, or aged parents unable to maintain themselves to claim monthly maintenance.',
    lawRef: 'BNSS, 2023 — Sec. 144'
  },
  {
    id: 'crim-preventive-163',
    category: 'CRIMINAL',
    termEn: 'Urgent Preventive Order (Sec. 163 BNSS)',
    termKn: 'ತುರ್ತು ನಿಷೇಧಾಜ್ಞೆ (ಹಿಂದಿನ CrPC 144)',
    meaningKn: 'ಸಾರ್ವಜನಿಕ ಶಾಂತಿಗೆ ಭಂಗ, ದೊಂಬಿ ಅಥವಾ ತುರ್ತು ಅಪಾಯ ತಡೆಯಲು ಜಿಲ್ಲಾ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನಿರ್ದಿಷ್ಟ ಪ್ರದೇಶದಲ್ಲಿ ಜನಸಂದಣಿ ಅಥವಾ ಚಟುವಟಿಕೆ ನಿರ್ಬಂಧಿಸಿ ಹೊರಡಿಸುವ ತಾತ್ಕಾಲಿಕ ಆದೇಶ.',
    meaningEn: 'Temporary preventive order issued by an Executive Magistrate in urgent cases of nuisance or apprehended danger to public peace (formerly CrPC Sec. 144).',
    lawRef: 'BNSS, 2023 — Sec. 163'
  },
  {
    id: 'crim-prosecution-sanction',
    category: 'CRIMINAL',
    termEn: 'Sanction for Prosecution',
    termKn: 'ಅಭಿಯೋಜನೆಗೆ ಪೂರ್ವಾನುಮತಿ (Sanction)',
    meaningKn: 'ಸರ್ಕಾರಿ ನೌಕರರು ತಮ್ಮ ಅಧಿಕೃತ ಕರ್ತವ್ಯ ನಿರ್ವಹಣೆಯ ವೇಳೆ ಮಾಡಿದ ಕೃತ್ಯಕ್ಕೆ ಕ್ರಿಮಿನಲ್ ವಿಚಾರಣೆ ನಡೆಸಲು ಸರ್ಕಾರದ ಪೂರ್ವಾನುಮತಿ ಅಗತ್ಯ; BNSS ನಲ್ಲಿ 120 ದಿನಗಳಲ್ಲಿ ನಿರ್ಧರಿಸದಿದ್ದರೆ ಅನುಮತಿ ಸಿಕ್ಕಿದೆ ಎಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ.',
    meaningEn: 'Prior government approval required to prosecute public servants for acts done in discharge of official duty; deemed granted if undecided within 120 days under BNSS.',
    lawRef: 'BNSS, 2023 — Sec. 218'
  },
  {
    id: 'crim-discharge',
    category: 'CRIMINAL',
    termEn: 'Discharge of Accused',
    termKn: 'ವಿಚಾರಣಾ ಪೂರ್ವ ಬಿಡುಗಡೆ (Discharge)',
    meaningKn: 'ಪೊಲೀಸ್ ಚಾರ್ಜ್‌ಶೀಟ್ ದಾಖಲೆಗಳಲ್ಲಿ ಆರೋಪಿಯ ವಿರುದ್ಧ ವಿಚಾರಣೆ ನಡೆಸಲು ಸಾಕಷ್ಟು ಪ್ರಾಥಮಿಕ ಆಧಾರವಿಲ್ಲವೆಂದು ಕಂಡುಬಂದರೆ, ದೋಷಾರೋಪಣೆ ನಿಗದಿಪಡಿಸುವ ಮೊದಲೇ ಬಿಡುಗಡೆ ಮಾಡುವುದು.',
    meaningEn: 'Release of an accused before framing of formal charges when the court finds the prosecution material insufficient to proceed to trial.',
    lawRef: 'BNSS, 2023 — Secs. 250 & 262'
  },
  {
    id: 'crim-framing-charge',
    category: 'CRIMINAL',
    termEn: 'Framing of Charge',
    termKn: 'ದೋಷಾರೋಪಣೆ ನಿಗದಿಪಡಿಸುವಿಕೆ',
    meaningKn: 'ಆರೋಪಿಯು ಯಾವ ನಿರ್ದಿಷ್ಟ ಅಪರಾಧದ ವಿಚಾರಣೆ ಎದುರಿಸಬೇಕು ಎಂಬುದನ್ನು ನ್ಯಾಯಾಲಯ ಲಿಖಿತವಾಗಿ ನಿಗದಿಪಡಿಸಿ ಓದಿ ಹೇಳುವ ಹಂತ — ಇದರಿಂದ ಪೂರ್ಣ ಕ್ರಿಮಿನಲ್ ವಿಚಾರಣೆ ಆರಂಭವಾಗುತ್ತದೆ.',
    meaningEn: 'Formal written accusation framed and read out by the trial court specifying the exact offences the accused must defend against.',
    lawRef: 'BNSS, 2023 — Secs. 251 & 263'
  },
  {
    id: 'crim-acquittal-conviction',
    category: 'CRIMINAL',
    termEn: 'Acquittal vs. Conviction',
    termKn: 'ಖುಲಾಸೆ ಮತ್ತು ದೋಷಿ ತೀರ್ಪು',
    meaningKn: 'ಪ್ರಾಸಿಕ್ಯೂಷನ್ ಆರೋಪವನ್ನು ಅನುಮಾನಾತೀತವಾಗಿ ಸಾಬೀತುಪಡಿಸಲು ವಿಫಲವಾದರೆ "ಖುಲಾಸೆ" (Acquittal); ಆರೋಪ ಸಾಬೀತಾಗಿ ಶಿಕ್ಷೆ ವಿಧಿಸಿದರೆ "ದೋಷಿ ತೀರ್ಪು" (Conviction).',
    meaningEn: 'Acquittal is a judicial finding of not guilty when guilt is not proved beyond reasonable doubt; conviction is a formal judgment of guilt followed by sentencing.',
    lawRef: 'BNSS, 2023 — Secs. 258 & 271'
  },
  {
    id: 'crim-plea-bargaining',
    category: 'CRIMINAL',
    termEn: 'Plea Bargaining',
    termKn: 'ತಪ್ಪೊಪ್ಪಿಗೆ ರಾಜಿ ವಿಧಾನ (Plea Bargaining)',
    meaningKn: '7 ವರ್ಷದೊಳಗಿನ ಶಿಕ್ಷೆಯ ಅರ್ಹ ಪ್ರಕರಣಗಳಲ್ಲಿ (ಮಹಿಳೆ/ಮಕ್ಕಳ ವಿರುದ್ಧ ಅಥವಾ ಸಾಮಾಜಿಕ-ಆರ್ಥಿಕ ಅಪರಾಧ ಹೊರತುಪಡಿಸಿ) ದೋಷಾರೋಪಣೆ ನಿಗದಿಯಾದ 30 ದಿನಗಳಲ್ಲಿ ಪರಸ್ಪರ ಒಪ್ಪಂದದ ಮೂಲಕ ಕಡಿಮೆ ಶಿಕ್ಷೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಪ್ರಕ್ರಿಯೆ.',
    meaningEn: 'Mutually satisfactory disposition where an eligible accused pleads guilty within 30 days of charge framing in exchange for reduced punishment in offences up to 7 years.',
    lawRef: 'BNSS, 2023 — Secs. 289–300'
  },
  {
    id: 'crim-compounding',
    category: 'CRIMINAL',
    termEn: 'Compounding of Offences',
    termKn: 'ಅಪರಾಧದ ರಾಜಿ ಇತ್ಯರ್ಥ (Compounding)',
    meaningKn: 'ಕಾನೂನು ಅನುಮತಿಸುವ ನಿರ್ದಿಷ್ಟ ಅಪರಾಧಗಳಲ್ಲಿ ದೂರುದಾರರು ಮತ್ತು ಆರೋಪಿ ಪರಸ್ಪರ ರಾಜಿಯಾಗಿ (ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ನ್ಯಾಯಾಲಯದ ಅನುಮತಿಯೊಂದಿಗೆ) ಪ್ರಕರಣವನ್ನು ಖುಲಾಸೆಯೊಂದಿಗೆ ಮುಕ್ತಾಯಗೊಳಿಸುವುದು.',
    meaningEn: 'Lawful settlement between the victim and accused in statutorily specified compoundable offences, resulting in acquittal of the accused.',
    lawRef: 'BNSS, 2023 — Sec. 359'
  },
  {
    id: 'crim-victim-compensation',
    category: 'CRIMINAL',
    termEn: 'Victim Compensation Scheme',
    termKn: 'ಸಂತ್ರಸ್ತರ ಪರಿಹಾರ ಯೋಜನೆ',
    meaningKn: 'ಅಪರಾಧದಿಂದ ನಷ್ಟ ಅಥವಾ ಗಾಯಕ್ಕೊಳಗಾದ ಸಂತ್ರಸ್ತರು ಅಥವಾ ಅವರ ಕುಟುಂಬದ ಪುನರ್ವಸತಿಗಾಗಿ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರದ (DLSA) ಮೂಲಕ ರಾಜ್ಯ ಸರ್ಕಾರ ನೀಡುವ ಆರ್ಥಿಕ ಪರಿಹಾರ.',
    meaningEn: 'State-funded financial compensation administered through SLSA/DLSA for rehabilitation of crime victims or their dependants, even if the offender is untraceable.',
    lawRef: 'BNSS, 2023 — Sec. 396'
  },
  {
    id: 'crim-witness-protection',
    category: 'CRIMINAL',
    termEn: 'Witness Protection Scheme',
    termKn: 'ಸಾಕ್ಷಿ ರಕ್ಷಣಾ ಯೋಜನೆ',
    meaningKn: 'ಗಂಭೀರ ಅಪರಾಧ ಪ್ರಕರಣಗಳಲ್ಲಿ ಸಾಕ್ಷಿಗಳಿಗೆ ಬೆದರಿಕೆ ತಡೆಯಲು ಪೊಲೀಸ್ ಭದ್ರತೆ, ಗುರುತು ಗೌಪ್ಯತೆ ಮತ್ತು ಸುರಕ್ಷಿತ ವಿಚಾರಣೆ ಒದಗಿಸುವ ಕಡ್ಡಾಯ ರಾಜ್ಯ ಯೋಜನೆ.',
    meaningEn: 'Mandatory State scheme under BNSS to safeguard witnesses against intimidation through security measures, identity protection, and in-camera testimony.',
    lawRef: 'BNSS, 2023 — Sec. 398'
  },
  {
    id: 'crim-quashing-528',
    category: 'CRIMINAL',
    termEn: 'Quashing of FIR (High Court Inherent Power)',
    termKn: 'FIR ರದ್ದತಿ (ಹೈಕೋರ್ಟ್ ಅಂತರ್ಗತ ಅಧಿಕಾರ)',
    meaningKn: 'ಸುಳ್ಳು, ದುರುದ್ದೇಶಪೂರಿತ ಅಥವಾ ಶುದ್ಧ ಸಿವಿಲ್ ವಿವಾದಕ್ಕೆ ದಾಖಲಿಸಿದ ಕ್ರಿಮಿನಲ್ FIR/ಪ್ರಕ್ರಿಯೆಯನ್ನು ನ್ಯಾಯಾಲಯದ ದುರುಪಯೋಗ ತಡೆಯಲು ಹೈಕೋರ್ಟ್ ರದ್ದುಪಡಿಸುವ ವಿಶೇಷ ಅಧಿಕಾರ (ಹಿಂದಿನ CrPC Sec. 482).',
    meaningEn: 'Inherent power of the High Court to quash an FIR or criminal proceeding to prevent abuse of the process of court or secure the ends of justice.',
    lawRef: 'BNSS, 2023 — Sec. 528'
  }
];