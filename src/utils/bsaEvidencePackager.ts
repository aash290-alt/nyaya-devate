import type { Lang } from '../i18n/config';

export type BsaDeviceSource =
  | 'Mobile'
  | 'Computer / Storage Media'
  | 'DVR'
  | 'Flash Drive / CD-DVD'
  | 'Server / Cloud';

export interface HashedEvidenceExhibit {
  exhibitCode: string; // EX-01, EX-02...
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  lastModifiedIso: string;
  sha256: string;
  computedAtUtc: string;
}

export interface BsaDeviceMetadata {
  partyName: string;
  partyRelation: string;
  partyAddress: string;
  deviceSource: BsaDeviceSource;
  makeAndModel: string;
  serialOrImei: string;
  place: string;
}

export function formatIstTimestamp(date: Date = new Date()): { dateStr: string; timeIst: string } {
  const istMs = date.getTime() + 5.5 * 60 * 60 * 1000;
  const ist = new Date(istMs);
  const dd = String(ist.getUTCDate()).padStart(2, '0');
  const mm = String(ist.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = ist.getUTCFullYear();
  const hh = String(ist.getUTCHours()).padStart(2, '0');
  const min = String(ist.getUTCMinutes()).padStart(2, '0');
  return {
    dateStr: `${dd}/${mm}/${yyyy}`,
    timeIst: `${hh}:${min} IST`
  };
}

export function buildBsaScheduleCertificate(
  meta: BsaDeviceMetadata,
  exhibits: HashedEvidenceExhibit[],
  lang: Lang,
  now: Date = new Date()
): string {
  const { dateStr, timeIst } = formatIstTimestamp(now);
  const partyName = meta.partyName.trim() || '___________________________';
  const partyRelation = meta.partyRelation.trim() || '___________________________';
  const partyAddress = meta.partyAddress.trim() || '___________________________';
  const makeModel = meta.makeAndModel.trim() || '___________________________';
  const serialImei = meta.serialOrImei.trim() || '___________________________';
  const place = meta.place.trim() || 'Bengaluru, Karnataka';

  const hashRows =
    exhibits.length > 0
      ? exhibits
          .map(
            (ex, idx) =>
              `${idx + 1}. [${ex.exhibitCode}] ${ex.fileName} (${ex.sizeBytes.toLocaleString('en-IN')} bytes | Modified: ${ex.lastModifiedIso.slice(0, 10)})\n   Algorithm: SHA-256 | Hash: ${ex.sha256}`
          )
          .join('\n')
      : '1. [EX-01] (Attach local file to auto-populate 64-character SHA-256 hash value)';

  const headerNote =
    lang === 'kn'
      ? 'ನ್ಯಾಯ ದೇವತೆ (NYAYA DEVATE) — BSA ಕಲಂ 63(4)(c) ಶೆಡ್ಯೂಲ್ ಪ್ರಮಾಣಪತ್ರ ಕರಡು (100% ಬ್ರೌಸರ್-ಲೋಕಲ್ ಹ್ಯಾಶ್)'
      : 'NYAYA DEVATE — BSA Section 63(4)(c) Schedule Certificate Draft (100% Browser-Local SHA-256)';

  return [
    headerNote,
    '========================================================================',
    'THE SCHEDULE [See Section 63(4)(c) of the Bharatiya Sakshya Adhiniyam, 2023]',
    'CERTIFICATE FOR ADMISSIBILITY OF ELECTRONIC / DIGITAL RECORD',
    '------------------------------------------------------------------------',
    'PART A (To be filled and signed by the Party / Person in Charge of Device)',
    '------------------------------------------------------------------------',
    `I, ${partyName}, S/o / D/o / W/o ${partyRelation}, residing at ${partyAddress},`,
    'do hereby solemnly affirm and sincerely state and submit as follows:',
    '',
    `1. I have produced the electronic record/output taken from the following device/source:`,
    `   Device Source : ${meta.deviceSource}`,
    `   Make & Model  : ${makeModel}`,
    `   Serial / IMEI : ${serialImei}`,
    '',
    '2. The above digital device / record source was under my lawful control for regularly',
    '   creating, storing, or processing information in the ordinary course of activities.',
    '   During the relevant period, the device was operating properly, and any temporary',
    '   interruption did not affect the electronic record or the accuracy of its contents.',
    '',
    '3. HASH VALUE(S) OF ELECTRONIC / DIGITAL RECORD(S) (Algorithm: SHA-256):',
    hashRows,
    '',
    `Date (DD/MM/YYYY): ${dateStr}    Time (24-hr): ${timeIst}    Place: ${place}`,
    'Signature & Name of Party / Person in Charge: ___________________________',
    '',
    '------------------------------------------------------------------------',
    'PART B (To be filled and signed by a Qualified Expert per BSA Sec. 63(4))',
    '------------------------------------------------------------------------',
    'I, ___________________________ (Expert Name & Designation), hereby state that the',
    'produced electronic record(s) listed in the SHA-256 Hash Report above were verified',
    'from the described device/source and match the enclosed SHA-256 hash value(s).',
    '',
    `Date (DD/MM/YYYY): ${dateStr}    Time (24-hr): ${timeIst}    Place: ${place}`,
    'Name, Designation & Signature of Expert: ________________________________',
    '========================================================================',
    'MANDATORY CAVEAT (BCI Rule 36): Browser-local SHA-256 hashing only proves file',
    'integrity from this timestamp onward. Have Part A & Part B reviewed and executed',
    'with your enrolled advocate before filing in Court. https://nyayadevate.in/'
  ].join('\n');
}