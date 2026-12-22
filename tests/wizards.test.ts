import { describe, it, expect } from 'vitest';
import {
  buildConsumerComplaintDoc,
  buildPoliceComplaintDoc,
  buildRtiApplicationDoc,
  determineConsumerForum
} from '../src/wizards/templates';
import { generateDocxBytes } from '../src/wizards/docxExporter';

describe('Wizard 1: Police Complaint & SP Escalation (BNSS Sec. 173 / 173(4))', () => {
  it('builds Kannada SHO complaint and flags missing required details', () => {
    const emptyDoc = buildPoliceComplaintDoc(
      {
        mode: 'STATION_COMPLAINT',
        complainantName: '',
        complainantAddress: '',
        complainantPhone: '',
        policeStation: '',
        district: 'Bengaluru Urban',
        spOfficeName: '',
        previousComplaintDate: '',
        incidentDate: '',
        incidentPlace: '',
        accusedDetails: '',
        facts: 'short',
        evidenceList: ''
      },
      'kn'
    );
    expect(emptyDoc.linterWarnings.length).toBeGreaterThanOrEqual(4);
    expect(emptyDoc.statutoryBasis).toContain('173');

    const spDoc = buildPoliceComplaintDoc(
      {
        mode: 'SP_ESCALATION',
        complainantName: 'ರಮೇಶ್ ಕುಮಾರ್',
        complainantAddress: 'ಜೆಪಿ ನಗರ, ಬೆಂಗಳೂರು',
        complainantPhone: '9876543210',
        policeStation: 'ಕೊತ್ತನೂರು ಠಾಣೆ',
        district: 'ಬೆಂಗಳೂರು ನಗರ',
        spOfficeName: 'DCP ದಕ್ಷಿಣ ವಿಭಾಗ',
        previousComplaintDate: '2026-12-10',
        incidentDate: '2026-12-08',
        incidentPlace: 'ಕೊತ್ತನೂರು',
        accusedDetails: 'ಅಪರಿಚಿತ ವ್ಯಕ್ತಿ',
        facts: 'ದಿನಾಂಕ 08-12-2026 ರಂದು ಸಂಜೆ 5 ಗಂಟೆಗೆ ಆನ್‌ಲೈನ್ ವಂಚನೆ ನಡೆದಿದ್ದು, ಠಾಣೆಯಲ್ಲಿ FIR ದಾಖಲಿಸಿಲ್ಲ.',
        evidenceList: 'ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್\nUPI UTR ರಸೀದಿ'
      },
      'kn'
    );
    expect(spDoc.linterWarnings).toHaveLength(0);
    expect(spDoc.statutoryBasis).toContain('173(4)');
  });
});

describe('Wizard 2: RTI Application & First Appeal Anti-Rejection Linter', () => {
  it('warns against "Why/ಏಕೆ" questions and handles BPL fee exemption', () => {
    const doc = buildRtiApplicationDoc(
      {
        mode: 'RTI_APPLICATION',
        jurisdiction: 'KARNATAKA_STATE',
        applicantName: 'ಸುರೇಶ್',
        applicantAddress: 'ಬೆಂಗಳೂರು',
        applicantPhone: '9999999999',
        departmentName: 'BBMP',
        officeAddress: 'ಬೆಂಗಳೂರು',
        isBpl: true,
        feeDetails: '',
        infoPoints: 'ಈ ರಸ್ತೆ ಕಾಮಗಾರಿ ಏಕೆ ವಿಳಂಬವಾಗಿದೆ?',
        originalRtiDate: '',
        appealGround: ''
      },
      'kn'
    );
    expect(doc.linterWarnings.some((w) => w.includes('Sec. 2(f)'))).toBe(true);
    expect(doc.sections.some((s) => s.paragraphs.some((p) => p.includes('BPL')))).toBe(true);
  });
});

describe('Wizard 3: Consumer Complaint (e-Jagriti Pecuniary Jurisdiction & 7-Doc Checklist)', () => {
  it('routes District (<=50L, ₹0 fee <=5L), State (<=2Cr), and National (>2Cr) accurately', () => {
    const d1 = determineConsumerForum(300_000, 'Bengaluru Urban');
    expect(d1.level).toBe('DISTRICT');
    expect(d1.feeNoteEn).toContain('₹0');

    const d2 = determineConsumerForum(7_500_000, 'Bengaluru Urban');
    expect(d2.level).toBe('STATE');

    const d3 = determineConsumerForum(25_000_000, 'Bengaluru Urban');
    expect(d3.level).toBe('NATIONAL');

    const complaint = buildConsumerComplaintDoc(
      {
        complainantName: 'Ananya',
        complainantAddress: 'J.P. Nagar, Bengaluru',
        complainantPhone: '9000000000',
        oppositePartyName: 'ABC Appliances Pvt Ltd',
        oppositePartyAddress: 'MG Road, Bengaluru',
        district: 'Bengaluru Urban',
        purchaseDate: '2026-10-01',
        amountPaidInr: 45000,
        compensationClaimedInr: 15000,
        productOrService: 'Refrigerator',
        defectDetails: 'Compressor failed within 15 days and replacement was denied despite warranty.',
        priorNoticeDate: '2026-11-01',
        evidenceList: 'Tax Invoice\nWarranty Card'
      },
      'en'
    );
    expect(complaint.linterWarnings).toHaveLength(0);
    expect(complaint.checklist).toHaveLength(7);
  });
});

describe('Browser-Local DOCX Exporter (Valid ZIP/OOXML with Kannada Unicode)', () => {
  it('generates a valid .docx binary archive starting with PK ZIP signature', async () => {
    const doc = buildPoliceComplaintDoc(
      {
        mode: 'STATION_COMPLAINT',
        complainantName: 'ವಿಶ್ವನಾಥ್',
        complainantAddress: 'ಕೊತ್ತನೂರು, ಬೆಂಗಳೂರು',
        complainantPhone: '9876543210',
        policeStation: 'ಕೊತ್ತನೂರು ಪೊಲೀಸ್ ಠಾಣೆ',
        district: 'ಬೆಂಗಳೂರು ನಗರ',
        spOfficeName: '',
        previousComplaintDate: '',
        incidentDate: '2026-12-15',
        incidentPlace: 'ಬೆಂಗಳೂರು',
        accusedDetails: 'ಅಪರಿಚಿತ',
        facts: 'ದಿನಾಂಕ 15-12-2026 ರಂದು ನಡೆದ ವಂಚನೆ ಕುರಿತ ಸಂಪೂರ್ಣ ದೂರು ವಿವರ.',
        evidenceList: 'ರಸೀದಿ'
      },
      'kn'
    );
    const bytes = await generateDocxBytes(doc);
    expect(bytes.length).toBeGreaterThan(2000);
    // OOXML .docx files are valid ZIP archives beginning with 'P' (0x50) 'K' (0x4B)
    expect(bytes[0]).toBe(0x50);
    expect(bytes[1]).toBe(0x4b);
  });
});