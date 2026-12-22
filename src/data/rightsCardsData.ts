import type { Lang } from '../i18n/config';

export type RightsCardThemeId = 'navy-gold' | 'daylight-ivory' | 'urgent-crimson';
export type RightsCardAspect = 'square' | 'status';

export interface RightsCardThemeSpec {
  id: RightsCardThemeId;
  labelKn: string;
  labelEn: string;
  bgStart: string;
  bgMid: string;
  bgEnd: string;
  borderHex: string;
  accentHex: string;
  titleHex: string;
  bodyHex: string;
  mutedHex: string;
  boxFill: string;
  previewClasses: string;
}

export interface CitizenRightsCard {
  id: string;
  badgeKn: string;
  badgeEn: string;
  titleKn: string;
  titleEn: string;
  pointsKn: readonly string[];
  pointsEn: readonly string[];
  lawRef: string;
  helpline?: string;
  defaultTheme: RightsCardThemeId;
}

export const RIGHTS_CARD_THEMES: Record<RightsCardThemeId, RightsCardThemeSpec> = {
  'navy-gold': {
    id: 'navy-gold',
    labelKn: 'ರಾಯಲ್ ನೇವಿ',
    labelEn: 'Royal Navy',
    bgStart: '#081022',
    bgMid: '#0f1c38',
    bgEnd: '#17294d',
    borderHex: '#d4af37',
    accentHex: '#f3d27a',
    titleHex: '#f8fafc',
    bodyHex: '#e2e8f0',
    mutedHex: '#94a3b8',
    boxFill: 'rgba(6, 12, 26, 0.72)',
    previewClasses: 'bg-gradient-to-br from-[#081022] via-[#0f1c38] to-[#17294d] border-gold-400/60 text-slate-100'
  },
  'daylight-ivory': {
    id: 'daylight-ivory',
    labelKn: 'ಹಗಲು ಕ್ರೀಮ್',
    labelEn: 'Daylight Ivory',
    bgStart: '#fbf8f1',
    bgMid: '#f6efe0',
    bgEnd: '#efe4cc',
    borderHex: '#8a5d10',
    accentHex: '#7a4f0a',
    titleHex: '#0f1b2e',
    bodyHex: '#1e293b',
    mutedHex: '#475569',
    boxFill: 'rgba(255, 255, 255, 0.88)',
    previewClasses: 'bg-gradient-to-br from-[#fbf8f1] via-[#f6efe0] to-[#efe4cc] border-amber-700/50 text-slate-900'
  },
  'urgent-crimson': {
    id: 'urgent-crimson',
    labelKn: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ',
    labelEn: 'Urgent Alert',
    bgStart: '#1f0910',
    bgMid: '#310d18',
    bgEnd: '#190a14',
    borderHex: '#fb7185',
    accentHex: '#fda4af',
    titleHex: '#fff1f2',
    bodyHex: '#ffe4e6',
    mutedHex: '#fecdd3',
    boxFill: 'rgba(18, 5, 10, 0.76)',
    previewClasses: 'bg-gradient-to-br from-[#1f0910] via-[#310d18] to-[#190a14] border-rose-400/60 text-rose-50'
  }
};

export const CITIZEN_RIGHTS_CARDS: readonly CitizenRightsCard[] = [
  {
    id: 'police-arrest-bnss',
    badgeKn: 'ಪೊಲೀಸ್ ಠಾಣೆ ಹಕ್ಕುಗಳು',
    badgeEn: 'Police & Arrest Rights',
    titleKn: 'ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ಪ್ರತಿ ನಾಗರಿಕನ 4 ಮೂಲ ಹಕ್ಕುಗಳು',
    titleEn: '4 Core Citizen Rights at Any Police Station',
    pointsKn: [
      'ಗುರುತರ ಅಪರಾಧಕ್ಕೆ ಯಾವುದೇ ಠಾಣೆಯಲ್ಲಿ Zero FIR ದಾಖಲಿಸಬಹುದು — ವ್ಯಾಪ್ತಿ ನೆಪ ಹೇಳಿ ನಿರಾಕರಿಸುವಂತಿಲ್ಲ.',
      'FIR ದಾಖಲಾದ ತಕ್ಷಣ ಉಚಿತ ಪ್ರತಿಯನ್ನು ಪಡೆಯುವುದು ದೂರುದಾರರ ಕಾನೂನುಬದ್ಧ ಹಕ್ಕು.',
      'ಬಂಧನವಾದರೆ ಕಾರಣ ತಿಳಿಸುವುದು, ಬಂಧನ ಮೆಮೊ ಸಿದ್ಧಪಡಿಸುವುದು ಮತ್ತು ಕುಟುಂಬಕ್ಕೆ ಮಾಹಿತಿ ನೀಡುವುದು ಕಡ್ಡಾಯ.',
      'ಠಾಣೆ FIR ನಿರಾಕರಿಸಿದರೆ BNSS Sec. 173(4) ಅಡಿ SP/DCP ಅವರಿಗೆ ಲಿಖಿತ ಅಂಚೆ ದೂರು ಸಲ್ಲಿಸಬಹುದು.'
    ],
    pointsEn: [
      'Zero FIR can be filed at any police station for cognizable offences regardless of jurisdiction.',
      'You have the legal right to receive a free copy of the FIR immediately upon registration.',
      'Upon arrest, police must state grounds, prepare an arrest memo, and inform a family member.',
      'If SHO refuses FIR, send a written complaint to the SP/DCP under BNSS Sec. 173(4).'
    ],
    lawRef: 'BNSS, 2023 • Sec. 35, 36, 47 & 173',
    helpline: '112',
    defaultTheme: 'navy-gold'
  },
  {
    id: 'digital-arrest-scam',
    badgeKn: 'ಸೈಬರ್ ವಂಚನೆ ಎಚ್ಚರಿಕೆ',
    badgeEn: 'Cyber Fraud Alert',
    titleKn: '"Digital Arrest" 100% ನಕಲಿ — ಕುಟುಂಬವನ್ನು ಹೀಗೆ ರಕ್ಷಿಸಿ',
    titleEn: '"Digital Arrest" Is 100% Fake — Protect Your Family',
    pointsKn: [
      'ಭಾರತದ ಪೊಲೀಸ್, CBI, ED ಅಥವಾ ನ್ಯಾಯಾಲಯ ಎಂದಿಗೂ WhatsApp / ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬಂಧಿಸುವುದಿಲ್ಲ.',
      '"ಪರಿಶೀಲನೆಗೆ ಹಣ ವರ್ಗಾಯಿಸಿ, ವಾಪಸ್ ಬರುತ್ತದೆ" ಎಂದು ಯಾರೂ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ ಕೇಳುವುದಿಲ್ಲ.',
      'ಬೆದರಿಕೆ ಕರೆ ಬಂದರೆ ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ — ಭಯಪಡದೆ ಮನೆಯವರಿಗೆ ಅಥವಾ ಸ್ಥಳೀಯ ಠಾಣೆಗೆ ತಿಳಿಸಿ.',
      'ಹಣ ಕಟ್ ಆದರೆ 1 ಗಂಟೆಯೊಳಗೆ (Golden Hour) 1930 ಗೆ ಕರೆ ಮಾಡಿ UTR ಸಂಖ್ಯೆ ನೀಡಿ ಖಾತೆ ಫ್ರೀಜ್ ಮಾಡಿಸಿ.'
    ],
    pointsEn: [
      'Indian Police, CBI, ED, or Courts NEVER arrest anyone on WhatsApp or video calls.',
      'No genuine official ever asks you to transfer money to a "safe/verification account".',
      'Disconnect immediately if threatened on video call — talk to family or local police.',
      'If money is lost, dial 1930 within 1 hour (Golden Hour) with UTR details to freeze funds.'
    ],
    lawRef: 'BNS, 2023 Sec. 318 • National Helpline 1930',
    helpline: '1930',
    defaultTheme: 'urgent-crimson'
  },
  {
    id: 'tenant-deposit-rights',
    badgeKn: 'ಬಾಡಿಗೆ & ಡೆಪಾಸಿಟ್ ಹಕ್ಕು',
    badgeEn: 'Tenant & Deposit Rights',
    titleKn: 'ಬಾಡಿಗೆ ಮನೆ & ಡೆಪಾಸಿಟ್ ವಿವಾದ ತಡೆಯುವ 4 ನಿಯಮಗಳು',
    titleEn: '4 Rules to Protect Your Rental Deposit',
    pointsKn: [
      'ಮನೆ ಪ್ರವೇಶಿಸುವಾಗಲೇ ಡೆಪಾಸಿಟ್ ಮೊತ್ತ, ಬಣ್ಣದ ವೆಚ್ಚ & ನೋಟಿಸ್ ಅವಧಿ ಇರುವ ಲಿಖಿತ 11-ತಿಂಗಳ ಕರಾರು ಮಾಡಿಕೊಳ್ಳಿ.',
      'ಪ್ರತಿ ತಿಂಗಳ ಬಾಡಿಗೆ ಮತ್ತು ಡೆಪಾಸಿಟ್ ಅನ್ನು ನಗದು ಬದಲು ಬ್ಯಾಂಕ್/UPI ಮೂಲಕವೇ ಪಾವತಿಸಿ.',
      'ಮನೆ ಸೇರುವ ದಿನ ಮತ್ತು ಖಾಲಿ ಮಾಡುವ ದಿನ ಕೀ ಹಸ್ತಾಂತರದ ದಿನಾಂಕ-ಸಹಿತ ಫೋಟೋ/ವಿಡಿಯೋ ಇಟ್ಟುಕೊಳ್ಳಿ.',
      'ಕಾನೂನುಬದ್ಧ ನೋಟಿಸ್ ಇಲ್ಲದೆ ನೀರು/ವಿದ್ಯುತ್ ಕಡಿತ ಅಥವಾ ಬಲವಂತದ ಹೊರಹಾಕುವಿಕೆ ಕಾನೂನುಬಾಹಿರ.'
    ],
    pointsEn: [
      'Sign a written 11-month agreement clearly defining deposit refund, painting cap & notice period.',
      'Pay rent and security deposit via bank transfer or UPI rather than undocumented cash.',
      'Record dated move-in and move-out photos along with written key-handover proof.',
      'Cutting water/electricity or forcing eviction without due legal notice is unlawful.'
    ],
    lawRef: 'Transfer of Property Act • Karnataka Rent Practice',
    defaultTheme: 'daylight-ivory'
  },
  {
    id: 'women-safety-rights',
    badgeKn: 'ಮಹಿಳಾ ಸುರಕ್ಷತಾ ಹಕ್ಕುಗಳು',
    badgeEn: 'Women Legal Rights',
    titleKn: 'ಮಹಿಳೆಯರಿಗೆ ಭಾರತೀಯ ಕಾನೂನು ನೀಡುವ 4 ವಿಶೇಷ ರಕ್ಷಣೆಗಳು',
    titleEn: '4 Key Legal Protections for Women in India',
    pointsKn: [
      'ಅಸಾಧಾರಣ ಸಂದರ್ಭ ಹೊರತುಪಡಿಸಿ ಸೂರ್ಯಾಸ್ತದ ನಂತರ ಮತ್ತು ಸೂರ್ಯೋದಯದ ಮುನ್ನ ಮಹಿಳೆಯರ ಬಂಧನಕ್ಕೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಅನುಮತಿ ಕಡ್ಡಾಯ.',
      'ವಿಚಾರಣೆಗೆ ಮಹಿಳೆಯನ್ನು ಠಾಣೆಗೆ ಕರೆಯುವಂತಿಲ್ಲ — ಅವರ ನಿವಾಸದಲ್ಲೇ ಮಹಿಳಾ ಅಧಿಕಾರಿ ಸಮ್ಮುಖದಲ್ಲಿ ಹೇಳಿಕೆ ದಾಖಲಿಸಬೇಕು.',
      'ಕೌಟುಂಬಿಕ ದೌರ್ಜನ್ಯ, ವರದಕ್ಷಿಣೆ ಕಿರುಕುಳ ಅಥವಾ ಹಿಂಬಾಲಿಸುವಿಕೆಗೆ 181 (ಸಖಿ) / 112 24×7 ನೆರವು ಲಭ್ಯ.',
      'ಆದಾಯ ಮಿತಿ ಇಲ್ಲದೆಯೇ ಎಲ್ಲಾ ಮಹಿಳೆಯರು NALSA / DLSA (15100) ಮೂಲಕ ಉಚಿತ ವಕೀಲರ ನೆರವು ಪಡೆಯಬಹುದು.'
    ],
    pointsEn: [
      'Except in exceptional circumstances with Magistrate permission, women cannot be arrested between sunset and sunrise.',
      'Women cannot be summoned to a police station solely as witnesses — statements must be taken at their residence.',
      '24×7 confidential help is available via 181 (Sakhi) and 112 for domestic violence or stalking.',
      'Every woman is entitled to free legal aid via NALSA / DLSA (15100) irrespective of income.'
    ],
    lawRef: 'BNSS Sec. 43(5), 179 • LSA Act Sec. 12(c)',
    helpline: '181',
    defaultTheme: 'navy-gold'
  },
  {
    id: 'senior-citizen-rights',
    badgeKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಹಕ್ಕುಗಳು',
    badgeEn: 'Senior Citizen Rights',
    titleKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣೆ & ಆಸ್ತಿ ರಕ್ಷಣೆಯ 4 ಹಕ್ಕುಗಳು',
    titleEn: '4 Legal Safeguards for Senior Citizens',
    pointsKn: [
      '60 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಪೋಷಕರನ್ನು ಮಕ್ಕಳು/ವಾರಸುದಾರರು ನೋಡಿಕೊಳ್ಳದಿದ್ದರೆ ಉಪವಿಭಾಗಾಧಿಕಾರಿ (AC) ಟ್ರಿಬ್ಯುನಲ್‌ನಲ್ಲಿ ಸರಳ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
      'ಪೋಷಣೆ ಶರತ್ತಿನ ಮೇಲೆ ವರ್ಗಾಯಿಸಿದ ಆಸ್ತಿಯನ್ನು ಮಕ್ಕಳು ನಿರ್ಲಕ್ಷಿಸಿದರೆ Sec. 23 ಅಡಿ ಆ ವರ್ಗಾವಣೆ ರದ್ದುಗೊಳಿಸಲು ಕೋರಬಹುದು.',
      'ಈ ಟ್ರಿಬ್ಯುನಲ್ ಅರ್ಜಿಗೆ ದುಬಾರಿ ಕೋರ್ಟ್ ಶುಲ್ಕ ಇಲ್ಲ — 90 ದಿನಗಳಲ್ಲಿ ವಿಲೇವಾರಿ ಮಾಡುವ ಗುರಿ ಇರುತ್ತದೆ.',
      'ಕಿರುಕುಳ, ಪಿಂಚಣಿ ಅಥವಾ ತುರ್ತು ನೆರವಿಗೆ ರಾಷ್ಟ್ರೀಯ ಹಿರಿಯ ನಾಗರಿಕರ ಸಹಾಯವಾಣಿ 14567 (Elderline) ಸಂಪರ್ಕಿಸಿ.'
    ],
    pointsEn: [
      'Parents aged 60+ neglected by children/heirs can file a simple petition before the AC Maintenance Tribunal.',
      'Property transferred subject to a care condition can be sought to be declared void under Sec. 23 if neglected.',
      'No heavy court fee is required, and tribunals aim to decide applications within 90 days.',
      'Call national senior helpline 14567 (Elderline) for immediate guidance and protection.'
    ],
    lawRef: 'MWPSC Act, 2007 • Sec. 5, 9 & 23',
    helpline: '14567',
    defaultTheme: 'daylight-ivory'
  },
  {
    id: 'consumer-rights-cpa',
    badgeKn: 'ಗ್ರಾಹಕರ ಹಕ್ಕುಗಳು',
    badgeEn: 'Consumer Rights',
    titleKn: 'ವಂಚಿತ ಗ್ರಾಹಕರಿಗೆ ಕಾನೂನು ನೀಡುವ 4 ಪ್ರಬಲ ಹಕ್ಕುಗಳು',
    titleEn: '4 Strong Rights Every Consumer Should Know',
    pointsKn: [
      'MRP ಗಿಂತ ಹೆಚ್ಚು ಹಣ ವಸೂಲಿ ಮಾಡುವುದು ಮತ್ತು "ಮಾರಿದ ವಸ್ತು ವಾಪಸ್ ಇಲ್ಲ" ಎಂದು ದೋಷಪೂರಿತ ವಸ್ತು ನಿರಾಕರಿಸುವುದು ಅಕ್ರಮ.',
      'ಹೋಟೆಲ್/ರೆಸ್ಟೋರೆಂಟ್ ಬಿಲ್‌ನಲ್ಲಿ ಸೇವಾ ಶುಲ್ಕ (Service Charge) ಐಚ್ಛಿಕ — ಗ್ರಾಹಕರ ಒಪ್ಪಿಗೆ ಇಲ್ಲದೆ ಕಡ್ಡಾಯ ಮಾಡುವಂತಿಲ್ಲ.',
      'ದೋಷಪೂರಿತ ಉತ್ಪನ್ನ ಅಥವಾ ಸೇವಾ ಲೋಪಕ್ಕೆ ₹5 ಲಕ್ಷದವರೆಗಿನ ದಾವೆಗೆ ಜಿಲ್ಲಾ ಗ್ರಾಹಕ ಆಯೋಗದಲ್ಲಿ ಕೋರ್ಟ್ ಶುಲ್ಕ ₹0.',
      'ವಕೀಲರಿಲ್ಲದೆಯೇ ಮನೆಯಿಂದಲೇ e-Jagriti ಪೋರ್ಟಲ್ ಮೂಲಕ 2 ವರ್ಷದೊಳಗೆ ಆನ್‌ಲೈನ್ ದೂರು ಸಲ್ಲಿಸಬಹುದು.'
    ],
    pointsEn: [
      'Charging above MRP or refusing to remedy a defective product under "No Return" signs is unfair trade.',
      'Restaurant service charge is voluntary and cannot be forced without consumer consent.',
      'Filing fees are ₹0 at the District Consumer Commission for claims up to ₹5 lakh.',
      'Consumers can file online via e-Jagriti within 2 years without mandatorily hiring a lawyer.'
    ],
    lawRef: 'Consumer Protection Act, 2019 • Sec. 35 & 69',
    defaultTheme: 'navy-gold'
  },
  {
    id: 'rti-citizen-power',
    badgeKn: 'ಮಾಹಿತಿ ಹಕ್ಕು (RTI)',
    badgeEn: 'Right to Information',
    titleKn: '₹10 RTI ಅರ್ಜಿಯಿಂದ ಸರ್ಕಾರಿ ಮಾಹಿತಿ ಪಡೆಯುವ 4 ನಿಯಮಗಳು',
    titleEn: '4 Essential Rules of the ₹10 RTI Act',
    pointsKn: [
      'ಯಾವುದೇ ಸರ್ಕಾರಿ ಕಚೇರಿಯ ಕೆಲಸದ ಸ್ಥಿತಿ, ವೆಚ್ಚ ಅಥವಾ ಕಡತದ ಪ್ರತಿಯನ್ನು ಕೇವಲ ₹10 ಶುಲ್ಕದಲ್ಲಿ (BPL ಗೆ ₹0) ಕೇಳಬಹುದು.',
      'ಮಾಹಿತಿ ಕೇಳಲು ಯಾವುದೇ ಕಾರಣ ನೀಡುವ ಅಗತ್ಯವಿಲ್ಲ — ಪ್ರಶ್ನೆಗಳು ಸ್ಪಷ್ಟ ಮತ್ತು ದಾಖಲೆ-ಆಧಾರಿತವಾಗಿರಬೇಕು.',
      'PIO ಅಧಿಕಾರಿ 30 ದಿನಗಳಲ್ಲಿ (ಜೀವ/ಸ್ವಾತಂತ್ರ್ಯ ವಿಷಯಕ್ಕೆ 48 ಗಂಟೆ) ಲಿಖಿತ ಉತ್ತರ ನೀಡುವುದು ಕಡ್ಡಾಯ.',
      'ಉತ್ತರ ಬರದಿದ್ದರೆ ಅಥವಾ ಅಪೂರ್ಣವಾಗಿದ್ದರೆ Sec. 19(1) ಅಡಿ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಮತ್ತು ನಂತರ KIC/CIC ಗೆ ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ.'
    ],
    pointsEn: [
      'Seek official file status, public spending, or certified copies for just ₹10 (₹0 for BPL citizens).',
      'You never need to state a reason for seeking information — keep queries clear and record-specific.',
      'The PIO must reply within 30 days (48 hours if life or liberty is directly concerned).',
      'If unanswered or incomplete, file a First Appeal under Sec. 19(1) and then Second Appeal before KIC/CIC.'
    ],
    lawRef: 'RTI Act, 2005 • Sec. 6, 7 & 19',
    defaultTheme: 'daylight-ivory'
  },
  {
    id: 'karnataka-property-safety',
    badgeKn: 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ಸುರಕ್ಷತೆ',
    badgeEn: 'Karnataka Property Safety',
    titleKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಆಸ್ತಿ ಖರೀದಿ/ಉಳಿತಾಯದ 4 ಚಿನ್ನದ ಸೂತ್ರಗಳು',
    titleEn: '4 Golden Checks Before Buying Karnataka Property',
    pointsKn: [
      'ನಗರ ಆಸ್ತಿಗೆ ಅಂತಿಮ e-Khata (e-Aasthi) ಮತ್ತು ಗ್ರಾಮೀಣ ಆಸ್ತಿಗೆ e-Swathu (Form 9/11B) ಇಲ್ಲದೆ ಹಣ ನೀಡಬೇಡಿ.',
      'Kaveri 2.0 ಮೂಲಕ ಕನಿಷ್ಠ 13–15 ವರ್ಷಗಳ ಋಣಭಾರ ಪತ್ರ (EC) ಮತ್ತು Bhoomi ಯಲ್ಲಿ ಇತ್ತೀಚಿನ RTC ಪರಿಶೀಲಿಸಿ.',
      'ಹಿರಿಯರ ನಿಧನದ ನಂತರ ಆಸ್ತಿಗೆ ತಡಮಾಡದೆ ವಂಶವೃಕ್ಷ & ಮರಣ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಪೌತಿ ಖಾತಾ ಮಾಡಿಸಿ.',
      'ಬ್ಯಾಂಕ್ ನಾಮಿನಿ ಕೇವಲ ಟ್ರಸ್ಟಿ ಮಾತ್ರ — ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಗೆ ಸ್ಪಷ್ಟ ಉಯಿಲು & 4 ನಾಮಿನಿಗಳವರೆಗೆ ಅಪ್‌ಡೇಟ್ ಇರಲಿ.'
    ],
    pointsEn: [
      'Verify Final e-Khata (e-Aasthi) for urban sites or e-Swathu (Form 9/11B) for rural plots before paying.',
      'Check 13–15 years of Encumbrance Certificate (EC) on Kaveri 2.0 and latest RTC on Bhoomi.',
      'After an owner passes away, complete Pauthi Khata promptly with Death Certificate & Family Tree.',
      'A bank nominee is only a trustee — write a clear Will and update up to 4 bank nominees.'
    ],
    lawRef: 'Karnataka KLR Act • Kaveri 2.0 • Banking Act 2025',
    defaultTheme: 'navy-gold'
  }
];

export function sanitizeSharedByLabel(raw: string): string {
  return raw
    .replace(/[<>\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 40);
}

export function buildRightsCardShareText(
  card: CitizenRightsCard,
  lang: Lang,
  sharedBy?: string
): string {
  const isKn = lang === 'kn';
  const points = (isKn ? card.pointsKn : card.pointsEn)
    .map((pt, i) => `${i + 1}. ${pt}`)
    .join('\n');
  const cleanCredit = sharedBy ? sanitizeSharedByLabel(sharedBy) : '';

  const lines = isKn
    ? [
        `⚖️ *${card.titleKn}*`,
        `(${card.badgeKn} • ನ್ಯಾಯ ದೇವತೆ)`,
        '',
        points,
        '',
        `📌 ಕಾನೂನು ಆಧಾರ: ${card.lawRef}`,
        ...(card.helpline ? [`📞 ತುರ್ತು ಸಹಾಯವಾಣಿ: ${card.helpline}`] : []),
        ...(cleanCredit ? [`🤝 ಹಂಚಿಕೊಂಡವರು: ${cleanCredit}`] : []),
        'ℹ️ ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾತ್ರ — ವೈಯಕ್ತಿಕ ಕಾನೂನು ಸಲಹೆಯಲ್ಲ (BCI Rule 36) • nyayadevate.in'
      ]
    : [
        `⚖️ *${card.titleEn}*`,
        `(${card.badgeEn} • NYAYA DEVATE)`,
        '',
        points,
        '',
        `📌 Legal Basis: ${card.lawRef}`,
        ...(card.helpline ? [`📞 Emergency Helpline: ${card.helpline}`] : []),
        ...(cleanCredit ? [`🤝 Shared by: ${cleanCredit}`] : []),
        'ℹ️ Public legal awareness only — not legal advice (BCI Rule 36) • nyayadevate.in'
      ];

  return lines.join('\n');
}