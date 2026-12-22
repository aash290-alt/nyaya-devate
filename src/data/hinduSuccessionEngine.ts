export type SuccessionTrack =
  | 'male-self'
  | 'male-ancestral'
  | 'female-self'
  | 'female-parents'
  | 'female-inlaws';

export interface HinduSuccessionInput {
  track: SuccessionTrack;
  propertyValue: number;
  hasSpouse: boolean;
  hasMother: boolean;
  sons: number;
  daughters: number;
}

export interface HeirShareRow {
  id: string;
  labelKn: string;
  labelEn: string;
  count: number;
  eachPercent: number;
  totalPercent: number;
  eachAmount: number;
  totalAmount: number;
  basisKn: string;
  basisEn: string;
}

export interface HinduSuccessionResult {
  totalValue: number;
  rows: HeirShareRow[];
  statutoryRefKn: string;
  statutoryRefEn: string;
  noteKn: string;
  noteEn: string;
  fallbackRuleKn?: string;
  fallbackRuleEn?: string;
}

const clampInt = (n: number) => Math.max(0, Math.min(20, Math.floor(Number.isFinite(n) ? n : 0)));

export function calculateHinduSuccession(input: HinduSuccessionInput): HinduSuccessionResult {
  const totalValue = Math.max(0, Number.isFinite(input.propertyValue) ? input.propertyValue : 0);
  const sons = clampInt(input.sons);
  const daughters = clampInt(input.daughters);
  const hasSpouse = Boolean(input.hasSpouse);
  const hasMother = Boolean(input.hasMother);
  const rows: HeirShareRow[] = [];

  if (input.track === 'male-self') {
    const totalClassI = (hasSpouse ? 1 : 0) + (hasMother ? 1 : 0) + sons + daughters;
    if (totalClassI === 0) {
      return {
        totalValue,
        rows: [],
        statutoryRefKn: 'ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1956 — ಸೆಕ್ಷನ್ 8 (Class I & Class II)',
        statutoryRefEn: 'Hindu Succession Act, 1956 — Section 8 (Class I & Class II)',
        noteKn: 'Class I ವಾರಸುದಾರರು ಯಾರೂ ಇಲ್ಲದಿದ್ದರೆ ಆಸ್ತಿಯು Class II ವಾರಸುದಾರರಿಗೆ (ಮೊದಲು ತಂದೆ, ನಂತರ ಸಹೋದರ-ಸಹೋದರಿಯರು) ಹೋಗುತ್ತದೆ.',
        noteEn: 'When no Class I heirs survive, property devolves upon Class II heirs (Father first, then siblings).',
        fallbackRuleKn: 'Class II ವಾರಸುದಾರರು (Entry I: ತಂದೆ → Entry II: ಸಹೋದರ/ಸಹೋದರಿ) — 100%',
        fallbackRuleEn: 'Class II Heirs (Entry I: Father → Entry II: Siblings) — 100%'
      };
    }

    const eachFrac = 1 / totalClassI;
    const pushRow = (id: string, labelKn: string, labelEn: string, count: number) => {
      if (count <= 0) return;
      const eachPct = eachFrac * 100;
      rows.push({
        id,
        labelKn,
        labelEn,
        count,
        eachPercent: eachPct,
        totalPercent: eachPct * count,
        eachAmount: totalValue * eachFrac,
        totalAmount: totalValue * eachFrac * count,
        basisKn: 'ಸೆಕ್ಷನ್ 8 & 10 — Class I ಸಮಾನ ಪಾಲು',
        basisEn: 'Sec. 8 & 10 — Equal Class I Share'
      });
    };

    pushRow('widow', 'ಪತ್ನಿ (Widow)', 'Widow', hasSpouse ? 1 : 0);
    pushRow('mother', 'ತಾಯಿ (Mother)', 'Mother', hasMother ? 1 : 0);
    pushRow('sons', 'ಗಂಡು ಮಕ್ಕಳು (Sons)', 'Sons', sons);
    pushRow('daughters', 'ಹೆಣ್ಣು ಮಕ್ಕಳು (Daughters)', 'Daughters', daughters);

    return {
      totalValue,
      rows,
      statutoryRefKn: 'ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1956 — ಸೆಕ್ಷನ್ 8 ಮತ್ತು 10 (ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿ)',
      statutoryRefEn: 'Hindu Succession Act, 1956 — Sections 8 & 10 (Self-Acquired Property)',
      noteKn: 'ಉಯಿಲು (Will) ಇಲ್ಲದೆ ಮೃತಪಟ್ಟ ಹಿಂದೂ ಪುರುಷನ ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಯು ಎಲ್ಲಾ Class I ವಾರಸುದಾರರಿಗೆ ಸಮಾನವಾಗಿ ಹಂಚಿಕೆಯಾಗುತ್ತದೆ.',
      noteEn: 'Self-acquired property of a Hindu male dying intestate devolves equally among all surviving Class I heirs.'
    };
  }

  if (input.track === 'male-ancestral') {
    const coparcenerCount = 1 + sons + daughters;
    const directCoparcenerFrac = 1 / coparcenerCount;
    const deceasedNotionalShare = directCoparcenerFrac;
    const classICount = (hasSpouse ? 1 : 0) + (hasMother ? 1 : 0) + sons + daughters;

    if (classICount === 0) {
      return {
        totalValue,
        rows: [],
        statutoryRefKn: 'ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1956 — ಸೆಕ್ಷನ್ 6 (2005 ತಿದ್ದುಪಡಿ)',
        statutoryRefEn: 'Hindu Succession Act, 1956 — Section 6 (2005 Amendment)',
        noteKn: 'ಮಕ್ಕಳು, ಪತ್ನಿ ಅಥವಾ ತಾಯಿ ಇಲ್ಲದಿದ್ದರೆ, ಮೃತರ ಕಾಲ್ಪನಿಕ ಪಾಲು Class II ವಾರಸುದಾರರಿಗೆ ಹೋಗುತ್ತದೆ.',
        noteEn: 'With no surviving coparcener children, widow, or mother, the deceased’s share passes to Class II heirs.',
        fallbackRuleKn: 'Class II ವಾರಸುದಾರರು (ತಂದೆ / ಸಹೋದರ-ಸಹೋದರಿಯರು) — 100%',
        fallbackRuleEn: 'Class II Heirs (Father / Siblings) — 100%'
      };
    }

    const fromDeceasedFrac = deceasedNotionalShare / classICount;

    if (hasSpouse) {
      rows.push({
        id: 'widow',
        labelKn: 'ಪತ್ನಿ (Widow)',
        labelEn: 'Widow',
        count: 1,
        eachPercent: fromDeceasedFrac * 100,
        totalPercent: fromDeceasedFrac * 100,
        eachAmount: totalValue * fromDeceasedFrac,
        totalAmount: totalValue * fromDeceasedFrac,
        basisKn: 'ಮೃತರ ಕಾಲ್ಪನಿಕ ಪಾಲಿನಲ್ಲಿ Class I ಹಕ್ಕು',
        basisEn: 'Class I share from deceased’s notional share'
      });
    }
    if (hasMother) {
      rows.push({
        id: 'mother',
        labelKn: 'ತಾಯಿ (Mother)',
        labelEn: 'Mother',
        count: 1,
        eachPercent: fromDeceasedFrac * 100,
        totalPercent: fromDeceasedFrac * 100,
        eachAmount: totalValue * fromDeceasedFrac,
        totalAmount: totalValue * fromDeceasedFrac,
        basisKn: 'ಮೃತರ ಕಾಲ್ಪನಿಕ ಪಾಲಿನಲ್ಲಿ Class I ಹಕ್ಕು',
        basisEn: 'Class I share from deceased’s notional share'
      });
    }
    if (sons > 0) {
      const eachFrac = directCoparcenerFrac + fromDeceasedFrac;
      rows.push({
        id: 'sons',
        labelKn: 'ಗಂಡು ಮಕ್ಕಳು (Sons)',
        labelEn: 'Sons (Coparceners)',
        count: sons,
        eachPercent: eachFrac * 100,
        totalPercent: eachFrac * sons * 100,
        eachAmount: totalValue * eachFrac,
        totalAmount: totalValue * eachFrac * sons,
        basisKn: 'ಹುಟ್ಟಿನ ಸಹ-ವಾರಸುದಾರಿಕೆ + ತಂದೆಯ ಪಾಲಿನಲ್ಲಿ ಭಾಗ',
        basisEn: 'Birthright coparcenary share + Class I share'
      });
    }
    if (daughters > 0) {
      const eachFrac = directCoparcenerFrac + fromDeceasedFrac;
      rows.push({
        id: 'daughters',
        labelKn: 'ಹೆಣ್ಣು ಮಕ್ಕಳು (Daughters)',
        labelEn: 'Daughters (Coparceners)',
        count: daughters,
        eachPercent: eachFrac * 100,
        totalPercent: eachFrac * daughters * 100,
        eachAmount: totalValue * eachFrac,
        totalAmount: totalValue * eachFrac * daughters,
        basisKn: 'Sec. 6 (2005) & Vineeta Sharma — ಗಂಡು ಮಕ್ಕಳಷ್ಟೇ ಸಮಾನ ಪಾಲು',
        basisEn: 'Sec. 6 (2005) & Vineeta Sharma — Equal birthright coparcener'
      });
    }

    return {
      totalValue,
      rows,
      statutoryRefKn: 'ಸೆಕ್ಷನ್ 6 (2005 ತಿದ್ದುಪಡಿ) & Vineeta Sharma v. Rakesh Sharma (2020) 9 SCC 1',
      statutoryRefEn: 'Section 6 (2005 Amendment) & Vineeta Sharma v. Rakesh Sharma (2020) 9 SCC 1',
      noteKn: 'ಮೊದಲು ಕಾಲ್ಪನಿಕ ವಿಭಾಗದಲ್ಲಿ (Notional Partition) ತಂದೆ + ಗಂಡು + ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೆ ಸಮಾನ ಪಾಲು ಸಿಗುತ್ತದೆ; ನಂತರ ತಂದೆಯ ಪಾಲು ಪತ್ನಿ, ತಾಯಿ ಮತ್ತು ಮಕ್ಕಳಿಗೆ ಸಮಾನವಾಗಿ ಹಂಚಿಕೆಯಾಗುತ್ತದೆ.',
      noteEn: 'Under Notional Partition, the father, sons, and daughters take equal coparcenary shares first; the father’s share then devolves equally among widow, mother, sons, and daughters.'
    };
  }

  const totalChildren = sons + daughters;

  if (input.track === 'female-parents' && totalChildren === 0) {
    return {
      totalValue,
      rows: [
        {
          id: 'fathers-heirs',
          labelKn: 'ತಂದೆಯ ವಾರಸುದಾರರು (Heirs of Father)',
          labelEn: 'Heirs of the Father',
          count: 1,
          eachPercent: 100,
          totalPercent: 100,
          eachAmount: totalValue,
          totalAmount: totalValue,
          basisKn: 'ಸೆಕ್ಷನ್ 15(2)(a) — ಮಕ್ಕಳಿಲ್ಲದಿದ್ದಾಗ ತವರು ಮನೆಯ ಆಸ್ತಿ ತಂದೆಯ ವಾರಸುದಾರರಿಗೆ',
          basisEn: 'Sec. 15(2)(a) — Absent children, parental property reverts to father’s heirs'
        }
      ],
      statutoryRefKn: 'ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1956 — ಸೆಕ್ಷನ್ 15(2)(a)',
      statutoryRefEn: 'Hindu Succession Act, 1956 — Section 15(2)(a)',
      noteKn: 'ತಂದೆ ಅಥವಾ ತಾಯಿಯಿಂದ ಪಡೆದ ಆಸ್ತಿಯನ್ನು ಹೊಂದಿರುವ ಮಹಿಳೆ ಮಕ್ಕಳಿಲ್ಲದೆ (ಉಯಿಲು ಇಲ್ಲದೆ) ಮೃತಪಟ್ಟರೆ, ಆ ಆಸ್ತಿ ಪತಿಗೆ ಹೋಗದೆ ತಂದೆಯ ವಾರಸುದಾರರಿಗೆ ಮರಳುತ್ತದೆ.',
      noteEn: 'Property inherited by a Hindu female from her father or mother reverts to her father’s heirs if she dies intestate without surviving children.'
    };
  }

  if (input.track === 'female-inlaws' && totalChildren === 0) {
    return {
      totalValue,
      rows: [
        {
          id: 'husbands-heirs',
          labelKn: 'ಪತಿಯ ವಾರಸುದಾರರು (Heirs of Husband)',
          labelEn: 'Heirs of the Husband',
          count: 1,
          eachPercent: 100,
          totalPercent: 100,
          eachAmount: totalValue,
          totalAmount: totalValue,
          basisKn: 'ಸೆಕ್ಷನ್ 15(2)(b) — ಮಕ್ಕಳಿಲ್ಲದಿದ್ದಾಗ ಪತಿಯ ವಾರಸುದಾರರಿಗೆ',
          basisEn: 'Sec. 15(2)(b) — Absent children, devolves to husband’s heirs'
        }
      ],
      statutoryRefKn: 'ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1956 — ಸೆಕ್ಷನ್ 15(2)(b)',
      statutoryRefEn: 'Hindu Succession Act, 1956 — Section 15(2)(b)',
      noteKn: 'ಪತಿ ಅಥವಾ ಮಾವನಿಂದ ಪಡೆದ ಆಸ್ತಿಯನ್ನು ಹೊಂದಿರುವ ಮಹಿಳೆ ಮಕ್ಕಳಿಲ್ಲದೆ ಮೃತಪಟ್ಟರೆ, ಆ ಆಸ್ತಿಯು ಪತಿಯ ವಾರಸುದಾರರಿಗೆ ಹೋಗುತ್ತದೆ.',
      noteEn: 'Property inherited from husband or father-in-law devolves upon the husband’s heirs when the female dies intestate without children.'
    };
  }

  const totalSec15A = (hasSpouse ? 1 : 0) + sons + daughters;
  if (totalSec15A === 0) {
    return {
      totalValue,
      rows: [],
      statutoryRefKn: 'ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1956 — ಸೆಕ್ಷನ್ 15(1)(b)–(e)',
      statutoryRefEn: 'Hindu Succession Act, 1956 — Section 15(1)(b)–(e)',
      noteKn: 'ಪತಿ ಮತ್ತು ಮಕ್ಕಳು ಯಾರೂ ಇಲ್ಲದಿದ್ದರೆ ಆಸ್ತಿಯು ಕ್ರಮವಾಗಿ ಪತಿಯ ವಾರಸುದಾರರಿಗೆ → ತಂದೆ-ತಾಯಿಗೆ → ತಂದೆಯ ವಾರಸುದಾರರಿಗೆ ಹೋಗುತ್ತದೆ.',
      noteEn: 'When neither husband nor children survive, property passes to husband’s heirs → mother & father → father’s heirs.',
      fallbackRuleKn: 'ಸೆಕ್ಷನ್ 15(1)(b): ಪತಿಯ ವಾರಸುದಾರರು → 15(1)(c): ತಂದೆ-ತಾಯಿ — 100%',
      fallbackRuleEn: 'Sec. 15(1)(b): Husband’s Heirs → Sec. 15(1)(c): Mother & Father — 100%'
    };
  }

  const eachFrac = 1 / totalSec15A;
  const pushFemaleRow = (id: string, labelKn: string, labelEn: string, count: number) => {
    if (count <= 0) return;
    const eachPct = eachFrac * 100;
    rows.push({
      id,
      labelKn,
      labelEn,
      count,
      eachPercent: eachPct,
      totalPercent: eachPct * count,
      eachAmount: totalValue * eachFrac,
      totalAmount: totalValue * eachFrac * count,
      basisKn: 'ಸೆಕ್ಷನ್ 15(1)(a) — ಪತಿ ಮತ್ತು ಮಕ್ಕಳಿಗೆ ಸಮಾನ ಪಾಲು',
      basisEn: 'Sec. 15(1)(a) — Equal share to Husband & Children'
    });
  };

  pushFemaleRow('husband', 'ಪತಿ (Husband)', 'Husband', hasSpouse ? 1 : 0);
  pushFemaleRow('sons', 'ಗಂಡು ಮಕ್ಕಳು (Sons)', 'Sons', sons);
  pushFemaleRow('daughters', 'ಹೆಣ್ಣು ಮಕ್ಕಳು (Daughters)', 'Daughters', daughters);

  return {
    totalValue,
    rows,
    statutoryRefKn: 'ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1956 — ಸೆಕ್ಷನ್ 15(1)(a) ಮತ್ತು 16',
    statutoryRefEn: 'Hindu Succession Act, 1956 — Sections 15(1)(a) & 16',
    noteKn: 'ಉಯಿಲು ಇಲ್ಲದೆ ಮೃತಪಟ್ಟ ಹಿಂದೂ ಮಹಿಳೆಯ ಆಸ್ತಿಯು ಮೊದಲ ಆದ್ಯತೆಯಲ್ಲಿ ಪತಿ, ಗಂಡು ಮಕ್ಕಳು ಮತ್ತು ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೆ ಸಮಾನವಾಗಿ ಹಂಚಿಕೆಯಾಗುತ್ತದೆ.',
    noteEn: 'Intestate property of a Hindu female devolves simultaneously and equally upon her husband, sons, and daughters under Sec. 15(1)(a).'
  };
}