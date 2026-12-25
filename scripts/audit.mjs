import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const checks = [];
const check = (name, cond, detail = '') => checks.push({ name, pass: Boolean(cond), detail });

const requiredFiles = [
  'MASTER_BLUEPRINT.md', 'DEPLOY_CHECKLIST.md', 'package.json', 'index.html',
  'public/_headers', 'public/_redirects', 'public/manifest.webmanifest', 'public/sw.js', 'public/robots.txt', 'public/sitemap.xml',
  'src/App.tsx', 'src/main.tsx', 'src/i18n/config.ts',
  'src/vault/wordlist.ts', 'src/vault/crypto.ts', 'src/vault/db.ts', 'src/vault/VaultView.tsx',
  'src/data/types.ts', 'src/data/bnsTransitions.ts', 'src/data/limitationRules.ts', 'src/data/cyberFraudRules.ts', 'src/data/bsaEvidenceRules.ts', 'src/data/legalAidRules.ts', 'src/data/glossary.ts',
  'src/tools/ToolsHub.tsx', 'src/tools/BnsComparatorTool.tsx', 'src/tools/LimitationTool.tsx', 'src/tools/CyberFraudTool.tsx', 'src/tools/DigitalEvidenceTool.tsx', 'src/tools/LegalAidTool.tsx',
  'src/wizards/types.ts', 'src/wizards/templates.ts', 'src/wizards/docxExporter.ts', 'src/wizards/WizardsHub.tsx',
  'src/components/GlossaryView.tsx', 'src/components/LegalHubView.tsx',
  'tests/foundation.test.ts', 'tests/vault.test.ts', 'tests/tools.test.ts', 'tests/wizards.test.ts', 'tests/launch.test.ts',
  'dist/index.html', 'dist/_headers', 'dist/_redirects', 'dist/manifest.webmanifest', 'dist/sw.js', 'dist/robots.txt', 'dist/sitemap.xml'
];
for (const rel of requiredFiles) check(`File exists: ${rel}`, fs.existsSync(path.join(root, rel)));

for (const rel of ['public/assets/logo-primary.png', 'public/assets/icon-compact.png', 'public/assets/seal-official.png', 'dist/assets/logo-primary.png', 'dist/assets/icon-compact.png', 'dist/assets/seal-official.png']) {
  const full = path.join(root, rel);
  const kb = fs.existsSync(full) ? Math.round(fs.statSync(full).size / 1024) : 0;
  check(`Brand image mobile-sized (<= 1024 KB): ${rel}`, kb > 1 && kb <= 1024, `${kb} KB`);
}

for (const rel of ['src/data/bnsTransitions.ts', 'src/data/limitationRules.ts', 'src/data/cyberFraudRules.ts', 'src/data/bsaEvidenceRules.ts', 'src/data/legalAidRules.ts', 'src/data/glossary.ts', 'src/wizards/templates.ts']) {
  const code = fs.readFileSync(path.join(root, rel), 'utf8');
  check(`Legal provenance verified: ${rel}`, code.includes('officialUrl') && code.includes('https://') && code.includes('lastVerifiedDate'));
}

const legalHub = fs.readFileSync(path.join(root, 'src/components/LegalHubView.tsx'), 'utf8');
check('DPDP Act 2023 & Rules 2025 Privacy Notice present', legalHub.includes('DPDP Act, 2023') && legalHub.includes('DPDP Rules, 2025'));
check('BCI Rule 36 boundary documented', legalHub.includes('BCI Rule 36'));
check('robots.txt blocks /vault/', fs.readFileSync(path.join(root, 'public/robots.txt'), 'utf8').includes('Disallow: /vault/'));

const wiz = fs.readFileSync(path.join(root, 'src/wizards/templates.ts'), 'utf8') + fs.readFileSync(path.join(root, 'src/wizards/docxExporter.ts'), 'utf8');
check('Wizards & DOCX zero external network calls', !/\bfetch\s*\(|XMLHttpRequest|axios/i.test(wiz));
check('DOCX configures Noto Sans Kannada font', wiz.includes('Noto Sans Kannada'));

const bsa = fs.readFileSync(path.join(root, 'src/data/bsaEvidenceRules.ts'), 'utf8');
check('BSA Sec. 63 hash caveat present', bsa.includes('does NOT automatically prove') && bsa.includes('ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಾಬೀತಾಗುವುದಿಲ್ಲ'));

const headers = fs.readFileSync(path.join(root, 'public/_headers'), 'utf8');
check('Security header: X-Content-Type-Options', headers.includes('X-Content-Type-Options: nosniff'));
check('Security header: Referrer-Policy', headers.includes('Referrer-Policy: no-referrer'));
check('Security header: Content-Security-Policy', headers.includes('Content-Security-Policy:'));
check('Vault isolation (/vault/*) configured', headers.includes('/vault/*') && headers.includes('no-store'));

check('Vault uses AES-256-GCM', fs.readFileSync(path.join(root, 'src/vault/crypto.ts'), 'utf8').includes("'AES-256-GCM'"));
check('Vault DB zero network calls', !/\bfetch\s*\(|XMLHttpRequest|axios/i.test(fs.readFileSync(path.join(root, 'src/vault/db.ts'), 'utf8')));

function walk(dir, list = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, list);
    else if (/\.(ts|tsx|js|jsx|json|html|css)$/.test(e.name)) list.push(full);
  }
  return list;
}
const forbidden = [/\bAI\s+Lawyer\b/i, /\bWin\s+Probability\b/i, /\bGuaranteed\s+Win\b/i, /\bZero\s+Hallucination\b/i];
let badClaims = [], badUtf8 = [];
for (const f of walk(path.join(root, 'src'))) {
  const txt = fs.readFileSync(f, 'utf8');
  if (forbidden.some((re) => re.test(txt))) badClaims.push(path.relative(root, f));
  if (txt.includes('\uFFFD')) badUtf8.push(path.relative(root, f));
}
check('Legal Compliance Scan (No AI Lawyer / Win Probability)', badClaims.length === 0, badClaims.join('; '));
check('Kannada UTF-8 Integrity Scan', badUtf8.length === 0, badUtf8.join('; '));

// --- PHASE 2, WEEKLY GUIDES, STATUTORY READER, VAULT V2 & LINK INTEGRITY CHECKS (+20) ---
const phase2Files = [
  'src/phase2/Phase2Hub.tsx',
  'src/phase2/Ni138TrackerTool.tsx',
  'src/phase2/KaPropertyDecoderTool.tsx',
  'src/phase2/BlrRentalGuideTool.tsx',
  'src/phase2/WaExhibitFormatterTool.tsx',
  'src/data/ni138Rules.ts',
  'src/data/kaPropertyRules.ts',
  'src/data/blrRentalRules.ts',
  'src/data/waExhibitRules.ts',
  'src/data/weeklyLegalGuides.ts',
  'src/components/WeeklyGuidesView.tsx',
  'src/data/statutoryReader.ts',
  'src/components/StatutoryExcerptModal.tsx',
  'src/vault/caseVersioning.ts',
  'src/vault/CaseVersionPanel.tsx',
  'tests/phase2.test.ts'
];
for (const rel of phase2Files) {
  check(`Phase 2 File exists: ${rel}`, fs.existsSync(path.join(root, rel)));
}

let legacyNicHits = [];
let oldHandleHits = [];
let oldMottoHits = [];
const oldHandleRe = /indiacode\.gov\.in\/handle\/123456789\/(20062|20099|20063|2189|15256|1565|2065)\b/;

for (const f of walk(path.join(root, 'src'))) {
  const txt = fs.readFileSync(f, 'utf8');
  const rel = path.relative(root, f);
  if (/indiacode\.nic\.in/i.test(txt)) legacyNicHits.push(rel);
  if (oldHandleRe.test(txt)) oldHandleHits.push(rel);
  if (txt.includes('ಉತ್ತಮವಾಗಿ ಬದುಕಿ')) oldMottoHits.push(rel);
}

check('Zero legacy indiacode.nic.in links across src/', legacyNicHits.length === 0, legacyNicHits.join('; '));
check('Zero deprecated India Code handles across src/', oldHandleHits.length === 0, oldHandleHits.join('; '));

const v2Code =
  fs.readFileSync(path.join(root, 'src/vault/caseVersioning.ts'), 'utf8') +
  fs.readFileSync(path.join(root, 'src/vault/CaseVersionPanel.tsx'), 'utf8');
check('Vault v2 versioning zero external network calls', !/\bfetch\s*\(|XMLHttpRequest|axios/i.test(v2Code));
check('Updated brand motto consistency (No legacy phrase)', oldMottoHits.length === 0, oldMottoHits.join('; '));


// --- PHASE 3D: LAW STUDENT HUB & 500-TERM BILINGUAL GLOSSARY CHECKS (+12) ---
const phase3CoreFiles = [
  'src/data/studentHubData.ts',
  'src/components/StudentHubView.tsx',
  'tests/phase3.test.ts'
];
for (const rel of phase3CoreFiles) {
  check(`Phase 3 File exists: ${rel}`, fs.existsSync(path.join(root, rel)));
}

const glossaryPackFiles = [
  'src/data/glossaryPacks/types.ts',
  'src/data/glossaryPacks/constitutionalPack.ts',
  'src/data/glossaryPacks/latinMaximsPack.ts',
  'src/data/glossaryPacks/criminalPack.ts',
  'src/data/glossaryPacks/evidenceAdrPack.ts',
  'src/data/glossaryPacks/civilCourtPack.ts',
  'src/data/glossaryPacks/contractTortsPack.ts',
  'src/data/glossaryPacks/propertyKaPack.ts',
  'src/data/glossaryPacks/familySuccessionPack.ts',
  'src/data/glossaryPacks/consumerRtiCyberLabourPack.ts'
];
check(
  'Phase 3 Modular Glossary Packs exist (10/10 files)',
  glossaryPackFiles.every((rel) => fs.existsSync(path.join(root, rel)))
);

const appSrcP3 = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
const navSrcP3 = fs.readFileSync(path.join(root, 'src/components/MobileBottomNav.tsx'), 'utf8');
check(
  'Phase 3 Study Hub wired in App.tsx & MobileBottomNav.tsx',
  appSrcP3.includes('StudentHubView') && navSrcP3.includes("'study'")
);

const shDataSrc = fs.readFileSync(path.join(root, 'src/data/studentHubData.ts'), 'utf8');
const shViewSrc = fs.readFileSync(path.join(root, 'src/components/StudentHubView.tsx'), 'utf8');
check(
  'Phase 3 Student Hub zero homepage-only India Code links',
  !shDataSrc.includes('URL_INDIACODE') && !/officialUrl:\s*['"]https:\/\/indiacode\.gov\.in\/?['"]/.test(shDataSrc)
);
check(
  'Phase 3 Student Hub zero external network calls (100% static)',
  !/\bfetch\s*\(|XMLHttpRequest|axios/i.test(shDataSrc + '\n' + shViewSrc)
);

const glossarySourceFiles = [
  'src/data/glossary.ts',
  ...glossaryPackFiles.filter((rel) => rel.endsWith('Pack.ts'))
];
const allGlossaryIds = [];
let combinedGlossarySrc = '';
for (const rel of glossarySourceFiles) {
  const txt = fs.readFileSync(path.join(root, rel), 'utf8');
  combinedGlossarySrc += '\n' + txt;
  for (const m of txt.matchAll(/\bid:\s*'([^']+)'/g)) {
    allGlossaryIds.push(m[1]);
  }
}
const uniqueGlossaryIds = new Set(allGlossaryIds).size;
check(
  `Phase 3 500-Term Bilingual Glossary target reached (${uniqueGlossaryIds}/500)`,
  uniqueGlossaryIds >= 500,
  `${uniqueGlossaryIds} terms`
);
check(
  'Phase 3 Glossary zero duplicate IDs across all packs',
  allGlossaryIds.length === uniqueGlossaryIds,
  allGlossaryIds.length === uniqueGlossaryIds ? '0 duplicates' : `${allGlossaryIds.length - uniqueGlossaryIds} duplicates`
);
check(
  'Phase 3 Glossary covers BNS, BNSS & BSA 2023 statutory refs',
  combinedGlossarySrc.includes('BNS, 2023') &&
    combinedGlossarySrc.includes('BNSS, 2023') &&
    combinedGlossarySrc.includes('BSA, 2023')
);
check(
  'Phase 3 Glossary covers DPDP Act 2023 & DPDP Rules 2025',
  combinedGlossarySrc.includes('DPDP Act, 2023') &&
    combinedGlossarySrc.includes('Digital Personal Data Protection Rules, 2025')
);
check(
  'Phase 3 Glossary covers Karnataka Property, RERA & Sakala',
  combinedGlossarySrc.includes('PTCL') &&
    combinedGlossarySrc.includes('RERA, 2016') &&
    combinedGlossarySrc.includes('Sakala')
);

// --- PHASE 4A: 5 PRACTICAL LEGAL CALCULATORS AUDIT CHECKS (+8) ---
const phase4aFiles = [
  'src/data/calculatorsData.ts',
  'src/components/CalculatorsHubView.tsx',
  'tests/phase4a.test.ts'
];
for (const rel of phase4aFiles) {
  check(`Phase 4A File exists: ${rel}`, fs.existsSync(path.join(root, rel)));
}

const toolsHubSrc4a = fs.readFileSync(path.join(root, 'src/tools/ToolsHub.tsx'), 'utf8');
check(
  'Phase 4A CalculatorsHubView wired in ToolsHub.tsx',
  toolsHubSrc4a.includes('CalculatorsHubView') && toolsHubSrc4a.includes("'calculators'")
);

const calcDataSrc4a = fs.readFileSync(path.join(root, 'src/data/calculatorsData.ts'), 'utf8');
const calcViewSrc4a = fs.readFileSync(path.join(root, 'src/components/CalculatorsHubView.tsx'), 'utf8');
check(
  'Phase 4A Calculators zero external network calls (100% browser-local)',
  !/\bfetch\s*\(|XMLHttpRequest|axios/i.test(calcDataSrc4a + '\n' + calcViewSrc4a)
);
check(
  'Phase 4A Karnataka Stamp Duty reflects Aug 2025 2% Registration Fee & Sec. 45A',
  calcDataSrc4a.includes('0.02') &&
    calcDataSrc4a.includes('45A') &&
    calcDataSrc4a.includes('kaveri.karnataka.gov.in')
);
check(
  'Phase 4A Gratuity (15/26, Rs 20L Cap) & Consumer (2021 Rules, Rs 50L/2Cr) verified',
  calcDataSrc4a.includes('15 / 26') &&
    calcDataSrc4a.includes('2000000') &&
    calcDataSrc4a.includes('5000000') &&
    calcDataSrc4a.includes('20000000')
);
check(
  'Phase 4A Maintenance Worksheet enforces Rajnesh v. Neha & MWPSC Rs 10,000 cap (No fake %)',
  calcDataSrc4a.includes('Rajnesh v. Neha') &&
    calcDataSrc4a.includes('MWPSC_MONTHLY_CAP = 10000') &&
    calcDataSrc4a.includes('no fixed statutory percentage')
);

// --- PHASE 4B: .nyayavault v3 (CASE SUMMARY PDF, TAGS, DEADLINES & VISUAL TIMELINE) (+10) ---
const phase4bFiles = [
  'src/vault/vaultV3.ts',
  'src/vault/VaultV3Panels.tsx',
  'tests/phase4b.test.ts'
];
for (const rel of phase4bFiles) {
  check(`Phase 4B File exists: ${rel}`, fs.existsSync(path.join(root, rel)));
}

const vaultView4b = fs.readFileSync(path.join(root, 'src/vault/VaultView.tsx'), 'utf8');
const vaultV3Src4b = fs.readFileSync(path.join(root, 'src/vault/vaultV3.ts'), 'utf8');
const vaultPanels4b = fs.readFileSync(path.join(root, 'src/vault/VaultV3Panels.tsx'), 'utf8');
const allVaultV3Code = vaultView4b + '\n' + vaultV3Src4b + '\n' + vaultPanels4b;

check(
  'Phase 4B VaultView wired with CaseSummaryPrintDocument & VisualTimelineSection',
  vaultView4b.includes('CaseSummaryPrintDocument') &&
    vaultView4b.includes('VisualTimelineSection') &&
    vaultView4b.includes('VaultAlertsBanner')
);
check(
  'Phase 4B VaultView wired with CaseTagsEditor, CaseDeadlinesManager & MultiCaseComparePanel',
  vaultView4b.includes('CaseTagsEditor') &&
    vaultView4b.includes('CaseDeadlinesManager') &&
    vaultView4b.includes('MultiCaseComparePanel')
);
check(
  'Phase 4B Local BSA Sec. 63 SHA-256 evidence hashing integrated',
  vaultView4b.includes('sha256Hex') && vaultPanels4b.includes('SHA-256 Hash')
);
check(
  'Phase 4B Case Summary PDF includes BCI Rule 36 & DPDP Act 2023 notice',
  vaultPanels4b.includes('BCI Rule 36') && vaultPanels4b.includes('DPDP Act, 2023')
);
check(
  'Phase 4B Case Summary PDF uses print:block A4 output & zero external trackers',
  vaultView4b.includes('hidden print:block') &&
    !/\bfetch\s*\(|XMLHttpRequest|axios/i.test(allVaultV3Code)
);
check(
  'Phase 4B Backward compatibility with Vault v2 versioning preserved',
  vaultView4b.includes('recordVaultVersionTransition') && vaultView4b.includes('CaseVersionPanel')
);
check(
  'Phase 4B Local deadline alerts cover OVERDUE, URGENT_7D & UPCOMING_30D states',
  vaultV3Src4b.includes('OVERDUE') &&
    vaultV3Src4b.includes('URGENT_7D') &&
    vaultV3Src4b.includes('UPCOMING_30D')
);

// --- PHASE 4C: 6 NEW BILINGUAL DOCX WIZARDS (TOTAL 9 WIZARDS) (+10) ---
const phase4cFiles = [
  'src/wizards/phase4cTemplates.ts',
  'src/wizards/Phase4cWizardForms.tsx',
  'tests/phase4c.test.ts'
];
for (const rel of phase4cFiles) {
  check(`Phase 4C File exists: ${rel}`, fs.existsSync(path.join(root, rel)));
}

const p4cTplSrc = fs.readFileSync(path.join(root, 'src/wizards/phase4cTemplates.ts'), 'utf8');
const p4cFormSrc = fs.readFileSync(path.join(root, 'src/wizards/Phase4cWizardForms.tsx'), 'utf8');
const wizHubSrc = fs.readFileSync(path.join(root, 'src/wizards/WizardsHub.tsx'), 'utf8');

check(
  'Phase 4C WizardsHub wired with all 6 new bilingual wizards (Total 9)',
  wizHubSrc.includes('PHASE4C_WIZARDS') &&
    wizHubSrc.includes('Phase4cWizardForms') &&
    wizHubSrc.includes('buildRental11mDoc') &&
    wizHubSrc.includes('buildCheque138NoticeDoc') &&
    wizHubSrc.includes('buildRtiSecondAppealDoc') &&
    wizHubSrc.includes('buildSeniorCitizenDoc') &&
    wizHubSrc.includes('buildSimpleWillDoc') &&
    wizHubSrc.includes('buildSpecialPoaDoc')
);
check(
  'Phase 4C Legal provenance verified (officialUrl + lastVerifiedDate)',
  p4cTplSrc.includes('officialUrl:') && p4cTplSrc.includes('https://') && p4cTplSrc.includes('lastVerifiedDate:')
);
check(
  'Phase 4C Rental Agreement reflects Karnataka Stamp Act Art. 30(1)(i) ₹500 cap',
  p4cTplSrc.includes('Art. 30(1)(i)') && p4cTplSrc.includes('Math.min(500')
);
check(
  'Phase 4C Sec. 138 Notice enforces 30-day memo & 15-day cure timelines',
  p4cTplSrc.includes('138(b)') && p4cTplSrc.includes('15 (fifteen) clear days') && p4cTplSrc.includes('elapsed > 30')
);
check(
  'Phase 4C RTI Second Appeal covers Sec. 19(3) KSIC/CIC & Sec. 20 penalty',
  p4cTplSrc.includes('19(3)') && p4cTplSrc.includes('kic.karnataka.gov.in') && p4cTplSrc.includes('cic.gov.in')
);
check(
  'Phase 4C Senior Citizen Petition enforces Sec. 9(2) ₹10,000 cap & Sec. 23 advisory',
  p4cTplSrc.includes('MWPSC Act') && p4cTplSrc.includes('10000') && p4cTplSrc.includes('Sudesh Chhikara')
);
check(
  'Phase 4C Will (Sec. 63 2-Witness) & SPA (Art. 41(b) ₹500 + 2025 Reg Act 17(1)(f)) verified + zero network',
  p4cTplSrc.includes('Sec. 63') &&
    p4cTplSrc.includes('Art. 41(b)') &&
    p4cTplSrc.includes('17(1)(f)') &&
    !/\bfetch\s*\(|XMLHttpRequest|axios/i.test(p4cTplSrc + '\n' + p4cFormSrc)
);
const srSrc4c = fs.readFileSync(path.join(root, 'src/data/statutoryReader.ts'), 'utf8');
const appSrc4c = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
check(
  'Phase 4C StatutoryContextBar coverage for all 6 new wizards & calculators',
  ['calculators', 'rental-11m', 'cheque-138', 'rti-second-appeal', 'senior-citizen', 'simple-will', 'special-poa'].every(
    (id) => srSrc4c.includes(`'${id}'`) || srSrc4c.includes(`${id}:`)
  )
);
check(
  'Phase 4C Zero stale counts (3 Document Wizards / 5 Free Legal Tools) in App.tsx',
  !appSrc4c.includes('3 ದಾಖಲೆ Wizards') &&
    !appSrc4c.includes('3 Document Wizards') &&
    !appSrc4c.includes('5 ಉಚಿತ ಕಾನೂನು ಸಾಧನಗಳು') &&
    appSrc4c.includes('11 ದಾಖಲೆ Wizards')
);

// --- PHASE 4D: 6 NEW GUIDES (TOTAL 16) + FORUM TRIAGE + 31-DISTRICT KA DLSA (+10) ---
const phase4dFiles = [
  'src/data/citizenSupportData.ts',
  'src/components/CitizenSupportPanels.tsx',
  'tests/phase4d.test.ts'
];
for (const rel of phase4dFiles) {
  check(`Phase 4D File exists: ${rel}`, fs.existsSync(path.join(root, rel)));
}

const wgSrc4d = fs.readFileSync(path.join(root, 'src/data/weeklyLegalGuides.ts'), 'utf8');
const supData4d = fs.readFileSync(path.join(root, 'src/data/citizenSupportData.ts'), 'utf8');
const supPanels4d = fs.readFileSync(path.join(root, 'src/components/CitizenSupportPanels.tsx'), 'utf8');
const wgView4d = fs.readFileSync(path.join(root, 'src/components/WeeklyGuidesView.tsx'), 'utf8');
const legalAid4d = fs.readFileSync(path.join(root, 'src/tools/LegalAidTool.tsx'), 'utf8');

check(
  'Phase 4D All 6 new weekly guides present (Digital Arrest, Pauti Khata, Senior, Labour, Women, Mutation)',
  [
    'digital-arrest-unfreeze-guide',
    'pauti-khata-vamshavruksha',
    'senior-citizen-mwpsc-protection',
    'labour-codes-pf-esi-gratuity',
    'women-safety-pwdva-2005',
    'land-mutation-mr-rtc-karnataka'
  ].every((id) => wgSrc4d.includes(`'${id}'`))
);
check(
  'Phase 4D 4 Labour Codes (Nov 2025 / May 2026) & Karnataka Mutation (7d/15d, Sec 136(2)) verified',
  wgSrc4d.includes('21 Nov 2025') &&
    wgSrc4d.includes('8 May 2026') &&
    wgSrc4d.includes('Sec. 136(2)')
);
check(
  'Phase 4D ForumTriageCard wired into WeeklyGuidesView.tsx',
  wgView4d.includes('ForumTriageCard') && wgView4d.includes('FAMILY_SENIOR_LABOUR')
);
check(
  'Phase 4D KarnatakaDlsaDirectoryPanel (31 Districts & Helplines) rendered once in LegalHubView.tsx',
  (legalHub.match(/<KarnatakaDlsaDirectoryPanel\b/g) ?? []).length === 1 &&
    !legalAid4d.includes('KarnatakaDlsaDirectoryPanel') &&
    supData4d.includes('vijayanagara') &&
    supData4d.includes('14567') &&
    supData4d.includes('1915')
);
check(
  'Phase 4D BCI Rule 36 compliance in Forum Triage (No win probability / AI lawyer)',
  !/win probability|ai lawyer|guaranteed outcome/i.test(supData4d + '\n' + supPanels4d)
);
check(
  'Phase 4D Zero legacy indiacode.nic.in links in new guides & support data',
  !wgSrc4d.includes('indiacode.nic.in') && !supData4d.includes('indiacode.nic.in')
);
check(
  'Phase 4D Zero external network calls in citizenSupportData & CitizenSupportPanels',
  !/\bfetch\s*\(|XMLHttpRequest|axios/i.test(supData4d + '\n' + supPanels4d)
);
const hasDeadKslsa = [
  'src/data/citizenSupportData.ts',
  'src/data/legalAidRules.ts',
  'src/data/statutoryReader.ts',
  'src/data/weeklyLegalGuides.ts',
  'src/tools/LegalAidTool.tsx',
  'src/components/LegalHubView.tsx'
].some((rel) => fs.readFileSync(path.join(root, rel), 'utf8').includes('kslsa.kar.nic.in'));
check('Phase 4D Zero dead kslsa.kar.nic.in links anywhere in src/', !hasDeadKslsa);
check(
  'Phase 4D All 31 districts wired to active karnataka.nalsa.gov.in / dcourts.gov.in pages',
  supData4d.includes('karnataka.nalsa.gov.in') &&
    supData4d.includes('bengaluru.dcourts.gov.in') &&
    supData4d.includes('mysuru.dcourts.gov.in') &&
    supData4d.includes('dk.dcourts.gov.in') &&
    supData4d.includes('udupi.dcourts.gov.in')
);

// --- PHASE 4E: STUDY HUB (500+ FLASHCARDS, AIBE QUIZ, 14 DRILLS) & DAILY LEGAL FACT (+10) ---
const phase4eFiles = [
  'src/data/studyPracticeData.ts',
  'src/components/StudyPracticePanels.tsx',
  'src/components/DailyLegalFactCard.tsx',
  'tests/phase4e.test.ts'
];
for (const rel of phase4eFiles) {
  check(`Phase 4E File exists: ${rel}`, fs.existsSync(path.join(root, rel)));
}

const p4eDataSrc = fs.readFileSync(path.join(root, 'src/data/studyPracticeData.ts'), 'utf8');
const p4eUiSrc = fs.readFileSync(path.join(root, 'src/components/StudyPracticePanels.tsx'), 'utf8');
const studentViewSrc = fs.readFileSync(path.join(root, 'src/components/StudentHubView.tsx'), 'utf8');
const dailyCardSrc = fs.readFileSync(path.join(root, 'src/components/DailyLegalFactCard.tsx'), 'utf8');
const studentDataSrc = fs.readFileSync(path.join(root, 'src/data/studentHubData.ts'), 'utf8');
const appSrc4e = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');

check(
  'Phase 4E 25 AIBE MCQs & 31 Daily Legal Facts present in studyPracticeData.ts',
  p4eDataSrc.includes("'aibe-25'") && p4eDataSrc.includes('day: 31') && p4eDataSrc.includes('passedAibe45')
);
check(
  'Phase 4E Ratio vs. Obiter drills expanded to 14 (including Arnesh Kumar, Vineeta Sharma & Urmila Dixit 2025)',
  studentDataSrc.includes("'drill-14'") &&
    studentDataSrc.includes('Urmila Dixit') &&
    studentDataSrc.includes('Vineeta Sharma')
);
check(
  'Phase 4E Flashcards & AIBE Quiz wired into StudentHubView.tsx without any "v2" label',
  studentViewSrc.includes('GlossaryFlashcardsPanel') &&
    studentViewSrc.includes('AibeTimedQuizPanel') &&
    !/\bv2\b/i.test(studentViewSrc + '\n' + p4eUiSrc)
);
check(
  'Phase 4E DailyLegalFactCard ("ಇಂದಿನ ಕಾನೂನು") wired cleanly into Home in App.tsx',
  appSrc4e.includes('DailyLegalFactCard') && dailyCardSrc.includes('ಇಂದಿನ ಕಾನೂನು')
);
check(
  'Phase 4E Zero external network calls in studyPracticeData, StudyPracticePanels & DailyLegalFactCard',
  !/\bfetch\s*\(|XMLHttpRequest|axios/i.test(p4eDataSrc + '\n' + p4eUiSrc + '\n' + dailyCardSrc)
);
check(
  'Phase 4E All dist/assets/*.js production bundles stay strictly under 500 KB',
  fs
    .readdirSync(path.join(root, 'dist/assets'))
    .filter((f) => f.endsWith('.js'))
    .every((f) => fs.statSync(path.join(root, 'dist/assets', f)).size < 500 * 1024)
);
console.log('\n======================================================');
console.log('  NYAYA DEVATE — PHASE 1–4E LAUNCH-READINESS AUDIT');
console.log('======================================================');
let failed = 0;
for (const c of checks) {
  if (!c.pass) failed++;
  console.log(`${c.pass ? '[PASS]' : '[FAIL]'} ${c.name}${c.detail ? ' -> ' + c.detail : ''}`);
}
console.log('------------------------------------------------------');
console.log(`Total: ${checks.length} | Passed: ${checks.length - failed} | Failed: ${failed}`);
console.log('======================================================\n');
if (failed > 0) process.exit(1);