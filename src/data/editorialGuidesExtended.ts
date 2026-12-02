import type { EditorialGuide } from './editorialGuidesData';

/**
 * Extended Original Editorial Handbooks (Guides 11–18)
 *
 * Research-backed, plain-English long-form civic and sovereign finance handbooks
 * compiled from primary Government of India, RBI, PFRDA, NHA, Ministry of MSME,
 * MNRE, and Income Tax Act notifications with worked Rupee calculations.
 */
export const extendedEditorialGuides: EditorialGuide[] = [
  {
    id: 'guide-nps-ups-epf-2026',
    slug: 'nps-tier-1-tier-2-vs-unified-pension-scheme-ups-vs-epf-guide',
    title: 'NPS Tier-I & Tier-II vs Unified Pension Scheme (UPS) vs EPF (2026): Complete Tax, Annuity & Corpus Guide',
    shortTitle: 'NPS vs Unified Pension Scheme (UPS) vs EPF',
    category: 'Small Savings',
    summary: 'A practical side-by-side analysis of India’s three major retirement systems — National Pension System (NPS), the Central Government Unified Pension Scheme (UPS), and Employees’ Provident Fund (EPF) — including New Tax Regime Section 80CCD(2) 14% employer deduction, 60% lump-sum tax rules, and worked ₹10,000/month projections.',
    metaDescription: 'Compare NPS Tier-I/II, Unified Pension Scheme (UPS), and EPF in 2026: Section 80CCD(2) 14% tax deduction under New Tax Regime, assured 50% pension rules, annuity math, and withdrawal caps.',
    keywords: ['nps vs ups vs epf 2026', 'unified pension scheme rules india', 'section 80ccd 2 14 percent new tax regime', 'nps tier 1 vs tier 2 tax rules', 'epf vs nps retirement calculator'],
    readTimeMinutes: 10,
    publishedDate: '2026-11-28',
    lastUpdated: '2026-12-03',
    authorName: 'SarkarSaathi Sovereign Finance Desk',
    authorRole: 'Retirement & Statutory Taxation Research',
    reviewerName: 'Editorial Verification Committee',
    primarySources: [
      { label: 'PFRDA National Pension System & UPS Official Portal (pfrda.org.in)', url: 'https://www.pfrda.org.in/' },
      { label: 'EPFO Unified Member Portal (epfindia.gov.in)', url: 'https://www.epfindia.gov.in/' },
      { label: 'Department of Financial Services — Ministry of Finance', url: 'https://financialservices.gov.in/' }
    ],
    relatedLinks: [
      { label: 'National Pension System (NPS) Profile', path: '/investments', slug: 'national-pension-system' },
      { label: 'Unified Pension Scheme (UPS) Overview', path: '/investments', slug: 'unified-pension-scheme' },
      { label: 'Employees’ Provident Fund (EPF) Rules', path: '/investments', slug: 'employees-provident-fund' },
      { label: 'Compare Savings & Pension Schemes', path: '/comparisons' }
    ],
    sections: [
      {
        heading: 'How India’s Three Statutory Retirement Frameworks Differ in 2026',
        paragraphs: [
          'Salaried employees, self-employed professionals, and Central Government personnel frequently struggle to allocate retirement savings between the Employees’ Provident Fund (EPF), the market-linked National Pension System (NPS), and the Unified Pension Scheme (UPS) notified for Central Government employees. While all three are statutorily regulated by Government of India agencies (EPFO and PFRDA), they operate on fundamentally different risk, liquidity, and taxation architectures.',
          'EPF delivers a fixed, tax-advantaged debt return declared annually by the Central Board of Trustees (subject to the ₹2.5 Lakh annual employee-contribution interest tax threshold). NPS Tier-I invests across equities (up to 75% under Active Choice), corporate bonds, and Government Securities with ultra-low fund management charges, trading fixed certainty for higher long-term compounding. UPS introduces an assured pension floor of 50% of average basic pay drawn over the last 12 months prior to superannuation for Central Government employees completing 25 years of qualifying service.'
        ],
        table: {
          headers: ['Parameter', 'EPF (EPFO)', 'NPS Tier-I (All Citizen / Corporate)', 'Unified Pension Scheme (UPS)'],
          rows: [
            ['Eligible Subscribers', 'Salaried employees in EPFO-covered establishments', 'Any Indian citizen (18–70 yrs) & corporate employees', 'Central Government employees opting from NPS pool'],
            ['Contribution Structure', '12% Basic + DA (Employee) + 12% (Employer split EPF/EPS)', 'Voluntary + Corporate Employer up to 14% of Basic + DA', '10% Basic + DA (Employee) + 18.5% Government pool'],
            ['Return Nature', 'Notified annual fixed rate (8.25% benchmark)', 'Market-linked (Equity E, Corporate C, G-Sec G)', 'Assured 50% pension formula + Dearness Relief (DR)'],
            ['New Tax Regime Benefit', 'Employer 12% exempt up to ₹7.5L combined cap', 'Employer u/s 80CCD(2) up to 14% of Basic + DA exempt', 'Government contribution exempt under statutory rules'],
            ['Maturity Liquidity', '100% lump-sum withdrawal at retirement (age 58)', '60% tax-free lump sum; min. 40% into annuity (taxable)', 'Monthly assured pension + superannuation lump sum']
          ]
        }
      },
      {
        heading: 'Section 80CCD(2) Under the New Tax Regime: The 14% Employer Advantage',
        paragraphs: [
          'Most salaried taxpayers adopting the New Tax Regime (Section 115BAC) lose traditional Section 80C deductions (PPF, ELSS, LIC) and the ₹50,000 voluntary NPS Tier-I deduction under Section 80CCD(1B). However, Corporate NPS under Section 80CCD(2) remains one of the very few major deductions fully permitted under the New Tax Regime.',
          'Following the Union Budget enhancement, private-sector employees under the New Tax Regime can ask their employer to route up to 14% of Basic Salary + Dearness Allowance into their Corporate NPS PRAN (increased from the earlier 10% limit; Old Tax Regime private-sector cap remains 10%). Note that aggregate employer contributions to EPF, NPS, and Superannuation exceeding ₹7,50,000 in a financial year become taxable as a perquisite under Section 17(2)(vii).'
        ],
        callout: {
          title: 'Worked Tax Savings Example (New Tax Regime, 30% Slab)',
          body: 'An employee earning ₹12,00,000 annual Basic Salary routes 14% (₹1,68,000/year) via Corporate NPS u/s 80CCD(2). At the 31.2% marginal tax + cess rate, this reduces direct annual income tax outgo by ₹52,416 every single year — even under the New Tax Regime — while keeping total employer EPF (₹1,44,000) + NPS (₹1,68,000) = ₹3,12,000 well under the ₹7.5 Lakh Section 17(2)(vii) perquisite cap.',
          tone: 'success'
        }
      },
      {
        heading: 'NPS Tier-I vs NPS Tier-II: Why Tier-II Is Not a Tax-Saving Replacement',
        paragraphs: [
          'Many subscribers open an NPS Tier-II account expecting the same tax exemptions as Tier-I without lock-in. In reality, Tier-II is a voluntary, zero-lock-in open-ended investment account linked to your PRAN that operates more like a low-cost mutual fund.',
          'For non-government citizens, contributions to NPS Tier-II carry zero deduction under Section 80C or 80CCD, and redemptions are taxed on capital gains/slab depending on equity/debt holding structure. Only Central Government employees who opt for the special 3-year locked-in Tier-II Tax Saver Scheme qualify for Section 80C benefit under the Old Tax Regime.'
        ],
        bullets: [
          'Tier-I Lock-In & Partial Withdrawal: Locked until age 60 (or 5 years if joined after 60), with up to 3 tax-free partial withdrawals of 25% of your own contributions permitted for higher education, marriage of children, residential house purchase, or specified critical illness.',
          'Systematic Lump Sum Withdrawal (SLW): Instead of taking the entire 60% tax-free corpus on day one at age 60, PFRDA permits phased SLW payouts monthly, quarterly, half-yearly, or annually up to age 75 while the remaining balance continues compounding.',
          'Small Corpus Exemption: If total accumulated NPS Tier-I corpus at normal exit (age 60) is ₹5,00,000 or less, 100% can be withdrawn tax-free without mandatory annuity purchase.'
        ]
      },
      {
        heading: 'Worked 25-Year Corpus Projection: ₹15,000/Month in EPF vs NPS',
        paragraphs: [
          'Assuming a 35-year-old professional allocates ₹15,000/month (₹1.80 Lakh/year) for 25 years until age 60 (total principal contributed = ₹45,00,000):'
        ],
        bullets: [
          'EPF at 8.25% p.a. compounded annually: Projected maturity corpus ≈ ₹1.43 Crore (100% tax-free lump sum if annual employee contribution stays under ₹2.5 Lakh).',
          'NPS Tier-I (50% Equity / 30% Corporate / 20% G-Sec, illustrative 10.5% CAGR): Projected corpus ≈ ₹2.06 Crore. Of this, 60% (₹1.236 Crore) is withdrawn 100% tax-free, while 40% (₹82.4 Lakh) buys a lifelong annuity generating roughly ₹43,000–₹48,000/month taxable pension.',
          'Balanced Strategy for Salaried Households: Maintain mandatory EPF as the sovereign fixed-income anchor, add Corporate NPS u/s 80CCD(2) for New-Regime tax efficiency and equity compounding, and keep PPF/SCSS for flexible zero-annuity milestones.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can a private-sector employee join the Unified Pension Scheme (UPS)?',
        answer: 'No. UPS applies exclusively to eligible Central Government employees covered under NPS (and state governments that formally adopt it). Private-sector and self-employed citizens participate via NPS All-Citizen or Corporate NPS.'
      },
      {
        question: 'Is the 40% NPS annuity pension tax-free?',
        answer: 'No. The purchase price used to buy the annuity from a PFRDA-empanelled life insurer is exempt at age 60, but the monthly/annual pension payouts you receive afterward are taxed according to your applicable income tax slab.'
      },
      {
        question: 'What happens to EPF interest if my employee contribution exceeds ₹2.5 Lakh in a year?',
        answer: 'Under Finance Act 2021 rules, interest earned on employee EPF + VPF contributions above ₹2,50,000 in a financial year (₹5,00,000 if there is no employer contribution) is tracked in a separate taxable sub-account and taxed at your slab rate.'
      }
    ]
  },
  {
    id: 'guide-ayushman-pmjay-vaya-vandana',
    slug: 'ayushman-bharat-pm-jay-vaya-vandana-senior-citizen-card-guide',
    title: 'Ayushman Bharat PM-JAY & Vaya Vandana Card (70+ Senior Citizens): ₹5 Lakh Health Cover, Eligibility & Claim Guide',
    shortTitle: 'Ayushman Bharat PM-JAY & 70+ Vaya Vandana Guide',
    category: 'Subsidies & Welfare',
    summary: 'Step-by-step guide to checking PM-JAY family eligibility, enrolling any Indian senior citizen aged 70+ regardless of income for the Ayushman Vaya Vandana Card, understanding CGHS/private-insurance coexistence rules, and filing cashless hospital claims.',
    metaDescription: 'Complete 2026 guide to Ayushman Bharat PM-JAY and Ayushman Vaya Vandana Card for 70+ senior citizens: ₹5 Lakh free cashless cover, beneficiary.nha.gov.in registration, and claim workflow.',
    keywords: ['ayushman bharat pm jay eligibility 2026', 'ayushman vaya vandana card 70 plus apply', 'beneficiary nha gov in ekyc', 'pm jay 5 lakh hospital list', 'ayushman card senior citizen income limit'],
    readTimeMinutes: 9,
    publishedDate: '2026-11-29',
    lastUpdated: '2026-12-03',
    authorName: 'SarkarSaathi Welfare Policy Desk',
    authorRole: 'Healthcare & Social Security Research',
    reviewerName: 'Editorial Verification Committee',
    primarySources: [
      { label: 'National Health Authority (NHA) Beneficiary Portal (beneficiary.nha.gov.in)', url: 'https://beneficiary.nha.gov.in/' },
      { label: 'Official Ayushman Bharat PM-JAY Portal (pmjay.gov.in)', url: 'https://pmjay.gov.in/' },
      { label: 'Empanelled Hospitals Directory (hospitals.pmjay.gov.in)', url: 'https://hospitals.pmjay.gov.in/' }
    ],
    relatedLinks: [
      { label: 'Ayushman Bharat PM-JAY Official Profile', path: '/subsidies', slug: 'ayushman-bharat-pmjay' },
      { label: 'Senior Citizen Tax & Income Blueprint', path: '/guides', slug: 'senior-citizens-retirement-income-blueprint-scss-pomis-frsb-80ttb' },
      { label: 'Browse All Verified Government Subsidies', path: '/subsidies' }
    ],
    sections: [
      {
        heading: 'Two Distinct Pathways Under Ayushman Bharat PM-JAY in 2026',
        paragraphs: [
          'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY), implemented by the National Health Authority (NHA), provides cashless secondary and tertiary hospitalization coverage up to ₹5,00,000 per eligible family per year across public and empanelled private hospitals nationwide.',
          'Crucially, citizens must distinguish between two separate eligibility categories: (1) The socio-economic family cohort derived from SECC 2011 / state ration-card databases (Antyodaya Anna Yojana / Priority Household families depending on state convergence), and (2) The universal Ayushman Vaya Vandana Card for ALL Indian residents aged 70 years and above — completely irrespective of income, tax-filing status, or family wealth.'
        ],
        table: {
          headers: ['Feature', 'Standard PM-JAY Family Card', 'Ayushman Vaya Vandana Card (70+)'],
          rows: [
            ['Age & Income Rule', 'All family members; income/SECC/ration criteria apply', 'Age 70+ (as per Aadhaar DOB); ZERO income limit'],
            ['Annual Sum Insured', '₹5,00,000 per family per year (floater)', '₹5,00,000 dedicated shared cover for 70+ seniors in family'],
            ['Top-Up for Existing PM-JAY Families', 'Base ₹5 Lakh shared by all members', 'Additional ₹5 Lakh exclusive top-up strictly for 70+ members'],
            ['Pre-Existing Diseases', 'Covered from Day 1 (no waiting period)', 'Covered from Day 1 (no waiting period)'],
            ['Coexistence with Private Insurance', 'Allowed alongside personal Mediclaim', 'Allowed alongside personal/corporate Mediclaim'],
            ['CGHS / ECHS / CAPF Beneficiaries', 'Not applicable if covered under central scheme', 'One-time choice: continue CGHS/ECHS OR switch to PM-JAY']
          ]
        }
      },
      {
        heading: 'How to Register & Download Your Card Free on beneficiary.nha.gov.in',
        paragraphs: [
          'Enrolment for both standard PM-JAY e-KYC and the 70+ Ayushman Vaya Vandana Card is 100% free and paperless via Aadhaar OTP or Face Authentication on the official NHA Beneficiary Portal or the Ayushman mobile app:'
        ],
        bullets: [
          'Step 1 — Verify Domain & Login: Open https://beneficiary.nha.gov.in/ (never pay private portals). Select "Beneficiary", enter your mobile number, and verify via OTP.',
          'Step 2 — Choose Pathway: For standard family cards, select State, Scheme (PMJAY/State converged scheme), and search by Aadhaar, Family ID, or Ration Card number. For seniors aged 70+, click the dedicated "Enroll for Senior Citizens (70+ Years)" banner.',
          'Step 3 — Complete Aadhaar e-KYC: Enter the 12-digit Aadhaar number of the beneficiary, verify via Aadhaar-linked mobile OTP or Face Auth, capture a live photograph, and confirm PIN code and family details.',
          'Step 4 — Instant Approval & Download: For 70+ Vaya Vandana applicants, verification typically completes within minutes and generates a downloadable PDF card with a unique ABHA / PM-JAY ID.'
        ],
        callout: {
          title: 'Important Distinction for Senior Citizens Under CGHS / ECHS',
          body: 'Retirees already covered by CGHS, ECHS, or Ayushman CAPF cannot hold both schemes simultaneously — they must make a one-time irrevocable choice. However, senior citizens holding private retail health insurance (e.g., Star, HDFC Ergo, New India Assurance) or ESIC coverage ARE fully eligible to obtain the Ayushman Vaya Vandana Card without cancelling their private policy.',
          tone: 'warning'
        }
      },
      {
        heading: 'What Is Covered vs Excluded During Cashless Hospitalization',
        paragraphs: [
          'PM-JAY uses standardized Health Benefit Packages (HBP 2.2) covering over 1,900 medical and surgical procedures across cardiology, oncology, orthopaedics, urology, ophthalmology, and general surgery. Hospitalization cover includes up to 3 days of pre-hospitalization diagnostics and 15 days of post-hospitalization follow-up medicines linked to the admitted procedure.'
        ],
        bullets: [
          'Covered: Diagnostics, surgeon and anaesthetist fees, ICU charges, implants/stents at notified package rates, medicines, and patient food during indoor admission.',
          'Excluded: Routine OPD doctor consultations not resulting in admission, purely cosmetic procedures, fertility/IVF treatments, and non-empanelled private hospitals.',
          'Zero Balance Billing Rule: Empanelled hospitals are strictly prohibited from demanding extra cash deposits or "package top-up charges" for approved PM-JAY procedures. Report violations immediately on the 24×7 toll-free helpline 14555.'
        ]
      }
    ],
    faqs: [
      {
        question: 'My father is 72 and files Income Tax returns. Can he get the Ayushman Vaya Vandana Card?',
        answer: 'Yes. Every Indian citizen aged 70 years or older (verified by Aadhaar date of birth) qualifies for the Ayushman Vaya Vandana Card regardless of income, pension, or tax-filing status.'
      },
      {
        question: 'If both my parents are aged 70+, do they get ₹5 Lakh each or ₹5 Lakh combined?',
        answer: 'The ₹5,00,000 annual cover under the Vaya Vandana Card is on a family-sharing basis among the 70+ senior citizens in that household (not ₹10 Lakh combined).'
      },
      {
        question: 'Can I use an Ayushman card issued in Uttar Pradesh at a hospital in Mumbai or Delhi?',
        answer: 'Yes. AB PM-JAY offers full pan-India portability at any PM-JAY empanelled hospital across participating states and Union Territories.'
      }
    ]
  },
  {
    id: 'guide-udyam-treds-procurement',
    slug: 'udyam-msme-registration-treds-25-percent-public-procurement-guide',
    title: 'Udyam MSME Registration, TReDS & 25% Public Procurement Policy (2026): Slabs, EMD Waiver & Delayed-Payment Interest',
    shortTitle: 'Udyam MSME, TReDS & 25% Procurement Guide',
    category: 'Public Procurement',
    summary: 'Complete operational playbook for Indian Micro, Small & Medium Enterprises: free Udyam Aadhaar registration, updated composite investment/turnover slabs, mandatory 25% PSU procurement preference, EMD waivers on GeM/CPPP, and claiming 3× RBI bank-rate delayed payment interest via MSME Samadhaan.',
    metaDescription: '2026 Udyam MSME Registration, TReDS invoice discounting, 25% MSE Public Procurement Policy, EMD exemption rules, and Section 15–16 MSMED Act delayed payment interest guide.',
    keywords: ['udyam registration free official portal', 'msme 25 percent public procurement policy', 'msme samadhaan delayed payment interest rate', 'treds invoice discounting msme', 'emd exemption for mse on gem'],
    readTimeMinutes: 9,
    publishedDate: '2026-11-29',
    lastUpdated: '2026-12-03',
    authorName: 'SarkarSaathi Procurement & MSME Desk',
    authorRole: 'MSMED Act & Public Tender Research',
    reviewerName: 'Editorial Verification Committee',
    primarySources: [
      { label: 'Official Ministry of MSME Udyam Portal (udyamregistration.gov.in)', url: 'https://udyamregistration.gov.in/' },
      { label: 'MSME Samadhaan — Delayed Payment Monitoring System (samadhaan.msme.gov.in)', url: 'https://samadhaan.msme.gov.in/' },
      { label: 'Ministry of MSME Official Gazette & Procurement Policy (msme.gov.in)', url: 'https://msme.gov.in/' }
    ],
    relatedLinks: [
      { label: 'GeM Portal Procurement Rules & L1 Guide', path: '/guides', slug: 'gem-portal-procurement-rules-direct-purchase-l1-auto-crac' },
      { label: 'PMEGP vs Mudra vs CGTMSE MSME Loan Guide', path: '/guides', slug: 'pmegp-vs-mudra-vs-cgtmse-msme-subsidy-loan-guide' },
      { label: 'Browse Live Government & PSU Tenders', path: '/tenders' }
    ],
    sections: [
      {
        heading: 'Composite MSME Classification Criteria & Free Udyam Registration',
        paragraphs: [
          'Under the Micro, Small and Medium Enterprises Development (MSMED) Act, 2006, enterprise classification uses a composite criterion combining net investment in Plant & Machinery or Equipment (fetched automatically from Income Tax ITR schedules) and annual net turnover (fetched automatically from GSTIN records, with export turnover excluded from the ceiling).',
          'Registration on udyamregistration.gov.in is 100% free, requires zero physical document uploads, and issues a permanent 16-character Udyam Registration Number (URN) with a dynamic QR-coded certificate. Enterprises below GST thresholds (e.g., informal micro-units) can still register using PAN/Aadhaar via Udyam or the Udyam Assist Platform (UAP) for priority-sector lending benefits.'
        ],
        table: {
          headers: ['Enterprise Category', 'Investment in Plant & Machinery / Equipment', 'Annual Net Turnover (Excl. Exports)', 'Eligible for 25% MSE Procurement & EMD Waiver?'],
          rows: [
            ['Micro Enterprise', 'Up to ₹1 Crore (enhanced threshold ₹2.5 Cr as notified)', 'Up to ₹5 Crore (enhanced threshold ₹10 Cr as notified)', 'YES — Full MSE Public Procurement Benefits'],
            ['Small Enterprise', 'Up to ₹10 Crore (enhanced threshold ₹25 Cr as notified)', 'Up to ₹50 Crore (enhanced threshold ₹100 Cr as notified)', 'YES — Full MSE Public Procurement Benefits'],
            ['Medium Enterprise', 'Up to ₹50 Crore (enhanced threshold ₹125 Cr as notified)', 'Up to ₹250 Crore (enhanced threshold ₹500 Cr as notified)', 'NO — Eligible for CGTMSE/credit schemes, NOT 25% MSE tender quota']
          ]
        },
        callout: {
          title: 'Critical Distinction: Traders vs Manufacturers/Service Providers in Tenders',
          body: 'Retail and wholesale traders are permitted to register on Udyam strictly for Priority Sector Lending (PSL) bank loans. Under Ministry of MSME Office Memoranda, pure traders are NOT eligible for Public Procurement Policy benefits (25% reservation, L1+15% price preference, or EMD waiver) on GeM or CPPP unless they manufacture the offered goods or deliver the contracted services.',
          tone: 'warning'
        }
      },
      {
        heading: 'The 25% Public Procurement Policy & L1 + 15% Purchase Preference Rule',
        paragraphs: [
          'The Public Procurement Policy for Micro and Small Enterprises (MSEs) Order legally mandates every Central Ministry, Department, and Central Public Sector Enterprise (CPSE) to procure at least 25% of its total annual procurement of goods and services from Micro and Small Enterprises. Within this 25% quota, 4% is earmarked for SC/ST-owned MSEs and 3% for women-owned MSEs.',
          'Even if a large corporation quotes the lowest bid (L1), any participating MSE quoting within L1 + 15% (price band) is legally entitled to supply up to 25% of the tendered quantity provided it matches the L1 price. Furthermore, 358 specified items are reserved exclusively for MSE procurement.'
        ],
        bullets: [
          'Earnest Money Deposit (EMD) Exemption: Registered MSE manufacturers/service providers are exempt from submitting Bid Security / EMD in Central Government and PSU tenders upon uploading a valid Udyam Certificate.',
          'Free Tender Documents: Procuring entities must provide bid documents free of cost to valid MSEs.',
          'Prior Turnover & Experience Relaxation: For non-critical procurement, ministries may relax prior turnover and prior experience norms for MSEs and DPIIT-recognized startups subject to meeting quality and technical specifications.'
        ]
      },
      {
        heading: '45-Day Payment Protection, Section 43B(h) & TReDS Invoice Discounting',
        paragraphs: [
          'Sections 15 and 16 of the MSMED Act mandate that no buyer may delay payment to a Micro or Small supplier beyond the agreed written credit period — and never beyond 45 days from the date of acceptance (or deemed acceptance) of goods/services. If no written credit period exists, payment is due within 15 days.',
          'Defaulting buyers are statutorily liable to pay compound interest with monthly rests at THREE TIMES (3×) the RBI Bank Rate notified by the Reserve Bank of India. Moreover, under Section 43B(h) of the Income Tax Act, corporate buyers cannot claim an income-tax expense deduction in that financial year for unpaid invoices owed to Micro or Small enterprises beyond the 15/45-day statutory deadline.'
        ],
        bullets: [
          'TReDS (Trade Receivables Discounting System): Companies with turnover above ₹250 Crore and all CPSEs must onboard onto RBI-regulated TReDS exchanges (RXIL, M1xchange, Invoicemart), allowing MSMEs to auction approved invoices to banks for working capital within 48 hours without recourse.',
          'MSME Samadhaan Portal: If a buyer withholds payment past 45 days, file a statutory claim online at samadhaan.msme.gov.in using your Udyam number, work order, and GST invoice to trigger conciliation/arbitration before the State Micro and Small Enterprises Facilitation Council (MSEFC).'
        ]
      }
    ],
    faqs: [
      {
        question: 'Does a Medium Enterprise get EMD exemption on GeM tenders?',
        answer: 'No. Under the Public Procurement Policy Order, EMD exemption, 25% reservation, and L1+15% purchase preference apply strictly to Micro and Small Enterprises (MSEs) — not Medium Enterprises or pure traders.'
      },
      {
        question: 'How much does official Udyam Registration cost?',
        answer: '₹0 (completely free). Always use udyamregistration.gov.in directly; avoid third-party commercial websites charging ₹1,500–₹3,500.'
      }
    ]
  },
  {
    id: 'guide-rbi-retail-direct-gilt',
    slug: 'rbi-retail-direct-gilt-account-g-sec-t-bill-sdl-investing-guide',
    title: 'RBI Retail Direct Gilt (RDG) Account Guide (2026): Buying G-Secs, Treasury Bills & SDLs With Zero Brokerage',
    shortTitle: 'RBI Retail Direct Gilt (G-Secs & T-Bills) Guide',
    category: 'Sovereign Investments',
    summary: 'How Indian retail investors open a zero-fee RBI Retail Direct Gilt account to bid directly in weekly Treasury Bill auctions (91/182/364-day), 10–40 year Central Government Securities, State Development Loans, and Sovereign Green Bonds with zero TDS and zero account maintenance charges.',
    metaDescription: 'Complete 2026 guide to RBI Retail Direct Gilt (RDG) accounts: buying 91/182/364-day T-Bills, G-Secs, and SDLs online with zero brokerage, non-competitive bidding rules, and taxation.',
    keywords: ['rbi retail direct gilt account guide', 'how to buy treasury bills india rbi', 'g sec vs bank fd taxation india', 'state development loans sdl retail direct', 'non competitive bidding rbi auction'],
    readTimeMinutes: 9,
    publishedDate: '2026-11-30',
    lastUpdated: '2026-12-03',
    authorName: 'SarkarSaathi Sovereign Finance Desk',
    authorRole: 'Government Securities & Fixed-Income Research',
    reviewerName: 'Editorial Verification Committee',
    primarySources: [
      { label: 'RBI Retail Direct Official Portal (rbiretaildirect.org.in)', url: 'https://rbiretaildirect.org.in/' },
      { label: 'Reserve Bank of India — Government Securities Market FAQs (rbi.org.in)', url: 'https://www.rbi.org.in/' },
      { label: 'Clearing Corporation of India (CCIL) NDS-OM Yield Data', url: 'https://www.ccilindia.com/' }
    ],
    relatedLinks: [
      { label: '91-Day Treasury Bills Official Profile', path: '/investments', slug: '91-day-treasury-bills' },
      { label: '10-Year Benchmark G-Sec Profile', path: '/investments', slug: '10-year-benchmark-government-security' },
      { label: 'State Development Loans (SDLs) Overview', path: '/investments', slug: 'state-development-loans' },
      { label: 'Sovereign Green Bonds Profile', path: '/investments', slug: 'sovereign-green-bonds' }
    ],
    sections: [
      {
        heading: 'Why RBI Retail Direct Eliminates Bank Credit Risk and Brokerage Fees',
        paragraphs: [
          'The Reserve Bank of India’s Retail Direct Scheme allows individual resident Indians (and eligible NRIs under FEMA rules) to open a direct Retail Direct Gilt (RDG) Account with the RBI itself — completely free of account opening charges, annual maintenance charges (AMC), or brokerage commissions.',
          'Unlike commercial bank fixed deposits (where DICGC deposit insurance caps out at ₹5,00,000 per depositor per bank), Central Government Securities (G-Secs) and Treasury Bills carry an unconditional 100% sovereign guarantee of the Government of India for both principal and interest regardless of investment size (from ₹10,000 up to ₹2 Crore per non-competitive auction bid).'
        ],
        table: {
          headers: ['Instrument on RBI Retail Direct', 'Tenure Range', 'Return Structure', 'Auction Schedule', 'Minimum Bid'],
          rows: [
            ['Treasury Bills (T-Bills)', '91, 182, or 364 Days', 'Zero-coupon (issued at discount, redeemed at ₹100 par)', 'Every Wednesday (bidding closes Tue/Wed morning)', '₹10,000 (multiples of ₹10,000)'],
            ['Central Govt Securities (G-Secs)', '2 to 40 Years', 'Fixed semi-annual coupon credited directly to bank', 'Fridays (per RBI H1/H2 issuance calendar)', '₹10,000'],
            ['State Development Loans (SDLs)', '5 to 30 Years', 'Semi-annual coupon (typically 25–45 bps above G-Sec)', 'Tuesdays (state-notified tranches)', '₹10,000'],
            ['Sovereign Green Bonds (SGrBs)', '5, 10, or 30 Years', 'Fixed semi-annual coupon funding green public infra', 'Notified tranches in RBI calendar', '₹10,000'],
            ['RBI Floating Rate Savings Bonds', '7 Years (lock-in)', 'NSC Rate + 0.35% spread (currently 8.05% p.a.)', 'On-tap continuous subscription', '₹1,000']
          ]
        }
      },
      {
        heading: 'How Non-Competitive Bidding Works (And Why Retail Investors Always Get Allotment)',
        paragraphs: [
          'Retail investors do not have to guess bond prices or institutional yields. RBI reserves 5% of every notified G-Sec and T-Bill auction under the Non-Competitive Bidding (NCB) quota exclusively for retail investors. You simply specify the face value you wish to buy (e.g., ₹1,00,000) and transfer funds via UPI or NetBanking.',
          'RBI allots securities to all non-competitive bidders at the weighted-average cut-off price discovered by major banks and primary dealers in the competitive auction. If your funded amount exceeds the final cut-off price, RBI automatically refunds the excess balance directly to your linked bank account on settlement day (typically T+1).'
        ],
        callout: {
          title: 'Worked Example: 364-Day Treasury Bill Discount Yield',
          body: 'Suppose you bid ₹1,00,000 face value in a 364-Day T-Bill auction where the cut-off price is ₹93.65 per ₹100. You pay ₹93,650 upfront. Exactly 364 days later, RBI credits ₹1,00,000 directly into your bank account. Your gain of ₹6,350 equals an annualized yield of (6,350 / 93,650) × (365/364) ≈ 6.80% p.a. with ZERO TDS deducted by RBI.',
          tone: 'info'
        }
      },
      {
        heading: 'Taxation, Zero TDS & Liquidity Considerations Before Investing',
        paragraphs: [
          'Interest (coupon) paid on G-Secs and SDLs, as well as the discount gain earned on T-Bills upon maturity, is taxable at your applicable income tax slab rate under "Income from Other Sources". Crucially, under Section 193 of the Income Tax Act, NO Tax Deducted at Source (TDS) is withheld on Central/State Government Securities or T-Bills — preserving cash flow until advance tax or ITR filing (note: RBI FRSB 2020 DOES attract TDS if annual interest exceeds ₹10,000).',
          'Before locking money into 15–40 year G-Secs, understand mark-to-market interest rate risk: if you hold to maturity, you receive 100% of face value. However, if you sell early on the NDS-OM secondary market when market interest rates have risen, bond prices fall and you could realize a capital loss — and liquidity on off-the-run SDLs can be thin compared to benchmark 10-year G-Secs.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Is a Demat account required to invest on RBI Retail Direct?',
        answer: 'No. Your securities are held directly in a free Retail Direct Gilt (RDG) ledger maintained by the Reserve Bank of India — no NSDL/CDSL demat account or stockbroker is required.'
      },
      {
        question: 'Can I set up an automated T-Bill ladder on RBI Retail Direct?',
        answer: 'Yes. Many conservative savers split emergency cash across four staggered 91-Day T-Bills purchased 3–4 weeks apart so a sovereign tranche matures every month.'
      }
    ]
  },
  {
    id: 'guide-pm-kusum-solar-pump',
    slug: 'pm-kusum-solar-pump-feeder-solarization-subsidy-guide',
    title: 'PM-KUSUM Solar Pump & Feeder Solarization Subsidy Guide (2026): Components A, B & C, 60% Subsidy Split & Farmer Cost Math',
    shortTitle: 'PM-KUSUM Solar Pump Subsidy Guide (60% Grant)',
    category: 'Subsidies & Welfare',
    summary: 'Comprehensive farmer guide to MNRE’s PM-KUSUM scheme — breaking down Components A, B, and C, the 30% Central + 30% State subsidy structure (up to 80% in North-Eastern & Hilly States), 3 HP to 10 HP pump out-of-pocket math, and official state nodal portal verification.',
    metaDescription: 'Complete 2026 PM-KUSUM Yojana guide: 60% solar pump subsidy (30% Central + 30% State), Components A/B/C rules, 3 HP to 7.5 HP farmer cost calculation, and state portal application steps.',
    keywords: ['pm kusum yojana solar pump subsidy 2026', 'pm kusum component a b c difference', 'kusum solar pump 3hp 5hp 7.5hp price', 'pmkusum mnre gov in apply online', 'solar pump subsidy farmer share'],
    readTimeMinutes: 8,
    publishedDate: '2026-11-30',
    lastUpdated: '2026-12-03',
    authorName: 'SarkarSaathi Agriculture & Energy Desk',
    authorRole: 'MNRE & Rural Subsidy Research',
    reviewerName: 'Editorial Verification Committee',
    primarySources: [
      { label: 'MNRE Official PM-KUSUM Portal (pmkusum.mnre.gov.in)', url: 'https://pmkusum.mnre.gov.in/' },
      { label: 'Ministry of New & Renewable Energy Guidelines (mnre.gov.in)', url: 'https://mnre.gov.in/' }
    ],
    relatedLinks: [
      { label: 'PM-KUSUM Component B Solar Pumps Profile', path: '/subsidies', slug: 'pm-kusum-component-b-solar-pumps' },
      { label: 'PM Surya Ghar Rooftop Solar Guide', path: '/guides', slug: 'pm-surya-ghar-muft-bijli-yojana-rooftop-solar-guide' },
      { label: 'PM-KISAN Troubleshooting Guide', path: '/guides', slug: 'pm-kisan-samman-nidhi-troubleshooting-ekyc-land-seeding-npci' }
    ],
    sections: [
      {
        heading: 'Understanding Components A, B, and C Under PM-KUSUM',
        paragraphs: [
          'Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan (PM-KUSUM), administered by the Ministry of New and Renewable Energy (MNRE) through State Implementing Agencies (SIAs), enables Indian farmers to replace expensive diesel pumps with solar irrigation and even earn supplementary income by selling surplus solar electricity to their local DISCOM.',
          'Farmers should identify which of the three PM-KUSUM components matches their landholding and grid connectivity before submitting a state application:'
        ],
        table: {
          headers: ['PM-KUSUM Component', 'Target System', 'Subsidy / Revenue Model', 'Ideal Beneficiary'],
          rows: [
            ['Component A', '500 kW to 2 MW ground-mounted solar plants on barren/fallow land', '25-year PPA with DISCOM at state SERC feed-in tariff; MNRE PBI to DISCOM', 'Farmers, FPOs, Cooperatives, Panchayats near 33/11 kV substation'],
            ['Component B', 'Standalone off-grid Solar Agriculture Pumps (up to 7.5 HP; up to 15 HP in special cases)', '30% Central + 30% State subsidy (50% Central + 30% State in NE/Hilly/Island states)', 'Farmers without grid electricity currently running diesel irrigation pumps'],
            ['Component C (IPS & FLS)', 'Solarization of existing grid-connected agriculture pumps or dedicated feeders', '30% Central + 30% State subsidy; surplus power sold to DISCOM via net-metering', 'Farmers with metered/grid-connected electric tubewells']
          ]
        }
      },
      {
        heading: 'Worked Cost Breakdown: What a Farmer Actually Pays for a 5 HP Solar Pump',
        paragraphs: [
          'Under Component B, MNRE fixes benchmark discovery prices through centralized tenders conducted via State Nodal Agencies (such as UPNEDA in Uttar Pradesh, MEDA in Maharashtra, HAREDA in Haryana, or RRECL in Rajasthan). While exact state tender rates vary slightly by AC/DC submersible vs surface configuration, the statutory financing split works as follows on an illustrative ₹2,70,000 benchmark 5 HP DC submersible pump:'
        ],
        bullets: [
          'Central Financial Assistance (CFA — 30%): ₹81,000 borne by MNRE.',
          'State Government Subsidy (Minimum 30%): ₹81,000 borne by the State Government (several states like Maharashtra/Rajasthan provide even higher state shares for SC/ST or small/marginal farmers).',
          'Farmer’s Share (40% = ₹1,08,000): Farmers may pay as little as 10% (₹27,000) upfront from pocket and finance the remaining 30% (₹81,000) via an Agriculture Infrastructure / KCC-linked bank loan repaid from diesel savings.',
          'Diesel Payback Math: A farmer spending ₹4,500/month on diesel during 8 irrigation months saves ₹36,000/year — recovering the entire ₹1.08 Lakh farmer share in roughly 3 years while enjoying 5-year comprehensive maintenance warranty and 25-year panel life.'
        ],
        callout: {
          title: 'Beware of Fake PM-KUSUM Websites Demanding Online Registration Fees',
          body: 'MNRE has repeatedly issued public advisories warning against fraudulent ".com" and ".in" websites charging ₹2,000–₹5,000 for "PM-KUSUM Pump Booking". Always verify your official State Implementing Agency URL directly from the directory published on https://pmkusum.mnre.gov.in/.',
          tone: 'warning'
        }
      },
      {
        heading: 'Mandatory Documents & Site-Verification Checklist',
        paragraphs: [
          'State portals open district-wise token windows quarterly. Keep these documents ready in digital format before applying so your token is not cancelled during physical field inspection:'
        ],
        bullets: [
          'Aadhaar Card linked with active mobile number and NPCI-seeded bank account.',
          'Updated Land Ownership Record (Khasra / Khatauni / 7/12 extract) proving cultivable agricultural land.',
          'Existing Borewell / Water Source Declaration (PM-KUSUM does NOT fund borewell drilling; farmers must have an operational water source with depth matched to pump head).',
          'Micro-irrigation (drip/sprinkler) commitment in dark-zone / over-exploited groundwater blocks where mandated by state policy.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can a farmer get subsidy for a 10 HP solar pump under PM-KUSUM Component B?',
        answer: 'Central Financial Assistance (30%) is capped at pump capacity up to 7.5 HP (with up to 15 HP permitted only for cluster/community irrigation in specific states). If a farmer installs a 10 HP pump, subsidy is calculated on the 7.5 HP benchmark cost and the farmer pays the incremental cost.'
      },
      {
        question: 'Who maintains the solar pump if the controller or inverter fails?',
        answer: 'All MNRE-empanelled vendors executing PM-KUSUM installations are contractually bound to provide 5 years of free Comprehensive Maintenance Contract (CMC) plus insurance against natural calamities and theft as specified in the state tender.'
      }
    ]
  },
  {
    id: 'guide-nsp-otr-scholarship-pfms',
    slug: 'national-scholarship-portal-nsp-otr-aadhaar-seeding-pfms-guide',
    title: 'National Scholarship Portal (NSP) OTR Registration, Aadhaar Seeding & PFMS Payment Tracking Guide (2026)',
    shortTitle: 'NSP OTR Registration & PFMS Tracking Guide',
    category: 'Subsidies & Welfare',
    summary: 'Step-by-step student handbook for the National Scholarship Portal (scholarships.gov.in): generating your permanent 14-digit One-Time Registration (OTR) number via Face Auth, choosing Central Sector vs NMMS vs Post-Matric scholarships, and resolving PFMS "Aadhaar Not Seeded" or "Institute Verification Pending" blocks.',
    metaDescription: '2026 National Scholarship Portal (NSP) guide: mandatory 14-digit OTR registration, Aadhaar FaceRD e-KYC, Central & State scholarship eligibility, and fixing PFMS payment failures.',
    keywords: ['national scholarship portal otr registration 2026', 'scholarships gov in face auth otr', 'nsp scholarship pfms payment status', 'nsp bank validation failed aadhaar seeding', 'central sector scholarship eligibility'],
    readTimeMinutes: 8,
    publishedDate: '2026-12-01',
    lastUpdated: '2026-12-03',
    authorName: 'SarkarSaathi Education & Welfare Desk',
    authorRole: 'Student Scholarships & DBT Research',
    reviewerName: 'Editorial Verification Committee',
    primarySources: [
      { label: 'National Scholarship Portal Official Website (scholarships.gov.in)', url: 'https://scholarships.gov.in/' },
      { label: 'PFMS DBT Payment Status Tracker (pfms.nic.in)', url: 'https://pfms.nic.in/' }
    ],
    relatedLinks: [
      { label: 'Verified Official Government Portals Directory', path: '/official-sources' },
      { label: 'PM-KISAN & NPCI Aadhaar Seeding Guide', path: '/guides', slug: 'pm-kisan-samman-nidhi-troubleshooting-ekyc-land-seeding-npci' },
      { label: 'Verify Official .gov.in Portals Guide', path: '/guides', slug: 'verify-official-gov-in-portals-avoid-sarkari-yojana-scams' }
    ],
    sections: [
      {
        heading: 'Mandatory 14-Digit One-Time Registration (OTR) on NSP 2.0',
        paragraphs: [
          'The National Scholarship Portal (scholarships.gov.in) now mandates a permanent 14-digit One-Time Registration (OTR) number linked to Aadhaar Face Authentication for every student applying for Central Sector, UGC, AICTE, Minority, SC/ST/OBC, or State-onboarded scholarships.',
          'Once generated, your OTR stays valid throughout your entire academic career (from Class 9 through post-graduation), eliminating duplicate applications and allowing automatic renewal tracking across academic years.'
        ],
        bullets: [
          'Step 1: Install the official "NSP OTR" app and "AadhaarFaceRD" service from Google Play Store (published by NIC / UIDAI).',
          'Step 2: Register on scholarships.gov.in using your mobile number and Aadhaar number to receive a temporary Reference Number.',
          'Step 3: Complete live Face Authentication inside the NSP OTR app using that Reference Number to unlock your permanent 14-digit OTR ID.',
          'Step 4: Log in to the NSP portal with your OTR ID, complete academic/income profile, upload bonafide certificate if scholarship exceeds ₹50,000, and submit before the ministry cut-off date.'
        ]
      },
      {
        heading: 'Major Central Schemes Available on NSP & Key Eligibility Caps',
        paragraphs: [
          'Students can only hold ONE Central scholarship at a time (applying simultaneously for two overlapping merit/means scholarships triggers automatic deduplication rejection). Review the primary income and academic thresholds:'
        ],
        table: {
          headers: ['Scholarship Scheme', 'Ministry / Body', 'Annual Family Income Cap', 'Core Academic Requirement'],
          rows: [
            ['Central Sector Scheme (CSSS)', 'Ministry of Education', '₹4,50,000', 'Above 80th percentile in Class 12 Board exam; regular UG/PG degree'],
            ['National Means-cum-Merit (NMMS)', 'Ministry of Education', '₹3,50,000', 'Class 8 state exam qualifiers studying in Govt/Aided schools (₹12,000/yr)'],
            ['AICTE Pragati (Girl Child)', 'AICTE', '₹8,00,000', 'Girl students admitted to AICTE-approved technical Diploma/Degree (₹50,000/yr)'],
            ['Post-Matric Scholarship (SC/ST/PwD)', 'MoSJE / MoTA / DEPwD', '₹2,50,000 (SC/ST/PwD)', 'Post-Class 10 recognized course + verified caste/disability certificate']
          ]
        }
      },
      {
        heading: 'How to Fix the 4 Most Common NSP & PFMS Rejection Statuses',
        paragraphs: [
          'Every NSP application passes through three verification gates — Institute Nodal Officer (INO), District/State Nodal Officer (DNO/SNO), and Public Financial Management System (PFMS) Aadhaar Payment Bridge (APB) validation:'
        ],
        bullets: [
          '"Application Pending at Institute Level": Contact your college/school scholarship clerk with your printed NSP form and fee receipt immediately — if your INO misses the institute verification deadline, the application lapses automatically.',
          '"Defective Application Marked by INO/DNO": Log in to NSP, inspect the exact defect comment (usually mismatched marksheet percentage, expired income certificate, or wrong course year), correct the field, and re-submit within the defect-reverification window.',
          '"Rejected by PFMS — Aadhaar Not Seeded in NPCI Mapper": NSP disburses exclusively via Aadhaar-based DBT (NOT bank account number + IFSC). Submit an NPCI DBT Aadhaar Seeding Consent Form at your bank branch (or open an India Post Payments Bank DBT account) and confirm "Active" mapping at myaadhaar.uidai.gov.in.',
          '"Payment Failed — Dormant / Minor Account Credit Limit Exceeded": Student zero-balance minor accounts often reject single credits above ₹10,000–₹50,000. Upgrade to a full-KYC regular savings account before PFMS batch generation.'
        ],
        callout: {
          title: 'Track Exact Disbursement Without Calling Helplines',
          body: 'Visit https://pfms.nic.in/ -> "Track NSP Payments" (or "DBT Status Tracker"), enter your NSP Application ID, and verify whether the payment batch is at "Under Processing with Ministry", "Pending at Bank", or "Credit Successful" along with the exact UTR reference number.',
          tone: 'success'
        }
      }
    ],
    faqs: [
      {
        question: 'My Aadhaar and Class 10 marksheet have a slight spelling difference in my name. Will NSP reject my form?',
        answer: 'Minor middle-name/initial mismatches often fail automated Aadhaar demographic verification. Update your Aadhaar name to match your Class 10 board certificate before generating your OTR.'
      },
      {
        question: 'Can a student who took a gap year apply for the Central Sector Scholarship (CSSS)?',
        answer: 'No. CSSS requires admission to a regular degree course in the same year of passing Class 12. However, Post-Matric SC/ST/OBC and several state schemes permit gap-year students with an affidavit.'
      }
    ]
  },
  {
    id: 'guide-senior-citizens-income-blueprint',
    slug: 'senior-citizens-retirement-income-blueprint-scss-pomis-frsb-80ttb',
    title: 'Senior Citizens Tax & Monthly Income Blueprint (2026): Combining SCSS, POMIS, RBI FRSB & Section 80TTB / 194A TDS Rules',
    shortTitle: 'Senior Citizens Income & Tax Blueprint (SCSS + POMIS)',
    category: 'Small Savings',
    summary: 'How Indian retirees aged 60+ structure ₹30 Lakh to ₹60 Lakh of retirement capital across SCSS (8.2%), POMIS (7.4%), and RBI Floating Rate Savings Bonds (8.05%) for sovereign-guaranteed monthly & quarterly income while minimizing TDS via Form 15H and Section 80TTB.',
    metaDescription: '2026 Senior Citizens retirement income blueprint: combining SCSS (₹30L cap at 8.2%), POMIS (₹15L joint cap at 7.4%), RBI FRSB (8.05%), Section 80TTB, and Section 194A TDS rules.',
    keywords: ['senior citizen monthly income plan 2026', 'scss pomis rbi frsb combination calculator', 'section 80ttb vs new tax regime senior citizen', 'form 15h tds limit senior citizen 194a', 'best safe retirement investment india 2026'],
    readTimeMinutes: 9,
    publishedDate: '2026-12-01',
    lastUpdated: '2026-12-03',
    authorName: 'SarkarSaathi Sovereign Finance Desk',
    authorRole: 'Retirement Income & Taxation Research',
    reviewerName: 'Editorial Verification Committee',
    primarySources: [
      { label: 'India Post Small Savings Schemes (indiapost.gov.in)', url: 'https://www.indiapost.gov.in/' },
      { label: 'Income Tax Department — Senior Citizen Provisions (incometaxindia.gov.in)', url: 'https://incometaxindia.gov.in/' },
      { label: 'RBI Floating Rate Savings Bonds (Taxable) Guidelines', url: 'https://www.rbi.org.in/' }
    ],
    relatedLinks: [
      { label: 'Senior Citizens Savings Scheme (SCSS) Profile', path: '/investments', slug: 'senior-citizens-savings-scheme' },
      { label: 'Post Office Monthly Income Scheme (POMIS)', path: '/investments', slug: 'post-office-monthly-income-scheme' },
      { label: 'RBI Floating Rate Savings Bonds Profile', path: '/investments', slug: 'rbi-floating-rate-savings-bonds-2020' },
      { label: 'Interactive SCSS & Retirement Calculators', path: '/tools' }
    ],
    sections: [
      {
        heading: 'The 3-Bucket Sovereign Income Ladder for Indian Retirees',
        paragraphs: [
          'Retirees receiving EPF, Gratuity, or VRS lump sums often face a twin dilemma: commercial bank FDs carry reinvestment risk and ₹5 Lakh DICGC insurance caps, whereas equity volatility threatens monthly household cash flow. Fortunately, Government of India sovereign instruments allow a retired individual (or couple) to lock in 7.4% to 8.2% p.a. with 100% central government backing.',
          'By combining Senior Citizens Savings Scheme (SCSS), Post Office Monthly Income Scheme (POMIS), and RBI Floating Rate Savings Bonds (FRSB), retirees align payout frequencies (monthly + quarterly + half-yearly) to match household expenses seamlessly.'
        ],
        table: {
          headers: ['Sovereign Instrument', 'Notified Rate (2026)', 'Maximum Deposit Cap', 'Payout Frequency', 'Annual Gross Cash Flow at Cap'],
          rows: [
            ['SCSS (Individual 60+)', '8.20% p.a.', '₹30,00,000 per senior (₹60L for couple)', 'Quarterly (Apr/Jul/Oct/Jan)', '₹2,46,000/yr (₹61,500/qtr)'],
            ['POMIS (Joint Account)', '7.40% p.a.', '₹9,00,000 single / ₹15,00,000 joint', 'Monthly', '₹1,11,000/yr (₹9,250/month)'],
            ['RBI FRSB (Taxable)', '8.05% p.a. (NSC + 0.35%)', 'No Maximum Limit', 'Half-Yearly (Jan 1 & Jul 1)', '₹80,500/yr per ₹10,00,000 invested'],
            ['5-Year Post Office TD', '7.50% p.a.', 'No Maximum Limit', 'Annual (compounded quarterly)', '₹77,136/yr per ₹10,00,000 invested']
          ]
        }
      },
      {
        heading: 'Worked ₹45 Lakh Portfolio Blueprint for a Retired Household',
        paragraphs: [
          'Consider a 62-year-old retired individual (with spouse aged 59) allocating ₹45,00,000 across sovereign instruments for steady zero-default cash flow:'
        ],
        bullets: [
          'Bucket 1 — ₹30,00,000 in SCSS (8.20% p.a., 5 years): Generates ₹61,500 every quarter (equivalent to ₹20,500/month). Rate is locked in for the full 5-year tenure at opening.',
          'Bucket 2 — ₹9,00,000 in POMIS Single (or ₹15L Joint if both contribute): ₹9,00,000 at 7.40% pays ₹5,550 every single month directly into a Post Office savings account.',
          'Bucket 3 — ₹6,00,000 in RBI FRSB (8.05% p.a., 7 years): Generates ₹24,150 every 6 months (January 1 and July 1) to absorb annual property tax, health insurance premiums, and festival expenses — plus RBI allows premature redemption for seniors aged 60–70 after 6 years (5 years for 70–80, 4 years for 80+).',
          'Combined Annual Sovereign Cash Flow: ₹2,46,000 + ₹66,600 + ₹48,300 = ₹3,60,900/year (~₹30,075/month) with ZERO principal risk.'
        ]
      },
      {
        heading: 'Taxation, Section 80TTB, Section 194A TDS Limits & Form 15H',
        paragraphs: [
          'Interest earned on SCSS, POMIS, Post Office TD, and RBI FRSB is fully taxable under Income from Other Sources. However, two tax provisions dramatically reduce actual tax outgo for retirees:',
          'First, under the Old Tax Regime, Section 80TTB allows resident senior citizens (60+) to deduct up to ₹50,000 of interest income from bank deposits, post office deposits, and SCSS (note: RBI FRSB interest is NOT eligible for 80TTB). Second, under the New Tax Regime (Section 115BAC), Section 80TTB is unavailable, but the higher Section 87A tax rebate means retirees whose total taxable income stays within the zero-tax rebate ceiling pay ZERO income tax without claiming any deductions.'
        ],
        callout: {
          title: 'Submit Form 15H in April Every Year to Prevent Unnecessary TDS',
          body: 'Under Section 194A, banks and post offices deduct 10% TDS once annual interest to a senior citizen exceeds the statutory senior TDS threshold (₹1,00,000 as enhanced in Union Budget from ₹50,000), while RBI FRSB deducts TDS above ₹10,000/year. If your estimated total income tax liability for the year is NIL, submit Form 15H in the first week of April to your bank, Post Office, and RBI FRSB agency bank so 100% of your interest is credited without TDS leakage.',
          tone: 'info'
        }
      }
    ],
    faqs: [
      {
        question: 'Can a husband and wife both invest ₹30 Lakh each in SCSS?',
        answer: 'Yes. If both spouses are aged 60 or above (or 55+ retired under VRS/superannuation rules), each can open an individual SCSS account up to ₹30 Lakh — enabling ₹60 Lakh combined sovereign investment generating ₹4.92 Lakh/year.'
      },
      {
        question: 'Does POMIS deduct TDS on monthly interest payouts?',
        answer: 'No. Post Office Monthly Income Scheme (POMIS) does not deduct TDS at source, though the recipient must declare the annual interest in their Income Tax Return if total income exceeds the basic exemption limit.'
      }
    ]
  },
  {
    id: 'guide-startup-india-dpiit-80iac',
    slug: 'startup-india-dpiit-recognition-section-80iac-tax-holiday-cgss-guide',
    title: 'Startup India DPIIT Recognition, Section 80-IAC 3-Year Tax Holiday & CGSS Credit Guarantee Guide (2026)',
    shortTitle: 'Startup India DPIIT, 80-IAC Tax Holiday & CGSS',
    category: 'MSME & Housing',
    summary: 'Complete founder guide to obtaining DPIIT Startup Recognition on startupindia.gov.in, qualifying for the 3-year 100% income-tax holiday under Section 80-IAC, raising up to ₹10 Crore collateral-free debt under CGSS, and leveraging 80% patent fee rebates.',
    metaDescription: '2026 Startup India DPIIT Recognition guide: eligibility rules, Section 80-IAC 3-year income tax holiday approval process, Credit Guarantee Scheme for Startups (CGSS), and 80% IPR rebates.',
    keywords: ['dpiit startup recognition eligibility 2026', 'section 80 iac tax holiday startup india', 'credit guarantee scheme for startups cgss', 'startup india seed fund scheme sisfs', 'patent fee rebate dpiit startup'],
    readTimeMinutes: 9,
    publishedDate: '2026-12-02',
    lastUpdated: '2026-12-03',
    authorName: 'SarkarSaathi Innovation & MSME Desk',
    authorRole: 'DPIIT & Startup Policy Research',
    reviewerName: 'Editorial Verification Committee',
    primarySources: [
      { label: 'Official Startup India DPIIT Portal (startupindia.gov.in)', url: 'https://www.startupindia.gov.in/' },
      { label: 'National Credit Guarantee Trustee Company — CGSS (ncgtc.in)', url: 'https://www.ncgtc.in/' },
      { label: 'Startup India Seed Fund Scheme Portal (seedfund.startupindia.gov.in)', url: 'https://seedfund.startupindia.gov.in/' }
    ],
    relatedLinks: [
      { label: 'Browse Curated National Innovation Grants', path: '/opportunities' },
      { label: 'Udyam MSME & 25% Public Procurement Guide', path: '/guides', slug: 'udyam-msme-registration-treds-25-percent-public-procurement-guide' },
      { label: 'Atal Incubation Centres (AIC) Overview', path: '/investment-schemes', slug: 'atal-incubation-centres' }
    ],
    sections: [
      {
        heading: 'Who Qualifies for DPIIT Startup Recognition in 2026?',
        paragraphs: [
          'Recognition by the Department for Promotion of Industry and Internal Trade (DPIIT) under the Startup India initiative unlocks statutory tax exemptions, collateral-free debt guarantees, fast-track Intellectual Property (IPR) filings, and public tender relaxations across Central Ministries.',
          'To obtain DPIIT Recognition on startupindia.gov.in (100% free, typically approved in 2–7 working days), your entity must satisfy four statutory criteria:'
        ],
        bullets: [
          'Legal Structure: Incorporated as a Private Limited Company (under Companies Act, 2013), a Limited Liability Partnership (LLP), or a Registered Partnership Firm. Sole proprietorships and unregistered partnerships are NOT eligible.',
          'Entity Age: Up to 10 years from the date of incorporation/registration.',
          'Turnover Ceiling: Annual turnover has not exceeded ₹100 Crore in ANY financial year since incorporation.',
          'Originality & Innovation: Must work toward innovation, development, or improvement of products/processes/services, OR possess a scalable business model with high potential for employment generation or wealth creation. Entities formed simply by splitting up or reconstructing an existing business are disqualified.'
        ]
      },
      {
        heading: 'Key Statutory Benefits Unlocked After DPIIT Certificate Issuance',
        paragraphs: [
          'Founders often assume DPIIT recognition automatically grants the 3-year income tax holiday. In reality, DPIIT recognition is Step 1 — several high-value incentives require a quick secondary application:'
        ],
        table: {
          headers: ['Startup India Benefit', 'Statutory Scope / Value', 'Automatic with DPIIT or Separate Approval?'],
          rows: [
            ['Section 80-IAC Income Tax Holiday', '100% profit tax deduction for any 3 consecutive years out of first 10 years', 'Separate Inter-Ministerial Board (IMB) approval via Startup India portal'],
            ['CGSS Collateral-Free Credit Guarantee', 'Credit guarantee cover up to ₹10 Crore (enhanced to ₹20 Cr as notified) via NCGTC', 'Applied through scheduled commercial banks / NBFCs / AIF debt funds'],
            ['Startup India Seed Fund (SISFS)', 'Up to ₹20 Lakh grant (PoC/prototype) + up to ₹50 Lakh convertible/debt', 'Applied directly to DPIIT-approved incubators on seedfund.startupindia.gov.in'],
            ['Patent & Trademark Fee Rebate', '80% rebate on patent filing fees + 50% rebate on trademark fees + free facilitator', 'Available upon submitting DPIIT Certificate during IP India filing'],
            ['GeM & Central Tender Relaxation', 'Relaxation of Prior Turnover & Prior Experience + EMD exemption on GeM', 'Directly activated by linking DPIIT number on gem.gov.in']
          ]
        }
      },
      {
        heading: 'How to Strengthen Your Section 80-IAC IMB Application (Avoiding Rejection)',
        paragraphs: [
          'The Inter-Ministerial Board (IMB) evaluates Section 80-IAC tax exemption applications strictly on technological/process innovation, defensibility, and scalability — rejecting routine trading, agency, or generic software services firms. Keep these four points sharp in your IMB pitch deck and video:'
        ],
        bullets: [
          'Entity Restriction: Only Private Limited Companies or LLPs qualify for Section 80-IAC (Partnership firms are ineligible for 80-IAC even if DPIIT-recognized).',
          'Demonstrable Differentiation: Clearly document your proprietary IP, filed patents/copyrights, hardware prototype, or measurable cost/efficiency improvement over existing Indian alternatives.',
          'Revenue & Financial Statements: Attach audited financials and ITR acknowledgements for completed financial years (if applicable) alongside a crisp 2-minute product demonstration video.',
          'Self-Certification Under Labour & Environmental Laws: DPIIT-recognized startups can self-certify compliance under 6 labour laws (EPF, ESI, Gratuity, etc.) and 3 environmental laws for up to 5 years, reducing routine regulatory inspection burden.'
        ],
        callout: {
          title: 'Combine DPIIT + Udyam MSE Registration for Maximum Procurement Reach',
          body: 'A Private Limited or LLP startup can hold BOTH DPIIT Startup Recognition AND Udyam Micro/Small Enterprise registration simultaneously. Doing so unlocks Startup prior-experience relaxations AND the 25% MSE procurement quota + 45-day payment protection under Section 43B(h).',
          tone: 'success'
        }
      }
    ],
    faqs: [
      {
        question: 'Can a software or consulting sole proprietorship get DPIIT Startup Recognition?',
        answer: 'No. Only Private Limited Companies, LLPs, and Registered Partnership Firms qualify for DPIIT Startup Recognition. Sole proprietors must convert or incorporate an eligible entity first.'
      },
      {
        question: 'How long is a DPIIT Startup Certificate valid?',
        answer: 'Recognition remains valid until the entity completes 10 years from incorporation OR its annual turnover crosses ₹100 Crore in any financial year, whichever happens earlier.'
      }
    ]
  }
];
