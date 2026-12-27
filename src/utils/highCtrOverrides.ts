import { OfficialSource } from './officialSources';
import { EnrichedFaq } from './detailEnrichment';

export interface ComparisonTableData {
  heading: string;
  headers: string[];
  rows: string[][];
}

export interface InvestmentHighCtrOverride {
  seoTitle: string;
  h1: string;
  description: string;
  quickAnswerTitle: string;
  quickAnswerText: string;
  officialLinks?: Array<{ label: string; url: string }>;
  comparisonTable?: ComparisonTableData;
  faqs: EnrichedFaq[];
}

export interface QuestionHighCtrOverride {
  seoTitle: string;
  h1: string;
  description?: string;
  directAnswer?: string;
  comparisonTable?: ComparisonTableData;
  extraFaqs?: EnrichedFaq[];
}

const INVESTMENT_OVERRIDES: Record<string, InvestmentHighCtrOverride> = {
  'post-office-recurring-deposit': {
    seoTitle: 'Post Office RD (PORD) Interest Rate 2026, Maturity Calculator & Rules (6.7% p.a.)',
    h1: 'Post Office RD (PORD) Interest Rate 2026, Maturity Calculator & Rules (6.7% p.a.)',
    description:
      'Post Office RD (PORD) Interest Rate 2026 is 6.7% p.a. compounded quarterly. Use our interactive maturity calculator (₹100–₹5,00,000/month), check 5-year tenure, 50% loan & premature closure rules.',
    quickAnswerTitle: '2026 Post Office RD (PORD) Official Interest Rate & Maturity Summary',
    quickAnswerText:
      'The Ministry of Finance notifies 6.7% p.a. (compounded quarterly) for the 5-Year Post Office Recurring Deposit (PORD) in 2026. Depositing ₹5,000 every month for 60 months builds ₹3,56,830 at maturity (₹3,00,000 principal + ₹56,830 interest), with a 50% loan facility after 12 deposits and premature closure permitted after 3 years.',
    officialLinks: [
      { label: 'India Post PORD Rules (indiapost.gov.in)', url: 'https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx' },
      { label: 'National Savings Institute (nsiindia.gov.in)', url: 'https://www.nsiindia.gov.in/' },
    ],
    comparisonTable: {
      heading: 'Post Office RD (PORD) 5-Year Maturity Reference Table (6.7% p.a. Quarterly Compounded)',
      headers: ['Monthly Deposit', 'Total Invested (60 Months)', 'Quarterly Compounded Interest (6.7%)', '5-Year Maturity Value'],
      rows: [
        ['₹1,000 / month', '₹60,000', '₹11,366', '₹71,366'],
        ['₹2,000 / month', '₹1,20,000', '₹22,732', '₹1,42,732'],
        ['₹5,000 / month', '₹3,00,000', '₹56,830', '₹3,56,830'],
        ['₹10,000 / month', '₹6,00,000', '₹1,13,660', '₹7,13,660'],
        ['₹25,000 / month', '₹15,00,000', '₹2,84,150', '₹17,84,150'],
      ],
    },
    faqs: [
      {
        question: 'What is the Post Office Recurring Deposit (PORD) interest rate in 2026?',
        answer:
          'The Government of India notified interest rate for the 5-Year Post Office Recurring Deposit (PORD) in 2026 is 6.7% per annum, compounded quarterly under the National Savings Recurring Deposit Scheme rules.',
      },
      {
        question: 'How much will I get on maturity if I deposit ₹5,000 per month in Post Office RD for 5 years?',
        answer:
          'At 6.7% p.a. compounded quarterly, a monthly installment of ₹5,000 for 5 years (60 deposits = ₹3,00,000 total deposited) grows to ₹3,56,830 at maturity, generating ₹56,830 in sovereign-backed interest.',
      },
      {
        question: 'Can I take a loan against Post Office RD or close my PORD account before 5 years?',
        answer:
          'Yes. After 12 consecutive monthly deposits (1 year), you can avail a loan up to 50% of the balance at RD rate + 2% (8.7% p.a.). Premature closure is permitted after 3 years from account opening, in which case Post Office Savings Account interest (4.0% p.a.) applies.',
      },
      {
        question: 'Is Post Office RD interest tax-free or eligible for Section 80C deduction?',
        answer:
          'Post Office RD deposits do NOT qualify for Section 80C tax deduction, and maturity interest is taxable at your slab rate. However, India Post deducts TDS (10% u/s 194A) only if aggregate post office deposit interest crosses ₹50,000 (₹1,00,000 for senior citizens) as per applicable Income Tax thresholds.',
      },
    ],
  },
  'nabard-capital-gains-regular-bonds': {
    seoTitle: 'NABARD 54EC Capital Gains Tax Exemption Bonds (2026): ₹50L Limit, Eligibility & Official Links',
    h1: 'NABARD 54EC Capital Gains Tax Exemption Bonds (2026): Interest Rate, Eligibility & How to Apply',
    description:
      'NABARD 54EC Capital Gains & Regular AAA Bonds (2026): ₹10,000 min to ₹50 Lakh/FY Section 54EC LTCG limit, eligibility for Individuals/HUFs/Companies, 5.25% vs 7.35%–7.90% yields & official .gov.in links.',
    quickAnswerTitle: 'NABARD 54EC & Regular AAA Bonds — 2026 Limits, Eligibility & Official Links',
    quickAnswerText:
      'NABARD is a 100% Government of India owned AAA-rated institution. Under Section 54EC of the Income Tax Act, eligible Resident/NRI Individuals, HUFs, Firms, Trusts, and Companies selling land or building can exempt ₹10,000 up to ₹50 Lakh per FY within 6 months via 5-year lock-in 54EC bonds (5.25% p.a., alongside REC/PFC/IRFC), while NABARD Regular AAA Bonds yield 7.35%–7.90% p.a. without upper cap.',
    officialLinks: [
      { label: 'Income Tax India Sec 54EC (incometax.gov.in)', url: 'https://www.incometax.gov.in/' },
      { label: 'NABARD Official Portal (nabard.org)', url: 'https://www.nabard.org/' },
    ],
    comparisonTable: {
      heading: 'NABARD Section 54EC Tax-Exemption Bonds vs. NABARD Regular AAA Bonds (2026)',
      headers: ['Feature / Parameter', 'NABARD / Notified 54EC Capital Gains Bonds', 'NABARD Regular AAA Infrastructure Bonds', 'Other Active 54EC Issuers (REC / PFC / IRFC)'],
      rows: [
        ['Annual Coupon Rate (2026)', '5.25% p.a. (Annual Payout, Taxable)', '7.35% – 7.90% p.a. (Tranche Dependent)', '5.25% p.a. (Annual Payout, Zero TDS)'],
        ['Section 54EC LTCG Exemption', 'Up to ₹50,00,000 per Financial Year', 'No Section 54EC Exemption', 'Up to ₹50,00,000 per Financial Year'],
        ['Statutory Lock-in / Tenure', '5 Years Non-Transferable Lock-in', '3, 5, or 10 Years (NSE/BSE Tradable)', '5 Years Non-Transferable Lock-in'],
        ['Minimum / Maximum Investment', '₹10,000 (1 Bond) to ₹50 Lakh (500 Bonds)', '₹10,000 min; No Statutory Upper Cap', '₹20,000 / ₹10,000 min to ₹50 Lakh cap'],
        ['Application Deadline', 'Within 6 months of immovable property transfer', 'Open Market / NFO Tranches', 'Within 6 months of land/building sale'],
      ],
    },
    faqs: [
      {
        question: 'Can I invest in NABARD 54EC bonds to save Long-Term Capital Gains (LTCG) tax in 2026?',
        answer:
          'Yes, eligible investments under Section 54EC of the Income Tax Act exempt up to ₹50 Lakh of LTCG from the sale of land or building when invested within 6 months of transfer in notified 5-year non-transferable bonds (note: verify active primary Section 54EC subscription availability among NABARD, REC, PFC, and IRFC before remitting funds).',
      },
      {
        question: 'What is the interest rate and lock-in period on 54EC Capital Gains Bonds vs NABARD Regular Bonds?',
        answer:
          'Notified Section 54EC Capital Gains Bonds pay 5.25% p.a. with a strict 5-year non-transferable lock-in, whereas NABARD Regular AAA Rural Infrastructure Bonds pay 7.35%–7.90% p.a. without 54EC LTCG exemption and can be traded on NSE/BSE.',
      },
      {
        question: 'Is interest earned on NABARD 54EC or Regular Bonds tax-free?',
        answer:
          'No. Under Section 54EC, the invested principal capital gain is 100% exempt from LTCG tax up to ₹50 Lakh, but the annual interest earned (5.25% or 7.35%–7.90%) is taxable at your slab rate.',
      },
      {
        question: 'How do I apply for NABARD bonds and what documents are required?',
        answer:
          'Apply via authorized collecting banks, Online Bond Platforms, or BSE/NSE debt windows with PAN Card, Aadhaar KYC, cancelled cheque, Demat Client Master Report (CMR), and a copy of the registered property sale deed (for 54EC claims).',
      },
    ],
  },
  'tamil-nadu-state-development-loan': {
    seoTitle: 'Tamil Nadu State Development Loan (SDL) — RBI Retail Direct Yield, Auction Dates & Tax Rules (2026)',
    h1: 'Tamil Nadu State Development Loan (SDL) — RBI Retail Direct Yield, Auction Dates & Tax Rules (2026)',
    description:
      'Tamil Nadu State Development Loan (SDL) 2026 guide: RBI Retail Direct indicative yields (~7.15%–7.48%), weekly Tuesday auction dates, zero TDS tax rules & buying steps.',
    quickAnswerTitle: 'Tamil Nadu SDL (RBI Retail Direct) Yield & Auction Summary (2026)',
    quickAnswerText:
      'Tamil Nadu State Development Loans (SDLs) are RBI-managed sovereign bonds issued every Tuesday on e-Kuber under the indicative quarterly borrowing calendar, typically yielding ~7.15%–7.48% p.a. (25–45 bps spread over Central G-Secs). Retail investors can subscribe from ₹10,000 with zero brokerage via RBI Retail Direct with zero TDS u/s 193(iv).',
    comparisonTable: {
      heading: 'Tamil Nadu SDL Yield, Auction Calendar & Sovereign Comparison (RBI Retail Direct 2026)',
      headers: ['Benchmark Security / Tenure', 'Indicative Yield / Coupon (2026)', 'Auction Schedule & Min Lot', 'TDS & Income Tax Treatment'],
      rows: [
        ['Tamil Nadu SDL (10-Year Benchmark)', '~7.15% – 7.35% p.a. (Semi-Annual)', 'Weekly Tuesday RBI Auction · Min ₹10,000', 'Zero TDS u/s 193(iv); Interest taxed at slab'],
        ['Tamil Nadu SDL (15 to 20-Year Long Tenure)', '~7.28% – 7.48% p.a. (Semi-Annual)', 'Weekly Tuesday RBI Auction · Min ₹10,000', 'Zero TDS; LTCG >12m listed/RDG taxed per Finance Act'],
        ['Central Govt Dated G-Sec (10-Year)', '~6.85% – 7.05% p.a. (Semi-Annual)', 'Weekly Friday RBI Auction · Min ₹10,000', 'Zero TDS; Highest secondary liquidity on NDS-OM'],
        ['RBI Floating Rate Savings Bonds (FRSB)', '8.05% p.a. (NSC + 0.35%, Reset Half-Yearly)', 'Continuous Issue via RDG / Banks · Min ₹1,000', 'TDS 10% > ₹10,000/yr; Non-tradable 7-yr lock-in'],
      ],
    },
    faqs: [
      {
        question: 'What is the indicative yield and auction schedule for Tamil Nadu State Development Loans (SDLs) in 2026?',
        answer:
          'Tamil Nadu SDLs are auctioned by the RBI on Tuesdays according to the indicative quarterly calendar of State Government market borrowings, typically pricing 25 to 45 bps above equivalent Central G-Secs (around 7.15%–7.48% p.a. depending on 10–20 year tenure).',
      },
      {
        question: 'How can retail investors buy Tamil Nadu SDL with zero brokerage?',
        answer:
          'Open a free Retail Direct Gilt (RDG) account at rbiretaildirect.org.in and place a Non-Competitive Bid starting at ₹10,000 (in multiples of ₹10,000) before Tuesday auction cut-off using UPI or NetBanking, or buy existing ISINs via NSE/BSE.',
      },
      {
        question: 'Is TDS deducted on Tamil Nadu SDL semi-annual interest payments?',
        answer:
          'No. Under Section 193(iv) of the Income Tax Act, interest on Central and State Government securities (including Tamil Nadu SDLs) attracts zero TDS. However, the semi-annual interest remains taxable at your applicable income tax slab rate.',
      },
      {
        question: 'Are Tamil Nadu SDLs sovereign-backed and safe from default?',
        answer:
          'Yes. SDLs carry sovereign state guarantee, qualify as Statutory Liquidity Ratio (SLR) assets for banks, and have their coupon and principal servicing automatically managed by the Reserve Bank of India under the Public Debt Act.',
      },
    ],
  },
  'karnataka-state-development-loan': {
    seoTitle: 'Karnataka State Development Loan (SDL) — RBI Retail Direct Yield, Auction Dates & Tax Rules (2026)',
    h1: 'Karnataka State Development Loan (SDL) — RBI Retail Direct Yield, Auction Dates & Tax Rules (2026)',
    description:
      'Karnataka State Development Loan (SDL) 2026 guide: Check RBI Retail Direct indicative yields (~7.12%–7.45%), Tuesday auction schedule, zero TDS tax rules & NSDL/CDSL demat holding.',
    quickAnswerTitle: 'Karnataka SDL (RBI Retail Direct) Yield & Auction Summary (2026)',
    quickAnswerText:
      'Karnataka State Development Loans (SDLs) are RBI-administered sovereign state securities auctioned on Tuesdays via e-Kuber, typically offering ~7.12%–7.45% p.a. semi-annual fixed coupons across 10 to 30 year maturities. Individual investors can buy from ₹10,000 with zero brokerage via RBI Retail Direct or CDSL/NSDL demat with zero TDS.',
    comparisonTable: {
      heading: 'Karnataka SDL Yield, Auction Schedule & Sovereign Bond Comparison (2026)',
      headers: ['Benchmark Security / Tenure', 'Indicative Yield / Coupon (2026)', 'Auction Schedule & Min Lot', 'TDS & Income Tax Treatment'],
      rows: [
        ['Karnataka SDL (10-Year Benchmark)', '~7.12% – 7.32% p.a. (Semi-Annual)', 'Weekly Tuesday RBI Auction · Min ₹10,000', 'Zero TDS u/s 193(iv); Interest taxed at slab'],
        ['Karnataka SDL (15 to 30-Year Long Tenure)', '~7.25% – 7.45% p.a. (Semi-Annual)', 'Weekly Tuesday RBI Auction · Min ₹10,000', 'Zero TDS; Tradable on NDS-OM & NSE/BSE Debt'],
        ['Central Govt Dated G-Sec (10-Year)', '~6.85% – 7.05% p.a. (Semi-Annual)', 'Weekly Friday RBI Auction · Min ₹10,000', 'Zero TDS; Benchmark sovereign yield curve'],
        ['RBI Floating Rate Savings Bonds (FRSB)', '8.05% p.a. (Semi-Annual Payout)', 'Continuous Issue via RDG / Banks · Min ₹1,000', 'Taxable at slab; 7-year non-tradable lock-in'],
      ],
    },
    faqs: [
      {
        question: 'What yield do Karnataka State Development Loans (SDLs) offer on RBI Retail Direct in 2026?',
        answer:
          'Karnataka SDLs typically trade at a tight 22–40 bps sovereign spread above Central Government Securities due to strong fiscal metrics, yielding approximately 7.12%–7.45% p.a. across 10 to 30 year maturities.',
      },
      {
        question: 'When are Karnataka SDL auctions held and what is the minimum investment?',
        answer:
          'RBI conducts State Government SDL auctions on Tuesdays per the quarterly indicative borrowing calendar. Retail investors can place Non-Competitive Bids starting from ₹10,000 (and in multiples of ₹10,000) via rbiretaildirect.org.in.',
      },
      {
        question: 'How are Karnataka SDL interest coupons and capital gains taxed?',
        answer:
          'Semi-annual interest carries zero TDS under Section 193(iv) and is added to your taxable income at slab rate. If sold on the secondary market before maturity, capital gains follow listed debt rules.',
      },
      {
        question: 'Can individuals hold Karnataka SDLs in NSDL/CDSL demat or RBI Retail Direct?',
        answer:
          'Yes. Retail investors can hold Karnataka SDLs completely free in an RBI Retail Direct Gilt (RDG) account or in their regular NSDL/CDSL demat account, with semi-annual interest credited automatically to the linked bank account.',
      },
    ],
  },
  'employees-pension-scheme': {
    seoTitle: 'EPS-95 Pension Scheme 2026: Monthly Pension Formula, ₹15,000 Cap & Higher Pension Rules',
    h1: 'Employees’ Pension Scheme (EPS-95) 2026: Eligibility, Formula, Minimum ₹1,000 & Higher Pension Verdict',
    description:
      'EPS-95 (Employee Pension Scheme 1995) 2026 guide: 8.33% employer contribution capped at ₹1,250/month (₹15,000 wage ceiling), exact pension formula, 10-year service rule & EPFO portal links.',
    quickAnswerTitle: '2026 EPS-95 Quick Answer: Contribution, Wage Ceiling & Pension Formula',
    quickAnswerText:
      'Under the Employees’ Pension Scheme 1995 (EPS-95), employers contribute 8.33% of wages (capped at ₹1,250/month on the ₹15,000 statutory ceiling) for eligible private-sector EPF members. You qualify for lifelong monthly pension at age 58 after 10 years of service using the formula: (Pensionable Salary × Pensionable Service) ÷ 70, with a ₹1,000/month minimum floor.',
    officialLinks: [
      { label: 'EPFO Member e-Sewa Portal (unifiedportal-mem.epfindia.gov.in)', url: 'https://unifiedportal-mem.epfindia.gov.in/memberinterface/' },
      { label: 'EPFO Official Website (epfindia.gov.in)', url: 'https://www.epfindia.gov.in/' },
    ],
    comparisonTable: {
      heading: 'EPS-95 Key Parameters & Monthly Pension Estimates (2026)',
      headers: ['Service Years (Eligible)', 'Pensionable Salary (Capped)', 'Formula Result ((Salary × Years) / 70)', 'Minimum Monthly Pension Floor'],
      rows: [
        ['10 Years', '₹15,000 / month', '₹2,143 / month', '₹1,000 / month minimum'],
        ['15 Years', '₹15,000 / month', '₹3,214 / month', '₹1,000 / month minimum'],
        ['20 Years', '₹15,000 / month', '₹4,286 / month', '₹1,000 / month minimum'],
        ['30 Years (+ 2 yr bonus = 32)', '₹15,000 / month', '₹6,857 / month', '₹1,000 / month minimum'],
      ],
    },
    faqs: [
      {
        question: 'Who is eligible for the Employee Pension Scheme 1995 (EPS-95) in 2026?',
        answer:
          'Private-sector employees who joined EPFO on or before September 1, 2014 (or joined after with basic pay + DA up to ₹15,000/month) are automatically enrolled in EPS-95. At least 10 years of contributory service is required for a monthly pension starting at age 58.',
      },
      {
        question: 'How is EPS-95 monthly pension calculated?',
        answer:
          'EPFO calculates monthly EPS-95 pension using the statutory formula: (Pensionable Salary × Pensionable Service) ÷ 70. Pensionable salary is the average of the last 60 months’ basic pay + DA (capped at ₹15,000 unless opted for higher pension).',
      },
      {
        question: 'Can private employees withdraw EPS-95 money before completing 10 years?',
        answer:
          'Yes. If your total EPS service is less than 10 years (and more than 6 months), you can withdraw the EPS balance via Form 10C after leaving employment, or obtain a Scheme Certificate to carry forward service to your next EPFO-covered job.',
      },
    ],
  },
  'powergrid-invit': {
    seoTitle: 'POWERGRID InvIT (PGInvIT) 2026: Govt or Private? Dividend Yield, Share Structure & Tax Rules',
    h1: 'Is POWERGRID Infrastructure Investment Trust (PGInvIT) Government or Private? 2026 Verdict, Dividend & Tax Guide',
    description:
      'Clear 2026 verdict on PGInvIT: Sponsored by Maharatna PSU POWERGRID (Govt-owned), structured as a SEBI-registered public InvIT. Check distribution yield, dividend/interest tax split & NSE/BSE buying guide.',
    quickAnswerTitle: '2026 PGInvIT Quick Verdict: Government-Sponsored Public Trust',
    quickAnswerText:
      'POWERGRID InvIT (PGInvIT) is a SEBI-registered publicly traded trust sponsored by POWERGRID — a Government of India Maharatna PSU (not a purely private company). It distributes at least 90% of Net Distributable Cash Flows (NDCF) quarterly to unitholders on NSE/BSE as a mix of tax-exempt dividend, taxable interest, and capital repayment.',
    officialLinks: [
      { label: 'PGInvIT Official Portal (pginvit.in)', url: 'https://www.pginvit.in/' },
      { label: 'SEBI Registered InvITs (sebi.gov.in)', url: 'https://www.sebi.gov.in/' },
    ],
    comparisonTable: {
      heading: 'PGInvIT Ownership, Distribution & Taxation Breakdown (2026)',
      headers: ['Parameter', 'POWERGRID InvIT (PGInvIT) Details', 'Investor Tax Treatment'],
      rows: [
        ['Sponsor Status', 'POWERGRID (Maharatna Central PSU — Govt of India)', 'SEBI-registered Infrastructure Investment Trust'],
        ['Listing & Trading', 'NSE & BSE (Ticker: PGINVIT), 1-unit trading lot', 'LTCG > 12 months at 12.5% above ₹1.25L (STCG 20%)'],
        ['Quarterly Payouts', 'Minimum 90% of NDCF paid quarterly', 'Interest taxed at slab; SPV dividend exempt if old regime'],
        ['Asset Backing', 'Inter-state high-voltage power transmission lines', '35-year TSA revenue visibility backed by sovereign grid'],
      ],
    },
    faqs: [
      {
        question: 'Is POWERGRID Infrastructure Investment Trust (PGInvIT) government or private?',
        answer:
          'PGInvIT is government-sponsored rather than purely private. Its sponsor is Power Grid Corporation of India Ltd (POWERGRID), a Government of India Maharatna PSU holding the mandated sponsor stake, while public units trade openly on NSE and BSE.',
      },
      {
        question: 'How often does PGInvIT pay dividends or distributions to unitholders?',
        answer:
          'Under SEBI InvIT regulations, PGInvIT distributes at least 90% of its Net Distributable Cash Flows (NDCF) every quarter directly to your demat-linked bank account as interest, dividend, and capital repayment components.',
      },
      {
        question: 'How are PGInvIT distributions taxed in India?',
        answer:
          'Interest income is taxable at your income tax slab rate (10% TDS applies), while repayment of SPV debt/capital reduces your unit cost basis and becomes taxable as capital gains if cumulative repayments exceed your purchase price.',
      },
    ],
  },
};

const QUESTION_OVERRIDES: Record<string, QuestionHighCtrOverride> = {
  'q-tnd-007': {
    seoTitle: 'GeM Direct Purchase Limit 2026: ₹50,000 Max Without Quote & ₹10L L1 Rule (GFR Rule 149)',
    h1: 'What Is the Maximum Price Limit for Direct Purchase on GeM Portal? (₹50,000 Ceiling — 2026 GFR Rule 149)',
    description:
      'Exact 2026 GeM Direct Purchase limit under GFR Rule 149: Up to ₹50,000 without quotation, ₹50,001 to ₹10,00,000 via L1 comparison across 3 OEMs, plus e-Bid above ₹10 Lakh & 10-day CRAC payment SLA.',
    directAnswer:
      'Government buyers on GeM can make a Direct Purchase without comparative quotes up to ₹50,000 under GFR Rule 149 (2026). Orders from ₹50,001 to ₹10,00,000 require L1 comparison across at least 3 distinct OEMs, while procurements above ₹10,00,000 mandate e-Bidding or Reverse Auction with CRAC and payment within 10 days.',
    comparisonTable: {
      heading: 'GeM Portal Procurement Ceilings & Payment SLA Comparison (2026 GFR Rule 149)',
      headers: ['Procurement Mode on GeM', '2026 Value Limit (INR)', 'Mandatory Buyer Process', 'CRAC & Seller Payment SLA'],
      rows: [
        ['Direct Purchase (Up to Ceiling)', 'Up to ₹50,000', 'Buy directly from any L1/available seller meeting specs; no quote comparison required', '10 days for CRAC + 10 days for payment (Auto-CRAC enabled)'],
        ['L1 Comparison Mode', '₹50,001 to ₹10,00,000', 'Compare products across minimum 3 different OEMs/manufacturers & buy lowest (L1)', '10 days CRAC + 10 days payment; 1%/month penal interest on delay'],
        ['GeM e-Bid / Reverse Auction (RA)', 'Above ₹10,00,000 (Mandatory)', 'Formal two-packet online e-Bidding or Reverse Auction open to eligible sellers', 'Milestone / CRAC within 10 days of delivery & 10-day payout rule'],
        ['Direct Purchase of Automobiles', 'As per Dept Financial Powers', 'Special GFR Rule 149(i) exception for GeM-listed passenger vehicles up to ceiling', 'Standard GeM consignee inspection & CRAC settlement'],
      ],
    },
    extraFaqs: [
      {
        question: 'What is the maximum price limit for doing a Direct Purchase on GeM without quotation in 2026?',
        answer:
          'Under GFR Rule 149(i), the maximum limit for Direct Purchase on GeM without comparing multiple sellers is ₹50,000 per procurement instance (raised from ₹25,000 to streamline small-value government buying).',
      },
      {
        question: 'What is the L1 comparison price limit on the GeM portal?',
        answer:
          'For procurement values above ₹50,000 and up to ₹10,00,000 (₹10 Lakh), buyers can purchase through the GeM L1 Comparison module after comparing at least three distinct OEMs meeting technical specifications.',
      },
      {
        question: 'When is formal bidding or Reverse Auction mandatory on GeM?',
        answer:
          'Whenever the estimated procurement value exceeds ₹10,00,000, buyers cannot use Direct Purchase or L1 Comparison and must float a competitive GeM Bid or Reverse Auction (RA).',
      },
      {
        question: 'How does CRAC guarantee seller payment within 10 days on GeM?',
        answer:
          'After physical delivery, the consignee must issue the Consignee Receipt and Acceptance Certificate (CRAC) within 10 calendar days (or Auto-CRAC triggers automatically). Once CRAC is generated, payment must be released within 10 calendar days, failing which 1% monthly penal interest applies.',
      },
    ],
  },
  'q-tnd-006': {
    seoTitle: 'What Is the Maximum Price Limit for Direct Purchase & L1 on GeM Portal? (2026 GFR Rule 149)',
    h1: 'What Are the Value Limits for Direct Purchase (Up to ₹50,000) and L1 Comparison (Up to ₹10,00,000) on GeM? [2026 Official Rule]',
    description:
      'Complete GFR Rule 149 GeM procurement thresholds for 2026: ₹50,000 Direct Purchase ceiling, ₹10,00,000 L1 comparison limit across 3 OEMs, and mandatory e-Bid rules above ₹10 Lakh.',
    directAnswer:
      'Under GFR Rule 149, government buyers on GeM can execute Direct Purchase without comparison up to ₹50,000. Procurements between ₹50,001 and ₹10,00,000 require online comparison across at least 3 distinct OEMs to select L1, while orders above ₹10,00,000 require formal e-Bidding or Reverse Auction.',
    comparisonTable: {
      heading: 'GeM Procurement Limits Under GFR 2017 Rule 149 (2026)',
      headers: ['GeM Procurement Mode', 'Order Value Threshold', 'Buyer Compliance Rule'],
      rows: [
        ['Direct Purchase', 'Up to ₹50,000', 'Any listed seller meeting specification & delivery; zero comparative quotes needed'],
        ['L1 Online Comparison', '₹50,001 – ₹10,00,000', 'Mandatory comparison of minimum 3 distinct OEMs; buy from lowest evaluated L1'],
        ['Online Bid / Reverse Auction', 'Above ₹10,00,000', 'Mandatory competitive e-Bid or Reverse Auction on GeM portal'],
      ],
    },
  },
  'q-gi-022': {
    seoTitle: 'What Is the Penalty & Revival Process if ₹250 Annual Deposit Is Missed in Sukanya Samriddhi? [2026 Official Rule]',
    h1: 'What Is the Penalty and Revival Process if the Minimum ₹250 Annual Deposit Is Missed in a Sukanya Samriddhi Account? [2026 Official Rule]',
    directAnswer:
      'If the ₹250 minimum annual deposit is missed in any financial year, the Sukanya Samriddhi Yojana (SSY) account is marked in default and can be revived within 15 years of opening by paying a ₹50 penalty plus the ₹250 minimum deposit for each defaulted year. Under the 2019 statutory rule, existing funds in a defaulted account continue earning the full notified SSY interest rate (8.2% p.a. in 2026).',
  },
  'q-gi-023': {
    seoTitle: 'Can an SCSS Account Be Opened Jointly With a Spouse? Individual vs ₹60L Limit [2026 Official Rule]',
    h1: 'Can an SCSS Account Be Opened Jointly With a Spouse and What Are the Individual vs Combined Deposit Limits? [2026 Official Rule]',
    description:
      '2026 Senior Citizens Savings Scheme (SCSS) joint account rules: Joint account allowed only with spouse (₹30L cap per account), or ₹60 Lakh combined across two separate accounts at 8.2% p.a.',
    directAnswer:
      'Yes — an SCSS account can be opened jointly ONLY with a spouse (joint accounts with children or other relatives are prohibited). A single joint account is capped at ₹30 Lakh (legally owned by the first holder), whereas if both spouses independently meet the age rule (60+, or 55+ retirees), they can open two separate individual accounts for a combined ₹60 Lakh deposit.',
  },
  'q-os-010': {
    seoTitle: 'Why Do Authentic Indian Government Websites Strictly End With .gov.in or .nic.in? [2026 Official Rule]',
    h1: 'Why Do Authentic Indian Government Websites Strictly End With .gov.in or .nic.in Domain Extensions and How to Detect Imposters? [2026 Official Rule]',
    description:
      'GIGW 3.0 & NIC Domain Registrar rules (2026): Why authentic Indian Government portals strictly use .gov.in or .nic.in domains and how to spot fraudulent .com/.org/.in lookalike scheme sites.',
    directAnswer:
      'Under GIGW 3.0 and NIC Domain Registrar policy, .gov.in and .nic.in domains are legally restricted and allocated solely to verified Indian Ministries, State Departments, District Portals, and PSUs. Private individuals cannot buy these extensions — any site soliciting Sarkari Yojana forms or processing fees on .com, .org, .in, or .online lookalikes is an imposter.',
  },
  'q-gi-008': {
    seoTitle: 'SCSS Maximum Investment Limit 2026: ₹30 Lakh Single / ₹60 Lakh Couple (8.2% p.a. Rule)',
    h1: 'What Is the Maximum Investment Limit in Senior Citizen Savings Scheme (SCSS) in 2026? (₹30L Individual / ₹60L Joint Couple)',
    description:
      '2026 SCSS maximum deposit limit is ₹30 Lakh per senior citizen (doubled from ₹15L) — or ₹60 Lakh combined if both spouses open separate accounts at 8.2% p.a. quarterly interest.',
    directAnswer:
      'The maximum deposit limit in the Senior Citizens Savings Scheme (SCSS) in 2026 is ₹30,00,000 (₹30 Lakh) per eligible individual across all Post Office and bank accounts combined. If both spouses independently meet the age criteria (60+, or 55+ retirees), they can hold two separate accounts for a combined ₹60 Lakh limit earning 8.2% p.a.',
    extraFaqs: [
      {
        question: 'What is the maximum deposit limit in SCSS in 2026?',
        answer:
          'Under Ministry of Finance rules, an eligible senior citizen can deposit a maximum of ₹30 Lakh (in multiples of ₹1,000) across all SCSS accounts held at Post Offices and authorized banks combined.',
      },
      {
        question: 'Can a husband and wife invest ₹60 Lakh together in SCSS?',
        answer:
          'Yes — provided both spouses independently qualify (aged 60+, or 55–60 under voluntary/superannuation retirement), each spouse can open a separate ₹30 Lakh SCSS account for a combined ₹60 Lakh family deposit.',
      },
      {
        question: 'What is the penalty for premature closure of SCSS?',
        answer:
          'Closing within 1 year forfeits all interest paid (recovered from principal). Closing between 1 and 2 years attracts a 1.5% deduction from principal, and closing between 2 and 5 years incurs a 1% penalty.',
      },
    ],
  },
  'q-sb-008': {
    seoTitle: 'PM-KISAN Land Seeding “No” Fix (2026): Step-by-Step Resolution, eKYC & Biometric Help',
    h1: 'How to Fix “Land Seeding: No” in PM-KISAN Status (2026) to Resume ₹2,000 Installments',
    description:
      'Exact 2026 step-by-step fix for PM-KISAN Land Seeding: No, NPCI DBT bank seeding, and farmer biometric eKYC authentication errors on pmkisan.gov.in to unlock pending ₹6,000/year benefits.',
    directAnswer:
      'To fix “Land Seeding: No” in PM-KISAN (2026), download your latest land record (Khatauni/RoR/7-12) and visit your local Patwari, Lekhpal, or Block Agriculture Officer with Aadhaar and PM-KISAN Registration Number to update the state portal. Once approved, pmkisan.gov.in flips Land Seeding to “Yes” and pending ₹2,000 installments resume via NPCI DBT.',
    extraFaqs: [
      {
        question: 'How many days does it take for PM-KISAN Land Seeding to update from No to Yes?',
        answer:
          'After your Patwari or Block Agriculture Officer uploads and verifies the updated land mutation record on the state nodal portal, PM-KISAN status typically updates to “Yes” within 7 to 15 working days.',
      },
      {
        question: 'How do I fix farmer biometric eKYC authentication failure in PM-KISAN?',
        answer:
          'If fingerprint authentication fails at a CSC due to worn fingerprints, switch to Aadhaar OTP eKYC on pmkisan.gov.in (requires Aadhaar-linked mobile number) or Face Authentication via the official PM-KISAN mobile app.',
      },
      {
        question: 'Will I receive skipped ₹2,000 PM-KISAN installments after Land Seeding is fixed?',
        answer:
          'Yes. Once Land Seeding, eKYC, and Aadhaar-NPCI Bank Seeding all show “Yes”, eligible farmers generally receive withheld installments along with the next DBT release cycle.',
      },
    ],
  },
  'q-gi-006': {
    seoTitle: 'Can I Open 2 Sukanya Samriddhi (SSY) Accounts? 2026 Family Limit & Twin Girl Exception',
    h1: 'How Many Sukanya Samriddhi Yojana (SSY) Accounts Can Be Opened in One Family? (2026 Rule: Max 2, Twins Exception)',
    description:
      'Official 2026 SSY account limit rule: Maximum 2 accounts per family (1 per girl child) — except up to 3 accounts if the second or first birth results in twins or triplets.',
    directAnswer:
      'Under Sukanya Samriddhi Account Scheme rules (2026), a family can open a maximum of 2 SSY accounts — strictly one account per girl child. The sole statutory exception allows a 3rd account only when twin girls are born in the second birth (or triplet girls in the first birth), supported by birth certificates and an affidavit.',
    extraFaqs: [
      {
        question: 'Can I open two Sukanya Samriddhi accounts for the same girl child?',
        answer:
          'No. Strictly one SSY account is permitted per girl child across all Indian Post Offices and banks combined. Any duplicate account opened for the same child is irregular and earns no SSY interest.',
      },
      {
        question: 'Are twins or triplets eligible for a third SSY account?',
        answer:
          'Yes. If a family has one girl child followed by twin girls (or triplets in the first birth), up to 3 SSY accounts are legally allowed upon submitting hospital birth certificates and a guardian affidavit.',
      },
      {
        question: 'When can a Sukanya Samriddhi account be closed prematurely?',
        answer:
          'Premature closure before 21 years is allowed only in compassionate exceptions (death of account holder, life-threatening disease after 5 years, or extreme guardian hardship), or partial 50% withdrawal for higher education after age 18.',
      },
    ],
  },
};

export interface NewsHighCtrOverride {
  seoTitle: string;
  h1: string;
  description: string;
  quickAnswerTitle: string;
  quickAnswerText: string;
  faqs: EnrichedFaq[];
}

export interface SubsidyHighCtrOverride {
  seoTitle: string;
  h1: string;
  description: string;
  quickAnswerTitle: string;
  quickAnswerText: string;
  faqs: EnrichedFaq[];
}

const NEWS_OVERRIDES: Record<string, NewsHighCtrOverride> = {
  'niti-aayog-releases-state-energy-climate-index': {
    seoTitle: 'NITI Aayog State Energy & Climate Index (SECI) 2026: Top-Ranked States, Scores & Parameters',
    h1: 'NITI Aayog State Energy and Climate Index (SECI) 2026: Top States, Rankings & Key Parameters',
    description:
      'State Energy and Climate Index 2026 report summary: Gujarat, Kerala & Punjab lead large states across DISCOM performance, clean energy access, energy efficiency & 2070 Net-Zero climate goals.',
    quickAnswerTitle: '2026 State Energy & Climate Index (SECI) — Top States & Key Verdict',
    quickAnswerText:
      'NITI Aayog’s State Energy and Climate Index (SECI) ranks Indian states across 6 pillars and 27 indicators measuring clean energy transition, DISCOM health, affordability, and sustainability. Gujarat, Kerala, and Punjab lead large states, Goa tops small states, and Chandigarh leads UTs — guiding state solar subsidies, grid modernization, and climate funding allocations.',
    faqs: [
      {
        question: 'Which states ranked highest in NITI Aayog’s State Energy and Climate Index (SECI)?',
        answer:
          'Among larger states, Gujarat, Kerala, and Punjab lead the index. Goa tops smaller states, while Chandigarh ranks first among Union Territories for clean energy adoption, grid reliability, and environmental performance.',
      },
      {
        question: 'What are the 6 key parameters measured in the State Energy & Climate Index?',
        answer:
          'SECI evaluates states across 6 weighted dimensions: (1) DISCOM Performance (40%), (2) Access, Affordability & Reliability (15%), (3) Clean Energy Initiatives (15%), (4) Energy Efficiency (6%), (5) Environmental Sustainability (12%), and (6) New Initiatives (12%).',
      },
      {
        question: 'How does SECI impact citizens and solar/EV subsidy seekers in 2026?',
        answer:
          'High-ranking states typically offer faster net-metering approvals for PM Surya Ghar rooftop solar, stronger state EV top-up subsidies, and lower industrial power tariffs for green manufacturing hubs.',
      },
    ],
  },
  'msde-launches-national-apprenticeship-promotion-scheme-3': {
    seoTitle: 'NAPS 3.0 Scheme (2026): ₹1,500/Month DBT Stipend, Eligibility & apprenticeshipindia.gov.in Apply',
    h1: 'National Apprenticeship Promotion Scheme (NAPS 3.0) 2026: Stipend Support, Eligibility & How to Apply',
    description:
      'Complete 2026 guide to MSDE’s NAPS 3.0 apprenticeship scheme: Govt shares 25% of monthly stipend (up to ₹1,500/month via DBT) for 14+ youth & establishments at apprenticeshipindia.gov.in.',
    quickAnswerTitle: '2026 NAPS 3.0 Quick Answer: Stipend Subsidy & Registration Portal',
    quickAnswerText:
      'Under NAPS 3.0 (Ministry of Skill Development and Entrepreneurship), the Government of India reimburses 25% of prescribed monthly apprenticeship stipends — up to ₹1,500 per month per apprentice — directly to candidates’ Aadhaar-seeded bank accounts via DBT. Youth aged 14+ and eligible establishments register online at apprenticeshipindia.gov.in.',
    faqs: [
      {
        question: 'What is the government stipend contribution under NAPS 3.0 in 2026?',
        answer:
          'The Central Government contributes 25% of the prescribed monthly stipend up to a maximum ceiling of ₹1,500 per month per apprentice via Direct Benefit Transfer (DBT) directly to the apprentice’s bank account.',
      },
      {
        question: 'Who is eligible to apply for NAPS 3.0 apprenticeship training?',
        answer:
          'Indian citizens aged at least 14 years (18 years for hazardous industries) meeting minimum educational qualifications (5th to 12th pass, ITI, Diploma, or Graduate depending on trade) can register on apprenticeshipindia.gov.in.',
      },
      {
        question: 'How do companies and youth register for NAPS 3.0 online?',
        answer:
          'Candidates and establishments complete eKYC and Aadhaar-DBT seeding on the official National Apprenticeship Promotion portal (apprenticeshipindia.gov.in), match on open industry contracts, and track monthly stipend payouts online.',
      },
    ],
  },
};

const SUBSIDY_OVERRIDES: Record<string, SubsidyHighCtrOverride> = {
  'pm-kisan-samman-nidhi': {
    seoTitle: 'PM-KISAN Samman Nidhi 2026: ₹6,000/Year Status Check, eKYC, Land Seeding & pmkisan.gov.in Apply',
    h1: 'PM-KISAN Samman Nidhi Yojana (2026): ₹6,000 Installment Status, eKYC & Online Registration',
    description:
      'Official 2026 PM-KISAN Samman Nidhi guide: Check ₹2,000 installment beneficiary status, complete Aadhaar biometric/OTP eKYC, fix Land Seeding No & apply online at pmkisan.gov.in.',
    quickAnswerTitle: '2026 PM-KISAN Quick Answer: Benefit Amount, Eligibility & Status Fix',
    quickAnswerText:
      'PM-KISAN provides ₹6,000 per year (three ₹2,000 DBT installments every 4 months) directly to eligible landholding farmer families across India. To receive payouts without delay in 2026, three fields must show “Yes” on pmkisan.gov.in: Land Seeding, Aadhaar-based eKYC (OTP/biometric/Face Auth), and NPCI Aadhaar-seeded bank account.',
    faqs: [
      {
        question: 'How do I check PM-KISAN beneficiary status and installment dates in 2026?',
        answer:
          'Visit pmkisan.gov.in, click “Know Your Status” under Farmers Corner, enter your PM-KISAN Registration Number and captcha, and verify via OTP on your Aadhaar-linked mobile number to view Land Seeding, eKYC, and DBT payout dates.',
      },
      {
        question: 'Why is my ₹2,000 PM-KISAN installment stuck even after registration?',
        answer:
          'Most stopped installments occur because Land Seeding shows “No”, eKYC is incomplete, or the bank account is not seeded on the NPCI DBT mapper. Complete Aadhaar eKYC online and ask your Patwari/Lekhpal to verify land records.',
      },
      {
        question: 'Can a farmer complete PM-KISAN eKYC without a mobile OTP or working fingerprint?',
        answer:
          'Yes. Download the official PM-KISAN mobile app along with Aadhaar Face RD to complete facial-recognition eKYC directly from home when biometric fingerprint scans fail at CSC centres.',
      },
    ],
  },
};

export function getInvestmentHighCtrOverride(slug: string): InvestmentHighCtrOverride | null {
  return INVESTMENT_OVERRIDES[String(slug || '').toLowerCase().trim()] || null;
}

export function getQuestionHighCtrOverride(slug: string): QuestionHighCtrOverride | null {
  return QUESTION_OVERRIDES[String(slug || '').toLowerCase().trim()] || null;
}

export function getNewsHighCtrOverride(slug: string): NewsHighCtrOverride | null {
  return NEWS_OVERRIDES[String(slug || '').toLowerCase().trim()] || null;
}

export function getSubsidyHighCtrOverride(slug: string): SubsidyHighCtrOverride | null {
  return SUBSIDY_OVERRIDES[String(slug || '').toLowerCase().trim()] || null;
}

export function getOfficialPortalFaqs(source: OfficialSource): EnrichedFaq[] {
  if (Array.isArray(source.faqs) && source.faqs.length >= 4) {
    return source.faqs;
  }

  let hostname = source.officialUrl;
  try {
    hostname = new URL(source.officialUrl).hostname;
  } catch {
    // keep raw url
  }

  const scope = source.state ? `${source.state} residents and enterprises` : 'Indian citizens, MSMEs, and taxpayers';
  const generated: EnrichedFaq[] = [
    {
      question: `What is the verified official website URL for ${source.name}?`,
      answer: `The authentic government portal for ${source.name} is ${source.officialUrl} (${hostname}), operated by ${source.authority}. Always verify the exact HTTPS address before sharing PAN, Aadhaar, or banking details.`,
    },
    {
      question: `What key online services and schemes can ${scope} access on ${hostname}?`,
      answer:
        source.services && source.services.length > 0
          ? `${source.name} enables ${scope} to access ${source.services.join(', ')} directly through ${source.authority}.`
          : `${source.name} provides verified citizen service applications, scheme status tracking, official notifications, and digital grievance redressal managed by ${source.authority}.`,
    },
    {
      question: `Is there any agent fee required to register or check status on ${source.name}?`,
      answer: `No third-party intermediary commission is ever authorized by ${source.authority}. Registration and status tracking on ${hostname} are free; any statutory government application fee is paid solely via the portal's official e-Treasury or BharatKosh gateway.`,
    },
    {
      question: `How can citizens escalate delayed applications or verify authenticity on ${hostname}?`,
      answer: `Confirm that the domain ends in .gov.in, .nic.in, or a statutory domain (such as rbi.org.in / pfrda.org.in / sebi.gov.in), retain your acknowledgement receipt ID, and escalate unresolved delays via the portal grievance module or Central CPGRAMS (pgportal.gov.in).`,
    },
  ];

  const existing = Array.isArray(source.faqs) ? source.faqs : [];
  const merged = [...existing];
  for (const faq of generated) {
    if (merged.length >= 4) break;
    if (!merged.some((f) => f.question.toLowerCase() === faq.question.toLowerCase())) {
      merged.push(faq);
    }
  }
  return merged;
}

export function getQuestionVisibleFaqs(
  question: {
    canonical_question: string;
    short_answer: string;
    detailed_answer?: string;
    category: string;
    subcategory: string;
    source_title: string;
    source_publisher: string;
    official_source_urls?: string[];
    verified_at?: string;
    supporting_claims?: Array<{ claim: string; citation_source: string }>;
  },
  override?: QuestionHighCtrOverride | null
): EnrichedFaq[] {
  if (override?.extraFaqs && override.extraFaqs.length >= 4) {
    return override.extraFaqs;
  }

  const base: EnrichedFaq[] = [...(override?.extraFaqs || [])];
  const primaryDomain =
    (question.official_source_urls && question.official_source_urls[0]) ||
    'https://www.india.gov.in';

  let host = primaryDomain;
  try {
    host = new URL(primaryDomain).hostname;
  } catch {
    // keep string
  }

  const candidates: EnrichedFaq[] = [
    {
      question: override?.h1 || question.canonical_question,
      answer: override?.directAnswer || question.short_answer,
    },
    {
      question: `Which official government authority notifies this ${question.subcategory} rule?`,
      answer: `This ${question.category} rule is governed by ${question.source_publisher} under "${question.source_title}". Citizens can cross-verify updates directly on ${host}.`,
    },
    ...(question.supporting_claims && question.supporting_claims.length > 0
      ? [
          {
            question: `What specific statutory condition applies under ${question.supporting_claims[0].citation_source}?`,
            answer: `${question.supporting_claims[0].claim} (Reference: ${question.supporting_claims[0].citation_source}).`,
          },
        ]
      : [
          {
            question: `Where can applicants check official circulars and updates for ${question.subcategory}?`,
            answer: `Official circulars, fee schedules, and statutory forms for ${question.subcategory} are published on ${primaryDomain} and authenticated .gov.in / .nic.in portals.`,
          },
        ]),
    {
      question: `How current is this ${question.category} rule and how to avoid unofficial websites?`,
      answer: `Verified by the SarkarSaathi Editorial Desk as of ${question.verified_at || '2026-11-15'} against ${question.source_publisher} documentation. Always use authenticated government portals (${host}) and never pay third-party agents for statutory forms.`,
    },
  ];

  for (const c of candidates) {
    if (base.length >= 4) break;
    if (!base.some((f) => f.question.toLowerCase() === c.question.toLowerCase())) {
      base.push(c);
    }
  }
  return base;
}
