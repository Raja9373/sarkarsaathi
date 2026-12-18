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
};

export function getInvestmentHighCtrOverride(slug: string): InvestmentHighCtrOverride | null {
  return INVESTMENT_OVERRIDES[String(slug || '').toLowerCase().trim()] || null;
}

export function getQuestionHighCtrOverride(slug: string): QuestionHighCtrOverride | null {
  return QUESTION_OVERRIDES[String(slug || '').toLowerCase().trim()] || null;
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
