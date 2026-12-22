import type { GlossaryPackTerm } from './types';

export const PROPERTY_KA_GLOSSARY_PACK: readonly GlossaryPackTerm[] = [
  {
    id: 'propka-immovable-movable',
    category: 'PROPERTY_KA',
    termEn: 'Immovable vs. Movable Property',
    termKn: 'ಸ್ಥಿರಾಸ್ತಿ ಮತ್ತು ಚರಾಸ್ತಿ',
    meaningKn: 'ಭೂಮಿ, ಭೂಮಿಯಿಂದ ಬರುವ ಲಾಭಗಳು ಮತ್ತು ಭೂಮಿಗೆ ಶಾಶ್ವತವಾಗಿ ಅಂಟಿಕೊಂಡಿರುವ ಕಟ್ಟಡ/ಮರಗಳು ಸ್ಥಿರಾಸ್ತಿ (ನಿಂತಿರುವ ಮರದ ದಿಮ್ಮಿ, ಬೆಳೆ ಮತ್ತು ಹುಲ್ಲು ಹೊರತುಪಡಿಸಿ); ಉಳಿದ ಎಲ್ಲಾ ಸಾಗಿಸಬಹುದಾದ ವಸ್ತುಗಳು ಚರಾಸ್ತಿ.',
    meaningEn: 'Immovable property includes land, benefits arising out of land, and things permanently attached to the earth (excluding standing timber, growing crops, and grass).',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 3; General Clauses Act — Sec. 3(26)'
  },
  {
    id: 'propka-sale-deed',
    category: 'PROPERTY_KA',
    termEn: 'Sale & Registered Sale Deed (Kraya Patra)',
    termKn: 'ಕ್ರಯಪತ್ರ (ನೋಂದಾಯಿತ ಮಾರಾಟ ಪತ್ರ)',
    meaningKn: 'ಪಾವತಿಸಿದ ಅಥವಾ ಭರವಸೆ ನೀಡಿದ ಬೆಲೆಗೆ ಪ್ರತಿಯಾಗಿ ಸ್ಥಿರಾಸ್ತಿಯ ಸಂಪೂರ್ಣ ಮಾಲೀಕತ್ವವನ್ನು ವರ್ಗಾಯಿಸುವ ಕಾನೂನು ದಾಖಲೆ; ₹100 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೌಲ್ಯದ ಸ್ಥಿರಾಸ್ತಿಗೆ ಉಪನೋಂದಣಾಧಿಕಾರಿ ಕಚೇರಿಯಲ್ಲಿ ನೋಂದಣಿ ಕಡ್ಡಾಯ.',
    meaningEn: 'Transfer of absolute ownership of immovable property in exchange for a price; mandatory registration before the Sub-Registrar is required for properties valued at ₹100 or more.',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 54'
  },
  {
    id: 'propka-agreement-to-sell',
    category: 'PROPERTY_KA',
    termEn: 'Agreement to Sell (Does Not Confer Ownership)',
    termKn: 'ಮಾರಾಟ ಒಪ್ಪಂದ ಪತ್ರ (ಮಾಲೀಕತ್ವ ನೀಡದು)',
    meaningKn: 'ಭವಿಷ್ಯದಲ್ಲಿ ನಿಗದಿತ ಷರತ್ತುಗಳ ಮೇಲೆ ಆಸ್ತಿ ಮಾರಾಟ ಮಾಡುವ ಒಪ್ಪಂದ; ಇದು ಸ್ವತಃ ಆಸ್ತಿಯ ಮಾಲೀಕತ್ವ ಅಥವಾ ಹಕ್ಕನ್ನು ವರ್ಗಾಯಿಸುವುದಿಲ್ಲ, ಕೇವಲ ಕ್ರಯಪತ್ರ ನೋಂದಣಿ ಕೇಳುವ ಹಕ್ಕನ್ನು ನೀಡುತ್ತದೆ.',
    meaningEn: 'Contract specifying terms for a future sale; by itself it does not create any interest or ownership title in immovable property until a registered Sale Deed is executed.',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 54; Suraj Lamp (2011)'
  },
  {
    id: 'propka-part-performance',
    category: 'PROPERTY_KA',
    termEn: 'Doctrine of Part Performance (Sec. 53A TPA)',
    termKn: 'ಭಾಗಶಃ ಒಪ್ಪಂದ ಪಾಲನೆ ರಕ್ಷಣೆ (Sec. 53A)',
    meaningKn: 'ನೋಂದಾಯಿತ ಮಾರಾಟ ಒಪ್ಪಂದದ ಅಡಿ ಹಣ ಪಾವತಿಸಿ ಆಸ್ತಿಯ ಸ್ವಾಧೀನ ಪಡೆದ ಖರೀದಿದಾರರು ಉಳಿದ ಷರತ್ತು ಪಾಲಿಸಲು ಸಿದ್ಧರಿದ್ದರೆ, ಮಾರಾಟಗಾರರು ಅವರನ್ನು ಸ್ವಾಧೀನದಿಂದ ಹೊರಹಾಕದಂತೆ ತಡೆಯುವ ರಕ್ಷಣಾ ಕವಚ.',
    meaningEn: 'Defensive shield preventing a transferor from dispossessing a transferee who took possession in part performance of a written, registered contract and remains ready to perform.',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 53A'
  },
  {
    id: 'propka-ostensible-owner',
    category: 'PROPERTY_KA',
    termEn: 'Transfer by Ostensible Owner',
    termKn: 'ತೋರಿಕೆಯ ಮಾಲೀಕರಿಂದ ಆಸ್ತಿ ವರ್ಗಾವಣೆ',
    meaningKn: 'ನಿಜವಾದ ಮಾಲೀಕರ ಒಪ್ಪಿಗೆಯಿಂದ ಇನ್ನೊಬ್ಬರ ಹೆಸರಿನಲ್ಲಿ ಆಸ್ತಿ ದಾಖಲೆಗಳಿದ್ದು, ಖರೀದಿದಾರರು ಸೂಕ್ತ ಪರಿಶೀಲನೆ ನಡೆಸಿ ಸದ್ಭಾವನೆಯಿಂದ ಹಣ ಕೊಟ್ಟು ಖರೀದಿಸಿದರೆ ಆ ವರ್ಗಾವಣೆ ರಕ್ಷಣೆ ಪಡೆಯುತ್ತದೆ (ಬೇನಾಮಿ ಕಾಯ್ದೆ ನಿರ್ಬಂಧಕ್ಕೆ ಒಳಪಟ್ಟು).',
    meaningEn: 'Protects a bona fide purchaser for value who buys from an apparent owner after reasonable care and inquiry, subject to the Prohibition of Benami Property Transactions Act.',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 41; PBPT Act, 1988'
  },
  {
    id: 'propka-fraudulent-transfer',
    category: 'PROPERTY_KA',
    termEn: 'Fraudulent Transfer of Property',
    termKn: 'ಸಾಲಗಾರರನ್ನು ವಂಚಿಸುವ ಆಸ್ತಿ ವರ್ಗಾವಣೆ',
    meaningKn: 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಾಲದಾತರಿಗೆ ಹಣ ತಪ್ಪಿಸುವ ದುರುದ್ದೇಶದಿಂದ ಸಾಲಗಾರರು ತಮ್ಮ ಸ್ಥಿರಾಸ್ತಿಯನ್ನು ಬೇರೆಯವರ ಹೆಸರಿಗೆ ವರ್ಗಾಯಿಸಿದರೆ, ಆ ವರ್ಗಾವಣೆಯನ್ನು ಸಾಲದಾತರು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ರದ್ದುಪಡಿಸಬಹುದು.',
    meaningEn: 'Every transfer of immovable property made with intent to defeat or delay creditors is voidable at the option of any defrauded creditor.',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 53'
  },
  {
    id: 'propka-gift-deed',
    category: 'PROPERTY_KA',
    termEn: 'Gift Deed (Daan Patra)',
    termKn: 'ದಾನಪತ್ರ (Gift Deed)',
    meaningKn: 'ಯಾವುದೇ ಹಣಕಾಸಿನ ಪ್ರತಿಫಲವಿಲ್ಲದೆ ಸ್ವ-ಇಚ್ಛೆಯಿಂದ ಸ್ಥಿರಾಸ್ತಿಯನ್ನು ವರ್ಗಾಯಿಸುವ ನೋಂದಾಯಿತ ದಾಖಲೆ; ಇದಕ್ಕೆ ಇಬ್ಬರು ಸಾಕ್ಷಿಗಳ ಸಹಿ ಮತ್ತು ದಾನಿಯ ಜೀವಿತಾವಧಿಯಲ್ಲೇ ಸ್ವೀಕೃತಿ ಕಡ್ಡಾಯ (ಕರ್ನಾಟಕದಲ್ಲಿ ಕುಟುಂಬ ಸದಸ್ಯರಿಗೆ ರಿಯಾಯಿತಿ ಮುದ್ರಾಂಕ ಶುಲ್ಕವಿದೆ).',
    meaningEn: 'Voluntary transfer of existing property without monetary consideration; for immovable property, a registered deed attested by two witnesses and accepted during the donor’s lifetime is mandatory.',
    lawRef: 'Transfer of Property Act, 1882 — Secs. 122–123'
  },
  {
    id: 'propka-relinquishment-deed',
    category: 'PROPERTY_KA',
    termEn: 'Relinquishment / Release Deed (Hakkubidugade Patra)',
    termKn: 'ಹಕ್ಕು ಬಿಡುಗಡೆ ಪತ್ರ (Release Deed)',
    meaningKn: 'ಜಂಟಿ ಕುಟುಂಬ ಅಥವಾ ಸಹ-ಮಾಲೀಕತ್ವದ ಆಸ್ತಿಯಲ್ಲಿರುವ ತನ್ನ ಪಾಲಿನ ಹಕ್ಕನ್ನು ಒಬ್ಬ ಸಹ-ಮಾಲೀಕರು ಇನ್ನೊಬ್ಬ ಸಹ-ಮಾಲೀಕರ ಪರವಾಗಿ ಶಾಶ್ವತವಾಗಿ ಬಿಟ್ಟುಕೊಡುವ ನೋಂದಾಯಿತ ದಾಖಲೆ.',
    meaningEn: 'Registered instrument by which a co-owner legally releases or gives up their undivided share in joint property in favour of another co-owner.',
    lawRef: 'Registration Act, 1908 — Sec. 17; Karnataka Stamp Act, 1957'
  },
  {
    id: 'propka-partition-deed',
    category: 'PROPERTY_KA',
    termEn: 'Partition Deed (Vibhaga Patra)',
    termKn: 'ವಿಭಾಗ ಪತ್ರ / ಪಾಲುಪಟ್ಟಿ (Partition Deed)',
    meaningKn: 'ಜಂಟಿ ಕುಟುಂಬ ಅಥವಾ ಸಹ-ಮಾಲೀಕರ ನಡುವೆ ಸ್ಥಿರಾಸ್ತಿಯನ್ನು ನಿಖರ ಗಡಿ ಮತ್ತು ಪಾಲುಗಳೊಂದಿಗೆ ಪ್ರತ್ಯೇಕವಾಗಿ ಹಂಚಿಕೊಳ್ಳುವ ನೋಂದಾಯಿತ ಕಾನೂನು ದಾಖಲೆ.',
    meaningEn: 'Formal registered deed dividing joint family or co-owned property into separate, demarcated shares among co-sharers, creating distinct individual titles.',
    lawRef: 'Registration Act, 1908 — Sec. 17; Karnataka Stamp Act, 1957'
  },
  {
    id: 'propka-exchange-deed',
    category: 'PROPERTY_KA',
    termEn: 'Exchange Deed (Adalu-Badalu Patra)',
    termKn: 'ವಿನಿಮಯ ಪತ್ರ (Exchange Deed)',
    meaningKn: 'ಇಬ್ಬರು ವ್ಯಕ್ತಿಗಳು ಪರಸ್ಪರ ಒಪ್ಪಿಗೆಯಿಂದ ಒಂದು ಆಸ್ತಿಯ ಮಾಲೀಕತ್ವವನ್ನು ಇನ್ನೊಂದು ಆಸ್ತಿಯ ಮಾಲೀಕತ್ವಕ್ಕೆ ಪ್ರತಿಯಾಗಿ ವರ್ಗಾಯಿಸಿಕೊಳ್ಳುವ ನೋಂದಾಯಿತ ದಾಖಲೆ.',
    meaningEn: 'Registered deed whereby two persons mutually transfer ownership of one property for ownership of another, carrying rights and liabilities similar to a sale.',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 118'
  },
  {
    id: 'propka-mortgage-modt',
    category: 'PROPERTY_KA',
    termEn: 'Mortgage & MODT (Deposit of Title Deeds)',
    termKn: 'ಆಸ್ತಿ ಅಡಮಾನ ಮತ್ತು MODT ದಾಖಲೆ',
    meaningKn: 'ಗೃಹಸಾಲ ಪಡೆಯುವಾಗ ಬ್ಯಾಂಕಿಗೆ ಮೂಲ ಆಸ್ತಿ ಪತ್ರಗಳನ್ನು ಭದ್ರತೆಯಾಗಿ ನೀಡಿ ನೋಂದಾಯಿಸುವ "Memorandum of Deposit of Title Deeds (MODT)" ಸೇರಿದಂತೆ ಸ್ಥಿರಾಸ್ತಿ ಅಡಮಾನದ ವಿವಿಧ ವಿಧಗಳು.',
    meaningEn: 'Transfer of an interest in immovable property as security for a loan, including Simple Mortgage, Usufructuary Mortgage, and Equitable Mortgage via registered MODT.',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 58'
  },
  {
    id: 'propka-redemption-foreclosure',
    category: 'PROPERTY_KA',
    termEn: 'Right of Redemption & Foreclosure',
    termKn: 'ಅಡಮಾನ ಬಿಡಿಸಿಕೊಳ್ಳುವ ಹಕ್ಕು ಮತ್ತು ಜಪ್ತಿ ಹಕ್ಕು',
    meaningKn: 'ಸಾಲ ತೀರಿಸಿದ ಬಳಿಕ ಅಡಮಾನವಿಟ್ಟ ಆಸ್ತಿ ದಾಖಲೆಗಳನ್ನು ಮರಳಿ ಪಡೆಯುವ ಸಾಲಗಾರನ ಶಾಸನಬದ್ಧ ಹಕ್ಕು "Redemption" (ಇದನ್ನು ತಡೆಯುವ ಷರತ್ತು ಅಸಿಂಧು); ಸಾಲ ತೀರಿಸದಿದ್ದಾಗ ಸಾಲದಾತರು ಪಡೆಯುವ ಪರಿಹಾರ "Foreclosure".',
    meaningEn: 'Mortgagor’s statutory right to reclaim mortgaged property upon paying debt (any clog on redemption is void); mortgagee’s remedy upon default is sale or foreclosure.',
    lawRef: 'Transfer of Property Act, 1882 — Secs. 60 & 67'
  },
  {
    id: 'propka-lease-vs-licence',
    category: 'PROPERTY_KA',
    termEn: 'Lease vs. Leave and Licence',
    termKn: 'ಗುತ್ತಿಗೆ (Lease) ಮತ್ತು ಬಳಕೆ ಅನುಮತಿ (Licence)',
    meaningKn: 'ಗುತ್ತಿಗೆಯು (Lease) ಆಸ್ತಿಯಲ್ಲಿ ಕಾನೂನುಬದ್ಧ ಹಕ್ಕು ಮತ್ತು ಪ್ರತ್ಯೇಕ ಸ್ವಾಧೀನ ನೀಡುತ್ತದೆ (11 ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚು ಅವಧಿಗೆ ನೋಂದಣಿ ಕಡ್ಡಾಯ); ಲೈಸೆನ್ಸ್ ಕೇವಲ ಮಾಲೀಕರ ಅನುಮತಿಯೊಂದಿಗೆ ಬಳಸುವ ವೈಯಕ್ತಿಕ ಹಕ್ಕು ಮಾತ್ರ.',
    meaningEn: 'A lease transfers an interest and exclusive possession in immovable property (compulsorily registrable if exceeding 1 year); a licence grants mere personal permission to use without transferring interest.',
    lawRef: 'TPA, 1882 — Secs. 105 & 107; Indian Easements Act, 1882 — Sec. 52'
  },
  {
    id: 'propka-holding-over',
    category: 'PROPERTY_KA',
    termEn: 'Tenant Holding Over',
    termKn: 'ಅವಧಿ ಮುಗಿದ ನಂತರವೂ ಬಾಡಿಗೆ ಮುಂದುವರಿಕೆ',
    meaningKn: 'ಬಾಡಿಗೆ ಒಪ್ಪಂದದ ಅವಧಿ ಮುಗಿದ ಮೇಲೂ ಬಾಡಿಗೆದಾರರು ಮನೆಯಲ್ಲೇ ಇದ್ದು, ಮಾಲೀಕರು ಬಾಡಿಗೆ ಸ್ವೀಕರಿಸುತ್ತಾ ಮುಂದುವರಿಯಲು ಒಪ್ಪಿದರೆ ಅದು ತಿಂಗಳಿನಿಂದ ತಿಂಗಳಿಗೆ (Month-to-Month) ನವೀಕರಣಗೊಂಡಂತೆ ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ.',
    meaningEn: 'When a lessee remains in possession after lease expiry and the lessor accepts rent or assents to continuance, the lease is renewed from month to month (or year to year for agricultural/manufacturing leases).',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 116'
  },
  {
    id: 'propka-easement-right',
    category: 'PROPERTY_KA',
    termEn: 'Easement Right (Right of Way / Light / Air)',
    termKn: 'ಸುಖಾಧಿಕಾರ (ದಾರಿ, ಬೆಳಕು ಮತ್ತು ಗಾಳಿಯ ಹಕ್ಕು)',
    meaningKn: 'ತನ್ನ ಆಸ್ತಿಯ ಲಾಭದಾಯಕ ಅನುಭೋಗಕ್ಕಾಗಿ ನೆರೆಯವರ ಜಮೀನಿನ ಮೇಲೆ ದಾರಿ, ನೀರು ಹರಿವು ಅಥವಾ ಗಾಳಿ-ಬೆಳಕು ಪಡೆಯುವ ಕಾನೂನುಬದ್ಧ ಹಕ್ಕು (ಸತತ 20 ವರ್ಷ ಶಾಂತಿಯುತ ಬಳಕೆಯಿಂದಲೂ ಲಭಿಸುತ್ತದೆ).',
    meaningEn: 'Right enjoyed by a landowner over adjacent land—such as right of way, drainage, or light—acquired by grant, necessity, or 20 years of peaceful open enjoyment.',
    lawRef: 'Indian Easements Act, 1882 — Secs. 4, 13 & 15'
  },
  {
    id: 'propka-compulsory-registration',
    category: 'PROPERTY_KA',
    termEn: 'Compulsory Registration of Property Deeds',
    termKn: 'ಆಸ್ತಿ ದಾಖಲೆಗಳ ಕಡ್ಡಾಯ ನೋಂದಣಿ',
    meaningKn: '₹100 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೌಲ್ಯದ ಸ್ಥಿರಾಸ್ತಿಯ ಮಾರಾಟ, ದಾನ, ಅಡಮಾನ, ವಿಭಾಗ ಅಥವಾ 1 ವರ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಗುತ್ತಿಗೆ ದಾಖಲೆ ನೋಂದಣಿಯಾಗದಿದ್ದರೆ ಅದು ಆಸ್ತಿ ಹಕ್ಕು ಸಾಬೀತಿಗೆ ಸಾಕ್ಷ್ಯವಾಗುವುದಿಲ್ಲ.',
    meaningEn: 'Instruments creating or transferring rights in immovable property worth ₹100+ (and leases exceeding 1 year) must be registered under Sec. 17, failing which they cannot affect title under Sec. 49.',
    lawRef: 'Registration Act, 1908 — Secs. 17 & 49'
  },
  {
    id: 'propka-rectification-deed',
    category: 'PROPERTY_KA',
    termEn: 'Rectification Deed (Tiddudupadi Patra)',
    termKn: 'ತಿದ್ದುಪಡಿ ಪತ್ರ (Rectification Deed)',
    meaningKn: 'ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿದ ಕ್ರಯಪತ್ರದಲ್ಲಿ ಹೆಸರಿನ ಅಕ್ಷರ ದೋಷ, ಸರ್ವೆ ನಂಬರ್, ಅಳತೆ ಅಥವಾ ಚೆಕ್ಕುಬಂದಿ (Boundary) ಮುದ್ರಣ ದೋಷಗಳಿದ್ದರೆ ಎರಡೂ ಪಕ್ಷಗಳು ಸೇರಿ ನೋಂದಾಯಿಸುವ ತಿದ್ದುಪಡಿ ದಾಖಲೆ.',
    meaningEn: 'Supplementary registered deed executed by original parties to correct bona fide typographical, survey-number, boundary, or area errors in an earlier registered deed.',
    lawRef: 'Registration Act, 1908; Specific Relief Act — Sec. 26'
  },
  {
    id: 'propka-gpa-spa',
    category: 'PROPERTY_KA',
    termEn: 'General & Special Power of Attorney (GPA / SPA)',
    termKn: 'ಸಾಮಾನ್ಯ ಮತ್ತು ವಿಶೇಷ ಅಧಿಕಾರ ಪತ್ರ (GPA / SPA)',
    meaningKn: 'ಮಾಲೀಕರ ಪರವಾಗಿ ಆಸ್ತಿ ನಿರ್ವಹಣೆ ಅಥವಾ ನೋಂದಣಿಗೆ ಪ್ರತಿನಿಧಿಗೆ ಅಧಿಕಾರ ನೀಡುವ ದಾಖಲೆ; ಆದರೆ ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ತೀರ್ಪಿನಂತೆ ಕೇವಲ GPA ಮೂಲಕ ಆಸ್ತಿಯ ಮಾಲೀಕತ್ವ ವರ್ಗಾವಣೆಯಾಗುವುದಿಲ್ಲ.',
    meaningEn: 'Authorises an attorney to act broadly (GPA) or for one specific act (SPA); per Suraj Lamp (2011), GPA sales do not legally convey ownership title to immovable property.',
    lawRef: 'Powers of Attorney Act, 1882; Suraj Lamp (2011)'
  },
  {
    id: 'propka-stamp-guidance-value',
    category: 'PROPERTY_KA',
    termEn: 'Stamp Duty & Guidance Value (SR Value)',
    termKn: 'ಮುದ್ರಾಂಕ ಶುಲ್ಕ ಮತ್ತು ಮಾರ್ಗಸೂಚಿ ದರ',
    meaningKn: 'ಆಸ್ತಿ ನೋಂದಣಿಯ ಸಮಯದಲ್ಲಿ ರಾಜ್ಯ ಸರ್ಕಾರಕ್ಕೆ ಪಾವತಿಸುವ ತೆರಿಗೆ ಮುದ್ರಾಂಕ ಶುಲ್ಕ; ಮಾರಾಟ ಬೆಲೆ ಅಥವಾ ಸರ್ಕಾರ ನಿಗದಿಪಡಿಸಿದ ಕನಿಷ್ಠ ಮಾರುಕಟ್ಟೆ ದರ (Guidance Value) — ಯಾವುದು ಹೆಚ್ಚೋ ಅದರ ಮೇಲೆ ಶುಲ್ಕ ವಿಧಿಸಲಾಗುತ್ತದೆ.',
    meaningEn: 'State tax levied on legal instruments; in Karnataka, stamp duty is calculated on the actual sale consideration or the Government Guidance Value, whichever is higher.',
    lawRef: 'Karnataka Stamp Act, 1957 — Secs. 3 & 45A'
  },
  {
    id: 'propka-impounding-stamp',
    category: 'PROPERTY_KA',
    termEn: 'Impounding of Insufficiently Stamped Document',
    termKn: 'ಕಡಿಮೆ ಮುದ್ರಾಂಕ ಶುಲ್ಕದ ದಾಖಲೆ ಜಪ್ತಿ',
    meaningKn: 'ಕಾನೂನುಬದ್ಧ ಮುದ್ರಾಂಕ ಶುಲ್ಕ ಪಾವತಿಸದ ಒಪ್ಪಂದ ಅಥವಾ ದಾಖಲೆಯನ್ನು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಾಕ್ಷ್ಯವಾಗಿ ಸಲ್ಲಿಸಿದಾಗ, ಕೊರತೆ ಶುಲ್ಕ ಮತ್ತು ದಂಡ ಪಾವತಿಸುವವರೆಗೆ ಅದನ್ನು ಜಪ್ತಿ ಮಾಡಿ ಸಾಕ್ಷ್ಯಕ್ಕೆ ನಿರಾಕರಿಸಲಾಗುತ್ತದೆ.',
    meaningEn: 'Courts and public officers must impound insufficiently stamped documents under Sec. 33; such documents are inadmissible in evidence under Sec. 34 until deficit duty and penalty are paid.',
    lawRef: 'Karnataka Stamp Act, 1957 — Secs. 33 & 34'
  },
  {
    id: 'propka-a-vs-b-khata',
    category: 'PROPERTY_KA',
    termEn: 'A-Khata vs. B-Khata (BBMP / Urban Karnataka)',
    termKn: 'ಎ-ಖಾತಾ ಮತ್ತು ಬಿ-ಖಾತಾ (ನಗರ ಆಸ್ತಿ ದಾಖಲೆ)',
    meaningKn: 'ಕೃಷಿಯೇತರ ಪರಿವರ್ತನೆ, ಅನುಮೋದಿತ ಲೇಔಟ್ ಮತ್ತು ತೆರಿಗೆ ಪಾವತಿ ಪೂರ್ಣವಾಗಿರುವ ಕಾನೂನುಬದ್ಧ ಆಸ್ತಿಗೆ "A-Khata"; ನಿಯಮಾವಳಿ ಬಾಕಿ ಇರುವ ಆಸ್ತಿಗಳ ತೆರಿಗೆ ಸಂಗ್ರಹಣೆಗೆ ಮಾತ್ರ ನಿರ್ವಹಿಸುವ ತಾತ್ಕಾಲಿಕ ರಿಜಿಸ್ಟರ್ "B-Khata".',
    meaningEn: 'A-Khata certifies full statutory compliance (DC conversion, layout approval, tax compliance) enabling building plans and bank loans; B-Khata is a separate property-tax register for unregularised parcels.',
    lawRef: 'BBMP Act, 2020 — Sec. 144; Karnataka Municipal Corporations Act'
  },
  {
    id: 'propka-bbmp-ekhata',
    category: 'PROPERTY_KA',
    termEn: 'BBMP e-Khata (Digital Property Khata)',
    termKn: 'ಬಿಬಿಎಂಪಿ ಇ-ಖಾತಾ (ಡಿಜಿಟಲ್ ಖಾತಾ)',
    meaningKn: 'ಬೆಂಗಳೂರು ವ್ಯಾಪ್ತಿಯ ಆಸ್ತಿಗಳ ಮಾಲೀಕತ್ವ ದಾಖಲೆ, ಆಧಾರ್ ಇ-ಕೆವೈಸಿ, ತೆರಿಗೆ ರಶೀದಿ ಮತ್ತು GPS ಫೋಟೋ ಆಧಾರದಲ್ಲಿ ವಿತರಿಸುವ ಡಿಜಿಟಲ್ ಖಾತಾ — ಈಗ Kaveri 2.0 ನಲ್ಲಿ ಆಸ್ತಿ ನೋಂದಣಿಗೆ ಇದು ಕಡ್ಡಾಯ.',
    meaningEn: 'Digitised, tamper-resistant municipal khata issued by BBMP using Aadhaar e-KYC, sale deed, and tax data—now mandatory for property registration on Kaveri 2.0 in Bengaluru.',
    lawRef: 'BBMP Act, 2020 — Digital Property Tax & Khata System'
  },
  {
    id: 'propka-eswathu-9-11b',
    category: 'PROPERTY_KA',
    termEn: 'e-Swathu (Form 9 & Form 11B — Gram Panchayat)',
    termKn: 'ಇ-ಸ್ವತ್ತು (ನಮೂನೆ 9 ಮತ್ತು 11B — ಗ್ರಾಮ ಪಂಚಾಯಿತಿ)',
    meaningKn: 'ಕರ್ನಾಟಕದ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯ ಕೃಷಿಯೇತರ ಆಸ್ತಿಗಳಿಗೆ ನೀಡುವ ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ಖಾತಾ: ನಮೂನೆ 9 ಆಸ್ತಿಯ ಮಾಲೀಕತ್ವ/ವಿವರ ತೋರಿಸಿದರೆ, ನಮೂನೆ 11B ತೆರಿಗೆ ಬೇಡಿಕೆ ರಿಜಿಸ್ಟರ್ ಆಗಿದೆ.',
    meaningEn: 'Official digital khata system for non-agricultural properties under Karnataka Gram Panchayats; Form 9 establishes property particulars and Form 11B is the tax demand register required for registration.',
    lawRef: 'Karnataka Gram Swaraj & Panchayat Raj Act, 1993'
  },
  {
    id: 'propka-mutation-jslip',
    category: 'PROPERTY_KA',
    termEn: 'Mutation Register (MR) & J-Slip',
    termKn: 'ಮ್ಯುಟೇಷನ್ ರಿಜಿಸ್ಟರ್ (MR) ಮತ್ತು J-Slip',
    meaningKn: 'ಕ್ರಯಪತ್ರ, ದಾನ ಅಥವಾ ಪೌತಿ ವಾರಸು ಮೂಲಕ ಭೂಮಿ ವರ್ಗಾವಣೆಯಾದಾಗ ಕಂದಾಯ ದಾಖಲೆಗಳಲ್ಲಿ (RTC) ಹೆಸರು ಬದಲಾಯಿಸುವ ಪ್ರಕ್ರಿಯೆ "Mutation"; ಉಪನೋಂದಣಾಧಿಕಾರಿ ಕಚೇರಿಯಿಂದ ತಹಶೀಲ್ದಾರ್‌ಗೆ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹೋಗುವ ಮಾಹಿತಿ "J-Slip".',
    meaningEn: 'Revenue process updating ownership in land records after sale or inheritance; J-Slip is the automatic intimation triggered from Kaveri to Bhoomi upon registration.',
    lawRef: 'Karnataka Land Revenue Act, 1964 — Secs. 128–129'
  },
  {
    id: 'propka-rtc-pahani',
    category: 'PROPERTY_KA',
    termEn: 'RTC / Pahani (Record of Rights, Tenancy & Crops)',
    termKn: 'ಆರ್‌ಟಿಸಿ / ಪಹಣಿ (16 ಕಾಲಂಗಳ ಭೂದಾಖಲೆ)',
    meaningKn: 'ಕರ್ನಾಟಕದ ಕೃಷಿ ಭೂಮಿಯ ಸರ್ವೆ ನಂಬರ್, ವಿಸ್ತೀರ್ಣ, ಮಾಲೀಕರ ಹೆಸರು (ಕಾಲಂ 9), ಸಾಲ/ಭಾರ (ಕಾಲಂ 11), ಸಾಗುವಳಿದಾರರು (ಕಾಲಂ 12) ಮತ್ತು ಬೆಳೆ ವಿವರ ತೋರಿಸುವ ಪ್ರಮುಖ ಕಂದಾಯ ದಾಖಲೆ.',
    meaningEn: 'Primary Karnataka agricultural land record showing survey number, extent, khatedar/owner (Col. 9), liabilities/litigation (Col. 11), cultivator (Col. 12), and crop details.',
    lawRef: 'Karnataka Land Revenue Act, 1964 — Secs. 127 & 133'
  },
  {
    id: 'propka-akarband-tippani',
    category: 'PROPERTY_KA',
    termEn: 'Akarband & Tippani',
    termKn: 'ಆಕಾರಬಂದ್ ಮತ್ತು ಟಿಪ್ಪಣಿ (ಸರ್ವೆ ದಾಖಲೆಗಳು)',
    meaningKn: 'ಸರ್ವೆ ನಂಬರ್‌ನ ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ, ಖರಾಬ್ ಭೂಮಿ ಮತ್ತು ಕಂದಾಯ ದರ ತಿಳಿಸುವ ದಾಖಲೆ "ಆಕಾರಬಂದ್"; ಭೂಮಿಯ ನಿಖರ ಅಳತೆ ಮತ್ತು ರೇಖಾಚಿತ್ರ ತೋರಿಸುವ ಮೂಲ ಸರ್ವೆ ದಾಖಲೆ "ಟಿಪ್ಪಣಿ".',
    meaningEn: 'Survey department records: Akarband certifies total area, kharab classification, and land revenue assessment; Tippani is the hand-drawn measurement sketch of a survey parcel.',
    lawRef: 'Karnataka Land Revenue Act, 1964 — Survey Records'
  },
  {
    id: 'propka-phodi-hadbast',
    category: 'PROPERTY_KA',
    termEn: 'Phodi (Subdivision) & Hadbast (Boundary Fixation)',
    termKn: 'ಪೋಡಿ (ಭೂವಿಭಜನೆ) ಮತ್ತು ಹದ್ದುಬಸ್ತು (ಗಡಿ ನಿಗದಿ)',
    meaningKn: 'ಜಂಟಿ ಸರ್ವೆ ನಂಬರ್ ಅನ್ನು ಪ್ರತ್ಯೇಕ ಹಿಸ್ಸಾ ಸಂಖ್ಯೆಗಳಾಗಿ ವಿಭಜಿಸಿ ಹೊಸ ನಕ್ಷೆ ಸಿದ್ಧಪಡಿಸುವುದು "ಪೋಡಿ" (11E ನಕ್ಷೆ); ಜಮೀನಿನ ಸುತ್ತಲಿನ ಅಧಿಕೃತ ಗಡಿ ಗುರುತಿಸಿ ಕಲ್ಲು ನೆಡುವುದು "ಹದ್ದುಬಸ್ತು".',
    meaningEn: 'Phodi is the official survey subdivision of a parent survey number into separate hissas; Hadbast is formal boundary demarcation to resolve encroachment or border disputes.',
    lawRef: 'Karnataka Land Revenue Act, 1964 — Sec. 140'
  },
  {
    id: 'propka-dishaank-village-map',
    category: 'PROPERTY_KA',
    termEn: 'Village Map, Atlas & Dishaank App',
    termKn: 'ಗ್ರಾಮ ನಕ್ಷೆ, ಅಟ್ಲಾಸ್ ಮತ್ತು ದಿಶಾಂಕ್ ಆ್ಯಪ್',
    meaningKn: 'ಇಡೀ ಗ್ರಾಮದ ಸರ್ವೆ ನಂಬರ್, ರಾಜಕಾಲುವೆ, ಕೆರೆ ಮತ್ತು ರಸ್ತೆಗಳನ್ನು ತೋರಿಸುವ ಮೂಲ ದಾಖಲೆ "ಗ್ರಾಮ ನಕ್ಷೆ"; ಇದನ್ನು GPS ಮೂಲಕ ಮೊಬೈಲ್‌ನಲ್ಲೇ ಪರಿಶೀಲಿಸಲು ಕರ್ನಾಟಕ ಸರ್ಕಾರ ನೀಡಿರುವ ಅಧಿಕೃತ ಆ್ಯಪ್ "Dishaank".',
    meaningEn: 'Village Map shows original survey boundaries, lakes, and rajakaluves; Karnataka’s official Dishaank app overlays GPS location onto revenue survey maps for preliminary verification.',
    lawRef: 'Karnataka Survey Settlement & Land Records (SSLR)'
  },
  {
    id: 'propka-dc-conversion',
    category: 'PROPERTY_KA',
    termEn: 'DC Conversion (Sec. 95 Non-Agricultural Conversion)',
    termKn: 'ಭೂ-ಪರಿವರ್ತನೆ (DC Conversion — Sec. 95)',
    meaningKn: 'ಕೃಷಿ ಜಮೀನನ್ನು ವಸತಿ, ವಾಣಿಜ್ಯ ಅಥವಾ ಕೈಗಾರಿಕಾ ಉದ್ದೇಶಕ್ಕೆ ಬಳಸುವ ಮುನ್ನ ಜಿಲ್ಲಾಧಿಕಾರಿಯವರಿಂದ (DC) ಕಡ್ಡಾಯವಾಗಿ ಪಡೆಯುವ ಕಾನೂನುಬದ್ಧ ಭೂ-ಪರಿವರ್ತನಾ ಆದೇಶ.',
    meaningEn: 'Mandatory statutory permission from the Deputy Commissioner to divert agricultural land for residential, commercial, or industrial non-agricultural use in Karnataka.',
    lawRef: 'Karnataka Land Revenue Act, 1964 — Sec. 95'
  },
  {
    id: 'propka-kharab-a-b',
    category: 'PROPERTY_KA',
    termEn: 'Kharab Land (A-Kharab vs. B-Kharab)',
    termKn: 'ಖರಾಬ್ ಭೂಮಿ (ಎ-ಖರಾಬ್ ಮತ್ತು ಬಿ-ಖರಾಬ್)',
    meaningKn: 'ಕೃಷಿಗೆ ಯೋಗ್ಯವಲ್ಲದಿದ್ದರೂ ಮಾಲೀಕರಿಗೆ ಸೇರುವ ಭೂಮಿ "A-Kharab" (ಇದನ್ನು ಮಾರಾಟ/ಪರಿವರ್ತನೆ ಮಾಡಬಹುದು); ಸಾರ್ವಜನಿಕ ರಸ್ತೆ, ಕೆರೆ, ರಾಜಕಾಲುವೆ ಅಥವಾ ಸ್ಮಶಾನಕ್ಕಾಗಿ ಮೀಸಲಿಟ್ಟ ಸರ್ಕಾರಿ ಭೂಮಿ "B-Kharab" (ಇದನ್ನು ಖಾಸಗಿಯಾಗಿ ಮಾರುವಂತಿಲ್ಲ).',
    meaningEn: 'A-Kharab is uncultivable land belonging to the private landowner; B-Kharab is reserved for public purposes (roads, lakes, rajakaluves, burial grounds) and vests strictly in the Government.',
    lawRef: 'Karnataka Land Revenue Rules, 1966 — Rule 21(2)'
  },
  {
    id: 'propka-ptcl-act',
    category: 'PROPERTY_KA',
    termEn: 'PTCL Act (SC/ST Granted Land Alienation Bar)',
    termKn: 'ಪಿಟಿಸಿಎಲ್ ಕಾಯ್ದೆ (ಮಂಜೂರಾದ ಭೂಮಿ ಮಾರಾಟ ನಿರ್ಬಂಧ)',
    meaningKn: 'SC/ST ಸಮುದಾಯದವರಿಗೆ ಸರ್ಕಾರ ಮಂಜೂರು ಮಾಡಿದ ಜಮೀನನ್ನು ರಾಜ್ಯ ಸರ್ಕಾರದ ಪೂರ್ವಾನುಮತಿಯಿಲ್ಲದೆ ಮಾರಾಟ ಮಾಡಿದರೆ ಅದು ಶೂನ್ಯವಾಗುತ್ತದೆ ಮತ್ತು ಮೂಲ ಮಂಜೂರಿದಾರರಿಗೆ ಭೂಮಿ ಮರಳಿಸುವ ಅವಕಾಶವಿದೆ (2023ರ ತಿದ್ದುಪಡಿ ಅನ್ವಯ).',
    meaningEn: 'Prohibits transfer of government-granted SC/ST lands in violation of grant terms or without prior State Government permission, enabling restoration to original grantees.',
    lawRef: 'Karnataka SC/ST (PTCL) Act, 1978 — Secs. 4 & 5'
  },
  {
    id: 'propka-inam-tenancy',
    category: 'PROPERTY_KA',
    termEn: 'Inam Land & Occupancy Rights (Form 7 / 7A)',
    termKn: 'ಇನಾಮು ಭೂಮಿ ಮತ್ತು ಗೇಣಿದಾರರ ಹಕ್ಕು (ನಮೂನೆ 7/7A)',
    meaningKn: 'ಹಿಂದೆ ದೇವಸ್ಥಾನ, ಗ್ರಾಮ ಸೇವೆ ಅಥವಾ ಇನಾಮುದಾರರಿಗೆ ನೀಡಿದ್ದ ಭೂಮಿಗಳು ಮತ್ತು ಭೂಸುಧಾರಣಾ ಕಾಯ್ದೆಯಡಿ ಗೇಣಿದಾರರಿಗೆ ಭೂನ್ಯಾಯ ಮಂಡಳಿಯಿಂದ ಮಂಜೂರಾದ ಜಮೀನುಗಳು — ಖರೀದಿಸುವ ಮುನ್ನ ಮರು-ಮಂಜೂರಾತಿ ಮತ್ತು ಮಾರಾಟ ನಿರ್ಬಂಧ ಪರಿಶೀಲಿಸಬೇಕು.',
    meaningEn: 'Historically granted Inam lands and tenant-conferred occupancy lands under Form 7/7A; buyers must verify re-grant orders and non-alienation conditions before purchase.',
    lawRef: 'Karnataka Land Reforms Act, 1961 — Secs. 45 & 77A'
  },
  {
    id: 'propka-79a-79b-repeal',
    category: 'PROPERTY_KA',
    termEn: 'Repeal of Secs. 79A & 79B (Karnataka Farm Land)',
    termKn: 'ಕಲಂ 79A ಮತ್ತು 79B ರದ್ದತಿ (ಕೃಷಿ ಭೂಮಿ ಖರೀದಿ)',
    meaningKn: '2020ರ ಕರ್ನಾಟಕ ಭೂಸುಧಾರಣಾ ತಿದ್ದುಪಡಿ ಕಾಯ್ದೆಯ ಮೂಲಕ ಕೃಷಿಯೇತರ ಆದಾಯ ಮಿತಿ (79A) ಮತ್ತು ಕೃಷಿಕರಲ್ಲದವರಿಗೆ ಇದ್ದ ನಿರ್ಬಂಧವನ್ನು (79B) ರದ್ದುಪಡಿಸಿ, ಭಾರತೀಯ ನಾಗರಿಕರಿಗೆ ಕರ್ನಾಟಕದಲ್ಲಿ ಕೃಷಿ ಭೂಮಿ ಖರೀದಿಸಲು ಅವಕಾಶ ನೀಡಲಾಗಿದೆ (ಪರಿಮಿತಿ ಮಿತಿಗೆ ಒಳಪಟ್ಟು).',
    meaningEn: 'The 2020 Amendment repealed Secs. 79A, 79B, and 79C, allowing non-agriculturist Indian citizens to purchase agricultural land in Karnataka subject to statutory ceiling limits.',
    lawRef: 'Karnataka Land Reforms (Second Amendment) Act, 2020'
  },
  {
    id: 'propka-ec-form15-16',
    category: 'PROPERTY_KA',
    termEn: 'Encumbrance Certificate (EC — Form 15 & Form 16)',
    termKn: 'ಋಣಭಾರ ಪ್ರಮಾಣಪತ್ರ (EC — ನಮೂನೆ 15 & 16)',
    meaningKn: 'ನಿರ್ದಿಷ್ಟ ಅವಧಿಯಲ್ಲಿ ಆಸ್ತಿಯ ಮೇಲೆ ನೋಂದಾಯಿತ ಮಾರಾಟ, ಅಡಮಾನ ಅಥವಾ ಲೀಸ್ ವ್ಯವಹಾರಗಳಿದ್ದರೆ "Form 15" ಬರುತ್ತದೆ; ಯಾವುದೇ ನೋಂದಾಯಿತ ಹೊಣೆಗಾರಿಕೆ ಇಲ್ಲದಿದ್ದರೆ "Form 16 (Nil EC)" ಸಿಗುತ್ತದೆ.',
    meaningEn: 'Sub-Registrar certificate tracking registered transactions on a property: Form 15 lists all registered sales/mortgages/charges, while Form 16 certifies zero registered encumbrances for the searched period.',
    lawRef: 'Registration Act, 1908 — Karnataka Registration Rules'
  },
  {
    id: 'propka-kaveri-2',
    category: 'PROPERTY_KA',
    termEn: 'Kaveri 2.0 Portal (Karnataka)',
    termKn: 'ಕಾವೇರಿ 2.0 ಪೋರ್ಟಲ್ (ಆಸ್ತಿ ನೋಂದಣಿ & EC)',
    meaningKn: 'ಕರ್ನಾಟಕ ನೋಂದಣಿ ಮತ್ತು ಮುದ್ರಾಂಕ ಇಲಾಖೆಯ ಅಧಿಕೃತ ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್ — ಇದರ ಮೂಲಕ ಮಾರ್ಗಸೂಚಿ ದರ, ಆನ್‌ಲೈನ್ EC, ದೃಢೀಕೃತ ಪ್ರತಿಗಳು ಮತ್ತು ಕ್ರಯಪತ್ರ ನೋಂದಣಿ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಪಡೆಯಬಹುದು.',
    meaningEn: 'Official digital platform of Karnataka’s Department of Stamps and Registration for guidance value lookup, online EC, certified deed copies, and paperless registration scheduling.',
    lawRef: 'Karnataka Dept. of Stamps & Registration'
  },
  {
    id: 'propka-bhoomi-portal',
    category: 'PROPERTY_KA',
    termEn: 'Bhoomi Online Portal (Karnataka)',
    termKn: 'ಭೂಮಿ ಪೋರ್ಟಲ್ (RTC & ಮ್ಯುಟೇಷನ್)',
    meaningKn: 'ಕರ್ನಾಟಕ ಕಂದಾಯ ಇಲಾಖೆಯ ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ಭೂದಾಖಲೆ ಪೋರ್ಟಲ್ — ಇಲ್ಲಿ ಆನ್‌ಲೈನ್ ಮೂಲಕ ಪಹಣಿ (i-RTC), ಮ್ಯುಟೇಷನ್ ಸ್ಥಿತಿ, ಖಾತಾ ಬದಲಾವಣೆ ಮತ್ತು ಕಂದಾಯ ನ್ಯಾಯಾಲಯದ ಪ್ರಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಬಹುದು.',
    meaningEn: 'Karnataka Revenue Department’s computerised land records portal providing online access to RTC (Pahani), Mutation status, Tippani, and revenue court case tracking.',
    lawRef: 'Karnataka Revenue Department — Bhoomi'
  },
  {
    id: 'propka-betterment-charges',
    category: 'PROPERTY_KA',
    termEn: 'Betterment Charges (Improvement Expenses)',
    termKn: 'ಅಭಿವೃದ್ಧಿ ಶುಲ್ಕ (Betterment Charges)',
    meaningKn: 'ರಸ್ತೆ, ಒಳಚರಂಡಿ ಮತ್ತು ಮೂಲಸೌಕರ್ಯ ಒದಗಿಸಲು ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ ಅಥವಾ ಬಿಬಿಎಂಪಿ ವಿಧಿಸುವ ಏಕಕಾಲಿಕ ಶುಲ್ಕ — ಇದರ ಪಾವತಿ ಬಿ-ಖಾತಾದಿಂದ ಎ-ಖಾತಾ ಪರಿವರ್ತನೆ ಮತ್ತು ನಕ್ಷೆ ಮಂಜೂರಾತಿಗೆ ಅಗತ್ಯವಾಗುತ್ತದೆ.',
    meaningEn: 'One-time statutory fee levied by municipal authorities like BBMP towards civic infrastructure development when regularising plots or issuing urban A-Khata.',
    lawRef: 'BBMP Act, 2020 / BDA Act, 1976'
  },
  {
    id: 'propka-commencement-cert',
    category: 'PROPERTY_KA',
    termEn: 'Commencement Certificate (CC) & Sanctioned Plan',
    termKn: 'ಕಾಮಗಾರಿ ಆರಂಭ ಪ್ರಮಾಣಪತ್ರ (CC) ಮತ್ತು ಮಂಜೂರಾದ ನಕ್ಷೆ',
    meaningKn: 'ಬಿಬಿಎಂಪಿ/ಬಿಡಿಎ/ಸ್ಥಳೀಯ ಯೋಜನಾ ಪ್ರಾಧಿಕಾರದಿಂದ ಕಟ್ಟಡ ನಕ್ಷೆ ಅನುಮೋದನೆ (Sanctioned Plan) ಮತ್ತು ಅಡಿಪಾಯ ಪರೀಕ್ಷಿಸಿ ಕಟ್ಟಡ ಕಟ್ಟಲು ನೀಡುವ ಅಧಿಕೃತ ಅನುಮತಿ ಪತ್ರವೇ CC.',
    meaningEn: 'Official permission issued by the planning/municipal authority certifying that a builder’s architectural plan and foundation comply with building bylaws to commence construction.',
    lawRef: 'Karnataka Town & Country Planning Act, 1961; BBMP Bylaws'
  },
  {
    id: 'propka-occupancy-cert',
    category: 'PROPERTY_KA',
    termEn: 'Occupancy Certificate (OC) & Completion Certificate',
    termKn: 'ವಾಸಯೋಗ್ಯ ಪ್ರಮಾಣಪತ್ರ (OC) ಮತ್ತು ಪೂರ್ಣತಾ ಪತ್ರ',
    meaningKn: 'ಕಟ್ಟಡವು ಮಂಜೂರಾದ ನಕ್ಷೆ, ಅಗ್ನಿ ಸುರಕ್ಷತೆ ಮತ್ತು ಲಿಫ್ಟ್ ನಿಯಮಗಳ ಪ್ರಕಾರ ಪೂರ್ಣಗೊಂಡಿದ್ದು ವಾಸಿಸಲು ಸುರಕ್ಷಿತವಾಗಿದೆ ಎಂದು ಸ್ಥಳೀಯ ಪ್ರಾಧಿಕಾರ ನೀಡುವ ಅಂತಿಮ ಪ್ರಮಾಣಪತ್ರ; OC ಇಲ್ಲದೆ ಕಾನೂನುಬದ್ಧ ವಾಸಕ್ಕೆ ಅಡ್ಡಿಯಾಗಬಹುದು.',
    meaningEn: 'Final municipal certification confirming a building was constructed per sanctioned plan and safety norms and is fit for occupation; essential before taking lawful possession.',
    lawRef: 'RERA, 2016 — Sec. 2(q) & 2(zf); BBMP Building Bylaws'
  },
  {
    id: 'propka-uds',
    category: 'PROPERTY_KA',
    termEn: 'Undivided Share of Land (UDS)',
    termKn: 'ಭೂಮಿಯ ಅವಿಭಜಿತ ಪಾಲು (UDS)',
    meaningKn: 'ಅಪಾರ್ಟ್‌ಮೆಂಟ್‌ನಲ್ಲಿ ಪ್ರತಿ ಫ್ಲ್ಯಾಟ್ ಮಾಲೀಕರಿಗೆ ಇಡೀ ಕಟ್ಟಡ ನಿಂತಿರುವ ಜಮೀನಿನಲ್ಲಿ ಸಿಗುವ ಅನುಪಾತದ ಜಂಟಿ ಮಾಲೀಕತ್ವದ ಪಾಲು — ಕಟ್ಟಡ ಹಳೆಯದಾದಾಗ ಅಥವಾ ಮರುನಿರ್ಮಾಣವಾದಾಗ ಇದೇ ನಿಜವಾದ ಭೂಮಿ ಮೌಲ್ಯ ನಿರ್ಧರಿಸುತ್ತದೆ.',
    meaningEn: 'The proportionate share of the underlying land allotted to each apartment buyer alongside their flat; determines long-term land equity and redevelopment share.',
    lawRef: 'Karnataka Apartment Ownership Act, 1972'
  },
  {
    id: 'propka-rera-registration',
    category: 'PROPERTY_KA',
    termEn: 'Mandatory RERA Project Registration',
    termKn: 'ಕಡ್ಡಾಯ ರೇರಾ (RERA) ಯೋಜನೆ ನೋಂದಣಿ',
    meaningKn: '500 ಚದರ ಮೀಟರ್‌ಗಿಂತ ಹೆಚ್ಚಿನ ಭೂಮಿ ಅಥವಾ 8 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಫ್ಲ್ಯಾಟ್/ನಿವೇಶನ ಇರುವ ಯಾವುದೇ ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಯೋಜನೆಯನ್ನು RERA ಅಡಿ ನೋಂದಾಯಿಸದೆ ಜಾಹೀರಾತು ನೀಡುವಂತಿಲ್ಲ ಅಥವಾ ಮಾರಾಟ ಮಾಡುವಂತಿಲ್ಲ.',
    meaningEn: 'Real estate projects exceeding 500 sq. metres of land or 8 units cannot be advertised, marketed, or sold without prior RERA registration.',
    lawRef: 'RERA, 2016 — Sec. 3'
  },
  {
    id: 'propka-carpet-area',
    category: 'PROPERTY_KA',
    termEn: 'Carpet Area vs. Super Built-up Area',
    termKn: 'ಕಾರ್ಪೆಟ್ ಏರಿಯಾ ಮತ್ತು ಸೂಪರ್ ಬಿಲ್ಟ್-ಅಪ್ ಏರಿಯಾ',
    meaningKn: 'ಫ್ಲ್ಯಾಟ್‌ನ ಒಳಗಿನ ಗೋಡೆಗಳನ್ನು ಒಳಗೊಂಡು ವಾಸ್ತವವಾಗಿ ಬಳಸಬಹುದಾದ ನೆಲದ ವಿಸ್ತೀರ್ಣವೇ "Carpet Area" (ಬಾಲ್ಕನಿ/ಕಾಮನ್ ಏರಿಯಾ ಹೊರತುಪಡಿಸಿ); RERA ಅಡಿ ಬಿಲ್ಡರ್‌ಗಳು ಕಾರ್ಪೆಟ್ ಏರಿಯಾ ಆಧಾರದಲ್ಲೇ ಮಾರಾಟ ಮಾಡಬೇಕು.',
    meaningEn: 'Net usable floor area of an apartment excluding external walls, balconies, and common areas; RERA mandates sale and pricing strictly on Carpet Area rather than ambiguous Super Built-up Area.',
    lawRef: 'RERA, 2016 — Sec. 2(k)'
  },
  {
    id: 'propka-rera-escrow-70',
    category: 'PROPERTY_KA',
    termEn: '70% RERA Escrow Account Rule',
    termKn: 'ರೇರಾ 70% ಪ್ರತ್ಯೇಕ ಬ್ಯಾಂಕ್ ಖಾತೆ ನಿಯಮ',
    meaningKn: 'ಖರೀದಿದಾರರಿಂದ ಸಂಗ್ರಹಿಸಿದ ಹಣದಲ್ಲಿ ಕನಿಷ್ಠ 70% ಮೊತ್ತವನ್ನು ಪ್ರತ್ಯೇಕ ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿಟ್ಟು, ಅದೇ ಯೋಜನೆಯ ಭೂಮಿ ಮತ್ತು ಕಟ್ಟಡ ನಿರ್ಮಾಣಕ್ಕೆ ಮಾತ್ರ (ಎಂಜಿನಿಯರ್, ಆರ್ಕಿಟೆಕ್ಟ್, CA ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ) ಬಳಸಬೇಕು.',
    meaningEn: 'Promoters must deposit 70% of buyer collections into a dedicated scheduled-bank account to prevent fund diversion, withdrawable strictly in proportion to certified construction progress.',
    lawRef: 'RERA, 2016 — Sec. 4(2)(l)(D)'
  },
  {
    id: 'propka-rera-10-percent',
    category: 'PROPERTY_KA',
    termEn: '10% Booking Advance Cap (RERA Sec. 13)',
    termKn: 'ಒಪ್ಪಂದ ನೋಂದಣಿಗೆ ಮುನ್ನ 10% ಮುಂಗಡ ಮಿತಿ',
    meaningKn: 'ಮಾರಾಟ ಒಪ್ಪಂದವನ್ನು (Agreement for Sale) ಲಿಖಿತವಾಗಿ ಸಹಿ ಹಾಕಿ ನೋಂದಾಯಿಸುವ ಮುನ್ನ, ಬಿಲ್ಡರ್ ಖರೀದಿದಾರರಿಂದ ಫ್ಲ್ಯಾಟ್ ಒಟ್ಟು ಬೆಲೆಯ 10% ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮುಂಗಡ ಹಣ ಪಡೆಯುವಂತಿಲ್ಲ.',
    meaningEn: 'Bars a promoter from accepting more than 10% of the apartment/plot cost as advance payment without first entering into and registering a written Agreement for Sale.',
    lawRef: 'RERA, 2016 — Sec. 13(1)'
  },
  {
    id: 'propka-rera-defect-5yr',
    category: 'PROPERTY_KA',
    termEn: '5-Year Structural Defect Liability (RERA)',
    termKn: '5 ವರ್ಷದ ಕಟ್ಟಡ ದೋಷ ಸರಿಪಡಿಸುವ ಹೊಣೆ',
    meaningKn: 'ಫ್ಲ್ಯಾಟ್ ಹಸ್ತಾಂತರಿಸಿದ ದಿನದಿಂದ 5 ವರ್ಷಗಳೊಳಗೆ ಕಟ್ಟಡದ ರಚನೆ, ಗುಣಮಟ್ಟ ಅಥವಾ ಸೇವೆಗಳಲ್ಲಿ ದೋಷ ಕಂಡುಬಂದರೆ, ದೂರು ನೀಡಿದ 30 ದಿನಗಳಲ್ಲಿ ಬಿಲ್ಡರ್ ಉಚಿತವಾಗಿ ಸರಿಪಡಿಸಿಕೊಡಬೇಕು.',
    meaningEn: 'Obliges the promoter to rectify any structural defect or defect in workmanship/services brought to notice within 5 years of possession, free of cost within 30 days.',
    lawRef: 'RERA, 2016 — Sec. 14(3)'
  },
  {
    id: 'propka-rera-delay-sec18',
    category: 'PROPERTY_KA',
    termEn: 'Delay Interest & Refund Right (RERA Sec. 18)',
    termKn: 'ವಿಳಂಬಕ್ಕೆ ಬಡ್ಡಿ ಮತ್ತು ಪೂರ್ಣ ಮರುಪಾವತಿ ಹಕ್ಕು',
    meaningKn: 'ಒಪ್ಪಂದದಲ್ಲಿ ತಿಳಿಸಿದ ದಿನಾಂಕದೊಳಗೆ ಬಿಲ್ಡರ್ ಫ್ಲ್ಯಾಟ್ ಹಸ್ತಾಂತರಿಸಲು ವಿಫಲರಾದರೆ, ಖರೀದಿದಾರರು ಯೋಜನೆಯಿಂದ ಹೊರಬಂದು ಬಡ್ಡಿ ಸಹಿತ ಪೂರ್ಣ ಹಣ ಮರಳಿ ಪಡೆಯಬಹುದು ಅಥವಾ ವಿಳಂಬದ ಪ್ರತಿ ತಿಂಗಳಿಗೆ ಬಡ್ಡಿ ಕೇಳಬಹುದು.',
    meaningEn: 'Entitles homebuyers to either withdraw with full refund plus statutory interest/compensation, or stay in the project and claim monthly delay interest until actual possession.',
    lawRef: 'RERA, 2016 — Sec. 18'
  },
  {
    id: 'propka-krera-kreat',
    category: 'PROPERTY_KA',
    termEn: 'Karnataka RERA (K-RERA) & K-REAT',
    termKn: 'ಕರ್ನಾಟಕ ರೇರಾ ಪ್ರಾಧಿಕಾರ ಮತ್ತು ಮೇಲ್ಮನವಿ ನ್ಯಾಯಾಧಿಕರಣ',
    meaningKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಬಿಲ್ಡರ್‌ಗಳ ವಿಳಂಬ, ವಂಚನೆ ಅಥವಾ ಒಪ್ಪಂದ ಉಲ್ಲಂಘನೆ ವಿರುದ್ಧ ಆನ್‌ಲೈನ್ ದೂರು ದಾಖಲಿಸುವ ವೇದಿಕೆ K-RERA; ಅದರ ಆದೇಶದ ವಿರುದ್ಧ 60 ದಿನಗಳಲ್ಲಿ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸುವ ವೇದಿಕೆ K-REAT.',
    meaningEn: 'Karnataka Real Estate Regulatory Authority adjudicates homebuyer complaints under Sec. 31; appeals against K-RERA orders lie before the Appellate Tribunal (K-REAT) within 60 days.',
    lawRef: 'RERA, 2016 — Secs. 31, 43 & 44'
  },
  {
    id: 'propka-security-deposit-rent',
    category: 'PROPERTY_KA',
    termEn: 'Security Deposit & Eviction Notice (Rental)',
    termKn: 'ಬಾಡಿಗೆ ಮುಂಗಡ ಠೇವಣಿ ಮತ್ತು ಖಾಲಿ ನೋಟಿಸ್',
    meaningKn: 'ಮನೆ ಖಾಲಿ ಮಾಡುವಾಗ ಸಹಜ ಬಳಕೆಯ ಸವೆತಕ್ಕೆ (Normal Wear & Tear) ಹಣ ಕಳೆಯದೆ ಠೇವಣಿ ಮರಳಿಸಬೇಕು; ನೋಟಿಸ್ ಅವಧಿ ಮತ್ತು ಪೇಂಟಿಂಗ್ ಕಡಿತವನ್ನು ಲಿಖಿತ ಒಪ್ಪಂದದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ನಮೂದಿಸಿರಬೇಕು.',
    meaningEn: 'Refundable advance paid by a tenant; deductions must match explicit written lease terms excluding normal wear and tear, and eviction requires due legal notice.',
    lawRef: 'TPA, 1882 — Sec. 106; Karnataka Rent Act, 1999'
  },
  {
    id: 'propka-land-acquisition',
    category: 'PROPERTY_KA',
    termEn: 'Land Acquisition & Fair Compensation (LARR)',
    termKn: 'ಭೂಸ್ವಾಧೀನ ಮತ್ತು ನ್ಯಾಯಯುತ ಪರಿಹಾರ ಕಾಯ್ದೆ',
    meaningKn: 'ಸಾರ್ವಜನಿಕ ಉದ್ದೇಶಕ್ಕಾಗಿ ಸರ್ಕಾರ ಭೂಮಿ ಸ್ವಾಧೀನಪಡಿಸಿಕೊಳ್ಳುವಾಗ ಸಾಮಾಜಿಕ ಪರಿಣಾಮ ಅಧ್ಯಯನ, ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯದ ಆಧಾರಿತ ಪರಿಹಾರ (Solatium 100% ಸಹಿತ) ಮತ್ತು ಪುನರ್ವಸತಿ ಒದಗಿಸುವ ಕೇಂದ್ರೀಯ ಕಾಯ್ದೆ.',
    meaningEn: 'Central statute mandating Social Impact Assessment, transparent market-value compensation with 100% solatium, and rehabilitation & resettlement in public land acquisition.',
    lawRef: 'RFCTLARR Act, 2013 — Secs. 11, 26 & 30'
  },
  {
    id: 'propka-mother-deed-chain',
    category: 'PROPERTY_KA',
    termEn: 'Mother Deed & 30-Year Chain of Title',
    termKn: 'ಮೂಲ ದಾಖಲೆ (Mother Deed) ಮತ್ತು 30 ವರ್ಷದ ಹಕ್ಕು ಸರಪಳಿ',
    meaningKn: 'ಆಸ್ತಿಯ ಆರಂಭಿಕ ಮಾಲೀಕತ್ವ ತೋರಿಸುವ ಮೂಲ ದಾಖಲೆ "Mother Deed"; ಖರೀದಿಸುವ ಮುನ್ನ ಕನಿಷ್ಠ 30 ವರ್ಷಗಳ ಎಲ್ಲಾ ಮಧ್ಯಂತರ ಕ್ರಯಪತ್ರಗಳು, EC, ಖಾತಾ ಮತ್ತು ಕುಟುಂಬ ವಂಶವೃಕ್ಷ ಪರಿಶೀಲಿಸುವುದು ಸುರಕ್ಷಿತ.',
    meaningEn: 'The primary root title document tracing ownership origin; prudent legal due diligence verifies an unbroken 30-year chain of title deeds, ECs, revenue records, and family tree.',
    lawRef: 'Property Due Diligence & Limitation Act — Art. 65'
  }
];