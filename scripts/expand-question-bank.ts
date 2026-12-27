import * as fs from 'fs';
import * as path from 'path';

// Load existing baseline
const existingPath = path.resolve('./research/question_bank.json');
const baselineData = JSON.parse(fs.readFileSync(existingPath, 'utf8'));

console.log(`Loaded ${baselineData.length} baseline records.`);

// New high-fidelity verified questions
const newQuestions = [
  // ==========================================
  // CATEGORY 1: Government Investments (Q-GI-016 to Q-GI-030)
  // ==========================================
  {
    question_id: "Q-GI-016",
    canonical_question: "When can an account holder take a loan against their PPF account and what is the maximum loan limit?",
    normalized_question: "when can an account holder take a loan against their ppf account and what is the maximum loan limit",
    alternate_phrasings: [
      "How to calculate the maximum loan amount allowed on a PPF account?",
      "PPF account par loan kab aur kitna mil sakta hai?",
      "Can I take a loan against PPF in the 3rd year and how much?"
    ],
    category: "Government Investments",
    subcategory: "Public Provident Fund (PPF)",
    search_intent: "eligibility_check",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/ppf",
    related_question_ids: ["Q-GI-001", "Q-GI-004", "Q-GI-017", "Q-CALC-005"],
    relationships: {
      broader_question: "Q-GI-001",
      narrower_questions: ["Q-GI-017"],
      comparison_questions: [],
      eligibility_question: "Q-GI-016",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-005",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-017",
    canonical_question: "What is the interest rate charged on a PPF loan and what penalty applies if it is not repaid within 36 months?",
    normalized_question: "what is the interest rate charged on a ppf loan and what penalty applies if it is not repaid within 36 months",
    alternate_phrasings: [
      "What happens if PPF loan is not repaid within 3 years?",
      "PPF loan repayment time period aur interest rate kya hai?",
      "Is PPF loan interest 1 percent or 6 percent if delayed?"
    ],
    category: "Government Investments",
    subcategory: "Public Provident Fund (PPF)",
    search_intent: "calculation",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/ppf",
    related_question_ids: ["Q-GI-016", "Q-CALC-006"],
    relationships: {
      broader_question: "Q-GI-016",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-006",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-018",
    canonical_question: "What options are available upon maturity of a PPF account after 15 years?",
    normalized_question: "what options are available upon maturity of a ppf account after 15 years",
    alternate_phrasings: [
      "Can I extend PPF after 15 years without making further deposits?",
      "PPF 15 saal pura hone ke baad kya kare?",
      "What are the withdrawal rules if PPF is extended with or without contribution?"
    ],
    category: "Government Investments",
    subcategory: "Public Provident Fund (PPF)",
    search_intent: "informational",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/ppf",
    related_question_ids: ["Q-GI-001", "Q-GI-019"],
    relationships: {
      broader_question: "Q-GI-001",
      narrower_questions: ["Q-GI-019"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-GI-019",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-001",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-019",
    canonical_question: "What is the procedure and deadline to extend a PPF account with contributions using Form H or Form 4?",
    normalized_question: "what is the procedure and deadline to extend a ppf account with contributions using form h or form 4",
    alternate_phrasings: [
      "Within how many months must Form H be submitted to extend PPF with deposits?",
      "PPF account extend karne ke liye form h kab jama karna hota hai?",
      "What happens if I deposit money in PPF after 15 years without submitting Form H?"
    ],
    category: "Government Investments",
    subcategory: "Public Provident Fund (PPF)",
    search_intent: "transactional",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/ppf",
    related_question_ids: ["Q-GI-018"],
    relationships: {
      broader_question: "Q-GI-018",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-GI-019",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: "Q-GI-019",
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-020",
    canonical_question: "Under what conditions is premature closure of a Sukanya Samriddhi Yojana (SSY) account allowed before 21 years?",
    normalized_question: "under what conditions is premature closure of a sukanya samriddhi yojana ssy account allowed before 21 years",
    alternate_phrasings: [
      "Can Sukanya Samriddhi account be closed before maturity on medical grounds?",
      "Sukanya Samriddhi Yojana account ko premature band kab kar sakte hain?",
      "What is the penalty rate if SSY is closed prematurely after 5 years?"
    ],
    category: "Government Investments",
    subcategory: "Sukanya Samriddhi Yojana (SSY)",
    search_intent: "eligibility_check",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/ssy",
    related_question_ids: ["Q-GI-005", "Q-GI-007", "Q-GI-021"],
    relationships: {
      broader_question: "Q-GI-007",
      narrower_questions: ["Q-GI-021"],
      comparison_questions: [],
      eligibility_question: "Q-GI-020",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-002",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-021",
    canonical_question: "When and how much can be partially withdrawn from a Sukanya Samriddhi account for higher education?",
    normalized_question: "when and how much can be partially withdrawn from a sukanya samriddhi account for higher education",
    alternate_phrasings: [
      "Can 50 percent be withdrawn from SSY once girl turns 18 or passes 10th standard?",
      "Sukanya Samriddhi Yojana se padhai ke liye paise kab nikal sakte hain?",
      "What documents are needed for SSY partial withdrawal for college admission?"
    ],
    category: "Government Investments",
    subcategory: "Sukanya Samriddhi Yojana (SSY)",
    search_intent: "transactional",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/ssy",
    related_question_ids: ["Q-GI-020", "Q-CALC-002"],
    relationships: {
      broader_question: "Q-GI-020",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-GI-021",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-002",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-022",
    canonical_question: "What is the penalty and revival process if the minimum ₹250 annual deposit is missed in a Sukanya Samriddhi account?",
    normalized_question: "what is the penalty and revival process if the minimum 250 annual deposit is missed in a sukanya samriddhi account",
    alternate_phrasings: [
      "How to reactivate a defaulted SSY account?",
      "Sukanya Samriddhi me ₹250 saal ka na jama karne par kya hota hai?",
      "Is interest still credited on a defaulted Sukanya Samriddhi account?"
    ],
    category: "Government Investments",
    subcategory: "Sukanya Samriddhi Yojana (SSY)",
    search_intent: "status_tracking",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/ssy",
    related_question_ids: ["Q-GI-005"],
    relationships: {
      broader_question: "Q-GI-005",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: "Q-GI-022",
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-023",
    canonical_question: "Can an SCSS account be opened jointly with a spouse and what are the individual vs combined deposit limits?",
    normalized_question: "can an scss account be opened jointly with a spouse and what are the individual vs combined deposit limits",
    alternate_phrasings: [
      "Can husband and wife both invest ₹30 lakh each in SCSS?",
      "SCSS joint account spouse ke sath kholne ke niyam kya hain?",
      "Who owns the deposit in an SCSS joint account if the primary holder passes away?"
    ],
    category: "Government Investments",
    subcategory: "Senior Citizen Savings Scheme (SCSS)",
    search_intent: "eligibility_check",
    audience: "senior_citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/scss",
    related_question_ids: ["Q-GI-008", "Q-GI-009"],
    relationships: {
      broader_question: "Q-GI-008",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-GI-023",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-008",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-024",
    canonical_question: "What penalty is deducted if a Senior Citizen Savings Scheme (SCSS) account is closed prematurely before 5 years?",
    normalized_question: "what penalty is deducted if a senior citizen savings scheme scss account is closed prematurely before 5 years",
    alternate_phrasings: [
      "What is the deduction for premature closure of SCSS in year 1 vs year 2?",
      "SCSS account time se pehle band karne par kitna deduction lagta hai?",
      "Can SCSS be closed prematurely after extension period?"
    ],
    category: "Government Investments",
    subcategory: "Senior Citizen Savings Scheme (SCSS)",
    search_intent: "informational",
    audience: "senior_citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/scss",
    related_question_ids: ["Q-GI-008"],
    relationships: {
      broader_question: "Q-GI-008",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-008",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-025",
    canonical_question: "Can a National Savings Certificate (NSC) be pledged as security for bank loans and who is authorized to accept the pledge?",
    normalized_question: "can a national savings certificate nsc be pledged as security for bank loans and who is authorized to accept the pledge",
    alternate_phrasings: [
      "How to pledge NSC certificate to bank for availing loan?",
      "NSC ko bank me girvi rakh kar loan kaise le?",
      "Which authorities can accept pledged National Savings Certificates?"
    ],
    category: "Government Investments",
    subcategory: "Small Savings Certificates (NSC, KVP)",
    search_intent: "transactional",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/nsc",
    related_question_ids: ["Q-GI-014", "Q-GI-026"],
    relationships: {
      broader_question: "Q-GI-014",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-GI-025",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-026",
    canonical_question: "How is interest on National Savings Certificate (NSC) taxed annually and does accrued interest qualify for Section 80C deduction?",
    normalized_question: "how is interest on national savings certificate nsc taxed annually and does accrued interest qualify for section 80c deduction",
    alternate_phrasings: [
      "Is NSC interest taxable on accrual basis or maturity under Old vs New Tax Regime?",
      "NSC ke byaj par income tax kaise lagta hai?",
      "Why is the 5th year interest on NSC not eligible for 80C reinvestment benefit?"
    ],
    category: "Government Investments",
    subcategory: "Small Savings Certificates (NSC, KVP)",
    search_intent: "informational",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.incometax.gov.in/",
      "https://www.nsiindia.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/nsc",
    related_question_ids: ["Q-GI-014", "Q-GI-025", "Q-CMP-013"],
    relationships: {
      broader_question: "Q-GI-014",
      narrower_questions: [],
      comparison_questions: ["Q-CMP-013"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-027",
    canonical_question: "How many months does it take for Kisan Vikas Patra (KVP) to double at the current 7.5% interest rate?",
    normalized_question: "how many months does it take for kisan vikas patra kvp to double at the current 7 5 percent interest rate",
    alternate_phrasings: [
      "What is the exact doubling tenure of KVP in months and years?",
      "Kisan Vikas Patra me paisa kitne samay me double hota hai?",
      "Does KVP doubling period change for existing certificates if interest rate is revised?"
    ],
    category: "Government Investments",
    subcategory: "Small Savings Certificates (NSC, KVP)",
    search_intent: "calculation",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/kvp",
    related_question_ids: ["Q-GI-014", "Q-GI-028", "Q-CALC-013"],
    relationships: {
      broader_question: "Q-GI-014",
      narrower_questions: ["Q-GI-028"],
      comparison_questions: ["Q-CMP-013"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-013",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-028",
    canonical_question: "What is the mandatory lock-in period before which Kisan Vikas Patra (KVP) cannot be prematurely encashed?",
    normalized_question: "what is the mandatory lock in period before which kisan vikas patra kvp cannot be prematurely encashed",
    alternate_phrasings: [
      "Can KVP be withdrawn before 2.5 years (30 months)?",
      "KVP premature withdrawal lock-in period kitna hota hai?",
      "Under what exceptional grounds can KVP be cashed before 30 months?"
    ],
    category: "Government Investments",
    subcategory: "Small Savings Certificates (NSC, KVP)",
    search_intent: "eligibility_check",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/kvp",
    related_question_ids: ["Q-GI-027"],
    relationships: {
      broader_question: "Q-GI-027",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-GI-028",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-029",
    canonical_question: "When and how much can be partially withdrawn from a Mahila Samman Savings Certificate (MSSC) account?",
    normalized_question: "when and how much can be partially withdrawn from a mahila samman savings certificate mssc account",
    alternate_phrasings: [
      "Can a woman withdraw up to 40% from MSSC after 1 year?",
      "Mahila Samman Bachat Patra se 1 saal baad kitna paisa nikal sakte hain?",
      "What is the partial withdrawal rule for MSSC opened for a minor girl?"
    ],
    category: "Government Investments",
    subcategory: "Mahila Samman Savings Certificate (MSSC)",
    search_intent: "transactional",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/mssc",
    related_question_ids: ["Q-GI-013", "Q-GI-030"],
    relationships: {
      broader_question: "Q-GI-013",
      narrower_questions: ["Q-GI-030"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-GI-029",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-GI-030",
    canonical_question: "Is TDS deducted on interest earned from Mahila Samman Savings Certificate (MSSC) and is the interest taxable?",
    normalized_question: "is tds deducted on interest earned from mahila samman savings certificate mssc and is the interest taxable",
    alternate_phrasings: [
      "Does MSSC have Section 80C tax deduction or TDS exemption?",
      "Mahila Samman Savings Certificate ke byaj par tax lagta hai kya?",
      "What is the TDS threshold under Section 194A for MSSC post office deposits?"
    ],
    category: "Government Investments",
    subcategory: "Mahila Samman Savings Certificate (MSSC)",
    search_intent: "informational",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.incometax.gov.in/",
      "https://www.nsiindia.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investments/mssc",
    related_question_ids: ["Q-GI-013", "Q-GI-029"],
    relationships: {
      broader_question: "Q-GI-013",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },

  // ==========================================
  // CATEGORY 2: Investment Schemes (Q-IS-008 to Q-IS-020)
  // ==========================================
  {
    question_id: "Q-IS-008",
    canonical_question: "Can an existing PMEGP beneficiary apply for a second loan for enterprise upgrading and what is the maximum ceiling?",
    normalized_question: "can an existing pmegp beneficiary apply for a second loan for enterprise upgrading and what is the maximum ceiling",
    alternate_phrasings: [
      "What is the eligibility for PMEGP second loan for expansion?",
      "PMEGP me dusra loan (second loan) kaise milta hai?",
      "Can I get up to ₹1 crore for manufacturing expansion under PMEGP 2nd loan?"
    ],
    category: "Investment Schemes",
    subcategory: "PMEGP (Prime Minister Employment Generation Programme)",
    search_intent: "eligibility_check",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.kviconline.gov.in/pmegp/",
      "https://msme.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/pmegp",
    related_question_ids: ["Q-IS-001", "Q-IS-003", "Q-IS-009"],
    relationships: {
      broader_question: "Q-IS-001",
      narrower_questions: ["Q-IS-009"],
      comparison_questions: [],
      eligibility_question: "Q-IS-008",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-010",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-009",
    canonical_question: "What is the margin money subsidy percentage for the PMEGP second loan for upgrading manufacturing vs service units?",
    normalized_question: "what is the margin money subsidy percentage for the pmegp second loan for upgrading manufacturing vs service units",
    alternate_phrasings: [
      "What is the subsidy rate on PMEGP second loan for general vs hill states?",
      "PMEGP second loan me margin money subsidy kitni milti hai?",
      "Is the maximum subsidy capped at ₹15 lakh or ₹20 lakh for PMEGP second loan?"
    ],
    category: "Investment Schemes",
    subcategory: "PMEGP (Prime Minister Employment Generation Programme)",
    search_intent: "calculation",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.kviconline.gov.in/pmegp/",
      "https://msme.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/pmegp",
    related_question_ids: ["Q-IS-008", "Q-CALC-010"],
    relationships: {
      broader_question: "Q-IS-008",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-010",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-010",
    canonical_question: "Which activities and businesses are included in the negative list and prohibited from receiving PMEGP financing?",
    normalized_question: "which activities and businesses are included in the negative list and prohibited from receiving pmegp financing",
    alternate_phrasings: [
      "What businesses cannot get subsidy under PMEGP scheme?",
      "PMEGP negative list me kaun kaun se business aate hain?",
      "Can meat, alcohol, tobacco, or crop cultivation get PMEGP loans?"
    ],
    category: "Investment Schemes",
    subcategory: "PMEGP (Prime Minister Employment Generation Programme)",
    search_intent: "eligibility_check",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.kviconline.gov.in/pmegp/",
      "https://msme.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/pmegp",
    related_question_ids: ["Q-IS-001"],
    relationships: {
      broader_question: "Q-IS-001",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-IS-010",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-011",
    canonical_question: "What is the Tarun Plus category under Pradhan Mantri Mudra Yojana and who qualifies for loans between ₹10 lakh and ₹20 lakh?",
    normalized_question: "what is the tarun plus category under pradhan mantri mudra yojana and who qualifies for loans between 10 lakh and 20 lakh",
    alternate_phrasings: [
      "How to get Mudra loan up to ₹20 lakh under Union Budget 2024 announcement?",
      "Mudra loan me 20 lakh ka Tarun Plus loan kisko milta hai?",
      "Can first-time borrowers apply directly for Tarun Plus Mudra loan?"
    ],
    category: "Investment Schemes",
    subcategory: "Pradhan Mantri Mudra Yojana (PMMY)",
    search_intent: "eligibility_check",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.mudra.org.in/",
      "https://pib.gov.in/PressReleasePage.aspx?PRID=2067713"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/mudra",
    related_question_ids: ["Q-IS-004", "Q-IS-005", "Q-NW-010"],
    relationships: {
      broader_question: "Q-IS-004",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-IS-011",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-011",
      related_official_source: "Q-OS-002"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-012",
    canonical_question: "Are processing fees and upfront charges exempted for Mudra loans under the Shishu category?",
    normalized_question: "are processing fees and upfront charges exempted for mudra loans under the shishu category",
    alternate_phrasings: [
      "Can banks charge processing fee on Mudra loan up to ₹50,000?",
      "Mudra Shishu loan par processing fee lagti hai kya?",
      "What are the processing charges for Kishor and Tarun Mudra categories?"
    ],
    category: "Investment Schemes",
    subcategory: "Pradhan Mantri Mudra Yojana (PMMY)",
    search_intent: "informational",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.mudra.org.in/",
      "https://financialservices.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/mudra",
    related_question_ids: ["Q-IS-004", "Q-IS-005"],
    relationships: {
      broader_question: "Q-IS-004",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-002"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-013",
    canonical_question: "What is the Mudra Card and how does it provide working capital cash credit and ATM overdraft access?",
    normalized_question: "what is the mudra card and how does it provide working capital cash credit and atm overdraft access",
    alternate_phrasings: [
      "How to use Mudra debit card for working capital expenses?",
      "Mudra card kya hota hai aur iska use kaise kare?",
      "Is interest charged only on the withdrawn amount using Mudra Card?"
    ],
    category: "Investment Schemes",
    subcategory: "Pradhan Mantri Mudra Yojana (PMMY)",
    search_intent: "informational",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.mudra.org.in/",
      "https://financialservices.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/mudra",
    related_question_ids: ["Q-IS-004"],
    relationships: {
      broader_question: "Q-IS-004",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-002"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-014",
    canonical_question: "What is the mandatory 51% shareholding requirement for non-individual enterprises under the Stand-Up India scheme?",
    normalized_question: "what is the mandatory 51 percent shareholding requirement for non individual enterprises under the stand up india scheme",
    alternate_phrasings: [
      "Can a partnership firm or private limited company apply for Stand-Up India?",
      "Stand-Up India me company ke shareholding rules kya hain?",
      "Must SC/ST or woman entrepreneur hold majority controlling stake in Stand-Up India company?"
    ],
    category: "Investment Schemes",
    subcategory: "Stand-Up India Scheme",
    search_intent: "eligibility_check",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.standupmitra.in/",
      "https://financialservices.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/standup-india",
    related_question_ids: ["Q-IS-006", "Q-IS-015"],
    relationships: {
      broader_question: "Q-IS-006",
      narrower_questions: [],
      comparison_questions: ["Q-CMP-008"],
      eligibility_question: "Q-IS-014",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-002"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-015",
    canonical_question: "What is the minimum margin money contribution required from the borrower under the Stand-Up India scheme?",
    normalized_question: "what is the minimum margin money contribution required from the borrower under the stand up india scheme",
    alternate_phrasings: [
      "How much self-contribution is required for Stand-Up India loan up to ₹1 crore?",
      "Stand-Up India loan me borrower ko kitna margin money lagana padta hai?",
      "Can state subsidy schemes meet the 15% margin money in Stand-Up India?"
    ],
    category: "Investment Schemes",
    subcategory: "Stand-Up India Scheme",
    search_intent: "calculation",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.standupmitra.in/",
      "https://financialservices.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/standup-india",
    related_question_ids: ["Q-IS-006", "Q-IS-014"],
    relationships: {
      broader_question: "Q-IS-006",
      narrower_questions: [],
      comparison_questions: ["Q-CMP-008"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-002"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-016",
    canonical_question: "What is the ₹15,000 toolkit incentive under PM Vishwakarma Yojana and how is the e-voucher issued?",
    normalized_question: "what is the 15000 toolkit incentive under pm vishwakarma yojana and how is the e voucher issued",
    alternate_phrasings: [
      "How can traditional artisans claim the 15000 rupees toolkit grant in PM Vishwakarma?",
      "PM Vishwakarma me 15000 ka toolkit voucher kaise milta hai?",
      "When is the toolkit incentive credited after basic training?"
    ],
    category: "Investment Schemes",
    subcategory: "PM Vishwakarma Yojana",
    search_intent: "transactional",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://pmvishwakarma.gov.in/",
      "https://msme.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/pm-vishwakarma",
    related_question_ids: ["Q-IS-007", "Q-IS-017", "Q-IS-018"],
    relationships: {
      broader_question: "Q-IS-007",
      narrower_questions: ["Q-IS-017", "Q-IS-018"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-IS-016",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-017",
    canonical_question: "How much daily stipend is paid during basic and advanced training under PM Vishwakarma Yojana?",
    normalized_question: "how much daily stipend is paid during basic and advanced training under pm vishwakarma yojana",
    alternate_phrasings: [
      "Is ₹500 per day stipend paid during 5-7 days PM Vishwakarma training?",
      "PM Vishwakarma training ke dauran kitna paisa stipend milta hai?",
      "How is training stipend transferred to artisan Aadhaar bank account?"
    ],
    category: "Investment Schemes",
    subcategory: "PM Vishwakarma Yojana",
    search_intent: "informational",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://pmvishwakarma.gov.in/",
      "https://msme.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/pm-vishwakarma",
    related_question_ids: ["Q-IS-007", "Q-IS-016"],
    relationships: {
      broader_question: "Q-IS-007",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-018",
    canonical_question: "What are the loan amounts, repayment tenures, and concessional interest rate for Tranche 1 and Tranche 2 under PM Vishwakarma?",
    normalized_question: "what are the loan amounts repayment tenures and concessional interest rate for tranche 1 and tranche 2 under pm vishwakarma",
    alternate_phrasings: [
      "Can artisans get ₹1 lakh first tranche and ₹2 lakh second tranche at 5% interest?",
      "PM Vishwakarma me 1 lakh aur 2 lakh ka loan kaise milta hai?",
      "Is collateral security needed for PM Vishwakarma loan?"
    ],
    category: "Investment Schemes",
    subcategory: "PM Vishwakarma Yojana",
    search_intent: "eligibility_check",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://pmvishwakarma.gov.in/",
      "https://msme.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/pm-vishwakarma",
    related_question_ids: ["Q-IS-007", "Q-IS-016"],
    relationships: {
      broader_question: "Q-IS-007",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-IS-018",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-019",
    canonical_question: "What is the funding limit for proof-of-concept grants versus commercialization debt under Startup India Seed Fund Scheme (SISFS)?",
    normalized_question: "what is the funding limit for proof of concept grants versus commercialization debt under startup india seed fund scheme sisfs",
    alternate_phrasings: [
      "Can DPIIT recognized startups get up to ₹20 lakh grant and ₹50 lakh convertible debentures?",
      "Startup India Seed Fund me grant aur loan kitna milta hai?",
      "How to apply for SISFS through approved incubators?"
    ],
    category: "Investment Schemes",
    subcategory: "Startup India Seed Fund & Credit Guarantee",
    search_intent: "eligibility_check",
    audience: "startups",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://seedfund.startupindia.gov.in/",
      "https://www.startupindia.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/startup-india-seed-fund",
    related_question_ids: ["Q-CMP-009"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: ["Q-CMP-009"],
      eligibility_question: "Q-IS-019",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-IS-020",
    canonical_question: "Why are income-tax payers ineligible to join Atal Pension Yojana (APY) from October 1, 2022 onwards?",
    normalized_question: "why are income tax payers ineligible to join atal pension yojana apy from october 1 2022 onwards",
    alternate_phrasings: [
      "Can income tax payee open Atal Pension Yojana account after 2022 rule change?",
      "Income tax bharne wale Atal Pension Yojana me khata khol sakte hain kya?",
      "What happens to an APY account if the subscriber subsequently becomes an income taxpayer?"
    ],
    category: "Investment Schemes",
    subcategory: "Atal Pension Yojana & Micro-Pensions",
    search_intent: "eligibility_check",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.pfrda.org.in/",
      "https://www.npscra.nsdl.co.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/investment-schemes/apy",
    related_question_ids: [],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-IS-020",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },

  // ==========================================
  // CATEGORY 3: Subsidies & Benefits (Q-SB-005 to Q-SB-015)
  // ==========================================
  {
    question_id: "Q-SB-005",
    canonical_question: "What is the rooftop solar subsidy rate for Group Housing Societies (GHS) and Resident Welfare Associations (RWA) under PM Surya Ghar?",
    normalized_question: "what is the rooftop solar subsidy rate for group housing societies ghs and resident welfare associations rwa under pm surya ghar",
    alternate_phrasings: [
      "Can housing societies get ₹18,000 per kW subsidy up to 500 kW under PM Surya Ghar?",
      "Society aur apartment ke common meter par solar subsidy kitni milti hai?",
      "What is the maximum subsidy cap of ₹90 lakh for housing society solar installations?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "PM Surya Ghar Muft Bijli Yojana (Rooftop Solar)",
    search_intent: "calculation",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://pmsuryaghar.gov.in/",
      "https://mnre.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/pm-surya-ghar",
    related_question_ids: ["Q-SB-001", "Q-SB-006", "Q-CALC-012"],
    relationships: {
      broader_question: "Q-SB-001",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-SB-006",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-012",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-SB-006",
    canonical_question: "What are the mandatory DISCOM technical feasibility and net-metering approval steps on pmsuryaghar.gov.in?",
    normalized_question: "what are the mandatory discom technical feasibility and net metering approval steps on pmsuryaghar gov in",
    alternate_phrasings: [
      "How to get DISCOM feasibility approval for PM Surya Ghar rooftop solar?",
      "Solar rooftop lagwane ke liye DISCOM net meter apply kaise kare?",
      "Within how many days does DISCOM conduct net meter inspection for solar subsidy?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "PM Surya Ghar Muft Bijli Yojana (Rooftop Solar)",
    search_intent: "transactional",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://pmsuryaghar.gov.in/",
      "https://mnre.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/pm-surya-ghar",
    related_question_ids: ["Q-SB-001", "Q-SB-005", "Q-SB-007"],
    relationships: {
      broader_question: "Q-SB-001",
      narrower_questions: ["Q-SB-007"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-SB-006",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-SB-007",
    canonical_question: "Why must rooftop solar systems be installed exclusively through registered DISCOM vendors to qualify for PM Surya Ghar subsidy?",
    normalized_question: "why must rooftop solar systems be installed exclusively through registered discom vendors to qualify for pm surya ghar subsidy",
    alternate_phrasings: [
      "Can I buy solar panels from any market vendor and claim government subsidy?",
      "PM Surya Ghar me registered vendor se panel lagwana zaroori kyu hai?",
      "Where to find the list of approved solar vendors on the national portal?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "PM Surya Ghar Muft Bijli Yojana (Rooftop Solar)",
    search_intent: "eligibility_check",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://pmsuryaghar.gov.in/",
      "https://mnre.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/pm-surya-ghar",
    related_question_ids: ["Q-SB-001", "Q-SB-006"],
    relationships: {
      broader_question: "Q-SB-001",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-SB-007",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-SB-008",
    canonical_question: "How can a registered farmer resolve the 'Land Seeding: No' status to resume PM-KISAN installment payments?",
    normalized_question: "how can a registered farmer resolve the land seeding no status to resume pm kisan installment payments",
    alternate_phrasings: [
      "Why is PM-KISAN installment stopped due to land seeding issue and how to fix it?",
      "PM KISAN me Land Seeding No ko Yes kaise kare?",
      "What documents must be submitted to the local Patwari for PM-KISAN land record verification?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "PM-KISAN Samman Nidhi (Farmer Income Support)",
    search_intent: "transactional",
    audience: "farmers",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://pmkisan.gov.in/",
      "https://agricoop.nic.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/pm-kisan-samman-nidhi",
    related_question_ids: ["Q-SB-002", "Q-SB-009", "Q-SB-010"],
    relationships: {
      broader_question: "Q-SB-002",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-SB-008",
      document_requirement_question: "Q-SB-008",
      status_tracking_question: "Q-SB-008",
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-SB-009",
    canonical_question: "Why must a farmer's bank account be NPCI Aadhaar-seeded to receive PM-KISAN Direct Benefit Transfer (DBT) credits?",
    normalized_question: "why must a farmer's bank account be npci aadhaar seeded to receive pm kisan direct benefit transfer dbt credits",
    alternate_phrasings: [
      "How to check if bank account is linked to NPCI Aadhaar mapper for PM-KISAN?",
      "PM KISAN ka paisa aane ke liye bank me Aadhaar DBT kaise chalu kare?",
      "Can opening an India Post Payments Bank account resolve PM-KISAN Aadhaar seeding failure?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "PM-KISAN Samman Nidhi (Farmer Income Support)",
    search_intent: "status_tracking",
    audience: "farmers",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://pmkisan.gov.in/",
      "https://uidai.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/pm-kisan-samman-nidhi",
    related_question_ids: ["Q-SB-002", "Q-SB-008"],
    relationships: {
      broader_question: "Q-SB-002",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: "Q-SB-009",
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-SB-010",
    canonical_question: "How can farmers complete biometric eKYC using the PM-KISAN mobile app's facial authentication feature?",
    normalized_question: "how can farmers complete biometric ekyc using the pm kisan mobile app's facial authentication feature",
    alternate_phrasings: [
      "Can PM-KISAN eKYC be completed through face scanning on phone without OTP?",
      "PM KISAN app me Face Authentication se eKYC kaise kare?",
      "What to do if OTP is not received for PM-KISAN Aadhaar eKYC?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "PM-KISAN Samman Nidhi (Farmer Income Support)",
    search_intent: "transactional",
    audience: "farmers",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://pmkisan.gov.in/",
      "https://agricoop.nic.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/pm-kisan-samman-nidhi",
    related_question_ids: ["Q-SB-002", "Q-SB-008"],
    relationships: {
      broader_question: "Q-SB-002",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-SB-010",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-SB-011",
    canonical_question: "Which categories of landowners, institutional holders, and retired pensioners are strictly excluded from PM-KISAN eligibility?",
    normalized_question: "which categories of landowners institutional holders and retired pensioners are strictly excluded from pm kisan eligibility",
    alternate_phrasings: [
      "Are income tax paying farmers or government servants eligible for PM-KISAN?",
      "PM KISAN me kaun kaun se log apatra (ineligible) hain?",
      "Can pensioners receiving more than ₹10,000 per month receive PM-KISAN benefits?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "PM-KISAN Samman Nidhi (Farmer Income Support)",
    search_intent: "eligibility_check",
    audience: "farmers",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://pmkisan.gov.in/",
      "https://agricoop.nic.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/pm-kisan-samman-nidhi",
    related_question_ids: ["Q-SB-002"],
    relationships: {
      broader_question: "Q-SB-002",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-SB-011",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-SB-012",
    canonical_question: "What are the household income criteria and interest subsidy terms under Pradhan Mantri Awas Yojana Urban 2.0 (PMAY-U 2.0)?",
    normalized_question: "what are the household income criteria and interest subsidy terms under pradhan mantri awas yojana urban 2 0 pmay u 2 0",
    alternate_phrasings: [
      "What is the annual income limit for EWS and LIG under PMAY Urban 2.0?",
      "PMAY Urban 2.0 me home loan subsidy ke naye niyam kya hain?",
      "How is the 4% interest subsidy credited for home loans up to ₹25 lakh?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "Pradhan Mantri Awas Yojana (PMAY Urban & Gramin)",
    search_intent: "eligibility_check",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://pmay-urban.gov.in/",
      "https://mohua.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/pradhan-mantri-awas-yojana-urban",
    related_question_ids: ["Q-SB-004", "Q-SB-013"],
    relationships: {
      broader_question: "Q-SB-004",
      narrower_questions: ["Q-SB-013"],
      comparison_questions: [],
      eligibility_question: "Q-SB-012",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-SB-013",
    canonical_question: "Why is female head ownership or co-ownership mandatory for house sanction under Pradhan Mantri Awas Yojana (PMAY)?",
    normalized_question: "why is female head ownership or co ownership mandatory for house sanction under pradhan mantri awas yojana pmay",
    alternate_phrasings: [
      "Is it compulsory to include a woman's name in property title for PMAY subsidy?",
      "PMAY me mahila ke naam par makan hona kyu zaroori hai?",
      "Under what exceptional cases is male sole ownership permitted under PMAY?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "Pradhan Mantri Awas Yojana (PMAY Urban & Gramin)",
    search_intent: "eligibility_check",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://pmay-urban.gov.in/",
      "https://mohua.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/pradhan-mantri-awas-yojana-urban",
    related_question_ids: ["Q-SB-004", "Q-SB-012"],
    relationships: {
      broader_question: "Q-SB-004",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-SB-013",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-SB-014",
    canonical_question: "What percentage premium is paid by farmers for Kharif, Rabi, and commercial crops under PM Fasal Bima Yojana (PMFBY)?",
    normalized_question: "what percentage premium is paid by farmers for kharif rabi and commercial crops under pm fasal bima yojana pmfby",
    alternate_phrasings: [
      "Is PMFBY premium 2% for Kharif crops and 1.5% for Rabi crops?",
      "PM Fasal Bima Yojana me kisan ko kitna premium dena padta hai?",
      "Who pays the remaining premium subsidy above the farmer's share in PMFBY?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "PM Fasal Bima Yojana (Crop Insurance)",
    search_intent: "calculation",
    audience: "farmers",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://pmfby.gov.in/",
      "https://agricoop.nic.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/crop-insurance",
    related_question_ids: ["Q-SB-015"],
    relationships: {
      broader_question: null,
      narrower_questions: ["Q-SB-015"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-SB-015",
    canonical_question: "Within how many hours must localized crop loss or post-harvest damage be reported to claim PMFBY insurance compensation?",
    normalized_question: "within how many hours must localized crop loss or post harvest damage be reported to claim pmfby insurance compensation",
    alternate_phrasings: [
      "Must crop damage be intimated within 72 hours under PM Fasal Bima Yojana?",
      "Fasal kharab hone par PMFBY claim ke liye kitne ghante me report karni hoti hai?",
      "How to file crop damage intimation through the Crop Insurance App or toll-free number?"
    ],
    category: "Subsidies & Benefits",
    subcategory: "PM Fasal Bima Yojana (Crop Insurance)",
    search_intent: "deadline_check",
    audience: "farmers",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://pmfby.gov.in/",
      "https://agricoop.nic.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/subsidies/crop-insurance",
    related_question_ids: ["Q-SB-014"],
    relationships: {
      broader_question: "Q-SB-014",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-SB-015",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: "Q-SB-015",
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },

  // ==========================================
  // CATEGORY 4: Opportunities (Q-OPP-004 to Q-OPP-011)
  // ==========================================
  {
    question_id: "Q-OPP-004",
    canonical_question: "What is the total capital expenditure target and funding model of the National Infrastructure Pipeline (NIP)?",
    normalized_question: "what is the total capital expenditure target and funding model of the national infrastructure pipeline nip",
    alternate_phrasings: [
      "How is NIP funding shared between Centre (39%), States (39%), and Private sector (22%)?",
      "National Infrastructure Pipeline ka total budget aur target kya hai?",
      "Which sectors account for the largest share of NIP infrastructure investments?"
    ],
    category: "Opportunities",
    subcategory: "National Infrastructure Pipeline (NIP)",
    search_intent: "informational",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://indiainvestmentgrid.gov.in/",
      "https://www.investindia.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/opportunities/pipeline",
    related_question_ids: ["Q-OPP-001", "Q-OPP-005", "Q-OPP-006"],
    relationships: {
      broader_question: null,
      narrower_questions: ["Q-OPP-005", "Q-OPP-006"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OPP-005",
    canonical_question: "How does the National Infrastructure Pipeline classify greenfield vs brownfield infrastructure projects?",
    normalized_question: "how does the national infrastructure pipeline classify greenfield vs brownfield infrastructure projects",
    alternate_phrasings: [
      "What is the difference between greenfield and brownfield projects on NIP?",
      "NIP portal par greenfield aur brownfield projects kaise identify kare?",
      "Which project stage represents highest private investment opportunity on NIP?"
    ],
    category: "Opportunities",
    subcategory: "National Infrastructure Pipeline (NIP)",
    search_intent: "informational",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://indiainvestmentgrid.gov.in/",
      "https://www.investindia.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/opportunities/pipeline",
    related_question_ids: ["Q-OPP-004", "Q-OPP-003"],
    relationships: {
      broader_question: "Q-OPP-004",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OPP-006",
    canonical_question: "How can domestic and foreign investors register expressions of interest on the India Investment Grid (IIG) portal?",
    normalized_question: "how can domestic and foreign investors register expressions of interest on the india investment grid iig portal",
    alternate_phrasings: [
      "How to search and track infrastructure projects on India Investment Grid?",
      "India Investment Grid (IIG) portal par investor registration kaise kare?",
      "What services does Invest India offer to prospective project investors?"
    ],
    category: "Opportunities",
    subcategory: "India Investment Grid (IIG)",
    search_intent: "transactional",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://indiainvestmentgrid.gov.in/",
      "https://www.investindia.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/opportunities/iig",
    related_question_ids: ["Q-OPP-003", "Q-OPP-004"],
    relationships: {
      broader_question: "Q-OPP-003",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-OPP-006",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OPP-007",
    canonical_question: "What constitutes a mega project versus major project in MoSPI PAIMANA monthly infrastructure monitoring flash reports?",
    normalized_question: "what constitutes a mega project versus major project in mospi paimana monthly infrastructure monitoring flash reports",
    alternate_phrasings: [
      "Are projects costing ₹1,000 crore and above classified as mega projects by MoSPI?",
      "MoSPI flash report me ₹150 crore se upar ke projects kaise monitor hote hain?",
      "What is the difference between OCMS and the PAIMANA monitoring portal?"
    ],
    category: "Opportunities",
    subcategory: "Infrastructure Monitoring (MoSPI PAIMANA)",
    search_intent: "informational",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.mospi.gov.in/",
      "https://pib.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/opportunities/paimana",
    related_question_ids: ["Q-OPP-001", "Q-OPP-008"],
    relationships: {
      broader_question: "Q-OPP-001",
      narrower_questions: ["Q-OPP-008"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: "Q-OPP-007",
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OPP-008",
    canonical_question: "How does the PAIMANA portal calculate physical vs financial completion and track infrastructure project delays?",
    normalized_question: "how does the paimana portal calculate physical vs financial completion and track infrastructure project delays",
    alternate_phrasings: [
      "How are cost overruns and time overruns measured in central sector infrastructure projects?",
      "PAIMANA portal par project delay aur cost escalation kaise check kare?",
      "What percentage of projects have completed over 80% physical progress according to MoSPI?"
    ],
    category: "Opportunities",
    subcategory: "Infrastructure Monitoring (MoSPI PAIMANA)",
    search_intent: "status_tracking",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.mospi.gov.in/",
      "https://pib.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/opportunities/paimana",
    related_question_ids: ["Q-OPP-001", "Q-OPP-007"],
    relationships: {
      broader_question: "Q-OPP-001",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: "Q-OPP-008",
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OPP-009",
    canonical_question: "What is PM Gati Shakti National Master Plan and how does it integrate spatial GIS data layers across infrastructure ministries?",
    normalized_question: "what is pm gati shakti national master plan and how does it integrate spatial gis data layers across infrastructure ministries",
    alternate_phrasings: [
      "How does PM Gati Shakti coordinate multi-modal logistics and connectivity?",
      "PM Gati Shakti portal ka use karke infrastructure projects ki planning kaise hoti hai?",
      "Can private investors access Gati Shakti data for logistics corridor evaluation?"
    ],
    category: "Opportunities",
    subcategory: "National Infrastructure Pipeline (NIP)",
    search_intent: "informational",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://dpiit.gov.in/",
      "https://bisag-n.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/opportunities/gati-shakti",
    related_question_ids: ["Q-OPP-001", "Q-OPP-004"],
    relationships: {
      broader_question: "Q-OPP-004",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OPP-010",
    canonical_question: "How can industrial investors locate vacant plots and plug-and-play facilities using the Industrial Information System (IIS)?",
    normalized_question: "how can industrial investors locate vacant plots and plug and play facilities using the industrial information system iis",
    alternate_phrasings: [
      "How to search government industrial land banks online in India?",
      "Industrial Information System (IIS) par factory lagane ke liye plot kaise khoje?",
      "Does IIS show GIS mapped industrial corridors with road and power connectivity?"
    ],
    category: "Opportunities",
    subcategory: "State Industrial Development Corridors",
    search_intent: "navigational",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://iis.ncog.gov.in/",
      "https://dpiit.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/opportunities/industrial-corridors",
    related_question_ids: ["Q-OPP-006"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-OPP-010",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "MEDIUM",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OPP-011",
    canonical_question: "What is the Public-Private Partnership (PPP) concession framework and how are concession periods determined for highway and port assets?",
    normalized_question: "what is the public private partnership ppp concession framework and how are concession periods determined for highway and port assets",
    alternate_phrasings: [
      "What are Model Concession Agreements (MCA) used by NHAI and Major Port Authorities?",
      "PPP infrastructure projects me concession period kaise tay hota hai?",
      "What are the risk sharing guidelines between concessionaire and contracting authority?"
    ],
    category: "Opportunities",
    subcategory: "Infrastructure Projects vs Procurement",
    search_intent: "informational",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "RESEARCH_DERIVED",
    observed_on_google: false,
    source_type: "research_derived_suggestion",
    source_urls: [
      "https://www.pppinindia.gov.in/",
      "https://dea.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "NEEDS_REVIEW",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/opportunities/infrastructure-vs-procurement",
    related_question_ids: ["Q-OPP-002"],
    relationships: {
      broader_question: "Q-OPP-002",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: true,
    priority: "MEDIUM",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },

  // ==========================================
  // CATEGORY 5: Tenders (Q-TND-006 to Q-TND-016)
  // ==========================================
  {
    question_id: "Q-TND-006",
    canonical_question: "What are the value limits for Direct Purchase (up to ₹50,000) and L1 Comparison (up to ₹10,00,000) on Government e-Marketplace (GeM)?",
    normalized_question: "what are the value limits for direct purchase up to 50000 and l1 comparison up to 1000000 on government e marketplace gem",
    alternate_phrasings: [
      "Can buyers on GeM directly buy products without tender up to ₹50,000?",
      "GeM portal par direct khareedari (direct purchase) ki limit kya hai?",
      "When is comparison of 3 different OEMs mandatory on GeM?"
    ],
    category: "Tenders",
    subcategory: "Government e-Marketplace (GeM)",
    search_intent: "informational",
    audience: "contractors_bidders",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://gem.gov.in/",
      "https://doe.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/gem",
    related_question_ids: ["Q-TND-001", "Q-TND-002", "Q-TND-008"],
    relationships: {
      broader_question: null,
      narrower_questions: ["Q-TND-008"],
      comparison_questions: ["Q-CMP-012"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-TND-007",
    canonical_question: "What is the Consignee Receipt and Acceptance Certificate (CRAC) timeline on GeM and how does it guarantee seller payments within 10 days?",
    normalized_question: "what is the consignee receipt and acceptance certificate crac timeline on gem and how does it guarantee seller payments within 10 days",
    alternate_phrasings: [
      "What happens if buyer does not generate CRAC within 10 days on GeM?",
      "GeM portal par CRAC kya hota hai aur payment kab release hoti hai?",
      "Is auto-generation of CRAC enabled if buyer delays material inspection?"
    ],
    category: "Tenders",
    subcategory: "Government e-Marketplace (GeM)",
    search_intent: "status_tracking",
    audience: "contractors_bidders",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://gem.gov.in/",
      "https://doe.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/gem",
    related_question_ids: ["Q-TND-006", "Q-TND-008"],
    relationships: {
      broader_question: "Q-TND-006",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: "Q-TND-007",
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-TND-008",
    canonical_question: "How does the GeM Incident Management Policy 2025 handle buyer and seller complaints, Show Cause Notices, and moratorium penalties?",
    normalized_question: "how does the gem incident management policy 2025 handle buyer and seller complaints show cause notices and moratorium penalties",
    alternate_phrasings: [
      "What is the severity grading (Mild, Serious, Severe, Grave) for incidents on GeM?",
      "GeM portal par incident raise hone par account block hone se kaise bache?",
      "How to appeal against an administrative suspension on the GeM Incident dashboard?"
    ],
    category: "Tenders",
    subcategory: "Government e-Marketplace (GeM)",
    search_intent: "informational",
    audience: "contractors_bidders",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://gem.gov.in/",
      "https://doe.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/gem",
    related_question_ids: ["Q-TND-006", "Q-TND-002"],
    relationships: {
      broader_question: "Q-TND-006",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-TND-009",
    canonical_question: "What is the statutory 25% annual procurement mandate from MSEs by Central Ministries and CPSEs under Public Procurement Policy 2012?",
    normalized_question: "what is the statutory 25 percent annual procurement mandate from mses by central ministries and cpses under public procurement policy 2012",
    alternate_phrasings: [
      "Are government departments mandated to procure at least 25% of annual purchases from micro and small enterprises?",
      "Central government tenders me MSEs ke liye 25% quota kya hai?",
      "How is Sambandh portal used to monitor CPSE procurement from MSEs?"
    ],
    category: "Tenders",
    subcategory: "Public Procurement Policy for MSEs",
    search_intent: "informational",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://msme.gov.in/",
      "https://sambandh.msme.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/mse-policy",
    related_question_ids: ["Q-TND-001", "Q-TND-005", "Q-TND-010"],
    relationships: {
      broader_question: null,
      narrower_questions: ["Q-TND-005", "Q-TND-010"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-TND-010",
    canonical_question: "What are the specific sub-targets reserved for SC/ST-owned MSEs (4%) and Women-owned MSEs (3%) in government tenders?",
    normalized_question: "what are the specific sub targets reserved for sc st owned mses 4 percent and women owned mses 3 percent in government tenders",
    alternate_phrasings: [
      "Is there a 4% quota for SC/ST entrepreneurs and 3% quota for women MSEs in public procurement?",
      "Tender me SC ST aur Women MSE ke liye alag reservation hota hai kya?",
      "How can women-owned MSEs prove eligible ownership criteria on GeM?"
    ],
    category: "Tenders",
    subcategory: "Public Procurement Policy for MSEs",
    search_intent: "eligibility_check",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://msme.gov.in/",
      "https://sambandh.msme.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/mse-policy",
    related_question_ids: ["Q-TND-009", "Q-TND-005"],
    relationships: {
      broader_question: "Q-TND-009",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-TND-010",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-TND-011",
    canonical_question: "What is the two-cover system in government tendering and why are technical and financial bids opened sequentially?",
    normalized_question: "what is the two cover system in government tendering and why are technical and financial bids opened sequentially",
    alternate_phrasings: [
      "How does two envelope bidding work on Central Public Procurement Portal (CPPP)?",
      "Tender me technical bid aur financial bid alag alag kyu jama hoti hain?",
      "What happens if price details are accidentally disclosed in the technical cover document?"
    ],
    category: "Tenders",
    subcategory: "Central Public Procurement Portal (CPPP)",
    search_intent: "informational",
    audience: "contractors_bidders",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://eprocure.gov.in/eprocure/app",
      "https://doe.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/cppp",
    related_question_ids: ["Q-TND-003", "Q-TND-012"],
    relationships: {
      broader_question: null,
      narrower_questions: ["Q-TND-012"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-TND-012",
    canonical_question: "What are the most common technical errors and compliance failures that cause technical bid rejection on CPPP?",
    normalized_question: "what are the most common technical errors and compliance failures that cause technical bid rejection on cppp",
    alternate_phrasings: [
      "Why was my technical bid rejected in e-tendering?",
      "CPPP portal par technical bid reject hone ke mukhya kaaran kya hain?",
      "Does uploading quotation prices in technical cover cause immediate disqualification?"
    ],
    category: "Tenders",
    subcategory: "Central Public Procurement Portal (CPPP)",
    search_intent: "eligibility_check",
    audience: "contractors_bidders",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://eprocure.gov.in/eprocure/app",
      "https://doe.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/cppp",
    related_question_ids: ["Q-TND-011", "Q-TND-003"],
    relationships: {
      broader_question: "Q-TND-011",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-TND-012",
      application_question: null,
      document_requirement_question: "Q-TND-012",
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-TND-013",
    canonical_question: "Why do defence, railways, and major civil tenders require a Class 3 Combo (Signing plus Encryption) Digital Signature Certificate?",
    normalized_question: "why do defence railways and major civil tenders require a class 3 combo signing plus encryption digital signature certificate",
    alternate_phrasings: [
      "What is the difference between signing-only and combo signing-encryption DSC for e-procurement?",
      "Tender bharne ke liye Class 3 Signing aur Encryption DSC kyu zaroori hota hai?",
      "How does document encryption protect financial bid secrecy before commercial bid opening?"
    ],
    category: "Tenders",
    subcategory: "Central Public Procurement Portal (CPPP)",
    search_intent: "document_check",
    audience: "contractors_bidders",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://eprocure.gov.in/eprocure/app",
      "https://cca.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/cppp",
    related_question_ids: ["Q-TND-003", "Q-TND-011"],
    relationships: {
      broader_question: "Q-TND-003",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: "Q-TND-013",
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-TND-014",
    canonical_question: "What is the standard percentage for Performance Bank Guarantee (PBG) and what is its mandatory validity period under GFR 2017?",
    normalized_question: "what is the standard percentage for performance bank guarantee pbg and what is its mandatory validity period under gfr 2017",
    alternate_phrasings: [
      "Is Performance Security 3% to 5% of contract value and valid for 60 days beyond completion?",
      "Government tender me Performance Bank Guarantee (PBG) kitne percent lagti hai?",
      "Can an MSE get exemption from Performance Security or only EMD?"
    ],
    category: "Tenders",
    subcategory: "Tender Process & Compliance",
    search_intent: "informational",
    audience: "contractors_bidders",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://doe.gov.in/",
      "https://eprocure.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/process-compliance",
    related_question_ids: ["Q-TND-001"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: "Q-TND-014",
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-TND-015",
    canonical_question: "What are the mandatory registration prerequisites and vendor approval procedures on Indian Railways IREPS portal?",
    normalized_question: "what are the mandatory registration prerequisites and vendor approval procedures on indian railways ireps portal",
    alternate_phrasings: [
      "How to participate in Indian Railway e-tenders on ireps.gov.in?",
      "Railway IREPS portal par vendor registration kaise kare?",
      "Is RDSO approval mandatory for participating in specialized railway component tenders?"
    ],
    category: "Tenders",
    subcategory: "Railway & Defence Procurement (IREPS, DefProc)",
    search_intent: "transactional",
    audience: "contractors_bidders",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.ireps.gov.in/",
      "https://indianrailways.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/railways-defence",
    related_question_ids: ["Q-TND-016"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-TND-015",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-TND-016",
    canonical_question: "How do vendors obtain security clearance and register to bid on Defence Public Procurement portals (DefProc)?",
    normalized_question: "how do vendors obtain security clearance and register to bid on defence public procurement portals defproc",
    alternate_phrasings: [
      "What are the security vetting requirements for military and ordnance factory tenders?",
      "Defence tender DefProc portal par registration karne ke niyam kya hain?",
      "Can foreign owned companies bid on classified defence procurement tenders?"
    ],
    category: "Tenders",
    subcategory: "Railway & Defence Procurement (IREPS, DefProc)",
    search_intent: "eligibility_check",
    audience: "contractors_bidders",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://defproc.gov.in/",
      "https://mod.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tenders/railways-defence",
    related_question_ids: ["Q-TND-015"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-TND-016",
      application_question: "Q-TND-016",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "MEDIUM",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },

  // ==========================================
  // CATEGORY 6: News & Updates (Q-NW-004 to Q-NW-011)
  // ==========================================
  {
    question_id: "Q-NW-004",
    canonical_question: "How does the Shyamala Gopinath Committee formula link small savings interest rate revisions to benchmark G-Sec yields?",
    normalized_question: "how does the shyamala gopinath committee formula link small savings interest rate revisions to benchmark g sec yields",
    alternate_phrasings: [
      "What formula does the Ministry of Finance use to reset PPF and small savings rates every quarter?",
      "Government post office byaj dar kis formula se tay karti hai?",
      "Why does government keep PPF interest at 7.1% despite higher formula benchmark rates?"
    ],
    category: "News & Updates",
    subcategory: "Interest Rate Revisions",
    search_intent: "informational",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://dea.gov.in/",
      "https://rbi.org.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/news/interest-rates",
    related_question_ids: ["Q-NW-001", "Q-NW-005"],
    relationships: {
      broader_question: "Q-NW-001",
      narrower_questions: ["Q-NW-005"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-NW-005",
    canonical_question: "What are the statutory spreads added over benchmark G-Sec yields for PPF (25 bps), SSY (75 bps), and SCSS (100 bps)?",
    normalized_question: "what are the statutory spreads added over benchmark g sec yields for ppf 25 bps ssy 75 bps and scss 100 bps",
    alternate_phrasings: [
      "Why does Sukanya Samriddhi get 75 basis points extra interest over government bond yields?",
      "SCSS aur PPF par G-Sec yield se kitna zyada spread milta hai?",
      "Which small savings schemes have zero spread over benchmark government securities?"
    ],
    category: "News & Updates",
    subcategory: "Interest Rate Revisions",
    search_intent: "calculation",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://dea.gov.in/",
      "https://rbi.org.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/news/interest-rates",
    related_question_ids: ["Q-NW-004", "Q-NW-001"],
    relationships: {
      broader_question: "Q-NW-004",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-NW-006",
    canonical_question: "Are maturity proceeds of PPF and Sukanya Samriddhi Yojana still 100% tax-free under the New Tax Regime (Section 115BAC)?",
    normalized_question: "are maturity proceeds of ppf and sukanya samriddhi yojana still 100 percent tax free under the new tax regime section 115bac",
    alternate_phrasings: [
      "Is PPF maturity taxable if I choose New Tax Regime without 80C deductions?",
      "New Tax Regime lene par PPF aur Sukanya Samriddhi ke maturity paise par tax lagega kya?",
      "Does Section 10(11) and 10(11A) tax exemption continue under 115BAC?"
    ],
    category: "News & Updates",
    subcategory: "Interest Rate Application Rules",
    search_intent: "informational",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.incometax.gov.in/",
      "https://dea.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/news/tax-regime-impact",
    related_question_ids: ["Q-GI-001", "Q-GI-007", "Q-NW-007"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-NW-007",
    canonical_question: "How does Section 80TTB provide up to ₹50,000 tax deduction on post office and bank savings interest for senior citizens?",
    normalized_question: "how does section 80ttb provide up to 50000 tax deduction on post office and bank savings interest for senior citizens",
    alternate_phrasings: [
      "Can senior citizens claim ₹50,000 exemption on SCSS and POMIS interest income?",
      "Section 80TTB me senior citizen ko post office byaj par kitni chhoot milti hai?",
      "What is the difference between Section 80TTA and 80TTB for interest income?"
    ],
    category: "News & Updates",
    subcategory: "Interest Rate Application Rules",
    search_intent: "informational",
    audience: "senior_citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.incometax.gov.in/",
      "https://dea.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/news/tax-regime-impact",
    related_question_ids: ["Q-GI-008", "Q-NW-006", "Q-CALC-009"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-009",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-NW-008",
    canonical_question: "How can citizens verify viral WhatsApp and YouTube messages regarding fake government subsidy schemes via PIB Fact Check?",
    normalized_question: "how can citizens verify viral whatsapp and youtube messages regarding fake government subsidy schemes via pib fact check",
    alternate_phrasings: [
      "How to report fake government loan and subsidy schemes to PIB Fact Check?",
      "PIB Fact Check WhatsApp helpline number par fake scheme check kaise kare?",
      "What are the official contact channels to confirm government financial announcements?"
    ],
    category: "News & Updates",
    subcategory: "Fact-Checking & Verifications",
    search_intent: "navigational",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://factcheck.pib.gov.in/",
      "https://pib.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/news/fact-check",
    related_question_ids: ["Q-NW-003", "Q-NW-009"],
    relationships: {
      broader_question: "Q-NW-003",
      narrower_questions: ["Q-NW-009"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-NW-009",
    canonical_question: "What warning signs indicate fraudulent loan and tender portals impersonating central ministries and charging bogus fees?",
    normalized_question: "what warning signs indicate fraudulent loan and tender portals impersonating central ministries and charging bogus fees",
    alternate_phrasings: [
      "How to identify fake government portals offering PM loans or subsidy approvals?",
      "Farzi sarkari yojana website ko kaise pehchane?",
      "Why do genuine government portals never use third-party UPI or personal QR codes for fees?"
    ],
    category: "News & Updates",
    subcategory: "Fact-Checking & Verifications",
    search_intent: "informational",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://factcheck.pib.gov.in/",
      "https://www.cert-in.org.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/news/fact-check",
    related_question_ids: ["Q-NW-003", "Q-NW-008", "Q-OS-010"],
    relationships: {
      broader_question: "Q-NW-008",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-010"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-NW-010",
    canonical_question: "When did the Ministry of Finance officially notify the enhancement of the Mudra loan limit to ₹20 lakh under Budget 2024 announcements?",
    normalized_question: "when did the ministry of finance officially notify the enhancement of the mudra loan limit to 20 lakh under budget 2024 announcements",
    alternate_phrasings: [
      "What is the effective gazette date for ₹20 lakh Mudra loan ceiling implementation?",
      "Budget 2024 me Mudra loan 20 lakh kab se lagu hua hai?",
      "Has CGFMU issued credit guarantee guidelines for Mudra Tarun Plus loans up to ₹20 lakh?"
    ],
    category: "News & Updates",
    subcategory: "Union Budget & Fiscal Policy Announcements",
    search_intent: "deadline_check",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://pib.gov.in/PressReleasePage.aspx?PRID=2067713",
      "https://financialservices.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/news/budget-updates",
    related_question_ids: ["Q-IS-011"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: "Q-NW-010",
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-NW-011",
    canonical_question: "Where are quarterly Department of Economic Affairs small savings interest rate orders officially uploaded and archived?",
    normalized_question: "where are quarterly department of economic affairs small savings interest rate orders officially uploaded and archived",
    alternate_phrasings: [
      "How to download official Ministry of Finance gazette notification for PPF and Sukanya interest rates?",
      "DEA interest rate circular kahan se download kare?",
      "Which DEA section administers National Small Savings Fund (NSSF) notifications?"
    ],
    category: "News & Updates",
    subcategory: "Department of Economic Affairs Notifications",
    search_intent: "navigational",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://dea.gov.in/",
      "https://www.nsiindia.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/news/interest-rates",
    related_question_ids: ["Q-NW-001", "Q-NW-004"],
    relationships: {
      broader_question: "Q-NW-001",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "MEDIUM",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },

  // ==========================================
  // CATEGORY 7: Official Sources (Q-OS-004 to Q-OS-011)
  // ==========================================
  {
    question_id: "Q-OS-004",
    canonical_question: "How does the 'Know Your Approvals' (KYA) module on National Single Window System (NSWS) identify required central and state business licenses?",
    normalized_question: "how does the know your approvals kya module on national single window system nsws identify required central and state business licenses",
    alternate_phrasings: [
      "What is the KYA smart questionnaire on nsws.gov.in for starting a new factory?",
      "NSWS portal par business shuru karne ke liye approvals kaise search kare?",
      "How many Central and State government clearances does NSWS integrate into single application?"
    ],
    category: "Official Sources",
    subcategory: "National Single Window System (NSWS)",
    search_intent: "informational",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsws.gov.in/",
      "https://dpiit.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/official-sources/nsws",
    related_question_ids: ["Q-OS-003", "Q-OS-005", "Q-OS-006"],
    relationships: {
      broader_question: "Q-OS-003",
      narrower_questions: ["Q-OS-005", "Q-OS-006"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: "Q-OS-004",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-004"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OS-005",
    canonical_question: "Can business documents uploaded into the NSWS Document Repository be reused across multiple ministry clearance applications?",
    normalized_question: "can business documents uploaded into the nsws document repository be reused across multiple ministry clearance applications",
    alternate_phrasings: [
      "How does NSWS Common Registration Form prevent duplicate document submission?",
      "NSWS Document Repository me ek baar upload karne par kya sabhi departments me chalega?",
      "Can investors track the real-time review status of all state and central licenses in one dashboard?"
    ],
    category: "Official Sources",
    subcategory: "National Single Window System (NSWS)",
    search_intent: "informational",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.nsws.gov.in/",
      "https://dpiit.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/official-sources/nsws",
    related_question_ids: ["Q-OS-004", "Q-OS-006"],
    relationships: {
      broader_question: "Q-OS-004",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: "Q-OS-005",
      status_tracking_question: "Q-OS-005",
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-004"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OS-006",
    canonical_question: "Does an investor need to register separately on state single window portals if applying for state approvals through NSWS?",
    normalized_question: "does an investor need to register separately on state single window portals if applying for state approvals through nsws",
    alternate_phrasings: [
      "Is NSWS login sufficient to apply for state industrial licenses across all 34 states?",
      "NSWS use karne par kya alag se rajya ke single window portal par account banana padega?",
      "Does NSWS alter or bypass existing statutory approval rules of state departments?"
    ],
    category: "Official Sources",
    subcategory: "National Single Window System (NSWS)",
    search_intent: "eligibility_check",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsws.gov.in/",
      "https://dpiit.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/official-sources/nsws",
    related_question_ids: ["Q-OS-003", "Q-OS-004"],
    relationships: {
      broader_question: "Q-OS-004",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: "Q-OS-006",
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-004"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OS-007",
    canonical_question: "Why is official Udyam Registration completely free of cost and how can MSMEs avoid fraudulent third-party charging websites?",
    normalized_question: "why is official udyam registration completely free of cost and how can msmes avoid fraudulent third party charging websites",
    alternate_phrasings: [
      "Does government charge any official fee for MSME Udyam certificate registration?",
      "Udyam registration free me udyamregistration.gov.in par kaise kare?",
      "What is the official advisory against fake commercial websites charging ₹1,500 for Udyam certificate?"
    ],
    category: "Official Sources",
    subcategory: "Portal Hierarchy & Single Window Systems",
    search_intent: "navigational",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://udyamregistration.gov.in/",
      "https://msme.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/official-sources/portals",
    related_question_ids: ["Q-OS-010", "Q-CMP-009"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: ["Q-CMP-009"],
      eligibility_question: null,
      application_question: "Q-OS-007",
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-007"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OS-008",
    canonical_question: "How does the National Portal of India (india.gov.in) structure citizen service directories across central ministries and states?",
    normalized_question: "how does the national portal of india india gov in structure citizen service directories across central ministries and states",
    alternate_phrasings: [
      "What services are available on india.gov.in National Portal of India?",
      "National Portal india.gov.in par sarkari services kaise khoje?",
      "How to access government gazette and directory of ministers on National Portal?"
    ],
    category: "Official Sources",
    subcategory: "National Portal of India (india.gov.in)",
    search_intent: "navigational",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.india.gov.in/",
      "https://www.meity.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/official-sources/portals",
    related_question_ids: ["Q-OS-001"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-008"
    },
    duplicate_of: null,
    review_required: false,
    priority: "MEDIUM",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OS-009",
    canonical_question: "How can data scientists and researchers access open government datasets and APIs on Open Government Data (data.gov.in)?",
    normalized_question: "how can data scientists and researchers access open government datasets and apis on open government data data gov in",
    alternate_phrasings: [
      "How to register for API token on data.gov.in for government scheme statistics?",
      "Data.gov.in se open data aur APIs download kaise kare?",
      "What is the National Data Sharing and Accessibility Policy (NDSAP) framework?"
    ],
    category: "Official Sources",
    subcategory: "Open Government Data (Data.gov.in)",
    search_intent: "navigational",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://data.gov.in/",
      "https://www.nic.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/official-sources/portals",
    related_question_ids: [],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-009"
    },
    duplicate_of: null,
    review_required: false,
    priority: "MEDIUM",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OS-010",
    canonical_question: "Why do authentic Indian government websites strictly end with .gov.in or .nic.in domain extensions and how to detect imposters?",
    normalized_question: "why do authentic indian government websites strictly end with gov in or nic in domain extensions and how to detect imposters",
    alternate_phrasings: [
      "Can a private individual or company buy a .gov.in domain name in India?",
      "Sarkari website ke aage .gov.in kyu laga hota hai aur fake site kaise pehchane?",
      "What are the NIC domain allocation guidelines for central and state public bodies?"
    ],
    category: "Official Sources",
    subcategory: "Portal Hierarchy & Single Window Systems",
    search_intent: "informational",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://registry.gov.in/",
      "https://www.nic.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/official-sources/portals",
    related_question_ids: ["Q-NW-009", "Q-OS-007"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-010"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-OS-011",
    canonical_question: "What is the digital In-Principle Sanction Letter generated by JanSamarth and how long is it valid for bank loan processing?",
    normalized_question: "what is the digital in principle sanction letter generated by jansamarth and how long is it valid for bank loan processing",
    alternate_phrasings: [
      "How does bank verification work after receiving digital sanction from JanSamarth portal?",
      "JanSamarth in-principle sanction letter bank me kaise jama kare?",
      "Can bank reject a loan application after JanSamarth digital approval?"
    ],
    category: "Official Sources",
    subcategory: "JanSamarth Unified Credit Portal",
    search_intent: "status_tracking",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.jansamarth.in/",
      "https://financialservices.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/official-sources/jansamarth",
    related_question_ids: ["Q-OS-002"],
    relationships: {
      broader_question: "Q-OS-002",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: "Q-OS-011",
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-002"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },

  // ==========================================
  // CATEGORY 8: Comparisons (Q-CMP-006 to Q-CMP-015)
  // ==========================================
  {
    question_id: "Q-CMP-006",
    canonical_question: "How do Public Provident Fund (PPF) and National Pension System (NPS) compare in terms of returns, tax benefits, and lock-in period?",
    normalized_question: "how do public provident fund ppf and national pension system nps compare in terms of returns tax benefits and lock in period",
    alternate_phrasings: [
      "Which is better for retirement: PPF or NPS?",
      "PPF aur NPS me kya antar hai aur kis me zyada return milta hai?",
      "Can I claim both ₹1.5 lakh under 80C in PPF and additional ₹50,000 under 80CCD(1B) in NPS?"
    ],
    category: "Comparisons",
    subcategory: "PPF vs National Pension System (NPS)",
    search_intent: "comparison",
    audience: "investors",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.pfrda.org.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/comparisons/ppf-vs-nps",
    related_question_ids: ["Q-GI-001", "Q-CMP-001"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: ["Q-CMP-001"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-001",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CMP-007",
    canonical_question: "How does Sukanya Samriddhi Yojana (SSY) compare against Children Mutual Funds in terms of safety, returns, and tax exemption?",
    normalized_question: "how does sukanya samriddhi yojana ssy compare against children mutual funds in terms of safety returns and tax exemption",
    alternate_phrasings: [
      "Is SSY guaranteed return better than equity mutual funds for girl child education?",
      "Beti ke future ke liye Sukanya Samriddhi Yojana behtar hai ya Mutual Fund?",
      "Does mutual fund capital gains tax make SSY EEE tax status more profitable?"
    ],
    category: "Comparisons",
    subcategory: "PPF vs Sukanya Samriddhi Yojana",
    search_intent: "comparison",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.amfiindia.com/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/comparisons/ssy-vs-mutual-funds",
    related_question_ids: ["Q-GI-005", "Q-CMP-001"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: ["Q-CMP-001"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-002",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CMP-008",
    canonical_question: "What are the key differences between PMEGP and Stand-Up India in loan limits, beneficiary categories, and government subsidy?",
    normalized_question: "what are the key differences between pmegp and stand up india in loan limits beneficiary categories and government subsidy",
    alternate_phrasings: [
      "PMEGP vs Stand-Up India: which scheme provides higher funding for SC/ST or women?",
      "PMEGP aur Stand-Up India loan me kya antar hai?",
      "Why does Stand-Up India have up to ₹1 crore loan without capital subsidy while PMEGP gives margin money?"
    ],
    category: "Comparisons",
    subcategory: "PMEGP vs Stand-Up India",
    search_intent: "comparison",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.kviconline.gov.in/pmegp/",
      "https://www.standupmitra.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/comparisons/pmegp-vs-standup-india",
    related_question_ids: ["Q-IS-001", "Q-IS-006", "Q-CMP-004"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: ["Q-CMP-004"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CMP-009",
    canonical_question: "What is the difference between MSME Udyam Registration and Startup India DPIIT Recognition?",
    normalized_question: "what is the difference between msme udyam registration and startup india dpiit recognition",
    alternate_phrasings: [
      "Can a company hold both Udyam registration and Startup India certificate?",
      "Udyam registration aur Startup India recognition me kya farak hai?",
      "Which registration provides Section 80-IAC three-year income tax holiday?"
    ],
    category: "Comparisons",
    subcategory: "Udyam Registration vs Startup India Recognition",
    search_intent: "comparison",
    audience: "startups",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://udyamregistration.gov.in/",
      "https://www.startupindia.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/comparisons/udyam-vs-startup-india",
    related_question_ids: ["Q-IS-019", "Q-OS-007"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-007"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CMP-010",
    canonical_question: "How does Senior Citizen Savings Scheme (SCSS) compare with Post Office Term Deposit (POTD) for regular income?",
    normalized_question: "how does senior citizen savings scheme scss compare with post office term deposit potd for regular income",
    alternate_phrasings: [
      "Which gives higher return for retirees: SCSS or 5-Year Post Office Time Deposit?",
      "Senior Citizen Savings Scheme aur Post Office Time Deposit me kaun sa achha hai?",
      "Why does SCSS have quarterly interest payout while POTD pays interest annually?"
    ],
    category: "Comparisons",
    subcategory: "SCSS vs POMIS",
    search_intent: "comparison",
    audience: "senior_citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/comparisons/scss-vs-pomis",
    related_question_ids: ["Q-GI-008", "Q-CMP-002"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: ["Q-CMP-002"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-008",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CMP-011",
    canonical_question: "How do 5-Year Post Office Time Deposits compare with Commercial Bank Tax-Saving Fixed Deposits?",
    normalized_question: "how do 5 year post office time deposits compare with commercial bank tax saving fixed deposits",
    alternate_phrasings: [
      "Is Post Office 5-year deposit safer than bank fixed deposit under Section 80C?",
      "Post Office Time Deposit aur Bank FD me kisme zyada byaj milta hai?",
      "Why does Post Office deposit carry unlimited sovereign guarantee unlike ₹5 lakh DICGC bank cover?"
    ],
    category: "Comparisons",
    subcategory: "SCSS vs POMIS",
    search_intent: "comparison",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.indiapost.gov.in/",
      "https://rbi.org.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/comparisons/potd-vs-bank-fd",
    related_question_ids: ["Q-CMP-002"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-014",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CMP-012",
    canonical_question: "When are government procurement officers mandated to buy through GeM catalog versus floating tenders on CPPP?",
    normalized_question: "when are government procurement officers mandated to buy through gem catalog versus floating tenders on cppp",
    alternate_phrasings: [
      "Rule 149 GFR: why is procurement through GeM mandatory if product is available?",
      "GeM portal aur CPPP eProcure me government buyer kab tender nikalte hain?",
      "Can a department publish a tender on CPPP for goods already listed on GeM?"
    ],
    category: "Comparisons",
    subcategory: "GeM vs CPPP eProcure",
    search_intent: "comparison",
    audience: "contractors_bidders",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://gem.gov.in/",
      "https://eprocure.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/comparisons/gem-vs-cppp",
    related_question_ids: ["Q-CMP-005", "Q-TND-006", "Q-TND-011"],
    relationships: {
      broader_question: "Q-CMP-005",
      narrower_questions: [],
      comparison_questions: ["Q-CMP-005"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: null,
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CMP-013",
    canonical_question: "How do National Savings Certificate (NSC) and Kisan Vikas Patra (KVP) compare in interest rate, tax benefits, and lock-in duration?",
    normalized_question: "how do national savings certificate nsc and kisan vikas patra kvp compare in interest rate tax benefits and lock in duration",
    alternate_phrasings: [
      "NSC vs KVP: which post office certificate is better for tax saving under 80C?",
      "NSC aur Kisan Vikas Patra me kya antar hai?",
      "Why does NSC offer Section 80C deduction while KVP interest is fully taxable without 80C?"
    ],
    category: "Comparisons",
    subcategory: "NSC vs KVP",
    search_intent: "comparison",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/comparisons/nsc-vs-kvp",
    related_question_ids: ["Q-GI-014", "Q-GI-025", "Q-GI-027"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-013",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CMP-014",
    canonical_question: "What is the difference between residential PM Surya Ghar rooftop solar subsidies and agricultural PM-KUSUM solar pump schemes?",
    normalized_question: "what is the difference between residential pm surya ghar rooftop solar subsidies and agricultural pm kusum solar pump schemes",
    alternate_phrasings: [
      "PM Surya Ghar vs PM KUSUM: which solar scheme is for homes and which for farmers?",
      "Surya Ghar aur KUSUM yojana me kya antar hai?",
      "Can farmers receive solar pump subsidy under KUSUM and residential rooftop subsidy under Surya Ghar?"
    ],
    category: "Comparisons",
    subcategory: "PM Surya Ghar vs PM KUSUM",
    search_intent: "comparison",
    audience: "farmers",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://pmsuryaghar.gov.in/",
      "https://pmkusum.mnre.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/comparisons/surya-ghar-vs-kusum",
    related_question_ids: ["Q-SB-001", "Q-SB-005"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-012",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CMP-015",
    canonical_question: "Why does PMEGP provide a non-repayable capital subsidy while Pradhan Mantri Mudra Yojana provides only credit without subsidy?",
    normalized_question: "why does pmegp provide a non repayable capital subsidy while pradhan mantri mudra yojana provides only credit without subsidy",
    alternate_phrasings: [
      "Does Mudra loan have any government subsidy or margin money component?",
      "Mudra loan me subsidy milti hai ya sirf PMEGP me?",
      "Can an entrepreneur convert a Mudra loan into a PMEGP subsidized project?"
    ],
    category: "Comparisons",
    subcategory: "PMEGP vs Mudra Loan",
    search_intent: "comparison",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.kviconline.gov.in/pmegp/",
      "https://www.mudra.org.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/comparisons/pmegp-vs-mudra",
    related_question_ids: ["Q-CMP-004", "Q-IS-001", "Q-IS-004"],
    relationships: {
      broader_question: "Q-CMP-004",
      narrower_questions: [],
      comparison_questions: ["Q-CMP-004"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-010",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },

  // ==========================================
  // CATEGORY 9: Tools & Calculators (Q-CALC-005 to Q-CALC-014)
  // ==========================================
  {
    question_id: "Q-CALC-005",
    canonical_question: "How is the PPF loan eligibility limit calculated using the formula of 25% of balance at the end of the second preceding financial year?",
    normalized_question: "how is the ppf loan eligibility limit calculated using the formula of 25 percent of balance at the end of the second preceding financial year",
    alternate_phrasings: [
      "What formula calculates loan amount against PPF account balance?",
      "PPF par loan calculation formula kya hai?",
      "If my PPF balance was ₹2,00,000 on March 31, 2024, how much loan can I get in FY 2025-26?"
    ],
    category: "Tools & Calculators",
    subcategory: "PPF Loan & Withdrawal Calculator",
    search_intent: "calculation",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tools/ppf-calculator",
    related_question_ids: ["Q-GI-016", "Q-CALC-001", "Q-CALC-006"],
    relationships: {
      broader_question: "Q-CALC-001",
      narrower_questions: ["Q-CALC-006"],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-005",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CALC-006",
    canonical_question: "How is the 1% interest differential and 6% penalty rate calculated mathematically on PPF loan balances?",
    normalized_question: "how is the 1 percent interest differential and 6 percent penalty rate calculated mathematically on ppf loan balances",
    alternate_phrasings: [
      "What is the mathematical interest computation on PPF loan repaid in 36 months?",
      "PPF loan par 1% aur 6% byaj ki ganana kaise hoti hai?",
      "Does PPF loan interest start from first day of the month of disbursement?"
    ],
    category: "Tools & Calculators",
    subcategory: "PPF Loan & Withdrawal Calculator",
    search_intent: "calculation",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tools/ppf-calculator",
    related_question_ids: ["Q-GI-017", "Q-CALC-005"],
    relationships: {
      broader_question: "Q-CALC-005",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-006",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CALC-007",
    canonical_question: "What is the mathematical compound interest formula used by SSY calculators to project maturity amounts after 21 years?",
    normalized_question: "what is the mathematical compound interest formula used by ssy calculators to project maturity amounts after 21 years",
    alternate_phrasings: [
      "How to calculate Sukanya Samriddhi Yojana maturity value using annual compounding formula?",
      "Sukanya Samriddhi calculator ka mathematical formula kya hai?",
      "How is compound interest credited during the 6 non-deposit years from year 16 to 21?"
    ],
    category: "Tools & Calculators",
    subcategory: "Sukanya Samriddhi Calculator",
    search_intent: "calculation",
    audience: "women",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tools/ssy-calculator",
    related_question_ids: ["Q-CALC-002", "Q-GI-007"],
    relationships: {
      broader_question: "Q-CALC-002",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-007",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CALC-008",
    canonical_question: "How is the quarterly interest payout of ₹61,500 calculated on a ₹30 lakh SCSS deposit at the current 8.2% interest rate?",
    normalized_question: "how is the quarterly interest payout of 61500 calculated on a 30 lakh scss deposit at the current 8 2 percent interest rate",
    alternate_phrasings: [
      "What is the mathematical quarterly formula (P x R / 4) for Senior Citizen Savings Scheme?",
      "SCSS me 30 lakh jama karne par har 3 mahine me kitna byaj milta hai?",
      "What are the quarterly credit dates (April 1, July 1, October 1, January 1) for SCSS interest?"
    ],
    category: "Tools & Calculators",
    subcategory: "Senior Citizen Quarterly Interest Calculator",
    search_intent: "calculation",
    audience: "senior_citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tools/scss-calculator",
    related_question_ids: ["Q-GI-008", "Q-CALC-009"],
    relationships: {
      broader_question: null,
      narrower_questions: ["Q-CALC-009"],
      comparison_questions: ["Q-CALC-003"],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-008",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CALC-009",
    canonical_question: "How is Section 194A TDS calculated on senior citizen bank and post office interest when total annual interest exceeds ₹50,000?",
    normalized_question: "how is section 194a tds calculated on senior citizen bank and post office interest when total annual interest exceeds 50000",
    alternate_phrasings: [
      "How to compute 10% TDS deduction on SCSS and fixed deposit interest above ₹50,000?",
      "Senior citizen ke byaj par TDS calculation kaise hoti hai?",
      "How does submitting Form 15H prevent TDS deduction on small savings interest?"
    ],
    category: "Tools & Calculators",
    subcategory: "Senior Citizen Quarterly Interest Calculator",
    search_intent: "calculation",
    audience: "senior_citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.incometax.gov.in/",
      "https://www.nsiindia.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tools/tds-calculator",
    related_question_ids: ["Q-CALC-008", "Q-NW-007"],
    relationships: {
      broader_question: "Q-CALC-008",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-009",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CALC-010",
    canonical_question: "How to compute beneficiary contribution and government subsidy across General vs Special categories in PMEGP Margin Money matrix?",
    normalized_question: "how to compute beneficiary contribution and government subsidy across general vs special categories in pmegp margin money matrix",
    alternate_phrasings: [
      "What is the mathematical subsidy calculation for 15%, 25%, and 35% under PMEGP?",
      "PMEGP me general aur SC/ST/Women ke liye subsidy calculate kaise kare?",
      "How is bank term loan computed after subtracting beneficiary contribution and subsidy?"
    ],
    category: "Tools & Calculators",
    subcategory: "Mudra EMI & PMEGP Margin Money Estimator",
    search_intent: "calculation",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.kviconline.gov.in/pmegp/",
      "https://msme.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tools/pmegp-calculator",
    related_question_ids: ["Q-IS-001", "Q-CMP-004", "Q-IS-008"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-010",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CALC-011",
    canonical_question: "How is reducing balance EMI calculated for a ₹20 lakh Tarun Plus Mudra loan over a 5-year repayment tenure?",
    normalized_question: "how is reducing balance emi calculated for a 20 lakh tarun plus mudra loan over a 5 year repayment tenure",
    alternate_phrasings: [
      "What is the monthly EMI on a ₹20 lakh Mudra loan at 9.5% interest rate?",
      "Mudra Tarun Plus 20 lakh loan ki kist (EMI) calculate kaise kare?",
      "How does amortization schedule split principal and interest across 60 months?"
    ],
    category: "Tools & Calculators",
    subcategory: "Mudra EMI & PMEGP Margin Money Estimator",
    search_intent: "calculation",
    audience: "msmes",
    geography: "India (All)",
    language: "en",
    evidence_status: "RESEARCH_DERIVED",
    observed_on_google: false,
    source_type: "research_derived_suggestion",
    source_urls: [
      "https://www.mudra.org.in/",
      "https://financialservices.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "NEEDS_REVIEW",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tools/mudra-calculator",
    related_question_ids: ["Q-IS-011"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-011",
      related_official_source: "Q-OS-002"
    },
    duplicate_of: null,
    review_required: true,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CALC-012",
    canonical_question: "How to calculate the exact government subsidy for rooftop solar systems of 1 kW (₹30,000), 2 kW (₹60,000), and 3+ kW (₹78,000) under PM Surya Ghar?",
    normalized_question: "how to calculate the exact government subsidy for rooftop solar systems of 1 kw 30000 2 kw 60000 and 3 kw 78000 under pm surya ghar",
    alternate_phrasings: [
      "What is the mathematical subsidy formula for rooftop solar under PM Surya Ghar Muft Bijli Yojana?",
      "Solar rooftop par 1 kW, 2 kW aur 3 kW ki subsidy kaise calculate kare?",
      "How much net capital expenditure must the homeowner pay after deducting ₹78,000 subsidy?"
    ],
    category: "Tools & Calculators",
    subcategory: "Solar Subsidy Estimator",
    search_intent: "calculation",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://pmsuryaghar.gov.in/",
      "https://mnre.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tools/solar-calculator",
    related_question_ids: ["Q-SB-001", "Q-SB-005"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-012",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "CRITICAL",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CALC-013",
    canonical_question: "How does the mathematical doubling formula and compounding yield determine the 115-month maturity period for Kisan Vikas Patra (KVP)?",
    normalized_question: "how does the mathematical doubling formula and compounding yield determine the 115 month maturity period for kisan vikas patra kvp",
    alternate_phrasings: [
      "What formula calculates KVP maturity at 7.5% annual compounding?",
      "KVP me paisa double hone ka formula kya hai?",
      "How to calculate the exact encashment value of KVP after 30, 36, or 48 months?"
    ],
    category: "Tools & Calculators",
    subcategory: "Compound vs Simple Interest Tools",
    search_intent: "calculation",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "DIRECTLY_OBSERVED",
    observed_on_google: true,
    source_type: "google_search_observed",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tools/kvp-calculator",
    related_question_ids: ["Q-GI-027", "Q-CMP-013"],
    relationships: {
      broader_question: "Q-GI-027",
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-013",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  },
  {
    question_id: "Q-CALC-014",
    canonical_question: "How does quarterly compounding with annual interest payout work mathematically on Post Office Time Deposits (POTD)?",
    normalized_question: "how does quarterly compounding with annual interest payout work mathematically on post office time deposits potd",
    alternate_phrasings: [
      "What is the mathematical effective yield formula for 1, 2, 3, and 5-year Post Office Time Deposits?",
      "Post Office Time Deposit me byaj ki ganana quarterly compounding se kaise hoti hai?",
      "How is premature closure interest calculated at PO Savings Bank rate if encashed before maturity?"
    ],
    category: "Tools & Calculators",
    subcategory: "Compound vs Simple Interest Tools",
    search_intent: "calculation",
    audience: "citizens",
    geography: "India (All)",
    language: "en",
    evidence_status: "OFFICIAL_SOURCE_VERIFIED",
    observed_on_google: false,
    source_type: "official_gov_faq",
    source_urls: [
      "https://www.nsiindia.gov.in/",
      "https://www.indiapost.gov.in/"
    ],
    answer_status: "UNANSWERED",
    verification_status: "GOV_VERIFIED",
    last_verified_at: "2026-10-09",
    suggested_existing_page: "/tools/potd-calculator",
    related_question_ids: ["Q-CMP-011"],
    relationships: {
      broader_question: null,
      narrower_questions: [],
      comparison_questions: [],
      eligibility_question: null,
      application_question: null,
      document_requirement_question: null,
      status_tracking_question: null,
      deadline_question: null,
      related_calculator: "Q-CALC-014",
      related_official_source: "Q-OS-001"
    },
    duplicate_of: null,
    review_required: false,
    priority: "HIGH",
    record_created_at: "2026-10-09T06:00:00.000Z",
    record_updated_at: "2026-10-09T06:00:00.000Z"
  }
];

console.log(`Generated ${newQuestions.length} new canonical questions.`);

// Combine baseline and new questions
const combined = [...baselineData, ...newQuestions];
console.log(`Total canonical questions in expanded set: ${combined.length}`);

// Load Schema
const schemaPath = path.resolve('./research/question_schema.json');
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

// Strict validation function
function validateRecord(record: any, index: number): string[] {
  const errors: string[] = [];
  for (const field of schema.required) {
    if (record[field] === undefined) {
      errors.push(`Record ${index} (${record.question_id}): Missing required field '${field}'`);
    }
  }
  if (!/^Q-[A-Z]{2,4}-[0-9]{3}$/.test(record.question_id)) {
    errors.push(`Record ${index}: Invalid question_id pattern ${record.question_id}`);
  }
  if (!schema.properties.category.enum.includes(record.category)) {
    errors.push(`Record ${index}: Invalid category ${record.category}`);
  }
  if (!schema.properties.search_intent.enum.includes(record.search_intent)) {
    errors.push(`Record ${index}: Invalid search_intent ${record.search_intent}`);
  }
  if (!schema.properties.audience.enum.includes(record.audience)) {
    errors.push(`Record ${index}: Invalid audience ${record.audience}`);
  }
  if (!schema.properties.language.enum.includes(record.language)) {
    errors.push(`Record ${index}: Invalid language ${record.language}`);
  }
  if (!schema.properties.evidence_status.enum.includes(record.evidence_status)) {
    errors.push(`Record ${index}: Invalid evidence_status ${record.evidence_status}`);
  }
  if (!schema.properties.source_type.enum.includes(record.source_type)) {
    errors.push(`Record ${index}: Invalid source_type ${record.source_type}`);
  }
  if (!Array.isArray(record.source_urls) || record.source_urls.length < 1) {
    errors.push(`Record ${index}: source_urls must be non-empty array`);
  }
  for (const url of record.source_urls) {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      errors.push(`Record ${index}: Invalid URL format ${url}`);
    }
  }
  if (!new RegExp(schema.properties.suggested_existing_page.pattern).test(record.suggested_existing_page)) {
    errors.push(`Record ${index}: suggested_existing_page does not match pattern ${record.suggested_existing_page}`);
  }
  if (!schema.properties.priority.enum.includes(record.priority)) {
    errors.push(`Record ${index}: Invalid priority ${record.priority}`);
  }
  if (!Array.isArray(record.alternate_phrasings) || record.alternate_phrasings.length < 1) {
    errors.push(`Record ${index}: alternate_phrasings must be non-empty array`);
  }
  return errors;
}

// Run validation across all combined records
let allValidationErrors: string[] = [];
const seenIds = new Set<string>();
const seenNormalized = new Set<string>();

combined.forEach((r, idx) => {
  if (seenIds.has(r.question_id)) {
    allValidationErrors.push(`Duplicate question_id: ${r.question_id}`);
  }
  seenIds.add(r.question_id);

  if (seenNormalized.has(r.normalized_question)) {
    allValidationErrors.push(`Duplicate normalized_question: ${r.normalized_question}`);
  }
  seenNormalized.add(r.normalized_question);

  const errors = validateRecord(r, idx);
  if (errors.length > 0) {
    allValidationErrors = allValidationErrors.concat(errors);
  }
});

if (allValidationErrors.length > 0) {
  console.error(`Validation failed with ${allValidationErrors.length} errors:`);
  console.error(allValidationErrors);
  process.exit(1);
}

console.log('All combined records passed strict schema validation.');

// Write expanded dataset to ./research/question_bank.json
fs.writeFileSync(existingPath, JSON.stringify(combined, null, 2), 'utf8');
console.log(`Successfully wrote ${combined.length} records to ./research/question_bank.json.`);

// Output metrics for reporting
let totalAlternates = 0;
const catBreakdown: Record<string, number> = {};
const sourceBreakdown: Record<string, number> = {};
const evidenceBreakdown: Record<string, number> = {};
const audienceBreakdown: Record<string, number> = {};
let googleObservedCount = 0;
let reviewRequiredCount = 0;

for (const q of combined) {
  totalAlternates += q.alternate_phrasings.length;
  catBreakdown[q.category] = (catBreakdown[q.category] || 0) + 1;
  sourceBreakdown[q.source_type] = (sourceBreakdown[q.source_type] || 0) + 1;
  evidenceBreakdown[q.evidence_status] = (evidenceBreakdown[q.evidence_status] || 0) + 1;
  audienceBreakdown[q.audience] = (audienceBreakdown[q.audience] || 0) + 1;
  if (q.observed_on_google) googleObservedCount++;
  if (q.review_required) reviewRequiredCount++;
}

console.log('--- Phase 3 Master Database Audit Summary ---');
console.log(`Total Canonical Questions: ${combined.length}`);
console.log(`Total Alternate Phrasings: ${totalAlternates}`);
console.log(`Total Inquiries Tracked: ${combined.length + totalAlternates}`);
console.log(`Google-Observed Intent Count: ${googleObservedCount}`);
console.log(`Review Required Count: ${reviewRequiredCount}`);
console.log('Category Breakdown:', catBreakdown);
console.log('Source Type Breakdown:', sourceBreakdown);
console.log('Evidence Breakdown:', evidenceBreakdown);
console.log('Audience Breakdown:', audienceBreakdown);
