export interface OfficialSource {
  name: string;
  slug?: string;
  aliasSlugs?: string[];
  seoTitle?: string;
  seoH1?: string;
  seoDescription?: string;
  category: string;
  description: string;
  authority: string;
  officialUrl: string;
  sourceType: string;
  type: 'CENTRAL' | 'STATE' | 'UT';
  state?: string;
  services?: string[];
  eligibility?: string;
  limits2026?: string;
  officialLinks?: Array<{ label: string; url: string }>;
  loginSteps?: Array<{ step: string; detail: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  keyContacts?: string;
  lastVerified?: string;
}

export const centralOfficialSources: OfficialSource[] = [
  {
    name: 'MCA21 V3 Portal (Ministry of Corporate Affairs)',
    slug: 'mca21-v3-portal',
    aliasSlugs: ['mca21', 'mca-v3', 'mca-gov-in'],
    seoTitle: 'MCA21 V3 Portal Login, Company Registration & LLP Filing Guide (2026)',
    seoH1: 'MCA21 V3 Portal Login, Company Registration & LLP Filing Guide (2026)',
    seoDescription: 'Official MCA21 V3 Portal (mca.gov.in) guide for Business & Registered User login, SPICe+ company incorporation, LLP V3 filings, DIN KYC (DIR-3 KYC), and DSC association.',
    category: 'BUSINESS & INDUSTRY',
    description: 'Official Ministry of Corporate Affairs (MCA) V3 digital filing portal governing Private Limited / OPC company incorporation (SPICe+), LLP compliance, Director KYC (DIR-3), Charge filings, and statutory corporate registry records in India.',
    authority: 'Ministry of Corporate Affairs (MCA), Government of India',
    officialUrl: 'https://www.mca.gov.in/',
    sourceType: 'Statutory Corporate Portal',
    type: 'CENTRAL',
    services: [
      'MCA21 V3 Business & Registered User Login (FO User / Professional Role)',
      'SPICe+ Part A & Part B Integrated Company Incorporation (PAN, TAN, EPFO, ESIC, GSTIN)',
      'LLP V3 Web-Based Filing (FiLLiP, Form 3, Form 8 & Form 11 Annual Return)',
      'DIR-3 KYC & DIR-3 KYC Web Annual Director Verification',
      'DSC Association (emBridge / Signer) & SRN Fee Challan Payment Tracking'
    ],
    loginSteps: [
      { step: 'Step 1: Verify Authentic mca.gov.in URL', detail: 'Open https://www.mca.gov.in/ and select "Sign In / Sign Up" from the top navigation bar (never enter MCA credentials on third-party lookalike domains).' },
      { step: 'Step 2: Choose Registered User vs. Business User (V3)', detail: 'Select "Registered User" for basic name checks/RUN/SPICe+ initiation, or "Business User" (Director, Designated Partner, CA/CS/CMA, Manager) to submit statutory V3 e-Forms.' },
      { step: 'Step 3: Upgrade V2 Login ID to V3 Account', detail: 'Existing V2 users must migrate using PAN + email OTP (one account per PAN across V3) and map their active Digital Signature Certificate (DSC) under Profile -> Associate DSC.' },
      { step: 'Step 4: Complete Web-Form Filing & Pay SRN Challan', detail: 'Submit web-based V3 forms (FiLLiP, Form 8, AOC-4, MGT-7, DIR-3 KYC), affix Class-3 DSC token via emSigner, and save the Service Request Number (SRN) challan receipt.' }
    ],
    faqs: [
      {
        question: 'How do I log in to the MCA21 V3 portal for company or LLP filings?',
        answer: 'Visit https://www.mca.gov.in/ and click "Sign In / Sign Up". Existing V2 users must merge/upgrade to a PAN-based Business User ID using email and mobile OTP, then install the MCA V3 emSigner/DSC utility to sign V3 web forms such as FiLLiP, Form 8, Form 11, or DIR-3 KYC.'
      },
      {
        question: 'What is the difference between Registered User and Business User on MCA21 V3?',
        answer: 'A Registered User on MCA21 V3 can browse public records, check company/LLP master data, and submit basic SPICe+ name reservations. A Business User account (linked to a valid PAN and Class-3 DSC) is mandatory for Directors, Designated Partners, and practicing Professionals (CA/CS/CMA) filing statutory LLP and Company V3 forms.'
      },
      {
        question: 'How much are government fees and timeline for new company registration via SPICe+?',
        answer: 'Under Zero-Fee incorporation rules for authorized capital up to ₹15 Lakh, MCA waives basic SPICe+ form fees (except stamp duty, which varies by state, and PAN/TAN issuance charges). Most error-free SPICe+ filings are approved by the Central Registration Centre (CRC) within 2 to 5 working days.'
      },
      {
        question: 'What is the due date and penalty for missing annual DIR-3 KYC on MCA21 V3?',
        answer: 'Every DIN holder whose DIN was allotted on or before March 31 must file DIR-3 KYC (or DIR-3 KYC Web if no email/mobile changed) by September 30 each financial year. Missing the deadline marks the DIN as "Deactivated due to non-filing of DIR-3 KYC" and attracts a mandatory ₹5,000 late reactivation fee.'
      }
    ],
    lastVerified: '2026-12-10'
  },
  {
    name: 'PFRDA Official Portal (pfrda.org.in)',
    slug: 'pfrda-nps-portal',
    aliasSlugs: ['pfrda-portal', 'nps-pfrda'],
    seoTitle: 'PFRDA Official Portal (pfrda.org.in): NPS, APY & Pension Fund Rules Guide (2026)',
    seoH1: 'PFRDA Official Portal (pfrda.org.in): NPS, APY & Pension Fund Rules Guide (2026)',
    seoDescription: 'Complete 2026 guide to PFRDA (pfrda.org.in): National Pension System (NPS) Tier I & II, Atal Pension Yojana (APY), eNPS PRAN login, 60% lump-sum tax-free exit, and pension fund performance.',
    category: 'FINANCE & INVESTMENT',
    description: 'Statutory regulatory authority established under the PFRDA Act, 2013 to regulate the National Pension System (NPS), Unified Pension Scheme (UPS) norms, and Atal Pension Yojana (APY) across India.',
    authority: 'Pension Fund Regulatory and Development Authority (PFRDA), Ministry of Finance',
    officialUrl: 'https://www.pfrda.org.in/',
    sourceType: 'Statutory Financial Regulator',
    type: 'CENTRAL',
    services: [
      'National Pension System (NPS) Tier-I & Tier-II Regulations & Circulars',
      'Atal Pension Yojana (APY) Guaranteed Pension (₹1,000–₹5,000/month) Oversight',
      'Central Recordkeeping Agencies (Protean / KFintech / CAMS) & PoP Directory',
      'Pension Fund Manager (PFM) Monthly NAV & Benchmark Returns Publication',
      'CGMS Pension Grievance Redressal & NPS Exit / Annuity Norms'
    ],
    loginSteps: [
      { step: 'Step 1: Verify Official PFRDA / eNPS Endpoints', detail: 'Read circulars on https://www.pfrda.org.in/ and open/access your PRAN through the official eNPS CRA portal (enps.nsdl.com, enps.kfintech.com, or camsnps.com).' },
      { step: 'Step 2: Register or Log In Using 12-Digit PRAN', detail: 'New subscribers complete instant DigiLocker/Aadhaar e-KYC to generate a 12-digit PRAN; existing subscribers sign in with PRAN + password/OTP.' },
      { step: 'Step 3: Choose Pension Fund Manager & Active/Auto Choice', detail: 'Select from 10+ PFRDA-regulated PFMs (SBI, HDFC, ICICI Prudential, UTI, Kotak, etc.) and allocate between Equity (Scheme E up to 75%), Corporate Debt (C), and Govt Securities (G).' },
      { step: 'Step 4: Track Contributions & Statement of Transaction (SoT)', detail: 'Contribute online via D-Remit or UPI and download your annual Section 80CCD(1B) / 80CCD(2) tax statement directly from your CRA login.' }
    ],
    faqs: [
      {
        question: 'What is the difference between pfrda.org.in and eNPS CRA portals?',
        answer: 'pfrda.org.in is the statutory regulator website publishing official circulars, Pension Fund Manager returns, exit regulations, and Atal Pension Yojana notifications. Individual subscribers open accounts and manage their 12-digit PRAN contributions online via PFRDA-authorized Central Recordkeeping Agencies (Protean, KFintech, or CAMS eNPS).'
      },
      {
        question: 'What income tax deductions apply to NPS investments in 2026?',
        answer: 'Under the Old Tax Regime, salaried/self-employed investors get up to ₹1.50 Lakh u/s 80CCD(1) (within the ₹1.5L 80C cap) plus an exclusive ₹50,000 deduction u/s 80CCD(1B). Under BOTH Old and New Tax Regimes, employer contributions up to 14% of Basic+DA (for New Regime salaried employees under Finance Act 2024 rules) qualify u/s 80CCD(2).'
      },
      {
        question: 'How does NPS withdrawal work at age 60 under PFRDA exit rules?',
        answer: 'Upon normal exit at age 60, up to 60% of the accumulated NPS corpus can be withdrawn as a 100% tax-free lump sum (or phased via SLW), while at least 40% must be used to purchase a life annuity from a PFRDA-empaneled insurer. If total corpus is ₹5 Lakh or less, 100% lump-sum withdrawal is allowed.'
      },
      {
        question: 'Who is eligible for Atal Pension Yojana (APY) regulated by PFRDA?',
        answer: 'Indian citizens aged 18 to 40 years with a savings bank or post office account who are NOT income tax payers (per the Oct 2022 rule) can join APY for a sovereign-guaranteed monthly pension of ₹1,000 to ₹5,000 starting at age 60.'
      }
    ],
    lastVerified: '2026-12-10'
  },
  {
    name: 'National Single Window System (NSWS)',
    slug: 'national-single-window-system-nsws',
    aliasSlugs: ['nsws', 'nsw-gov-in', 'nsws-gov-in'],
    seoTitle: 'National Single Window System (NSWS — nsws.gov.in): Business Approvals & Login Guide (2026)',
    seoH1: 'National Single Window System (NSWS — nsws.gov.in): Business Approvals & Login Guide (2026)',
    seoDescription: 'Official 2026 guide to National Single Window System (nsws.gov.in): Know Your Approvals (KYA), 32 Central Ministry & State single-window business licenses, investor login & status tracking.',
    category: 'BUSINESS & INDUSTRY',
    description: 'Central Government digital single-window portal developed by DPIIT & Invest India enabling entrepreneurs, startups, and industrial units to identify and apply for Central Ministry and State/UT business approvals from one unified dashboard.',
    authority: 'Department for Promotion of Industry and Internal Trade (DPIIT), Ministry of Commerce & Industry',
    officialUrl: 'https://www.nsws.gov.in/',
    sourceType: 'Single-Window Clearance Portal',
    type: 'CENTRAL',
    services: [
      'Know Your Approvals (KYA) — Free Business License & NOC Identifier',
      'Unified Common Registration & Investor Repository (No Duplicate Document Uploads)',
      '32+ Central Ministries Integrated Approvals (DPIIT, MoEFCC PARIVESH, FSSAI, BIS, Legal Metrology)',
      '29+ State/UT Single Window Portals Integration (MAITRI, Nivesh Mitra, GO-SWIFT, TS-iPASS)',
      'PLI Scheme Application Tracking, Vehicle Scrapping Registration & Entity Locker'
    ],
    loginSteps: [
      { step: 'Step 1: Run Know Your Approvals (KYA) Without Login', detail: 'Open https://www.nsws.gov.in/ and click "Know Your Approvals". Answer sector, state, entity type, and plant capacity questions to generate your customized Central + State license checklist.' },
      { step: 'Step 2: Create Business User Account via PAN / MCA CIN', detail: 'Click "Login / Register" -> "Business User" and authenticate your company/LLP/proprietorship using PAN, MCA CIN/LLPIN, and Aadhaar mobile OTP.' },
      { step: 'Step 3: Populate Common Registration Form & Investor Locker', detail: 'Upload incorporation certificate, GSTIN, Udyam certificate, and promoter KYC once inside the Investor Repository; NSWS auto-fills those fields across connected ministry forms.' },
      { step: 'Step 4: Submit Approvals & Track SLA Timelines', detail: 'Add required Central/State clearances to your dashboard, pay statutory fees online, and track real-time department queries and approval certificates.' }
    ],
    faqs: [
      {
        question: 'What is the official website of the National Single Window System (NSWS)?',
        answer: 'The official Government of India portal for the National Single Window System is https://www.nsws.gov.in/ (sometimes mistakenly searched as nsw.gov.in). It is jointly operated by DPIIT and Invest India.'
      },
      {
        question: 'Is there any fee to register or use Know Your Approvals (KYA) on nsws.gov.in?',
        answer: 'Registering an investor profile on nsws.gov.in and generating a full regulatory checklist via Know Your Approvals (KYA) is 100% free. Only official statutory application fees set by the respective Central Ministry or State Single Window department apply when submitting formal license requests.'
      },
      {
        question: 'Which states and ministries are integrated on the NSWS portal?',
        answer: 'Over 32 Central Ministries/Departments (including Environment/PARIVESH, Commerce/DGFT, DPIIT, Textiles, Food Processing, and Corporate Affairs) and 29+ State/UT single-window systems (including Maharashtra MAITRI, UP Nivesh Mitra, Gujarat IFP, Telangana TG-iPASS, Odisha GO-SWIFT, and Karnataka Udyog Mitra) are integrated with NSWS.'
      },
      {
        question: 'Can MSMEs and startups use NSWS alongside Udyam Registration?',
        answer: 'Yes. NSWS accepts Udyam Registration Numbers, PAN, GSTIN, and DPIIT Startup India profiles in its unified dashboard to help MSMEs obtain factory licenses, Pollution Control Board (CTO/CTE) consents, fire NOCs, and state industrial subsidies.'
      }
    ],
    lastVerified: '2026-12-10'
  },
  {
    name: 'Government of India Portal',
    category: 'CENTRAL GOVERNMENT',
    description: 'National Portal of India provides a single-window access to information and services being provided by the Indian Government for citizens and businesses.',
    authority: 'Government of India / NIC',
    officialUrl: 'https://india.gov.in',
    sourceType: 'Central Government',
    type: 'CENTRAL',
    services: ['Single window citizen services', 'Government directory', 'Acts and rules database', 'Forms and applications download'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'Press Information Bureau (PIB)',
    category: 'CENTRAL GOVERNMENT',
    description: 'Nodal agency of the Government of India to disseminate information to the print and electronic media on government policies, programmes, initiatives and achievements.',
    authority: 'Ministry of Information and Broadcasting',
    officialUrl: 'https://www.pib.gov.in/',
    sourceType: 'Central Government',
    type: 'CENTRAL',
    services: ['Official press releases', 'Fact-checking unit', 'Policy announcements', 'Cabinet decisions bulletin'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'myScheme Portal',
    category: 'SUBSIDIES & BENEFITS',
    description: 'National platform providing discovery of government schemes based on eligibility criteria across central and state government departments.',
    authority: 'Ministry of Electronics and Information Technology (MeitY)',
    officialUrl: 'https://myscheme.gov.in/',
    sourceType: 'Benefits Portal',
    type: 'CENTRAL',
    services: ['Scheme discovery by demographic profile', 'Direct application link forwarding', 'Document eligibility checklist'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'DBT Bharat (Direct Benefit Transfer)',
    slug: 'dbt-bharat-direct-benefit-transfer',
    aliasSlugs: ['dbt-bharat', 'dbtbharat'],
    seoTitle: 'DBT Bharat Portal (dbtbharat.gov.in) 2026: Aadhaar Seeding, Beneficiary Status & Direct Links',
    seoH1: 'DBT Bharat Portal (dbtbharat.gov.in) 2026: Aadhaar Payment Bridge, Eligibility & Scheme Links',
    seoDescription:
      'Official DBT Bharat Portal (dbtbharat.gov.in) 2026 guide: Check Aadhaar NPCI mapper seeding, Direct Benefit Transfer scheme payouts (PM-KISAN, NSP, PAHAL), eligibility & .gov.in status links.',
    category: 'SUBSIDIES & BENEFITS',
    description:
      'Official Government of India Aadhaar-enabled Direct Benefit Transfer portal tracking ₹40+ Lakh Crore cumulative welfare transfers across 300+ Central schemes, bank NPCI seeding status, and state DBT analytics.',
    authority: 'DBT Mission, Cabinet Secretariat, Government of India',
    officialUrl: 'https://dbtbharat.gov.in/',
    sourceType: 'Benefits Portal',
    type: 'CENTRAL',
    eligibility: 'Indian citizens enrolled in notified Central/State DBT schemes (PM-KISAN, MGNREGA, NSP, PAHAL, LPG, State Pensions) with an Aadhaar-seeded active bank account mapped on NPCI.',
    limits2026: '310+ Central Schemes across 50+ Ministries; zero intermediary deductions; Aadhaar Payment Bridge (APB) instant bank credit.',
    officialLinks: [
      { label: 'DBT Bharat Official Portal (dbtbharat.gov.in)', url: 'https://dbtbharat.gov.in/' },
      { label: 'PFMS DBT Payment Tracker (pfms.nic.in)', url: 'https://pfms.nic.in/' },
      { label: 'UIDAI Bank Seeding Check (myaadhaar.uidai.gov.in)', url: 'https://myaadhaar.uidai.gov.in/' },
    ],
    services: [
      'Aadhaar Payment Bridge (APB) & NPCI Mapper Bank Seeding Verification',
      'Scheme-Wise & Ministry-Wise DBT Fund Transfer Dashboards (310+ Central Schemes)',
      'PFMS Know Your Payment & Beneficiary Bank Credit Reconciliation',
      'State & UT DBT Portal Directory & Grievance Redressal'
    ],
    loginSteps: [
      { step: 'Step 1: Verify Authentic dbtbharat.gov.in Domain', detail: 'Open https://dbtbharat.gov.in/ directly to view Central Scheme guidelines, state DBT portals, and official Aadhaar-seeding citizen corner documents.' },
      { step: 'Step 2: Check Aadhaar Bank Mapper Status', detail: 'Visit Citizen Corner -> Documents or https://myaadhaar.uidai.gov.in/ ("Bank Seeding Status") to confirm your primary savings account is Active on the NPCI Aadhaar Mapper.' },
      { step: 'Step 3: Track Actual DBT Installment on PFMS', detail: 'Open https://pfms.nic.in/ ("Track DBT Details" / "Know Your Payment"), enter your bank name and account number/application ID, and verify OTP.' },
      { step: 'Step 4: Resolve Failed / Pending Transfers', detail: 'If NPCI status shows Inactive, submit the Aadhaar Seeding Consent Form at your bank branch or enable DBT consent in net-banking.' }
    ],
    faqs: [
      {
        question: 'How do I check my DBT payment and Aadhaar bank seeding status in 2026?',
        answer: 'Check NPCI Aadhaar seeding via myaadhaar.uidai.gov.in ("Bank Seeding Status") and track scheme-wise DBT credit entries directly on pfms.nic.in ("Track DBT Details") or dbtbharat.gov.in.'
      },
      {
        question: 'Who is eligible to receive Direct Benefit Transfer subsidies through DBT Bharat?',
        answer: 'Any eligible beneficiary approved under notified Central or State DBT schemes (such as PM-KISAN, National Scholarship Portal, Ujjwala, MGNREGA, or state pension schemes) whose active bank account is linked and seeded with Aadhaar on the NPCI mapper.'
      },
      {
        question: 'Why does a DBT subsidy fail even when Aadhaar is linked to a bank account?',
        answer: 'Simple Aadhaar KYC linking is different from NPCI DBT mapper seeding. If multiple accounts exist, DBT always routes to the most recently seeded NPCI account—or fails if Aadhaar seeding is inactive at the branch.'
      },
      {
        question: 'Does dbtbharat.gov.in charge any fee for beneficiary verification?',
        answer: 'No. DBT Bharat, PFMS, and UIDAI Aadhaar seeding verification are 100% free Government of India services. Never share OTPs or pay third-party agents to unlock DBT subsidies.'
      }
    ],
    lastVerified: '2026-12-18'
  },
  {
    name: 'Open Government Data (Data.gov.in)',
    category: 'DATA & STATISTICS',
    description: 'Open Government Data Platform providing open access to datasets generated by various ministries, departments, and government bodies.',
    authority: 'National Informatics Centre (NIC) / MeitY',
    officialUrl: 'https://data.gov.in/',
    sourceType: 'Data Portal',
    type: 'CENTRAL',
    services: ['Public APIs and datasets', 'Economic and census statistics', 'Sectoral performance indicators'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'Invest India',
    category: 'BUSINESS & INDUSTRY',
    description: 'National Investment Promotion and Facilitation Agency of India, dedicated to helping global and domestic investors explore opportunities.',
    authority: 'Department for Promotion of Industry and Internal Trade (DPIIT)',
    officialUrl: 'https://www.investindia.gov.in/',
    sourceType: 'Investment Portal',
    type: 'CENTRAL',
    services: ['Foreign direct investment facilitation', 'Sector investment guides', 'Regulatory clearance support'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'India Investment Grid (IIG)',
    category: 'BUSINESS & INDUSTRY',
    description: 'Interactive global platform showcasing real-time investible opportunities and infrastructure projects across Indian states and sectors.',
    authority: 'Ministry of Commerce and Industry',
    officialUrl: 'https://indiainvestmentgrid.gov.in/',
    sourceType: 'Investment Portal',
    type: 'CENTRAL',
    services: ['Infrastructure project tracking', 'State investment portfolios', 'Private-public partnership opportunities'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'Government e-Marketplace (GeM)',
    slug: 'government-e-marketplace-gem',
    aliasSlugs: ['gem', 'gem-gov-in', 'gem-portal'],
    seoTitle: 'GeM Portal (gem.gov.in) 2026: Registration, Direct Purchase ₹50,000 & L1 ₹10L Limit',
    seoH1: 'Government e-Marketplace (GeM — gem.gov.in) 2026: Eligibility, Procurement Limits & Direct Links',
    seoDescription:
      'Official GeM Portal (gem.gov.in) 2026 guide: Check ₹50,000 Direct Purchase ceiling, ₹10,00,000 L1 limit (GFR Rule 149), MSE/Startup seller eligibility, zero-fee registration & direct .gov.in links.',
    category: 'PROCUREMENT & TENDERS',
    description:
      'National public procurement portal (gem.gov.in) mandatory for Central Ministries, States, and PSUs under GFR Rule 149, enabling transparent Direct Purchase (up to ₹50,000), L1 comparison (up to ₹10,00,000), and e-Bid/Reverse Auctions with 10-day CRAC payouts.',
    authority: 'GeM SPV, Ministry of Commerce and Industry, Government of India',
    officialUrl: 'https://gem.gov.in/',
    sourceType: 'Procurement Portal',
    type: 'CENTRAL',
    eligibility: 'Indian Manufacturers (OEMs), Authorized Resellers, Service Providers, Udyam-registered MSEs (25% mandatory procurement share + EMD exemption), DPIIT Startups, and SHGs/Cooperatives with valid PAN & GSTIN/ITR.',
    limits2026: 'Direct Purchase: up to ₹50,000 (no quotes) | L1 Comparison (3+ OEMs): ₹50,001 to ₹10,00,000 | Mandatory e-Bid / Reverse Auction: above ₹10,00,000 | Caution Money: Zero-EMD MSE benefits & 10-day CRAC payment SLA.',
    officialLinks: [
      { label: 'GeM Official Portal (gem.gov.in)', url: 'https://gem.gov.in/' },
      { label: 'GeM Seller Registration (mkp.gem.gov.in)', url: 'https://mkp.gem.gov.in/registration/signup#!/seller' },
      { label: 'GeM Active Bids & Tenders (bidplus.gem.gov.in)', url: 'https://bidplus.gem.gov.in/' },
    ],
    services: [
      'Free Seller & Service Provider Registration (PAN, Aadhaar, Udyam & GSTIN)',
      'Direct Purchase (Up to ₹50,000) & L1 Comparison (₹50,001–₹10,00,000) Catalogue Sales',
      'GeM BidPlus Two-Packet e-Bidding, BOQ & Reverse Auction (RA) Participation',
      '100% Online Consignee Receipt (CRAC) & 10-Day Payment Guarantee + GeM Sahay',
      'MSE 25% Preference, Make in India Class-I/II Local Content & Startup Turnover Waivers'
    ],
    loginSteps: [
      { step: 'Step 1: Verify gem.gov.in & Choose Seller Sign Up', detail: 'Open https://gem.gov.in/ -> Sign Up -> Seller. Confirm the authentic .gov.in domain before entering PAN or Aadhaar details.' },
      { step: 'Step 2: Complete PAN, Aadhaar & Business KYC', detail: 'Verify business constitution (Proprietorship, Partnership, LLP, Pvt Ltd, PSU) via MCA CIN/PAN and link authorized signatory Aadhaar/mobile OTP.' },
      { step: 'Step 3: Link Udyam, Startup DIPP & Bank Account', detail: 'Add your Udyam Registration Number (for MSE EMD waiver & 25% purchase preference), GSTIN, ITR assessment details, and verified current bank account.' },
      { step: 'Step 4: Publish Catalogue & Bid on bidplus.gem.gov.in', detail: 'Upload OEM/Reseller product or service catalogues with Class-I/II Make in India declaration and track live bids on https://bidplus.gem.gov.in/.' }
    ],
    faqs: [
      {
        question: 'What are the 2026 Direct Purchase and L1 price limits on the GeM portal?',
        answer: 'Under GFR Rule 149, government buyers on gem.gov.in can execute Direct Purchase without quotes up to ₹50,000, use L1 comparison across at least 3 distinct OEMs for orders from ₹50,001 to ₹10,00,000, and must issue an e-Bid or Reverse Auction above ₹10,00,000.'
      },
      {
        question: 'Who is eligible to register as a seller on gem.gov.in in 2026?',
        answer: 'Any Indian Manufacturer (OEM), Authorized Reseller, Service Provider, Udyam-registered MSME, DPIIT-recognized Startup, Women Enterprise, or Cooperative with a valid PAN, Aadhaar-verified signatory, bank account, and GSTIN (where threshold applies) can register for free.'
      },
      {
        question: 'Is there any registration fee or EMD required for MSMEs on GeM?',
        answer: 'Account creation on gem.gov.in is free. Udyam-registered Micro & Small Enterprises (MSEs) and DPIIT Startups receive 100% Earnest Money Deposit (EMD) exemption in GeM bids, while applicable GeM transaction charges apply only above notified order thresholds.'
      },
      {
        question: 'How fast do sellers receive payment after delivery on GeM?',
        answer: 'Under GeM terms, consignees must issue CRAC within 10 calendar days of physical delivery (failing which Auto-CRAC triggers) and release payment within 10 calendar days of CRAC generation, with 1% monthly penal interest on delayed settlements.'
      }
    ],
    lastVerified: '2026-12-18'
  },
  {
    name: 'Central Public Procurement Portal (eProcure)',
    category: 'PROCUREMENT & TENDERS',
    description: 'Unified electronic procurement portal for all central government ministries, departments, and subordinate bodies.',
    authority: 'National Informatics Centre / Ministry of Finance',
    officialUrl: 'https://eprocure.gov.in/eprocure/app',
    sourceType: 'Procurement Portal',
    type: 'CENTRAL',
    services: ['E-tendering system', 'Tender notice archive', 'Corrigendum and bid award publication'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'Indian Railways e-Procurement System (IREPS)',
    category: 'PROCUREMENT & TENDERS',
    description: 'Official portal of Indian Railways for e-Procurement, e-Auction, and e-Sale of railway materials and construction tenders.',
    authority: 'Ministry of Railways / CRIS',
    officialUrl: 'https://ireps.gov.in/',
    sourceType: 'Procurement Portal',
    type: 'CENTRAL',
    services: ['Railway tenders and auctions', 'Contractor registration', 'Material procurement track'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'Reserve Bank of India (RBI)',
    category: 'FINANCE & INVESTMENT',
    description: "India's central bank and monetary authority, regulating the issuance of sovereign securities, Treasury Bills, and banking stability.",
    authority: 'Reserve Bank of India',
    officialUrl: 'https://www.rbi.org.in/',
    sourceType: 'Regulator',
    type: 'CENTRAL',
    services: ['RBI Retail Direct for Sovereign Gold Bonds & G-Secs', 'Monetary policy notifications', 'Bank regulatory framework'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'Securities and Exchange Board of India (SEBI)',
    category: 'FINANCE & INVESTMENT',
    description: 'Regulator of securities and commodity markets in India protecting interests of investors and promoting development of securities market.',
    authority: 'Government of India',
    officialUrl: 'https://www.sebi.gov.in/',
    sourceType: 'Regulator',
    type: 'CENTRAL',
    services: ['Mutual fund registry', 'Municipal bond guidelines', 'SCORES investor grievance redressal'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'Pension Fund Regulatory and Development Authority (PFRDA)',
    category: 'FINANCE & INVESTMENT',
    description: 'Statutory authority established to regulate, promote, and ensure orderly growth of the National Pension System (NPS) and pension schemes.',
    authority: 'Ministry of Finance',
    officialUrl: 'https://www.pfrda.org.in/',
    sourceType: 'Regulator',
    type: 'CENTRAL',
    services: ['National Pension System (NPS) oversight', 'Atal Pension Yojana (APY) administration', 'Pension fund manager guidelines'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'Insurance Regulatory and Development Authority of India (IRDAI)',
    category: 'FINANCE & INVESTMENT',
    description: 'Statutory regulator for life, health, motor, and re-insurance companies in India. Check the new irdai.gov.in website, verify licensed insurers, and file policyholder grievances via Bima Bharosa.',
    authority: 'Ministry of Finance',
    officialUrl: 'https://www.irdai.gov.in/',
    sourceType: 'Regulator',
    type: 'CENTRAL',
    seoTitle: 'IRDAI New Official Website (irdai.gov.in) 2026: Policyholder Grievance, Bima Bharosa & Insurer Check',
    seoDescription: 'Official IRDAI website guide (2026): Access the revamped irdai.gov.in portal, check registered insurance companies, file claim complaints on Bima Bharosa (bimabharosa.irdai.gov.in), and verify agent licenses.',
    limits2026: 'IRDAI operates its revamped official website at irdai.gov.in and mandatory policyholder grievance tracking at Bima Bharosa (bimabharosa.irdai.gov.in) with 15-day insurer resolution SLA and free Insurance Ombudsman escalation up to ₹50 Lakh claims.',
    eligibility: 'All Indian policyholders, nominees, insurers, intermediaries, and prospective buyers of life, health, motor, crop, and general insurance policies regulated in India.',
    officialLinks: [
      { label: 'IRDAI New Official Website (irdai.gov.in)', url: 'https://www.irdai.gov.in/' },
      { label: 'Bima Bharosa Grievance Portal', url: 'https://bimabharosa.irdai.gov.in/' },
      { label: 'Insurance Ombudsman (cioins.co.in)', url: 'https://www.cioins.co.in/' },
    ],
    services: ['Insurance policy guidelines', 'Bima Bharosa grievance redressal', 'Insurer solvency & license verification'],
    faqs: [
      {
        question: 'What is the new official website of IRDAI in 2026?',
        answer: 'The authentic, revamped website of the Insurance Regulatory and Development Authority of India is https://www.irdai.gov.in/. Always verify the .gov.in domain before checking insurer lists or regulatory circulars.',
      },
      {
        question: 'How can policyholders complain against an insurance company on IRDAI Bima Bharosa?',
        answer: 'Register on bimabharosa.irdai.gov.in (or call the toll-free Bima Bharosa helpline 155255 / 1800-4254-732) with your policy number and insurer rejection letter. Unresolved disputes up to ₹50 Lakh can be escalated free to the Insurance Ombudsman.',
      },
      {
        question: 'How can I check if an insurance company or agent is legitimately licensed by IRDAI?',
        answer: 'Open irdai.gov.in and visit the “List of Insurers” or “Intermediaries” directory to confirm active IRDAI registration numbers before paying any life, health, or motor premium.',
      },
    ],
    lastVerified: '2026-12-27'
  },
  {
    name: 'National Savings Institute (NSI)',
    category: 'FINANCE & INVESTMENT',
    description: 'Department entrusted with policy advisory and promotion of Small Savings Schemes (PPF, SSY, SCSS, NSC, KVP) across India.',
    authority: 'Ministry of Finance',
    officialUrl: 'https://www.nsiindia.gov.in/',
    sourceType: 'Ministry',
    type: 'CENTRAL',
    services: ['Quarterly small savings interest rate circulars', 'Post Office savings scheme guidelines', 'Rules for PPF and Sukanya Samriddhi'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'Department for Promotion of Industry and Internal Trade (DPIIT)',
    category: 'BUSINESS & INDUSTRY',
    description: 'Nodal department for Startup India, Industrial Corridor development, intellectual property rights, and foreign direct investment.',
    authority: 'Ministry of Commerce and Industry',
    officialUrl: 'https://dpiit.gov.in/',
    sourceType: 'Ministry',
    type: 'CENTRAL',
    services: ['Startup India recognition & tax exemptions', 'Industrial license issuance', 'Foreign Direct Investment policy'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'Ministry of Statistics and Programme Implementation (MoSPI)',
    category: 'DATA & STATISTICS',
    description: 'Ministry concerned with the coverage and quality aspects of statistics released, including National Accounts and Consumer Price Indices.',
    authority: 'Government of India',
    officialUrl: 'https://www.mospi.gov.in/',
    sourceType: 'Ministry',
    type: 'CENTRAL',
    services: ['Gross Domestic Product (GDP) reports', 'Inflation indices (CPI/IIP)', 'Twenty Point Programme review'],
    lastVerified: '2026-03-01'
  },
  {
    name: 'PAIMANA (Project Appraisal & Infrastructure Monitoring)',
    category: 'INFRASTRUCTURE',
    description: 'Online monitoring and evaluation system for major central sector infrastructure projects costing Rs 150 Crore and above.',
    authority: 'MoSPI / Government of India',
    officialUrl: 'https://paimana-proj.mospi.gov.in/',
    sourceType: 'Infrastructure Authority',
    type: 'CENTRAL',
    services: ['Mega project cost overrun monitoring', 'Flash reports on infrastructure', 'Milestone completion tracker'],
    lastVerified: '2026-03-01'
  }
];

export const stateOfficialSources: OfficialSource[] = [
  { name: 'Andhra Pradesh Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Andhra Pradesh public services, schemes, and administration.', authority: 'Government of Andhra Pradesh', officialUrl: 'https://www.ap.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Andhra Pradesh', services: ['Meebhoomi land records', 'YSR welfare scheme registry', 'e-Pragati digital citizen services', 'AP eProcurement'], lastVerified: '2026-03-01' },
  { name: 'Arunachal Pradesh Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Arunachal Pradesh departments, notifications, and citizen welfare.', authority: 'Government of Arunachal Pradesh', officialUrl: 'https://www.arunachal.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Arunachal Pradesh', services: ['e-Service single window', 'Inner Line Permit (ILP) services', 'Departmental tenders', 'State development grants'], lastVerified: '2026-03-01' },
  { name: 'Assam Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Assam administration, public schemes, and investment initiatives.', authority: 'Government of Assam', officialUrl: 'https://assam.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Assam', services: ['Sewa Setu citizen portal', 'Dharitree revenue services', 'Orunodoi scheme benefits', 'Advantage Assam investment desk'], lastVerified: '2026-03-01' },
  { name: 'Bihar Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Bihar citizen utilities, agricultural subsidies, and public governance.', authority: 'Government of Bihar', officialUrl: 'https://state.bihar.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Bihar', services: ['RTPS Bihar service portal', 'Bhumi Jankari land registry', 'Udyami Yojana startup grants', 'Kisan DBT agriculture portal'], lastVerified: '2026-03-01' },
  { name: 'Chhattisgarh Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Chhattisgarh social welfare, mineral development, and citizen services.', authority: 'Government of Chhattisgarh', officialUrl: 'https://cgstate.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Chhattisgarh', services: ['e-District CG', 'Bhuiyan land records', 'Rajiv Gandhi Kisan Nyay Yojana', 'CG e-Procurement'], lastVerified: '2026-03-01' },
  { name: 'Goa Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Goa citizen welfare, tourism enterprise approvals, and e-governance.', authority: 'Government of Goa', officialUrl: 'https://goa.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Goa', services: ['Goa Online services', 'Single Window clearance for industry', 'Deen Dayal Swasthya Seva Yojana', 'Revenue portal'], lastVerified: '2026-03-01' },
  { name: 'Gujarat Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Gujarat industrial corridors, public welfare, and digital services.', authority: 'Government of Gujarat', officialUrl: 'https://gujarat.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Gujarat', services: ['Digital Gujarat citizen portal', 'AnyRoR land records', 'i-Khedut agriculture portal', 'Investor Facilitation Portal (IFP)'], lastVerified: '2026-03-01' },
  { name: 'Haryana Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Haryana Parivar Pehchan Patra, agriculture subsidies, and citizen delivery.', authority: 'Government of Haryana', officialUrl: 'https://haryana.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Haryana', services: ['Saral Haryana public services', 'Parivar Pehchan Patra (PPP)', 'Jamabandi land records', 'Meri Fasal Mera Byora'], lastVerified: '2026-03-01' },
  { name: 'Himachal Pradesh Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Himachal Pradesh administration, horticulture incentives, and e-governance.', authority: 'Government of Himachal Pradesh', officialUrl: 'https://himachal.nic.in/', sourceType: 'State Government', type: 'STATE', state: 'Himachal Pradesh', services: ['e-District HP', 'Himbhoomi land registry', 'Mukhya Mantri Swavalamban Yojana', 'HP Tenders portal'], lastVerified: '2026-03-01' },
  { name: 'Jharkhand Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Jharkhand tribal welfare, mining concessions, and citizen services.', authority: 'Government of Jharkhand', officialUrl: 'https://www.jharkhand.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Jharkhand', services: ['Jharsewa portal', 'Jharbhoomi land records', 'Mukhyamantri Protsahan Yojana', 'Jharkhand Single Window Clearance'], lastVerified: '2026-03-01' },
  { name: 'Karnataka Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Karnataka technology ecosystem, industrial schemes, and citizen services.', authority: 'Government of Karnataka', officialUrl: 'https://www.karnataka.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Karnataka', services: ['Seva Sindhu citizen delivery', 'Bhoomi RTC land records', 'Karnataka Udyog Mitra', 'KTPP e-Procurement'], lastVerified: '2026-03-01' },
  { name: 'Kerala Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Kerala social security, startup ecosystem, and e-District services.', authority: 'Government of Kerala', officialUrl: 'https://kerala.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Kerala', services: ['e-District Kerala', 'ReLIS revenue records', 'KSIDC single window investment', 'Kerala Startup Mission (KSUM)'], lastVerified: '2026-03-01' },
  { name: 'Madhya Pradesh Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Madhya Pradesh agriculture subsidies, industrial policy, and public welfare.', authority: 'Government of Madhya Pradesh', officialUrl: 'https://mp.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Madhya Pradesh', services: ['MP e-District', 'MP Bhulekh land registry', 'Ladli Behna Yojana', 'MP Tenders portal'], lastVerified: '2026-03-01' },
  { name: 'Maharashtra Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Maharashtra industrial investments, urban infrastructure, and citizen rights.', authority: 'Government of Maharashtra', officialUrl: 'https://maharashtra.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Maharashtra', services: ['Aaple Sarkar citizen portal', 'Mahabhulekh 7/12 land records', 'MAITRI single window investment desk', 'MahaDBT scholarship portal'], lastVerified: '2026-03-01' },
  { name: 'Manipur Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Manipur administration, welfare schemes, and public notifications.', authority: 'Government of Manipur', officialUrl: 'https://manipur.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Manipur', services: ['e-District Manipur', 'Louchapathap land records', 'StartUp Manipur incentive fund', 'Departmental procurement'], lastVerified: '2026-03-01' },
  { name: 'Meghalaya Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Meghalaya governance, tourism incentives, tribal welfare, and public services.', authority: 'Government of Meghalaya', officialUrl: 'https://meghalaya.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Meghalaya', services: ['Meghalaya e-District', 'PRIME Meghalaya Entrepreneurship', 'MIDC industrial clearance', 'State procurement portal'], lastVerified: '2026-03-01' },
  { name: 'Mizoram Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Mizoram citizen welfare, agriculture programs, and public services.', authority: 'Government of Mizoram', officialUrl: 'https://mizoram.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Mizoram', services: ['e-District Mizoram', 'Land revenue portal', 'Socio-Economic Development Policy (SEDP)', 'Mizoram State Portal'], lastVerified: '2026-03-01' },
  { name: 'Nagaland Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Nagaland state policies, village development boards, and citizen services.', authority: 'Government of Nagaland', officialUrl: 'https://nagaland.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Nagaland', services: ['Nagaland Single Window Portal', 'e-District Nagaland', 'Department of Information & Public Relations', 'State procurement'], lastVerified: '2026-03-01' },
  { name: 'Odisha Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Odisha industrial facilitation, disaster management, and public welfare.', authority: 'Government of Odisha', officialUrl: 'https://odisha.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Odisha', services: ['Odisha One unified citizen portal', 'Bhulekh Odisha land records', 'GO-SWIFT single window investor portal', 'KALIA farmer benefits'], lastVerified: '2026-03-01' },
  { name: 'Punjab Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Punjab citizen services, farm subsidies, and industrial promotion.', authority: 'Government of Punjab', officialUrl: 'https://punjab.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Punjab', services: ['Sewa Kendra public services', 'PLRS Jamabandi land records', 'Invest Punjab single window desk', 'Punjab e-Procurement'], lastVerified: '2026-03-01' },
  { name: 'Rajasthan Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Rajasthan Jan Soochna, renewable energy incentives, and citizen services.', authority: 'Government of Rajasthan', officialUrl: 'https://rajasthan.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Rajasthan', services: ['Jan Soochna public disclosure portal', 'Apna Khata land records', 'RajNivesh single window', 'Jan Aadhaar welfare portal'], lastVerified: '2026-03-01' },
  { name: 'Sikkim Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Sikkim organic farming incentives, tourism licensing, and citizen services.', authority: 'Government of Sikkim', officialUrl: 'https://sikkim.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Sikkim', services: ['e-District Sikkim', 'Land Revenue & Disaster Management portal', 'Skilled Youth Startup Scheme', 'Sikkim Tenders'], lastVerified: '2026-03-01' },
  { name: 'Tamil Nadu Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Tamil Nadu manufacturing corridors, welfare schemes, and digital governance.', authority: 'Government of Tamil Nadu', officialUrl: 'https://www.tn.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Tamil Nadu', services: ['e-Sevai citizen portal', 'Patta Chitta land records', 'Guidance Tamil Nadu single window desk', 'TNeGA digital services'], lastVerified: '2026-03-01' },
  { name: 'Telangana Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Telangana innovation ecosystem, agriculture welfare, and digital infrastructure.', authority: 'Government of Telangana', officialUrl: 'https://www.telangana.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Telangana', services: ['MeeSeva citizen delivery', 'Dharani integrated land records', 'TS-iPASS industrial approvals', 'Rythu Bandhu portal'], lastVerified: '2026-03-01' },
  { name: 'Tripura Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Tripura rubber & bamboo industry incentives, agriculture, and public welfare.', authority: 'Government of Tripura', officialUrl: 'https://tripura.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Tripura', services: ['e-District Tripura', 'Jami land records portal', 'Tripura e-Procurement', 'Mukhyamantri Yuba Yogayog Yojana'], lastVerified: '2026-03-01' },
  { name: 'Uttar Pradesh Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Uttar Pradesh MSME clusters, expressways, citizen services, and agriculture.', authority: 'Government of Uttar Pradesh', officialUrl: 'https://up.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Uttar Pradesh', services: ['e-District UP', 'Bhulekh UP land records', 'Nivesh Mitra single window investor desk', 'Jansunwai public grievance system'], lastVerified: '2026-03-01' },
  { name: 'Uttarakhand Portal', category: 'STATE GOVERNMENTS', description: 'Official State Government portal for Uttarakhand tourism development, industrial incentives, and citizen services.', authority: 'Government of Uttarakhand', officialUrl: 'https://uk.gov.in/', sourceType: 'State Government', type: 'STATE', state: 'Uttarakhand', services: ['Apuni Sarkar citizen portal', 'Bhulekh Uttarakhand land registry', 'Single Window Investor Portal', 'Uttarakhand Tenders'], lastVerified: '2026-03-01' },
  {
    name: 'West Bengal Portal',
    slug: 'west-bengal-portal',
    aliasSlugs: ['wb-gov-in', 'banglar-bhumi', 'west-bengal'],
    seoTitle: 'West Bengal Official Portal (wb.gov.in) 2026: Schemes, Limits, Eligibility & Direct Links',
    seoH1: 'West Bengal Official Portal (wb.gov.in) 2026: Citizen Schemes, Eligibility & Direct Links',
    seoDescription:
      'Official West Bengal Portal (wb.gov.in) 2026 guide: Lakshmir Bhandar (₹1,000–₹1,200/mo), Swasthya Sathi (₹5L), Student Credit Card (₹10L), Banglashree MSME subsidy, eligibility & direct .gov.in links.',
    category: 'STATE GOVERNMENTS',
    description:
      'Official Government of West Bengal portal (wb.gov.in) connecting residents, students, farmers, and MSMEs to Duare Sarkar welfare schemes, Banglarbhumi land records, Shilpa Sathi single-window industrial clearances, and online state certificates.',
    authority: 'Government of West Bengal (Department of Information & Cultural Affairs / NIC)',
    officialUrl: 'https://wb.gov.in/',
    sourceType: 'State Government',
    type: 'STATE',
    state: 'West Bengal',
    eligibility: 'Permanent residents of West Bengal (for Lakshmir Bhandar age 25–60 women, Swasthya Sathi families, Student Credit Card up to age 40, Krishak Bandhu farmers) and MSME/industrial units registered in West Bengal.',
    limits2026: 'Lakshmir Bhandar: ₹1,000/mo (Gen) & ₹1,200/mo (SC/ST) | Swasthya Sathi Health Cover: ₹5 Lakh/yr | Student Credit Card: Up to ₹10 Lakh at 4% simple interest | Rupashree: ₹25,000 one-time marriage grant | Banglashree MSME Capital Subsidy: 15%–25% (Zone-wise).',
    officialLinks: [
      { label: 'West Bengal State Portal (wb.gov.in)', url: 'https://wb.gov.in/' },
      { label: 'Banglarbhumi Land Records (banglarbhumi.gov.in)', url: 'https://banglarbhumi.gov.in/' },
      { label: 'Shilpa Sathi Single Window (silpasathi.wb.gov.in)', url: 'https://silpasathi.wb.gov.in/' },
      { label: 'Lakshmir Bhandar Status (socialsecurity.wb.gov.in)', url: 'https://socialsecurity.wb.gov.in/' },
    ],
    services: [
      'Lakshmir Bhandar (₹1,000–₹1,200/month Women Basic Income) & Duare Sarkar Camps',
      'Banglarbhumi (Khatian & Plot Mutation, Record of Rights & Land Tax)',
      'Shilpa Sathi Single Window Portal (Trade License, Factory NOC & Banglashree Subsidies)',
      'Swasthya Sathi (₹5 Lakh Cashless Health Cover) & WB Student Credit Card (₹10 Lakh)',
      'e-District West Bengal (Caste, Income, Domicile & Birth Certificates)'
    ],
    loginSteps: [
      { step: 'Step 1: Verify Authentic wb.gov.in or Sub-Portal Domain', detail: 'Start from https://wb.gov.in/ and navigate to verified sub-portals ending strictly in .wb.gov.in or .gov.in (such as banglarbhumi.gov.in or silpasathi.wb.gov.in).' },
      { step: 'Step 2: Select Citizen, Student, or Investor Service', detail: 'Choose e-District for certificates, socialsecurity.wb.gov.in for Lakshmir Bhandar tracking, or silpasathi.wb.gov.in for MSME/industry approvals.' },
      { step: 'Step 3: Authenticate via Mobile OTP / Aadhaar / Swasthya Sathi ID', detail: 'Sign in using your registered mobile number OTP, Aadhaar-linked beneficiary ID, or Shilpa Sathi PAN/Udyam credentials.' },
      { step: 'Step 4: Track Application Status & Download Certificates', detail: 'Enter your Application/Acknowledgement ID on the respective .wb.gov.in portal to download digitally signed records or track DBT status.' }
    ],
    faqs: [
      {
        question: 'What is the official Government of West Bengal website and its major citizen portals?',
        answer: 'The official state gateway is https://wb.gov.in/. Key department portals include banglarbhumi.gov.in (land records), silpasathi.wb.gov.in (single-window business licenses), socialsecurity.wb.gov.in (Lakshmir Bhandar), and edistrict.wb.gov.in (certificates).'
      },
      {
        question: 'What are the 2026 benefit limits and eligibility for Lakshmir Bhandar and Student Credit Card?',
        answer: 'Under Lakshmir Bhandar, eligible women aged 25–60 enrolled under Swasthya Sathi receive ₹1,200/month (SC/ST) or ₹1,000/month (General). Under the WB Student Credit Card, resident students up to age 40 can borrow up to ₹10 Lakh at 4% simple interest.'
      },
      {
        question: 'How do MSMEs apply for Banglashree incentives and trade licenses in West Bengal?',
        answer: 'Industrial and MSME units apply online via https://silpasathi.wb.gov.in/ (Shilpa Sathi Single Window), which issues common trade/pollution approvals and processes Banglashree MSME capital, interest, and SGST incentives.'
      },
      {
        question: 'How can I verify Banglarbhumi Khatian/Plot details or Duare Sarkar application status?',
        answer: 'Visit https://banglarbhumi.gov.in/ ("Citizen Services" -> "Know Your Property") using District, Block, Mouza, and Khatian/Plot number, or verify welfare scheme status via Swasthya Sathi / Aadhaar ID on the official .wb.gov.in portal.'
      }
    ],
    lastVerified: '2026-12-18'
  },
  { name: 'Andaman & Nicobar Islands Portal', category: 'STATE GOVERNMENTS', description: 'Official UT Government portal for Andaman & Nicobar Islands administration, tourism, and citizen delivery.', authority: 'Government of Andaman & Nicobar Islands', officialUrl: 'https://www.andaman.gov.in/', sourceType: 'State Government', type: 'UT', state: 'Andaman & Nicobar Islands', services: ['e-District Andaman', 'Revenue land services', 'Island tourism permissions', 'UT public procurement'], lastVerified: '2026-03-01' },
  { name: 'Chandigarh Portal', category: 'STATE GOVERNMENTS', description: 'Official UT Government portal for Chandigarh urban development, smart city initiatives, and citizen utilities.', authority: 'Government of Chandigarh', officialUrl: 'https://chd.gov.in/', sourceType: 'State Government', type: 'UT', state: 'Chandigarh', services: ['e-JanSampark citizen centers', 'Estate Office land records', 'Chandigarh Smart City services', 'Online billing and licensing'], lastVerified: '2026-03-01' },
  { name: 'Dadra & Nagar Haveli and Daman & Diu Portal', category: 'STATE GOVERNMENTS', description: 'Official UT Government portal for Dadra & Nagar Haveli and Daman & Diu industrial promotion and governance.', authority: 'Government of Dadra & Nagar Haveli and Daman & Diu', officialUrl: 'https://www.daman.nic.in/', sourceType: 'State Government', type: 'UT', state: 'Dadra & Nagar Haveli and Daman & Diu', services: ['Single Window clearance portal', 'e-District DNH & DD', 'Revenue land registry', 'Tourism and trade licensing'], lastVerified: '2026-03-01' },
  { name: 'Delhi Portal', category: 'STATE GOVERNMENTS', description: 'Official Government of NCT of Delhi portal for public utilities, transport, revenue, and citizen welfare schemes.', authority: 'Government of Delhi (GNCTD)', officialUrl: 'https://delhi.gov.in/', sourceType: 'State Government', type: 'UT', state: 'Delhi', services: ['e-District Delhi (Certificates & Revenue)', 'Delhi Doorstep Delivery of Public Services', 'DTC and transport licensing', 'Delhi Jal Board utilities'], lastVerified: '2026-03-01' },
  { name: 'Jammu & Kashmir Portal', category: 'STATE GOVERNMENTS', description: 'Official UT Government portal for Jammu & Kashmir administrative services, industrial policy, and social welfare.', authority: 'Government of Jammu & Kashmir', officialUrl: 'https://jk.gov.in/', sourceType: 'State Government', type: 'UT', state: 'Jammu & Kashmir', services: ['e-Unnat single unified citizen portal', 'Aapki Zameen Aapki Nigrani land records', 'Single Window Industrial Portal', 'JK Tenders'], lastVerified: '2026-03-01' },
  { name: 'Ladakh Portal', category: 'STATE GOVERNMENTS', description: 'Official UT Government portal for Ladakh solar energy incentives, winter tourism, and citizen welfare programs.', authority: 'Government of Ladakh', officialUrl: 'https://ladakh.nic.in/', sourceType: 'State Government', type: 'UT', state: 'Ladakh', services: ['e-District Ladakh', 'LAHDCS administrative portal', 'Renewable energy incentive desk', 'State procurement'], lastVerified: '2026-03-01' },
  { name: 'Lakshadweep Portal', category: 'STATE GOVERNMENTS', description: 'Official UT Government portal for Lakshadweep eco-tourism, fisheries incentives, and citizen services.', authority: 'Government of Lakshadweep', officialUrl: 'https://lakshadweep.gov.in/', sourceType: 'State Government', type: 'UT', state: 'Lakshadweep', services: ['e-Permit application system', 'Fisheries welfare scheme portal', 'e-District Lakshadweep', 'Public utilities desk'], lastVerified: '2026-03-01' },
  { name: 'Puducherry Portal', category: 'STATE GOVERNMENTS', description: 'Official UT Government portal for Puducherry administration, healthcare schemes, and citizen services.', authority: 'Government of Puducherry', officialUrl: 'https://py.gov.in/', sourceType: 'State Government', type: 'UT', state: 'Puducherry', services: ['e-District Puducherry', 'Nilamagal land registry', 'Puducherry Single Window Clearance', 'Welfare scholarship portal'], lastVerified: '2026-03-01' },
];

export const getAllOfficialSources = (): OfficialSource[] => {
  return [...centralOfficialSources, ...stateOfficialSources];
};

export const addStateOfficialSources = (centralSources: OfficialSource[] = []): OfficialSource[] => {
  if (!centralSources || centralSources.length === 0) {
    return getAllOfficialSources();
  }
  return [...centralSources, ...stateOfficialSources];
};

export const getOfficialSourceSlug = (source: { name: string; slug?: string }): string => {
  if (source.slug) return source.slug;
  return source.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
};

export const getOfficialSourceBySlug = (slug: string): OfficialSource | undefined => {
  const all = getAllOfficialSources();
  const normalizedSlug = slug.toLowerCase().trim();
  return (
    all.find((s) => getOfficialSourceSlug(s) === normalizedSlug) ||
    all.find((s) => Array.isArray(s.aliasSlugs) && s.aliasSlugs.includes(normalizedSlug))
  );
};
