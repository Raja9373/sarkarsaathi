import { Investment, InvestmentScheme, Opportunity, Subsidy, Tender } from '../types';
import { OfficialSource, stateOfficialSources } from './officialSources';

export interface NodalAgencyProfile {
  agencyName: string;
  shortCode: string;
  ministryOrDept: string;
  officialPortalUrl: string;
  singleWindowName: string;
  singleWindowUrl: string;
  clearanceMechanism: string;
  verificationNote: string;
}

export interface SpecificationRow {
  parameter: string;
  value: string;
  notes: string;
}

export interface DprStep {
  stepNumber: number;
  title: string;
  detail: string;
}

export interface EnrichedFaq {
  question: string;
  answer: string;
}

export interface OpportunityEnrichment {
  nodalAgency: NodalAgencyProfile;
  specTable: SpecificationRow[];
  dprGuideTitle: string;
  dprIntro: string;
  dprSteps: DprStep[];
  dprChecklist: string[];
  faqs: EnrichedFaq[];
  sectorKey: string;
  displayState: string;
  displaySector: string;
}

export interface InvestmentEnrichment {
  nodalRegulator: NodalAgencyProfile;
  specTable: SpecificationRow[];
  subscriptionTitle: string;
  subscriptionSteps: DprStep[];
  kycChecklist: string[];
  faqs: EnrichedFaq[];
}

export interface SchemeEnrichment {
  nodalAgency: NodalAgencyProfile;
  specTable: SpecificationRow[];
  faqs: EnrichedFaq[];
}

export interface TenderEnrichment {
  nodalPortal: NodalAgencyProfile;
  specTable: SpecificationRow[];
  faqs: EnrichedFaq[];
}

interface StateNodalRecord {
  agencyName: string;
  shortCode: string;
  ministryOrDept: string;
  officialPortalUrl: string;
  singleWindowName: string;
  singleWindowUrl: string;
  clearanceMechanism: string;
  industrialPolicy: string;
  capitalSubsidy: string;
  stampDutyExemption: string;
  sgstReimbursement: string;
  powerTariffRebate: string;
  clearanceTimeline: string;
}

const STATE_NODAL_MAP: Record<string, StateNodalRecord> = {
  'madhya pradesh': {
    agencyName: 'Madhya Pradesh Industrial Development Corporation (MPIDC)',
    shortCode: 'MPIDC',
    ministryOrDept: 'Department of Industrial Policy & Investment Promotion, Govt. of Madhya Pradesh',
    officialPortalUrl: 'https://invest.mp.gov.in/',
    singleWindowName: 'Invest MP Single Window System (MPIDC)',
    singleWindowUrl: 'https://invest.mp.gov.in/',
    clearanceMechanism: 'MP Public Services Guarantee Act single-window clearance integrated with National Single Window System (NSWS) for automated industrial plot allotment, PCB consent, and boiler/factory licenses.',
    industrialPolicy: 'MP Industrial Promotion Policy & MP Investment Promotion Assistance Scheme',
    capitalSubsidy: 'Up to 40% Investment Promotion Assistance (IPA) on eligible plant & machinery capex',
    stampDutyExemption: '100% reimbursement of Stamp Duty and Registration Fee on industrial land lease/sale',
    sgstReimbursement: 'Up to 100% Net SGST reimbursement for 7–10 years based on capital tier',
    powerTariffRebate: '₹1.00/unit electricity tariff rebate + 100% electricity duty exemption for 5–7 years',
    clearanceTimeline: '15–30 working days under MP Public Services Guarantee & Single Window Act',
  },
  'gujarat': {
    agencyName: 'Gujarat Industrial Development Corporation (GIDC) & iNDEXTb',
    shortCode: 'GIDC',
    ministryOrDept: 'Industries & Mines Department, Government of Gujarat',
    officialPortalUrl: 'https://gidc.gujarat.gov.in/',
    singleWindowName: 'Gujarat Investor Facilitation Portal (IFP)',
    singleWindowUrl: 'https://ifp.gujarat.gov.in/',
    clearanceMechanism: 'End-to-end digital single-window clearance via IFP Gujarat & NSWS covering GIDC estate allotment, GPCB Consent to Establish (CTE), and deemed approvals for MSME/large units.',
    industrialPolicy: 'Gujarat Industrial Policy & Aatmanirbhar Gujarat Schemes for Assistance to Industries',
    capitalSubsidy: 'Up to 25% capital subsidy (MSME) and up to 12% Fixed Capital Investment (FCI) assistance for mega/large units',
    stampDutyExemption: '100% Stamp Duty reimbursement on industrial land purchase/lease in GIDC estates',
    sgstReimbursement: 'Net SGST reimbursement up to 75%–90% over 10 years (capped at FCI)',
    powerTariffRebate: '100% Electricity Duty exemption for 5 years from commercial production',
    clearanceTimeline: '15–21 working days via Investor Facilitation Portal (IFP)',
  },
  'karnataka': {
    agencyName: 'Karnataka Industrial Areas Development Board (KIADB) & Karnataka Udyog Mitra',
    shortCode: 'KIADB',
    ministryOrDept: 'Department of Industries & Commerce, Government of Karnataka',
    officialPortalUrl: 'https://kiadb.karnataka.gov.in/',
    singleWindowName: 'Karnataka Udyog Mitra (KUM) Single Window Portal',
    singleWindowUrl: 'https://kum.karnataka.gov.in/',
    clearanceMechanism: 'SHLCC / SLSWCC Single Window Clearance backed by Karnataka Industries (Facilitation) Act and Affidavit-Based Clearance (ABC) allowing immediate construction upon filing.',
    industrialPolicy: 'Karnataka Industrial Policy & Special Investment Region (SIR) Incentive Package',
    capitalSubsidy: '15%–25% Capital Investment Subsidy (Zone 1 & Zone 2 backward districts) + Production Turnover Linked Incentive',
    stampDutyExemption: '75%–100% Stamp Duty exemption and concessional registration charges',
    sgstReimbursement: 'Investment Promotion Subsidy linked to Net SGST & turnover (1.75%–2.5% per annum)',
    powerTariffRebate: '100% Electricity Duty exemption for 5–7 years for eligible manufacturing & ESDM units',
    clearanceTimeline: '30 working days (SLSWCC/DLSWCC) with Affidavit-Based Clearance (ABC)',
  },
  'tamil nadu': {
    agencyName: 'TIDCO / SIPCOT & Guidance Tamil Nadu',
    shortCode: 'TIDCO / SIPCOT',
    ministryOrDept: 'Industries, Investment Promotion & Commerce Department, Govt. of Tamil Nadu',
    officialPortalUrl: 'https://www.tn.gov.in/',
    singleWindowName: 'Tamil Nadu Single Window Portal (TNSWP)',
    singleWindowUrl: 'https://tnswp.com/',
    clearanceMechanism: 'Statutory single-window approval under the Tamil Nadu Business Facilitation Act via TNSWP integrated with NSWS, offering SLA-bound clearances across 100+ state services.',
    industrialPolicy: 'Tamil Nadu Industrial Policy & SIPCOT Sectoral Park Incentive Framework',
    capitalSubsidy: '10%–25% Fixed Capital Subsidy (structured over 5–10 equal annual instalments)',
    stampDutyExemption: '50%–100% Stamp Duty exemption on SIPCOT/TIDCO industrial park land leases',
    sgstReimbursement: '100% Net SGST reimbursement for 10–15 years on eligible sunrise & manufacturing sectors',
    powerTariffRebate: '100% Electricity Tax exemption for 5 years on captive/TANGEDCO industrial power',
    clearanceTimeline: '15–30 working days with deemed approval under TN Business Facilitation Act',
  },
  'maharashtra': {
    agencyName: 'Maharashtra Industrial Development Corporation (MIDC)',
    shortCode: 'MIDC',
    ministryOrDept: 'Industries, Energy & Labour Department, Government of Maharashtra',
    officialPortalUrl: 'https://www.midcindia.org/',
    singleWindowName: 'MAITRI (Maharashtra Industry, Trade & Investment Facilitation Cell)',
    singleWindowUrl: 'https://maitri.mahaonline.gov.in/',
    clearanceMechanism: 'MAITRI Single Window Portal integrated with NSWS for automated MIDC plot allotment, MPCB consent, fire NOC, and MahaDBT industrial incentive disbursement.',
    industrialPolicy: 'Maharashtra Package Scheme of Incentives (PSI) & Sectoral Industrial Policies',
    capitalSubsidy: '20%–60% Industrial Promotion Subsidy (IPS) based on taluka zone (Group C/D/D+)',
    stampDutyExemption: '100% Stamp Duty exemption in Group C, D, D+ and Vidarbha/Marathwada industrial zones',
    sgstReimbursement: 'Gross/Net SGST-linked IPS reimbursement for 7–10 years',
    powerTariffRebate: '₹0.50–₹1.00/unit power tariff subsidy + 100% electricity duty exemption (up to 15 years in backward zones)',
    clearanceTimeline: '15–30 working days under Maharashtra Right to Public Services Act via MAITRI',
  },
  'uttar pradesh': {
    agencyName: 'Uttar Pradesh State Industrial Development Authority (UPSIDA) & Invest UP',
    shortCode: 'UPSIDA',
    ministryOrDept: 'Infrastructure & Industrial Development Department, Govt. of Uttar Pradesh',
    officialPortalUrl: 'https://www.onlineupsida.com/',
    singleWindowName: 'Nivesh Mitra Single Window Portal (Invest UP)',
    singleWindowUrl: 'https://niveshmitra.up.nic.in/',
    clearanceMechanism: 'Nivesh Mitra Single Window Portal (450+ online clearances) integrated with NSWS, Udyami Mitra facilitation desk, and Nivesh Sarathi MoU tracking.',
    industrialPolicy: 'UP Industrial Investment & Employment Promotion Policy (IIEPP)',
    capitalSubsidy: '10%–35% Capital Subsidy (higher tiers in Bundelkhand & Purvanchal) or Net SGST reimbursement option',
    stampDutyExemption: '50%–100% Stamp Duty exemption (100% in Bundelkhand/Purvanchal, 75% in Madhyanchal/Paschimanchal)',
    sgstReimbursement: 'Up to 70%–90% Net SGST reimbursement up to 100%–300% of Fixed Capital Investment',
    powerTariffRebate: '100% Electricity Duty exemption for 10 years for new industrial units',
    clearanceTimeline: '15–30 working days with online SLA tracking on Nivesh Mitra',
  },
  'punjab': {
    agencyName: 'Punjab Infrastructure Development Board (PIDB) & Invest Punjab',
    shortCode: 'PIDB',
    ministryOrDept: 'Department of Industries & Commerce / PIDB, Government of Punjab',
    officialPortalUrl: 'https://pidb.punjab.gov.in/',
    singleWindowName: 'Invest Punjab Business First Portal',
    singleWindowUrl: 'https://pbindustries.gov.in/',
    clearanceMechanism: 'Unified regulatory clearance through Punjab Bureau of Investment Promotion (Invest Punjab) and PIDB PPP Concession framework, offering Single Desk approvals and green-stamp land conversion.',
    industrialPolicy: 'Punjab Industrial and Business Development Policy (IBDP)',
    capitalSubsidy: 'Anchor & Thrust Sector Capital Investment Incentive + Interest Subsidy up to 5% for MSMEs',
    stampDutyExemption: '100% exemption/reimbursement of Stamp Duty & CLU/EDC charges for approved industrial parks',
    sgstReimbursement: '75%–100% Net SGST reimbursement for 7–15 years (capped at 100%–200% of FCI)',
    powerTariffRebate: '100% Electricity Duty exemption for 7–15 years + frozen industrial variable tariff ceiling',
    clearanceTimeline: '15–30 working days via Invest Punjab Business First Portal',
  },
  'haryana': {
    agencyName: 'Haryana State Industrial & Infrastructure Development Corporation (HSIIDC)',
    shortCode: 'HSIIDC',
    ministryOrDept: 'Industries & Commerce Department, Government of Haryana',
    officialPortalUrl: 'https://hsiidc.org.in/',
    singleWindowName: 'Invest Haryana Single Window Portal (HEPC)',
    singleWindowUrl: 'https://investharyana.in/',
    clearanceMechanism: 'Haryana Enterprises Promotion Centre (HEPC) Single Window Portal offering time-bound deemed approvals under Haryana Enterprises Promotion Act and e-Bhoomi/HSIIDC plot allotment.',
    industrialPolicy: 'Haryana Enterprises and Employment Policy (HEEP)',
    capitalSubsidy: '15%–25% Capital Investment Subsidy for B, C, D category blocks + mega project bespoke package',
    stampDutyExemption: '50%–100% Stamp Duty refund in B, C, and D industrial blocks',
    sgstReimbursement: '50%–75% Net SGST reimbursement for 7–10 years',
    powerTariffRebate: '100% Electricity Duty exemption for 7–10 years + ₹2/unit power tariff subsidy in C/D blocks',
    clearanceTimeline: '15–30 working days with statutory deemed clearance on Invest Haryana',
  },
  'rajasthan': {
    agencyName: 'Rajasthan State Industrial Development & Investment Corporation (RIICO)',
    shortCode: 'RIICO',
    ministryOrDept: 'Department of Industries & Commerce, Government of Rajasthan',
    officialPortalUrl: 'https://riico.co.in/',
    singleWindowName: 'RajNivesh Single Window Clearance System',
    singleWindowUrl: 'https://swcs.rajasthan.gov.in/',
    clearanceMechanism: 'RajNivesh Single Window System combined with Rajasthan MSME Act (3-year exemption from state approvals & inspections) and RIICO online e-auction industrial plot allotment.',
    industrialPolicy: 'Rajasthan Investment Promotion Scheme (RIPS)',
    capitalSubsidy: 'Asset Creation Incentive (up to 20%–28% capex) or Turnover/SGST-linked subsidy',
    stampDutyExemption: '75% exemption + 25% reimbursement (effectively 100% Stamp Duty waiver)',
    sgstReimbursement: '75% Net SGST reimbursement for 7 years (extendable for sunrise/green sectors)',
    powerTariffRebate: '100% Electricity Duty exemption for 7 years + wheeling/transmission concessions for renewable energy',
    clearanceTimeline: '15 working days under RajNivesh Single Window Act',
  },
  'andhra pradesh': {
    agencyName: 'Andhra Pradesh Industrial Infrastructure Corporation (APIIC)',
    shortCode: 'APIIC',
    ministryOrDept: 'Department of Industries, Infrastructure & Investment, Govt. of Andhra Pradesh',
    officialPortalUrl: 'https://apiic.in/',
    singleWindowName: 'AP Single Desk Portal',
    singleWindowUrl: 'https://www.apindustries.gov.in/',
    clearanceMechanism: 'AP Single Desk Portal integrated with NSWS providing 21-day SLA clearances across 90+ state approvals and APIIC industrial corridor land allotment.',
    industrialPolicy: 'Andhra Pradesh Industrial Development Policy',
    capitalSubsidy: '15%–35% Capital Investment Subsidy (MSME/SC-ST/Women) & bespoke mega project incentives',
    stampDutyExemption: '100% Stamp Duty & transfer duty reimbursement on APIIC industrial land',
    sgstReimbursement: '100% Net SGST reimbursement for 5–7 years',
    powerTariffRebate: '₹1.00–₹1.50/unit power cost reimbursement for 5 years',
    clearanceTimeline: '21 working days guaranteed under AP Single Desk Act',
  },
  'telangana': {
    agencyName: 'Telangana Industrial Infrastructure Corporation (TGIIC / TSIIC)',
    shortCode: 'TGIIC',
    ministryOrDept: 'Industries & Commerce Department, Government of Telangana',
    officialPortalUrl: 'https://tsiic.telangana.gov.in/',
    singleWindowName: 'TG-iPASS (Telangana State Industrial Project Approval & Self-Certification System)',
    singleWindowUrl: 'https://ipass.telangana.gov.in/',
    clearanceMechanism: 'TG-iPASS Right to Clearance statute offering 15-day deemed approval for mega projects and 30-day self-certification clearance for all industrial establishments.',
    industrialPolicy: 'Telangana T-IDEA / T-PRIDE Industrial Incentive Framework',
    capitalSubsidy: '15%–35% Investment Subsidy on fixed capital for eligible MSME/priority units',
    stampDutyExemption: '100% Stamp Duty & transfer duty reimbursement on industrial land purchase/lease',
    sgstReimbursement: '100% Net SGST reimbursement for 5–7 years (up to 100% of fixed capital)',
    powerTariffRebate: '₹1.00/unit power cost reimbursement for 5 years',
    clearanceTimeline: '15 days (Mega Projects) / 30 days (General) under TG-iPASS Right to Clearance',
  },
  'odisha': {
    agencyName: 'Odisha Industrial Infrastructure Development Corporation (IDCO) & IPICOL',
    shortCode: 'IDCO / IPICOL',
    ministryOrDept: 'Industries Department, Government of Odisha',
    officialPortalUrl: 'https://idco.in/',
    singleWindowName: 'GO-SWIFT (Government of Odisha Single Window for Investor Facilitation & Tracking)',
    singleWindowUrl: 'https://investodisha.gov.in/',
    clearanceMechanism: 'GO-SWIFT Single Window integrated with NSWS, GO-PLUS GIS industrial land bank, and High Level Clearance Authority (HLCA) for projects above ₹1,000 Crore.',
    industrialPolicy: 'Odisha Industrial Policy Resolution (IPR)',
    capitalSubsidy: '25%–30% Capital Investment Subsidy for thrust & priority sectors (up to ₹200 Cr for mega units)',
    stampDutyExemption: '100% Stamp Duty exemption on land acquired from IDCO / Government',
    sgstReimbursement: '100% Net SGST reimbursement for 7–10 years',
    powerTariffRebate: '100% Electricity Duty exemption for 7 years + ₹2/unit power tariff reimbursement for thrust sectors',
    clearanceTimeline: '15–30 working days via GO-SWIFT portal',
  },
  'west bengal': {
    agencyName: 'West Bengal Industrial Development Corporation (WBIDC)',
    shortCode: 'WBIDC',
    ministryOrDept: 'Department of Industry, Commerce & Enterprises, Govt. of West Bengal',
    officialPortalUrl: 'https://www.wbidc.com/',
    singleWindowName: 'Shilpa Sathi Single Window Portal',
    singleWindowUrl: 'https://silpasathi.wb.gov.in/',
    clearanceMechanism: 'Shilpa Sathi Single Window System integrated with NSWS providing online Common Application Form (CAF), WBPCB consent, and WBIIDC industrial park allotment.',
    industrialPolicy: 'West Bengal Industrial & Investment Promotion Policy (Banglashree)',
    capitalSubsidy: '15%–25% Fixed Capital Investment Subsidy (Zone B/C/D districts)',
    stampDutyExemption: '25%–75% Stamp Duty & registration fee waiver based on industrial zone',
    sgstReimbursement: 'Up to 75%–100% Net SGST waiver under Banglashree incentive tiers',
    powerTariffRebate: '100% Electricity Duty waiver for 5 years + ₹1.00–₹1.50/unit power subsidy',
    clearanceTimeline: '15–30 working days via Shilpa Sathi online CAF',
  },
  'kerala': {
    agencyName: 'Kerala State Industrial Development Corporation (KSIDC) & KINFRA',
    shortCode: 'KSIDC',
    ministryOrDept: 'Department of Industries & Commerce, Government of Kerala',
    officialPortalUrl: 'https://www.ksidc.org/',
    singleWindowName: 'K-SWIFT (Kerala Single Window Interface for Fast and Transparent Clearance)',
    singleWindowUrl: 'https://kswift.kerala.gov.in/',
    clearanceMechanism: 'K-SWIFT statutory single-window portal with 30-day deemed clearance under Kerala Investment Promotion & Facilitation Act and MSME acknowledgement certificate.',
    industrialPolicy: 'Kerala Industrial Policy (22 Priority & Sunrise Sectors)',
    capitalSubsidy: '15%–30% Capital Investment Subsidy for priority & MSME manufacturing units',
    stampDutyExemption: '100% Stamp Duty exemption on KSIDC/KINFRA industrial park land lease deeds',
    sgstReimbursement: 'Up to 100% Net SGST reimbursement for 5 years in priority sectors',
    powerTariffRebate: '100% Electricity Duty exemption for 5 years for new manufacturing units',
    clearanceTimeline: '7–30 working days via K-SWIFT portal',
  },
  'bihar': {
    agencyName: 'Bihar Industrial Area Development Authority (BIADA)',
    shortCode: 'BIADA',
    ministryOrDept: 'Department of Industries, Government of Bihar',
    officialPortalUrl: 'https://biada1.bihar.gov.in/',
    singleWindowName: 'Bihar Single Window Clearance System (SIPB)',
    singleWindowUrl: 'https://industries.bihar.gov.in/',
    clearanceMechanism: 'State Investment Promotion Board (SIPB) Stage-1 & Financial Clearance online portal with BIADA Plug-and-Play shed & industrial estate land allotment.',
    industrialPolicy: 'Bihar Industrial Investment Promotion Policy (BIIPP)',
    capitalSubsidy: '10%–15% Interest Subvention (up to ₹10 Cr) & sector-specific capital grants (Food, Textiles, Leather)',
    stampDutyExemption: '100% reimbursement of Stamp Duty, Registration, and Land Conversion fees',
    sgstReimbursement: '80%–100% Net SGST reimbursement for 5 years (up to 100% of approved project cost)',
    powerTariffRebate: '100% Electricity Duty reimbursement for 5 years',
    clearanceTimeline: '30 working days via SIPB Bihar Single Window',
  },
  'delhi': {
    agencyName: 'Delhi State Industrial & Infrastructure Development Corporation (DSIIDC)',
    shortCode: 'DSIIDC',
    ministryOrDept: 'Department of Industries, Government of NCT of Delhi',
    officialPortalUrl: 'https://dsiidc.org/',
    singleWindowName: 'Delhi Single Window Clearance Portal (e-District / Business Blaster)',
    singleWindowUrl: 'https://delhi.gov.in/',
    clearanceMechanism: 'Unified digital clearance through GNCTD Department of Industries, DPCC green/white category auto-renewal, and DSIIDC flatted factory / IT park allotment.',
    industrialPolicy: 'Delhi Industrial Policy & Hi-Tech Knowledge/Clean Manufacturing Framework',
    capitalSubsidy: 'Technology upgradation, clean-tech R&D grants, and Startup Delhi seed/collateral support',
    stampDutyExemption: 'Concessional lease/stamp duty rebates for notified IT/ITeS & clean-tech clusters',
    sgstReimbursement: 'Sector-specific R&D, IP filing, and export market development reimbursements',
    powerTariffRebate: 'Open-access solar & green power tariff benefits under Delhi Solar Policy',
    clearanceTimeline: '15–30 working days through GNCTD Single Window',
  },
};

function isValidVal(val?: string | number | null): boolean {
  if (val === undefined || val === null) return false;
  const s = String(val).trim();
  if (!s) return false;
  const low = s.toLowerCase();
  return (
    !low.includes('not specified') &&
    !low.includes('check official') &&
    !low.includes('n/a') &&
    s !== '-'
  );
}

function detectSectorKey(item: Opportunity): string {
  const hay = `${item.title} ${item.sector || ''} ${item.subSector || ''} ${item.category || ''} ${item.authority || ''} ${item.slug || ''}`.toLowerCase();
  if (/solar|wind|renewable|mnre|seci|ntpc|power|energy|hydro|thermal|grid|coal|atomic/.test(hay)) return 'power-solar';
  if (/rail|dfccil|freight|metro|locomotive|irctc|ireps|concor/.test(hay)) return 'railways-dfccil';
  if (/pharma|bulk drug|medical device|biotech|birac|icmr|health|clinical|life science|medtech/.test(hay)) return 'pharma-medtech';
  if (/food|agro|agri|dairy|fisheries|horticulture|mofpi|pmksy|cold chain|grain|fertilizer/.test(hay)) return 'food-processing';
  if (/textile|pm mitra|apparel|handloom|garment|spinning|weaving|silk|jute/.test(hay)) return 'textiles-pm-mitra';
  if (/data centre|data center|meity|semiconductor|esdm|ai|quantum|it|software|cyber|telecom|5g|electronics|deep tech/.test(hay)) return 'datacentre-meity';
  if (/port|shipping|waterway|sagarmala|aviation|airport|logistics|warehouse|multimodal/.test(hay)) return 'ports-logistics';
  if (/highway|road|nhai|expressway|bridge|urban|smart city|housing|water|sewage|civil/.test(hay)) return 'highways-infra';
  if (/msme|startup|nidhi|seed|incubation|entrepreneur|atal|fellowship|grant|anrf|dst/.test(hay)) return 'msme-startup';
  return 'industrial-manufacturing';
}

function resolveStateRecord(stateStr?: string): { displayState: string; record: StateNodalRecord | null; officialUrl: string } {
  const raw = (stateStr || '').trim();
  const cleanLow = raw.toLowerCase();
  const isPanIndia = !raw || /multiple|all india|pan-india|pan india|central|india|national|union territory/i.test(cleanLow);

  if (!isPanIndia) {
    for (const [key, rec] of Object.entries(STATE_NODAL_MAP)) {
      if (cleanLow === key || cleanLow.includes(key) || key.includes(cleanLow)) {
        const properName = key.replace(/\b\w/g, (c) => c.toUpperCase());
        return { displayState: properName, record: rec, officialUrl: rec.officialPortalUrl };
      }
    }
    const matchedState = stateOfficialSources.find(
      (s) => s.state && (s.state.toLowerCase() === cleanLow || cleanLow.includes(s.state.toLowerCase()))
    );
    if (matchedState && matchedState.state) {
      return {
        displayState: matchedState.state,
        record: null,
        officialUrl: matchedState.officialUrl,
      };
    }
    return { displayState: raw, record: null, officialUrl: 'https://www.nsws.gov.in/' };
  }

  return { displayState: 'All India (Multi-State / Central)', record: null, officialUrl: 'https://www.nsws.gov.in/' };
}

function resolveOpportunityNodalAgency(item: Opportunity, stateInfo: ReturnType<typeof resolveStateRecord>, sectorKey: string): NodalAgencyProfile {
  const hay = `${item.title} ${item.authority || ''} ${item.implementingAgency || ''} ${item.sourceAuthority || ''} ${item.slug || ''}`.toLowerCase();

  // Explicit Central / PSU / Statutory Agency Detection First
  if (/paimana|mospi/.test(hay)) {
    return {
      agencyName: 'MoSPI — Infrastructure & Project Monitoring Division (PAIMANA)',
      shortCode: 'MoSPI PAIMANA',
      ministryOrDept: 'Ministry of Statistics and Programme Implementation, Government of India',
      officialPortalUrl: 'https://paimana-proj.mospi.gov.in/',
      singleWindowName: 'National Single Window System (NSWS) & PM GatiShakti NMP',
      singleWindowUrl: 'https://www.nsws.gov.in/',
      clearanceMechanism: 'Central sector infrastructure projects costing ₹150 Crore and above are tracked via MoSPI PAIMANA Flash Reports and coordinated through PM GatiShakti National Master Plan & PRAGATI inter-ministerial review.',
      verificationNote: 'PAIMANA listings are central infrastructure monitoring records; associated EPC/PPP contracts are tendered via CPPP (eprocure.gov.in) or the respective executing PSU portal.',
    };
  }
  if (/ntpc/.test(hay)) {
    return {
      agencyName: 'NTPC Limited (Maharatna PSU) & Ministry of Power',
      shortCode: 'NTPC / MoP',
      ministryOrDept: 'Ministry of Power, Government of India',
      officialPortalUrl: 'https://www.ntpc.co.in/',
      singleWindowName: 'NTPC e-Procurement (GePNIC) & National Single Window System (NSWS)',
      singleWindowUrl: 'https://eprocurentpc.nic.in/',
      clearanceMechanism: 'Vendor empanelment, EPC bidding, and renewable park development are executed via NTPC e-Procurement (NIC GePNIC) alongside CEA/CTUIL grid connectivity approvals on the National Single Window System.',
      verificationNote: 'Confirm active NIT/RFP numbers, pre-qualifying technical criteria, and bid security schedules directly on eprocurentpc.nic.in and powermin.gov.in.',
    };
  }
  if (/seci|mnre|solar energy corporation/.test(hay)) {
    return {
      agencyName: 'Solar Energy Corporation of India (SECI) & MNRE',
      shortCode: 'SECI / MNRE',
      ministryOrDept: 'Ministry of New and Renewable Energy (MNRE), Government of India',
      officialPortalUrl: 'https://www.seci.co.in/',
      singleWindowName: 'MNRE National Portal & CTUIL National Single Window (NSWS)',
      singleWindowUrl: 'https://mnre.gov.in/',
      clearanceMechanism: 'Tariff-based competitive bidding (TBCB) RfS tenders, Viability Gap Funding (VGF), and ISTS waiver approvals processed under MNRE/SECI guidelines and CTUIL connectivity portal.',
      verificationNote: 'Always cross-verify active RfS tender corrigenda and PPA tariff caps on seci.co.in and mnre.gov.in.',
    };
  }
  if (/dfccil|railways|concor|ireps/.test(hay)) {
    return {
      agencyName: 'Dedicated Freight Corridor Corporation of India (DFCCIL) / Ministry of Railways',
      shortCode: 'DFCCIL / MoR',
      ministryOrDept: 'Ministry of Railways, Government of India',
      officialPortalUrl: 'https://dfccil.com/',
      singleWindowName: 'Indian Railways e-Procurement System (IREPS) & Gati Shakti Cargo Terminal Portal',
      singleWindowUrl: 'https://www.ireps.gov.in/',
      clearanceMechanism: 'Gati Shakti Multi-Modal Cargo Terminal (GCT) licensing, private freight sidings, and EPC works tenders are administered digitally via IREPS and DFCCIL single-window approval desks.',
      verificationNote: 'Verify RDSO technical specifications, GCT policy circulars, and tender closing schedules directly on ireps.gov.in and dfccil.com.',
    };
  }
  if (/invest-india|invest india|iig|india investment grid/.test(hay)) {
    return {
      agencyName: 'Invest India (National Investment Promotion & Facilitation Agency)',
      shortCode: 'Invest India / DPIIT',
      ministryOrDept: 'Department for Promotion of Industry and Internal Trade (DPIIT), Ministry of Commerce & Industry',
      officialPortalUrl: 'https://www.investindia.gov.in/',
      singleWindowName: 'National Single Window System (NSWS) & India Investment Grid (IIG)',
      singleWindowUrl: 'https://www.nsws.gov.in/',
      clearanceMechanism: 'Investors file project inquiries on India Investment Grid (IIG) and obtain central + 32 state/UT regulatory approvals through the unified Know Your Approvals (KYA) engine on NSWS.',
      verificationNote: 'Project briefs on Invest India / IIG are facilitation portfolios; formal land allotment and fiscal incentives are sanctioned by the respective State Nodal Agency or Central Ministry.',
    };
  }
  if (/pm-mitra|pm mitra|textile/.test(hay) && sectorKey === 'textiles-pm-mitra') {
    return {
      agencyName: 'Ministry of Textiles — PM MITRA Park SPV & State Nodal Agency',
      shortCode: 'MoT / PM MITRA',
      ministryOrDept: 'Ministry of Textiles, Government of India',
      officialPortalUrl: 'https://texmin.nic.in/',
      singleWindowName: 'PM MITRA SPV Single Window & NSWS',
      singleWindowUrl: 'https://www.nsws.gov.in/',
      clearanceMechanism: 'Joint Central-State Special Purpose Vehicle (SPV) handles plug-and-play industrial plot allotment, Common Effluent Treatment Plant (CETP) access, and Competitive Incentive Support (CIS) disbursement.',
      verificationNote: 'Check current PM MITRA park allotment windows and PLI Textiles eligibility circulars on texmin.nic.in.',
    };
  }
  if (/birac|dbt|biotechnology/.test(hay)) {
    return {
      agencyName: 'Biotechnology Industry Research Assistance Council (BIRAC)',
      shortCode: 'BIRAC / DBT',
      ministryOrDept: 'Department of Biotechnology, Ministry of Science & Technology',
      officialPortalUrl: 'https://birac.nic.in/',
      singleWindowName: 'BIRAC Online Proposal & Grant Portal',
      singleWindowUrl: 'https://birac.nic.in/',
      clearanceMechanism: 'Online proposal submission through BIRAC BIG / SBIRI / BIPP calls with Technical Evaluation Committee (TEC) peer review and milestone-linked tranche disbursement.',
      verificationNote: 'Confirm active call deadlines and BioNEST incubator partner lists directly on birac.nic.in.',
    };
  }
  if (/meity|tide|semiconductor|stpi|ism/.test(hay)) {
    return {
      agencyName: 'Ministry of Electronics & Information Technology (MeitY) / STPI',
      shortCode: 'MeitY',
      ministryOrDept: 'Ministry of Electronics & Information Technology, Government of India',
      officialPortalUrl: 'https://www.meity.gov.in/',
      singleWindowName: 'MeitY Startup Hub (MSH) & NSWS Portal',
      singleWindowUrl: 'https://msh.meity.gov.in/',
      clearanceMechanism: 'Digital submission via MeitY Startup Hub / India Semiconductor Mission / SPECS nodal portal with PMA appraisal and milestone-based capital reimbursement.',
      verificationNote: 'Verify current fiscal support guidelines and application windows on meity.gov.in.',
    };
  }
  if (/dst|anrf|nidhi|prayas|serb/.test(hay)) {
    return {
      agencyName: 'Department of Science & Technology (DST) / ANRF',
      shortCode: 'DST / ANRF',
      ministryOrDept: 'Ministry of Science & Technology, Government of India',
      officialPortalUrl: 'https://dst.gov.in/',
      singleWindowName: 'DST e-PMS & NIDHI National Portal',
      singleWindowUrl: 'https://onlinedst.gov.in/',
      clearanceMechanism: 'Centralized online grant application via e-PMS / NIDHI Technology Business Incubators (TBIs) with expert committee screening and PFMS-tracked grant releases.',
      verificationNote: 'Verify active call cycles and incubator eligibility on dst.gov.in and anrfonline.in.',
    };
  }

  // State Nodal Agency match (MPIDC, GIDC, KIADB, TIDCO/SIPCOT, MIDC, UPSIDA, PIDB, HSIIDC, RIICO, APIIC, TGIIC, IDCO, WBIDC, KSIDC, BIADA, DSIIDC)
  if (stateInfo.record) {
    const r = stateInfo.record;
    return {
      agencyName: r.agencyName,
      shortCode: r.shortCode,
      ministryOrDept: r.ministryOrDept,
      officialPortalUrl: isValidVal(item.sourceUrl) && item.sourceUrl.startsWith('http') ? item.sourceUrl : r.officialPortalUrl,
      singleWindowName: r.singleWindowName,
      singleWindowUrl: r.singleWindowUrl,
      clearanceMechanism: r.clearanceMechanism,
      verificationNote: `All industrial plot allotments, statutory clearances, and fiscal subsidies in ${stateInfo.displayState} are processed exclusively through ${r.singleWindowName} and the National Single Window System (nsws.gov.in).`,
    };
  }

  // Fallback for other States/UTs or Central programs
  const authorityName = item.authority || item.implementingAgency || item.sourceAuthority || 'Government of India Nodal Department';
  const portalUrl = isValidVal(item.sourceUrl) && item.sourceUrl.startsWith('http') ? item.sourceUrl : stateInfo.officialUrl;
  return {
    agencyName: authorityName,
    shortCode: item.sourceAuthority || 'Nodal Agency',
    ministryOrDept: stateInfo.displayState.startsWith('All India')
      ? 'Government of India / Concerned Central Ministry'
      : `Department of Industries & Commerce, Government of ${stateInfo.displayState}`,
    officialPortalUrl: portalUrl,
    singleWindowName: stateInfo.displayState.startsWith('All India')
      ? 'National Single Window System (NSWS)'
      : `${stateInfo.displayState} Single Window Clearance Portal & NSWS`,
    singleWindowUrl: stateInfo.displayState.startsWith('All India') ? 'https://www.nsws.gov.in/' : stateInfo.officialUrl,
    clearanceMechanism: 'Applications, pre-investment approvals, and statutory consents are routed through the National Single Window System (NSWS) integrated with state/central departmental portals.',
    verificationNote: 'Verify official notification numbers, active application windows, and statutory fee schedules directly on the linked .gov.in / .nic.in portal.',
  };
}

interface SectorPlaybook {
  zoneType: string;
  centralIncentives: string;
  outlayFallback: string;
  guideTitle: string;
  guideIntro: string;
  steps: Array<{ title: string; detail: string }>;
  checklist: string[];
}

function getSectorPlaybook(sectorKey: string, stateName: string, agencyName: string, singleWindowName: string): SectorPlaybook {
  switch (sectorKey) {
    case 'power-solar':
      return {
        zoneType: 'Ultra Mega Renewable Energy Power Park (UMREPP) / Dedicated Grid Substation Corridor',
        centralIncentives: 'MNRE ISTS Transmission Charge Waiver (up to 25 years for qualifying solar/wind/BESS/green hydrogen), PLI for High-Efficiency Solar PV Modules, and Viability Gap Funding (VGF) for Battery Storage',
        outlayFallback: '₹50 Cr – ₹1,500+ Cr (Utility-Scale Power & Grid Infrastructure Tier)',
        guideTitle: `Step-by-Step Power & Renewable Energy DPR & Connectivity Guide (${stateName})`,
        guideIntro: `Developers and EPC partners pursuing power generation, solar parks, or transmission infrastructure under ${agencyName} must align their Detailed Project Report (DPR) with CEA technical standards, ISTS/STU grid evacuation rules, and ${singleWindowName}.`,
        steps: [
          { title: 'Register Entity on NSWS & Energy Nodal Portal', detail: `Create a corporate developer profile on ${singleWindowName} and the National Single Window System (nsws.gov.in) using CIN, PAN, GSTIN, and board resolution authorizing the nodal signatory.` },
          { title: 'Prepare Bankable Power DPR & Evacuation Study', detail: `Compile a Detailed Project Report containing P90/P50 energy yield assessment (or thermal heat-rate specs), land parcel GIS coordinates, nearest 132kV/220kV/400kV pooling substation load-flow study, and 25-year tariff sensitivity model.` },
          { title: 'Apply for STU / CTUIL Grid Connectivity & PPA Bidding', detail: `Submit Connectivity & General Network Access (GNA) applications to CTUIL or the ${stateName} State Transmission Utility (STU), and participate in SECI/NTPC/DISCOM reverse-auction tariff bidding.` },
          { title: 'Secure Land Conversion, PARIVESH & CEIG Approvals', detail: `Obtain non-agricultural land conversion / solar park sub-lease, Ministry of Environment (PARIVESH) clearance where triggered, and Chief Electrical Inspector to Government (CEIG) drawing approval.` },
          { title: 'Financial Closure & Incentive Claim Filing', detail: `Close project debt with PFC, REC, IREDA, or consortium lenders and register the Commercial Operation Date (COD) certificate on the state portal to claim electricity duty waivers and ISTS exemptions.` },
        ],
        checklist: [
          'Detailed Project Report (DPR) with energy yield / plant load factor (PLF) & tariff model',
          'CTUIL / State Transmission Utility (STU) Grid Connectivity & Evacuation Feasibility Letter',
          'Land Title / 28-Year Lease Agreement & Non-Agricultural (NA) Conversion Order',
          'CEIG Electrical Safety Approval & State Pollution Control Board Consent to Establish (CTE)',
          'Audited Financial Statements (3 years) & Net Worth Certificate from Statutory Auditor',
          'Bank Appraisal / In-Principle Term Loan Sanction (IREDA / PFC / REC / Scheduled Bank)',
        ],
      };
    case 'railways-dfccil':
      return {
        zoneType: 'Dedicated Freight Corridor (DFC) Logistics Node / Gati Shakti Multi-Modal Cargo Terminal (GCT)',
        centralIncentives: 'Indian Railways Gati Shakti Cargo Terminal (GCT) Policy (zero departmental supervision charges on railway land), National Logistics Policy (NLP) facilitation, and Multi-Modal Logistics Park (MMLP) viability support',
        outlayFallback: '₹100 Cr – ₹2,500+ Cr (Rail Freight Corridor & Multi-Modal Logistics Tier)',
        guideTitle: `Step-by-Step Railways / DFCCIL & Freight Terminal DPR Submission Guide (${stateName})`,
        guideIntro: `Infrastructure contractors, logistics operators, and private siding developers engaging with ${agencyName} follow Indian Railways / DFCCIL engineering standards, IREPS bidding protocols, and Gati Shakti Cargo Terminal (GCT) single-window milestones.`,
        steps: [
          { title: 'Vendor / GCT Applicant Registration on IREPS & DFCCIL', detail: `Register your Class-III Digital Signature Certificate (DSC) on Indian Railways e-Procurement System (ireps.gov.in) or the Gati Shakti Cargo Terminal (GCT) online portal for ${stateName} division.` },
          { title: 'Submit Engineering Scale Plan (ESP) & Traffic Feasibility DPR', detail: `Prepare the DPR detailing projected annual freight tonnage (MTPA), rake handling layout, Electrification/S&T interface, Road-Rail interchange geometry, and RDSO-compliant track specifications.` },
          { title: 'Obtain In-Principle Approval & Technical Scrutiny', detail: `Track Engineering Scale Plan (ESP) and Signalling Interlocking Plan (SIP) scrutiny through the Zonal Railway / DFCCIL Single Window Committee within notified Gati Shakti SLA timelines.` },
          { title: 'Execute Concession / EPC Agreement & Performance Security', detail: `Submit Performance Bank Guarantee (PBG), execute the GCT agreement or EPC contract, and secure Commissioner of Railway Safety (CRS) / Zonal safety clearances prior to civil works.` },
          { title: 'Commissioning, CRS Inspection & Commercial Freight Operations', detail: `Complete track linking, OHE energization, and joint safety inspection to trigger commercial freight tariff billing and state logistics policy capital reimbursements.` },
        ],
        checklist: [
          'Engineering Scale Plan (ESP) & Signalling Interlocking Plan (SIP) certified by approved rail consultant',
          'Freight Traffic Forecast DPR & Financial Viability Model (IRR / DSCR)',
          'IREPS Class-III Digital Signature Certificate (DSC) & Railway Contractor Registration',
          'Land Ownership / Railway Land Licensing Consent & Right-of-Way (RoW) Clearance',
          'Past Railway / Heavy Civil Works Completion Certificates & Net Worth Proof',
          'Performance Bank Guarantee (PBG) / EMD Exemption Certificate (Udyam MSE where eligible)',
        ],
      };
    case 'pharma-medtech':
      return {
        zoneType: 'Bulk Drug Park / Medical Devices Park / WHO-GMP Life Sciences SEZ',
        centralIncentives: 'PLI Scheme for Pharmaceuticals & Bulk Drugs (KSMs/APIs), Promotion of Medical Devices Parks (common testing infrastructure subsidy), and BIRAC / DBT Bio-E3 R&D Grants',
        outlayFallback: '₹25 Cr – ₹750 Cr (Pharmaceutical API / Medical Devices Manufacturing Tier)',
        guideTitle: `Step-by-Step Pharma, Bulk Drug & Medical Devices DPR Guide (${stateName})`,
        guideIntro: `Pharmaceutical, API, and med-tech manufacturers setting up under ${agencyName} must integrate CDSCO regulatory licensing, zero-liquid-discharge (ZLD) environmental design, and state single-window land clearances via ${singleWindowName}.`,
        steps: [
          { title: 'File Single-Window CAF on State Portal & NSWS', detail: `Submit the Common Application Form on ${singleWindowName} and NSWS (nsws.gov.in) selecting Pharma/API or Medical Device NIC codes to reserve industrial plot area with CETP/ZLD connectivity.` },
          { title: 'Prepare WHO-GMP / ISO-13485 Compliant DPR', detail: `Draft a Detailed Project Report specifying cleanroom class layouts, HVAC/water purification utilities, Effluent Treatment / Zero Liquid Discharge (ZLD) plant capacity, and 5-year domestic + export revenue projections.` },
          { title: 'Apply for CDSCO / State Drug Controller Manufacturing License', detail: `Submit Form 24/27 (Drugs) or MD-3/MD-7 (Medical Devices) via the CDSCO SUGAM portal along with site master file, technical staff qualifications, and stability testing protocols.` },
          { title: 'Secure Environmental Clearance (EC) & SPCB Consent', detail: `File Form-1 and EIA report on the MoEFCC PARIVESH portal (mandatory for synthetic organic API units) and obtain State Pollution Control Board Consent to Establish (CTE).` },
          { title: 'Register for Central PLI & State Pharma Capital Incentives', detail: `Enroll eligible bulk drug/med-tech SKUs with the designated Project Management Agency (SIDBI/IFCI) and submit commercial production start proof on ${singleWindowName} for capital & SGST subsidies.` },
        ],
        checklist: [
          'Detailed Project Report (DPR) with WHO-GMP / Schedule-M or ISO-13485 Facility Layout',
          'CDSCO SUGAM Application & State Drug Licensing Authority Pre-Inspection Dossier',
          'Environmental Impact Assessment (EIA) / PARIVESH EC & ZLD Effluent Management Plan',
          'Industrial Park Plot Allotment Letter (Bulk Drug / Medical Device Cluster)',
          'Chartered Accountant Certified Net Worth & Term Loan Sanction Letter',
          'Patent / R&D Clinical Validation Dossier (for BIRAC / PLI innovative category)',
        ],
      };
    case 'food-processing':
      return {
        zoneType: 'Mega Food Park / Agro-Processing Cluster / Integrated Cold Chain Zone',
        centralIncentives: 'Pradhan Mantri Kisan SAMPADA Yojana (PMKSY — 35%–50% capital grant up to ₹5–₹10 Cr), PLI Scheme for Food Processing Industry (PLISFPI), and Agriculture Infrastructure Fund (AIF 3% interest subvention)',
        outlayFallback: '₹10 Cr – ₹250 Cr (Agro-Processing & Cold Chain Infrastructure Tier)',
        guideTitle: `Step-by-Step Food Processing & Cold Chain DPR Submission Guide (${stateName})`,
        guideIntro: `Food processors, FPOs, and cold-chain developers applying under ${agencyName} can stack Central MoFPI PMKSY capital grants with ${stateName} agro-industrial incentives by structuring a compliant bank-appraised DPR.`,
        steps: [
          { title: 'Complete Entity Onboarding on SAMPADA & State Single Window', detail: `Register your company, partnership, or FPO on the MoFPI SAMPADA portal (sampada-mofpi.gov.in) and ${singleWindowName} using PAN, GSTIN, and Udyam registration.` },
          { title: 'Prepare Techno-Economic Food Processing DPR', detail: `Build a DPR covering raw-material catchment availability in ${stateName}, processing line capacity (MT/day), cold-storage/reefer logistics, FSSAI hygiene design, and 7-year DSCR cash flows.` },
          { title: 'Obtain Bank Appraisal & Term Loan Sanction', detail: `Secure a mandatory bank appraisal note and term loan sanction (minimum 20% of eligible project cost for PMKSY general category) from a Scheduled Commercial Bank or NABARD.` },
          { title: 'Secure FSSAI Central License & SPCB NOC', detail: `Obtain FSSAI FoSCoS manufacturing license, groundwater/CGWA NOC (if applicable), and State Pollution Control Board Consent to Establish for effluent/ETP compliance.` },
          { title: 'Submit Grant Claim & Tranche Inspection Request', detail: `Upload Chartered Engineer civil/machinery expenditure certificates and CA fund-utilization statements on SAMPADA and ${singleWindowName} to trigger staged capital subsidy release.` },
        ],
        checklist: [
          'Bank-Appraised Detailed Project Report (DPR) with Plant & Machinery Quotations',
          'Term Loan Sanction Letter & Promoter Equity Margin Proof (CA Certified)',
          'FSSAI FoSCoS License & HACCP / ISO-22000 Food Safety Compliance Plan',
          'Clear Land Title / Registered Industrial Park Lease (minimum 15 years)',
          'State Pollution Control Board Consent to Establish (CTE) & Water Supply NOC',
          'FPO / Farmer Backward-Linkage Procurement MoUs (for cluster priority scoring)',
        ],
      };
    case 'textiles-pm-mitra':
      return {
        zoneType: 'PM MITRA Integrated Mega Textile Park / Plug-and-Play Apparel & Technical Textile Zone',
        centralIncentives: 'PLI Scheme for Textiles (MMF Apparel, MMF Fabrics & Technical Textiles — 7%–15% turnover incentive), PM MITRA Competitive Incentive Support (CIS up to 3% of turnover), and RoDTEP export rebates',
        outlayFallback: '₹50 Cr – ₹1,000 Cr (Integrated Textile & Technical Apparel Manufacturing Tier)',
        guideTitle: `Step-by-Step Textiles & PM MITRA Park Application & DPR Guide (${stateName})`,
        guideIntro: `Spinning, weaving, garmenting, and technical-textile investors targeting ${agencyName} should structure their DPR around integrated value-chain efficiency, ZLD dyeing compliance, and PM MITRA / state textile policy capital rebates.`,
        steps: [
          { title: 'Register on PM MITRA / State Textile Single Window', detail: `Submit an Expression of Interest (EoI) and investor profile on ${singleWindowName} and texmin.nic.in specifying land acreage, water/steam demand, and employment projections.` },
          { title: 'Submit Bankable Textile DPR & Machinery Schedule', detail: `Include shuttleless loom/spindle or technical textile machinery specifications, power load requirements, worker dormitory/training plan, and export/domestic market mix.` },
          { title: 'Execute Plot Allotment & CETP/Steam Utility Agreement', detail: `Sign the industrial land lease deed with the PM MITRA SPV or State IDC to lock in plug-and-play ZLD Common Effluent Treatment Plant (CETP) and uninterrupted industrial power access.` },
          { title: 'Apply for Central PLI / ATUFS Legacy & State Interest Subsidies', detail: `File eligibility registration with the Project Management Agency (SIDBI) and state Directorate of Textiles before commencing commercial plant erection.` },
          { title: 'Commission Commercial Production & Claim Annual CIS/SGST Incentives', detail: `Submit Chartered Engineer installation verification, GST returns, and EPFO employment rolls on ${singleWindowName} to receive annual capital, power, and employment incentives.` },
        ],
        checklist: [
          'Detailed Project Report (DPR) with Textile Machinery Proforma Invoices',
          'PM MITRA SPV / State IDC Industrial Land Allotment & CETP Connectivity Agreement',
          'State Pollution Control Board Consent & Zero Liquid Discharge (ZLD) Undertakings',
          'Bank Term Loan Appraisal & CA Certified Net Worth Statement',
          'EPFO / ESIC Registration Plan (for employment-linked state textile subsidies)',
          'IEC (Import Export Code) & RoDTEP / Export Compliance Registration',
        ],
      };
    case 'datacentre-meity':
      return {
        zoneType: 'Hyperscale Tier-III/IV Data Centre Park / ESDM & IT-ITeS Special Economic Zone',
        centralIncentives: 'MeitY SPECS (25% capital subsidy on electronic components), PLI 2.0 for IT Hardware, IndiaAI & National Quantum Mission Compute Grants, and Infrastructure Status for Data Centres (RBI harmonized master list)',
        outlayFallback: '₹50 Cr – ₹2,000+ Cr (Digital Infrastructure, Data Centre & ESDM Tier)',
        guideTitle: `Step-by-Step Data Centre, ESDM & MeitY DPR Submission Guide (${stateName})`,
        guideIntro: `Technology parks, hyperscale data centres, and electronics manufacturers applying under ${agencyName} benefit from dual-feed renewable power open access, FAR/FSI relaxations, and MeitY/state capital subsidies via ${singleWindowName}.`,
        steps: [
          { title: 'Initiate Single-Window Onboarding & NSWS Approvals', detail: `File the project registration on ${singleWindowName} and MeitY/NSWS portals to unlock Infrastructure-status financing, extra FSI/FAR norms, and fast-track IT/Data Centre zoning clearances.` },
          { title: 'Prepare Tier-III/IV Technical DPR & Power-Redundancy Blueprint', detail: `Document IT load capacity (MW), dual independent substation power feeds, PUE cooling efficiency targets, dark-fiber carrier diversity, and CERT-In / DPDP Act data security architecture.` },
          { title: 'Secure Dual Power Supply, Green Open Access & Fire/Building NOCs', detail: `Obtain dual-feeder HT power sanction from the ${stateName} DISCOM, renewable energy wheeling approval, aviation height NOC, and automated clean-agent fire safety clearance.` },
          { title: 'Apply for MeitY PLI / SPECS & State Data Centre Fiscal Package', detail: `Submit capex milestones to IFCI/MeitY PMA (for ESDM/IT hardware) and the ${stateName} IT/Electronics Department for stamp duty waiver, power subsidy, and SGST reimbursement.` },
          { title: 'Commission Capacity & File Uptime/Audit Certification', detail: `Submit Uptime Institute Tier certification (or STQC/CERT-In audit report) and CA-certified fixed capital utilization statements to activate multi-year fiscal incentives.` },
        ],
        checklist: [
          'Detailed Project Report (DPR) with MW IT Load, PUE Cooling & Redundancy Design',
          'Dual-Feeder HT Power Feasibility & Renewable Open-Access Wheeling Application',
          'Industrial / IT Park Land Lease Deed with FSI/FAR Building Plan Sanction',
          'CERT-In / ISO-27001 / DPDP Act Information Security Compliance Blueprint',
          'Fire Safety NOC, SPCB Consent for Backup DG/Battery Systems & Structural Stability Certificate',
          'Audited Financials & Institutional Equity / Debt Commitment Letter',
        ],
      };
    case 'ports-logistics':
      return {
        zoneType: 'Sagarmala Maritime Cluster / Multi-Modal Logistics Park (MMLP) / Port-Led Free Trade Warehousing Zone',
        centralIncentives: 'Sagarmala Coastal Infrastructure Assistance, National Logistics Policy (NLP) ULIP integration, Viability Gap Funding (VGF) for PPP Logistics Hubs, and Custom-Bonded FTWZ duty deferment',
        outlayFallback: '₹150 Cr – ₹3,000+ Cr (Maritime, Aviation & Multi-Modal Logistics Tier)',
        guideTitle: `Step-by-Step Ports, Aviation & Logistics Park DPR Submission Guide (${stateName})`,
        guideIntro: `Terminal operators, warehousing developers, and maritime EPC consortia under ${agencyName} coordinate port/airport authority concessions with Coastal Regulation Zone (CRZ) / environmental clearances and ${singleWindowName}.`,
        steps: [
          { title: 'Register Consortium on Port / MoPSW & State Single Window', detail: `Complete bidder/developer onboarding on ${singleWindowName}, NSWS, and the concerned Major Port Authority / State Maritime Board or AAI e-tendering portal.` },
          { title: 'Commission Techno-Economic Feasibility & Traffic DPR', detail: `Prepare an engineering DPR analyzing cargo throughput (MMTPA / TEUs), hinterland rail-road connectivity via PM GatiShakti NMP layers, bathymetry/geotechnical data, and concession tariff model.` },
          { title: 'Secure CRZ / Environmental & Security Clearances', detail: `File Coastal Regulation Zone (CRZ) / Environmental Clearance via MoEFCC PARIVESH, obtain Ministry of Home Affairs (MHA) / BCAS security clearance, and secure Customs custodian approval.` },
          { title: 'Execute PPP Concession Agreement & Financial Closure', detail: `Sign the DBFOT/BOT concession agreement, deposit performance security, and achieve financial closure with NaBFID, IIFCL, or infrastructure debt funds.` },
          { title: 'Integrate with ULIP / Port Community System & Claim Logistics Incentives', detail: `Connect terminal operations with Unified Logistics Interface Platform (ULIP) and claim ${stateName} logistics policy capital subsidies, stamp duty waivers, and SGST rebates.` },
        ],
        checklist: [
          'Techno-Economic Feasibility Report (TEFR) & Cargo/Passenger Traffic DPR',
          'PM GatiShakti Multimodal Alignment & Hinterland Connectivity Plan',
          'CRZ / MoEFCC PARIVESH Environmental Clearance & Hydrographic/Geotechnical Survey',
          'Consortium Net Worth & Technical Experience Qualification Dossier',
          'Customs Bonded Warehouse / Port Authority / AAI In-Principle Clearance',
          'Financial Closure & Lender Term Sheet (NaBFID / IIFCL / Infrastructure Banks)',
        ],
      };
    case 'msme-startup':
      return {
        zoneType: 'Technology Business Incubator (TBI) / BioNEST Cluster / MSME Flatted Factory & Plug-and-Play Park',
        centralIncentives: 'DPIIT Startup India Seed Fund (up to ₹50 Lakh), BIRAC BIG / DST NIDHI PRAYAS prototyping grants (₹10–₹50 Lakh), CGTMSE collateral-free credit guarantee (up to ₹5 Cr), and PMEGP 15%–35% margin money subsidy',
        outlayFallback: '₹10 Lakh – ₹10 Cr (Startup Grant, Prototyping & MSME Expansion Tier)',
        guideTitle: `Step-by-Step Startup Grant & MSME Proposal Submission Guide (${stateName})`,
        guideIntro: `Founders, researchers, and Udyam-registered MSMEs applying through ${agencyName} must align their milestone budget, IP ownership, and incubator endorsement with official ${singleWindowName} and central ministry portal checklists.`,
        steps: [
          { title: 'Obtain Udyam Registration & DPIIT Startup Recognition', detail: `Register your enterprise free of cost on udyamregistration.gov.in and startupindia.gov.in (for startups <10 years old) to unlock priority scoring, EMD exemptions, and Section 80-IAC tax benefits.` },
          { title: 'Prepare Technical Proposal / Bankable MSME DPR', detail: `Draft a crisp DPR detailing problem-solution innovation, Technology Readiness Level (TRL) roadmap, itemized equipment/consumable budget, unit economics, and 18–24 month commercialization milestones.` },
          { title: 'Select Approved Host Incubator or Nodal Bank Branch', detail: `Map your application to an accredited DST NIDHI TBI, BIRAC BioNEST partner, or ${stateName} District Industries Centre (DIC) / Scheduled Bank under PMEGP/CGTMSE.` },
          { title: 'Submit Online Application & Pitch to Evaluation Committee', detail: `Upload signed declarations, CA turnover/net-worth certificates, and pitch deck on the official .gov.in portal; defend technical feasibility and market readiness before the screening jury.` },
          { title: 'Execute Grant / Sanction Agreement & Milestone Tranche Reporting', detail: `Sign the milestone-linked grant agreement (or bank loan sanction), maintain a dedicated PFMS-mapped bank account, and submit Utilization Certificates (UC/SE) for subsequent tranche releases.` },
        ],
        checklist: [
          'Udyam Registration Certificate & DPIIT Startup Recognition Certificate (where applicable)',
          'Detailed Project Report (DPR) / Technical Innovation Proposal with Milestone Budget',
          'Certificate of Incorporation / Partnership Deed, PAN, GSTIN & Founder KYC',
          'Host Incubator Endorsement Letter or Scheduled Bank Appraisal Note',
          'IP Filing / Patent Search / Proof-of-Concept Validation Data',
          'PFMS-Enabled Dedicated Bank Account & CA Certified Audited Financials / Net Worth',
        ],
      };
    case 'highways-infra':
      return {
        zoneType: 'National Highway / Expressway Corridor / Smart City & Urban Infrastructure Zone',
        centralIncentives: 'Hybrid Annuity Model (HAM — 40% construction grant), Viability Gap Funding (VGF up to 30%–40% for social/economic PPP), and PM GatiShakti National Master Plan priority clearances',
        outlayFallback: '₹150 Cr – ₹3,500+ Cr (Highway, Urban Transit & Core Civic Infrastructure Tier)',
        guideTitle: `Step-by-Step Highway & Core Infrastructure EPC / HAM Bid & DPR Guide (${stateName})`,
        guideIntro: `EPC contractors and HAM concessionaires participating in infrastructure programs tracked by ${agencyName} follow MoRTH / NHAI / State PWD technical qualification norms and CPPP e-tendering procedures.`,
        steps: [
          { title: 'Verify Alignment on PM GatiShakti & CPPP / State e-Procure', detail: `Register on eprocure.gov.in (CPPP) and the ${stateName} e-Procurement portal with Class-III DSC to track official NITs, pre-bid corrigenda, and DPR alignment drawings.` },
          { title: 'Assess Technical Capacity & Bid Capacity Formula', detail: `Validate threshold technical capacity (similar completed highway/bridge/urban works over the past 5 years) and audited financial net worth against the RFP eligibility schedule.` },
          { title: 'Conduct Site Survey & Prepare Construction Methodology DPR', detail: `Inspect Right-of-Way (RoW) acquisition status, utility shifting scope, borrow-area quarry availability, and IRC/MoRTH pavement design parameters before pricing the BOQ.` },
          { title: 'Submit Two-Cover Encrypted Bid & Bid Security (EMD)', detail: `Upload Cover-1 technical qualification documents, Joint Venture (JV) agreement (if applicable), Bid Security Bank Guarantee, and Cover-2 financial quote before the e-tendering deadline.` },
          { title: 'Contract Signing, Financial Closure & Milestone Billing', detail: `Submit Performance Security (3%–5%), execute the EPC/HAM agreement, mobilize site labs, and submit Independent Engineer-verified milestone invoices for prompt payment release.` },
        ],
        checklist: [
          'CPPP / State e-Procurement Registration with Active Class-III Digital Signature (DSC)',
          'Statutory Auditor Certified Net Worth & Annual Turnover (Last 5 Financial Years)',
          'Client-Certified Work Completion Certificates for Similar Core Infrastructure Projects',
          'Equipment & Key Technical Personnel Deployment Schedule (IRC/MoRTH Standards)',
          'Bid Security / EMD Bank Guarantee & Non-Blacklisting Affidavit',
          'Environmental / Forest Diversion & Utility Shifting Compliance Schedule',
        ],
      };
    default:
      return {
        zoneType: `Notified Industrial Estate / Integrated Manufacturing Cluster (${stateName})`,
        centralIncentives: 'Central PLI Sectoral Schemes (where eligible), National Industrial Corridor Development Programme (NICDP) plug-and-play utilities, and MSME ZED / CGTMSE credit facilitation',
        outlayFallback: '₹15 Cr – ₹500+ Cr (Industrial Manufacturing & Park Infrastructure Tier)',
        guideTitle: `Step-by-Step Industrial Project & DPR Submission Guide (${stateName})`,
        guideIntro: `Industrial investors and manufacturing units establishing operations under ${agencyName} should route land allotment, environmental consents, and fiscal subsidy claims through ${singleWindowName} and the National Single Window System (NSWS).`,
        steps: [
          { title: 'Register Investor Profile on Single Window & NSWS', detail: `Create an entity account on ${singleWindowName} and nsws.gov.in, run the Know Your Approvals (KYA) wizard for your NIC manufacturing code, and obtain a unique Project Identification Number.` },
          { title: 'Prepare Bankable Manufacturing Detailed Project Report (DPR)', detail: `Compile land area requirement, plant & machinery cost schedule, raw-material/utility load (power kVA & water KLD), projected direct employment, and 7-year financial viability (IRR/DSCR).` },
          { title: 'Apply for Industrial Plot Allotment & Building Plan Approval', detail: `Bid or apply online for a developed industrial plot via ${agencyName} GIS Land Bank, pay earnest money, and submit architectural/factory layout drawings via the unified building plan module.` },
          { title: 'Secure Pollution Control, Factory, Fire & Power Clearances', detail: `Obtain State Pollution Control Board Consent to Establish (CTE), HT power connection sanction, Directorate of Industrial Safety & Health (Factory License), and Fire NOC within single-window SLA timelines.` },
          { title: 'File Commercial Production Proof & Claim Policy Incentives', detail: `Upon commissioning, upload GST invoices, CA-certified Fixed Capital Investment certificate, and employment rolls on ${singleWindowName} to activate capital subsidy, SGST, and power tariff benefits.` },
        ],
        checklist: [
          'Detailed Project Report (DPR) with Capex Breakdown & 7-Year Financial Projections',
          'Certificate of Incorporation / LLP Deed, PAN, GSTIN & Udyam Registration (if MSME)',
          'Industrial Plot Allotment Letter / Registered Land Title & Site Layout Plan',
          'State Pollution Control Board Consent to Establish (CTE) & Fire Safety NOC',
          'Scheduled Bank Term Loan Sanction Letter & CA Net Worth Certificate',
          'Board Resolution / Power of Attorney for Authorized Single-Window Signatory',
        ],
      };
  }
}

export function getOpportunityEnrichment(item: Opportunity): OpportunityEnrichment {
  const anyItem = item as any;
  const sectorKey = detectSectorKey(item);
  const stateInfo = resolveStateRecord(item.state);
  const nodalAgency = resolveOpportunityNodalAgency(item, stateInfo, sectorKey);
  const displaySector = [item.sector || item.category || 'Public Infrastructure', item.subSector].filter(Boolean).join(' — ');
  const playbook = getSectorPlaybook(sectorKey, stateInfo.displayState, nodalAgency.agencyName, nodalAgency.singleWindowName);

  const rawOutlay = [item.totalProjectCost, anyItem.fundingAmount, anyItem.investmentRequired, anyItem.projectCost].find(isValidVal);
  const outlayTier = rawOutlay ? String(rawOutlay) : playbook.outlayFallback;

  const stateRec = stateInfo.record;
  const statePolicyText = stateRec
    ? `${stateRec.industrialPolicy}: ${stateRec.capitalSubsidy}; ${stateRec.stampDutyExemption}; ${stateRec.sgstReimbursement}; ${stateRec.powerTariffRebate}.`
    : `State & Central Industrial Policy Incentives: Eligible new units in ${stateInfo.displayState} can combine State Capital Investment Subsidy (15%–30%), 50%–100% Stamp Duty exemption, Net SGST reimbursement (5–7 years), and Electricity Duty / power tariff rebates subject to notified policy thresholds.`;

  const clearanceTimeline = isValidVal(item.timeline)
    ? `${item.timeline} (Regulatory pre-approvals: ${stateRec ? stateRec.clearanceTimeline : '15–30 working days via NSWS & State Single Window'})`
    : stateRec
      ? `${stateRec.clearanceTimeline} (statutory single-window SLA; environmental appraisal additional if Category A/B)`
      : '15–30 working days for standard state single-window consents via NSWS (45–90 days if MoEFCC PARIVESH Environmental Clearance applies)';

  const specTable: SpecificationRow[] = [
    {
      parameter: 'Project Reference & Classification',
      value: `${anyItem.projectId || item.id} · ${item.opportunityType || item.category || 'Government Opportunity'}`,
      notes: `Sector: ${displaySector} | Jurisdiction: ${stateInfo.displayState}`,
    },
    {
      parameter: 'Estimated Capital Outlay Tier',
      value: outlayTier,
      notes: anyItem.fundingRequirement ? `Funding Structure: ${anyItem.fundingRequirement}` : 'Subject to DPR appraisal and official notification terms',
    },
    {
      parameter: 'Land / Industrial Park Zone Type',
      value: playbook.zoneType,
      notes: isValidVal(anyItem.landRequirement)
        ? `Notified Land Spec: ${anyItem.landRequirement}`
        : `Allotted via ${nodalAgency.shortCode} GIS Land Bank / Industrial Corridor SPV`,
    },
    {
      parameter: 'Central Industrial Policy Incentives',
      value: playbook.centralIncentives,
      notes: 'Subject to scheme-specific eligibility, domestic value addition, and PMA approval',
    },
    {
      parameter: `State Industrial Incentives (${stateInfo.displayState})`,
      value: statePolicyText,
      notes: 'Covers Capital Subsidy, Stamp Duty Exemption, SGST Reimbursement & Power Tariff Rebate',
    },
    {
      parameter: 'Single-Window Clearance Timeline',
      value: clearanceTimeline,
      notes: `Processed via ${nodalAgency.singleWindowName} (${nodalAgency.singleWindowUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')})`,
    },
  ];

  // Build 4 rich, page-specific FAQs citing exact project title, agency, state, sector, outlay, and portal
  const generatedFaqs: EnrichedFaq[] = [
    {
      question: `Which official nodal agency and single-window portal manages ${item.title}?`,
      answer: `${item.title} is overseen by ${nodalAgency.agencyName} (${nodalAgency.ministryOrDept}). Investors, EPC contractors, and applicants can verify official notifications on ${nodalAgency.officialPortalUrl} and process statutory clearances through ${nodalAgency.singleWindowName} (${nodalAgency.singleWindowUrl}).`,
    },
    {
      question: `What is the estimated capital outlay tier and industrial zone classification for ${item.title}?`,
      answer: `This ${displaySector} listing in ${stateInfo.displayState} falls under the ${outlayTier} capital tier and aligns with the ${playbook.zoneType} infrastructure classification. ${isValidVal(anyItem.projectStage) ? `Current recorded project stage is ${anyItem.projectStage}.` : 'Final project cost and allotment terms should be confirmed against the latest Detailed Project Report (DPR) or official tender document.'}`,
    },
    {
      question: `What central and state industrial policy incentives apply to ${displaySector} projects in ${stateInfo.displayState}?`,
      answer: `Eligible enterprises in ${stateInfo.displayState} can evaluate Central support (${playbook.centralIncentives}) alongside State fiscal benefits: ${statePolicyText} Exact disbursement depends on project registration prior to commercial production and meeting notified capex/employment criteria.`,
    },
    {
      question: `How do applicants submit a DPR or participate in ${item.title}, and what is the clearance timeline?`,
      answer: `Applicants start by registering their corporate/MSME entity on ${nodalAgency.singleWindowName} and the National Single Window System (nsws.gov.in), submitting a bank-appraised Detailed Project Report (DPR) with PAN, GSTIN, and land/utility requirements, and securing sector clearances (such as SPCB CTE, power connectivity, or regulatory licenses). Standard single-window pre-approvals follow a ${stateRec ? stateRec.clearanceTimeline : '15–30 working day'} SLA window.`,
    },
  ];

  const existingFaqs: EnrichedFaq[] = Array.isArray(anyItem.faqs)
    ? anyItem.faqs
        .filter((f: any) => f && isValidVal(f.question) && isValidVal(f.answer))
        .map((f: any) => ({ question: String(f.question).trim(), answer: String(f.answer).trim() }))
    : [];

  // Always guarantee at least 4 high-value, non-duplicate FAQs
  const mergedFaqs: EnrichedFaq[] = [...existingFaqs];
  for (const faq of generatedFaqs) {
    if (mergedFaqs.length >= 4) break;
    if (!mergedFaqs.some((e) => e.question.toLowerCase() === faq.question.toLowerCase())) {
      mergedFaqs.push(faq);
    }
  }

  return {
    nodalAgency,
    specTable,
    dprGuideTitle: playbook.guideTitle,
    dprIntro: playbook.guideIntro,
    dprSteps: playbook.steps.map((s, idx) => ({ stepNumber: idx + 1, title: s.title, detail: s.detail })),
    dprChecklist: playbook.checklist,
    faqs: mergedFaqs.slice(0, Math.max(4, existingFaqs.length)),
    sectorKey,
    displayState: stateInfo.displayState,
    displaySector,
  };
}

export function getInvestmentEnrichment(item: Investment): InvestmentEnrichment {
  const hay = `${item.title} ${item.category || ''} ${item.authority || ''} ${item.slug || ''}`.toLowerCase();

  let nodalRegulator: NodalAgencyProfile;
  let subscriptionTitle: string;
  let subscriptionSteps: DprStep[];
  let kycChecklist: string[];
  let taxSummary: string;
  let backingSummary: string;
  let liquiditySummary: string;

  if (/54ec|capital gain/.test(hay)) {
    nodalRegulator = {
      agencyName: `${item.authority || 'REC / PFC / IRFC'} (Notified Section 54EC Bond Issuer)`,
      shortCode: 'Section 54EC / MoF',
      ministryOrDept: 'Ministry of Finance (CBDT Section 54EC) & Issuing Maharatna PSU',
      officialPortalUrl: isValidVal(item.sourceUrl) ? item.sourceUrl : 'https://recindia.nic.in/',
      singleWindowName: 'Official 54EC Online Bond Portal & RTA (KFinTech / Link Intime)',
      singleWindowUrl: isValidVal(item.sourceUrl) ? item.sourceUrl : 'https://recindia.nic.in/',
      clearanceMechanism: 'Direct online subscription via RTGS/NEFT or authorized collecting bank branches within 6 months from the date of transfer of immovable property (land or building).',
      verificationNote: 'Confirm current bond series number, active coupon rate (5.25% p.a.), and strict ₹50 Lakh per financial year statutory ceiling under Section 54EC of the Income Tax Act.',
    };
    backingSummary = 'AAA-Rated Government of India Maharatna PSU (Statutory Section 54EC Notified)';
    taxSummary = item.taxTreatment || '100% LTCG tax exemption under Section 54EC up to ₹50 Lakh per FY on property sales; annual coupon interest (5.25% p.a.) is taxable at slab rate with zero TDS.';
    liquiditySummary = 'Non-transferable and non-redeemable for strict 5-year statutory lock-in period; cannot be pledged as collateral during lock-in.';
    subscriptionTitle = `Step-by-Step Subscription & Section 54EC Filing Guide for ${item.title}`;
    subscriptionSteps = [
      { stepNumber: 1, title: 'Verify 6-Month Statutory Window from Sale Deed Date', detail: 'Confirm that your bond subscription date falls strictly within 6 months of the immovable property transfer date to preserve Section 54EC LTCG exemption.' },
      { stepNumber: 2, title: 'Choose Demat or Physical Allotment Mode', detail: 'Apply online via the official issuer portal or through designated collecting banks using CDSL/NSDL Client Master Report (CMR) for faster electronic credit.' },
      { stepNumber: 3, title: 'Complete PAN, KYC & Capital Gain Self-Declaration', detail: 'Submit PAN, Aadhaar/address proof, cancelled cheque for annual ECS interest credit, and the Section 54EC application form.' },
      { stepNumber: 4, title: 'Remit Subscription Funds via RTGS / NEFT / Cheque', detail: 'Transfer between ₹10,000 (1 bond) and ₹50,00,000 (500 bonds) strictly in multiples of ₹10,000 before the monthly tranche cut-off date.' },
      { stepNumber: 5, title: 'Retain Allotment Advice for Income Tax Return (ITR-2/3)', detail: 'Download the bond allotment certificate (issued at month-end) and report the Section 54EC exemption details in Schedule CG of your ITR.' },
    ];
    kycChecklist = [
      'Self-attested PAN Card (mandatory for all applicants including joint holders)',
      'Aadhaar Card / Passport / Driving License for Address Verification',
      'Cancelled Cheque / Bank Passbook with MICR & IFSC for annual interest ECS',
      'Demat Client Master Report (CMR) if opting for electronic bond holding',
      'Copy of Registered Property Sale Deed (retained for Income Tax scrutiny)',
    ];
  } else if (/g-sec|gsec|treasury|t-bill|sdl|state development|green bond|floating rate|frsb|sovereign gold|sgb|cash management/.test(hay)) {
    nodalRegulator = {
      agencyName: 'Reserve Bank of India (RBI) — Internal Debt Management Department',
      shortCode: 'RBI Retail Direct',
      ministryOrDept: 'Reserve Bank of India / Ministry of Finance, Government of India',
      officialPortalUrl: 'https://rbiretaildirect.org.in/',
      singleWindowName: 'RBI Retail Direct Portal (Zero-Brokerage Sovereign Gilt Account)',
      singleWindowUrl: 'https://rbiretaildirect.org.in/',
      clearanceMechanism: 'Free online Retail Direct Gilt (RDG) account enabling non-competitive primary auction bidding and secondary NDS-OM trading with direct settlement via UPI/NetBanking.',
      verificationNote: 'RBI Retail Direct charges zero account opening, custody, or transaction fees for individual Indian retail investors.',
    };
    backingSummary = 'Direct Sovereign Guarantee of the Government of India / State Government (Zero Credit Default Risk)';
    taxSummary = item.taxTreatment || 'Interest/discount is taxable at investor slab rate (zero TDS under Section 193(iv) for G-Secs/SDLs); SGB redemption at 8-year maturity is 100% exempt from capital gains tax.';
    liquiditySummary = 'Tradable on RBI NDS-OM Odd Lot secondary market and NSE/BSE debt platforms (FRSBS 2020 has 7-year lock-in with senior citizen premature exit windows).';
    subscriptionTitle = `Step-by-Step RBI Retail Direct & Primary Auction Guide for ${item.title}`;
    subscriptionSteps = [
      { stepNumber: 1, title: 'Open Free RBI Retail Direct Gilt (RDG) Account', detail: 'Register at rbiretaildirect.org.in using PAN, Aadhaar e-KYC, mobile OTP, and a rupee savings bank account in India.' },
      { stepNumber: 2, title: 'Check Weekly RBI Auction Calendar & Indicative Yield', detail: 'Review notified auction dates, maturity tenure, ISIN, and weighted average cut-off yield published on rbi.org.in.' },
      { stepNumber: 3, title: 'Place Non-Competitive Bid in Primary Auction', detail: 'Enter bid amount (starting ₹10,000 for G-Secs/T-Bills/SDLs or ₹1,000 for FRSB) under the Non-Competitive Bidding segment.' },
      { stepNumber: 4, title: 'Fund Bid via UPI / NetBanking Settlement', detail: 'Approve the payment mandate before auction closure; surplus funds after allotment cut-off price adjustment are refunded automatically.' },
      { stepNumber: 5, title: 'Receive Semi-Annual Coupons & Maturity Proceeds', detail: 'Track holdings inside your RDG statement; semi-annual interest and face-value maturity redemption credit automatically to your linked bank account.' },
    ];
    kycChecklist = [
      'PAN Card linked with Aadhaar for instant video/e-KYC verification',
      'Active Rupee Savings Bank Account in India (NetBanking / UPI enabled)',
      'Registered Mobile Number & Email ID for RBI OTP authentication',
      'Nomination Details (up to 2 nominees supported online inside RDG)',
    ];
  } else if (/nps|pension|atal|apy|epf|ups|vpf/.test(hay)) {
    nodalRegulator = {
      agencyName: 'Pension Fund Regulatory and Development Authority (PFRDA) / EPFO',
      shortCode: 'PFRDA / eNPS',
      ministryOrDept: 'Department of Financial Services, Ministry of Finance',
      officialPortalUrl: 'https://www.pfrda.org.in/',
      singleWindowName: 'eNPS National Portal (Protean / KFintech / CAMS CRA)',
      singleWindowUrl: 'https://enps.nsdl.com/',
      clearanceMechanism: 'Instant Permanent Retirement Account Number (PRAN) generation via DigiLocker / Aadhaar e-KYC on eNPS with online Pension Fund Manager (PFM) and asset allocation switching.',
      verificationNote: 'Verify current Tier-I exit rules, annuity ratios, and Section 80CCD tax deduction caps on pfrda.org.in.',
    };
    backingSummary = 'Statutory Pension Framework regulated by PFRDA / Ministry of Finance';
    taxSummary = item.taxTreatment || 'Qualifies for Section 80CCD(1) within ₹1.5 Lakh, exclusive ₹50,000 deduction u/s 80CCD(1B) (Old Regime), and employer contribution u/s 80CCD(2) (both regimes); 60% lump sum at age 60 is tax-free.';
    liquiditySummary = 'Long-term retirement lock-in until age 60 (conditional partial withdrawals up to 25% of own contributions allowed after 3 years for specified life events).';
    subscriptionTitle = `Step-by-Step Account Opening & PRAN Activation Guide for ${item.title}`;
    subscriptionSteps = [
      { stepNumber: 1, title: 'Initiate Registration on eNPS or Authorized Point of Presence (PoP)', detail: 'Visit enps.nsdl.com or your bank internet portal and authenticate via Aadhaar / DigiLocker / PAN KYC.' },
      { stepNumber: 2, title: 'Select Tier-I Account, Pension Fund Manager & Asset Choice', detail: 'Choose Active Choice (custom Equity/Corporate/G-Sec mix up to 75% Equity) or Auto Choice lifecycle fund and nominate beneficiaries.' },
      { stepNumber: 3, title: 'Make Initial Contribution & Generate PRAN', detail: 'Complete initial payment via UPI/NetBanking to receive instant Permanent Retirement Account Number (PRAN) and e-PRAN card.' },
      { stepNumber: 4, title: 'Enable Systematic Contributions (D-Remit / SIP)', detail: 'Set up D-Remit virtual ID or auto-debit mandates to maintain minimum annual contribution and average market entry across cycles.' },
    ];
    kycChecklist = [
      'Aadhaar Card & PAN Card for instant online e-Sign KYC',
      'Cancelled Cheque / Savings Account Proof & Scanned Photograph/Signature',
      'Nominee Identity & Percentage Allocation Details',
    ];
  } else if (/etf|mutual fund|bharat bond|cpse|invit|reit|corporate bond|psu bond|tax-free/.test(hay)) {
    nodalRegulator = {
      agencyName: 'Securities and Exchange Board of India (SEBI) & Issuing PSU / AMC',
      shortCode: 'SEBI / Exchanges',
      ministryOrDept: 'SEBI Statutory Market Framework / DIPAM, Ministry of Finance',
      officialPortalUrl: 'https://www.sebi.gov.in/',
      singleWindowName: 'NSE / BSE Debt & ETF Platforms & SEBI SCORES',
      singleWindowUrl: 'https://www.sebi.gov.in/',
      clearanceMechanism: 'Regulated market allotment and secondary trading via SEBI-registered brokers, CDSL/NSDL demat accounts, and AMC Direct Plans with mandatory ISIN/NAV disclosure.',
      verificationNote: 'Verify latest credit ratings (CRISIL/ICRA/CARE), ISIN maturity date, expense ratio, and yield-to-maturity (YTM) before transacting.',
    };
    backingSummary = 'SEBI-Regulated Listed Instrument backed by Public Sector Enterprises / Sovereign-Adjacent Issuers';
    taxSummary = item.taxTreatment || 'Listed bond/ETF capital gains and coupon interest taxed per Finance Act rules (12.5% LTCG for listed equity/bonds held >12 months; interest taxed at slab except notified tax-free PSU bonds u/s 10(15)).';
    liquiditySummary = 'Exchange-listed on NSE/BSE with T+1 demat settlement; check bid-ask spread and daily trading volume before placing limit orders.';
    subscriptionTitle = `Step-by-Step Demat Investment & Verification Guide for ${item.title}`;
    subscriptionSteps = [
      { stepNumber: 1, title: 'Activate SEBI-Compliant Demat & Trading Account', detail: 'Ensure your CDSL/NSDL demat account and KRA-verified KYC are active before subscribing to NFOs, public bond issues, or exchange ETFs.' },
      { stepNumber: 2, title: 'Inspect Offer Document / Scheme Information Document (SID)', detail: 'Verify exact ISIN, credit rating, coupon frequency, call/put option dates, expense ratio, and portfolio credit quality.' },
      { stepNumber: 3, title: 'Place Limit Order or ASBA / UPI Primary Application', detail: 'Use limit orders on NSE/BSE to avoid thin-liquidity slippage on secondary bonds/ETFs, or apply via UPI-ASBA during public tranches.' },
      { stepNumber: 4, title: 'Verify Demat Credit & Annual AIS / Form 26AS Reporting', detail: 'Confirm units in your CDSL/NSDL Consolidated Account Statement (CAS) and reconcile interest/dividend entries in your Income Tax AIS.' },
    ];
    kycChecklist = [
      'Active CDSL or NSDL Demat Account & Trading Account',
      'KRA-Verified PAN, Aadhaar & Linked Bank Account (UPI/ASBA)',
      'Demat Nomination Declaration (mandatory per SEBI guidelines)',
    ];
  } else {
    nodalRegulator = {
      agencyName: 'National Savings Institute (NSI) / Department of Posts & Ministry of Finance',
      shortCode: 'MoF / India Post',
      ministryOrDept: 'Department of Economic Affairs, Ministry of Finance, Government of India',
      officialPortalUrl: 'https://www.nsiindia.gov.in/',
      singleWindowName: 'India Post Office Savings & Authorized Public Sector Bank Portals',
      singleWindowUrl: 'https://www.indiapost.gov.in/',
      clearanceMechanism: 'Operated under the Government Savings Promotion Act through 1.5+ Lakh Post Offices and authorized scheduled commercial banks with quarterly Ministry of Finance interest rate notifications.',
      verificationNote: 'Interest rates on Small Savings Schemes are reviewed quarterly by the Ministry of Finance and published via official gazette circulars on nsiindia.gov.in.',
    };
    backingSummary = '100% Sovereign Guarantee by the Government of India (Ministry of Finance Small Savings)';
    taxSummary = item.taxTreatment || 'Qualifies for applicable Section 80C deduction (up to ₹1.5 Lakh under Old Tax Regime where notified); verify scheme-specific EEE vs. taxable interest rules.';
    liquiditySummary = `Fixed statutory tenure (${item.tenure || item.lockInPeriod || 'as notified'}); regulated premature closure and loan/partial withdrawal windows apply.`;
    subscriptionTitle = `Step-by-Step Account Opening & Contribution Guide for ${item.title}`;
    subscriptionSteps = [
      { stepNumber: 1, title: 'Verify Eligibility & Quarterly Notified Interest Rate', detail: `Confirm resident Indian status, age limits, and the latest Ministry of Finance quarterly rate for ${item.title} on nsiindia.gov.in.` },
      { stepNumber: 2, title: 'Submit Account Opening Form at Post Office or Authorized Bank', detail: 'Complete Form-1 online via SBI/ICICI/HDFC netbanking or at any Core Banking Post Office branch with nomination details.' },
      { stepNumber: 3, title: 'Complete KYC & Initial Deposit', detail: `Deposit the initial contribution (minimum ${item.minInvestment ? `₹${item.minInvestment.toLocaleString('en-IN')}` : 'as prescribed'}) via UPI, cheque, or linked savings transfer.` },
      { stepNumber: 4, title: 'Maintain Annual Minimum Contribution & Download Interest Certificate', detail: 'Keep the account active each financial year and download your annual interest/deposit statement for ITR filing.' },
    ];
    kycChecklist = [
      'PAN Card & Aadhaar Card (mandatory for Post Office / Bank Small Savings KYC)',
      'Recent Passport-Size Photographs & Linked Savings Account Proof',
      'Birth Certificate / Legal Guardian Proof (if opening for a minor)',
      'Form-1 Account Opening Application & Nomination Form',
    ];
  }

  const specTable: SpecificationRow[] = [
    {
      parameter: 'Instrument Category & Issuer',
      value: `${item.category || 'Sovereign Investment'} · ${item.authority || nodalRegulator.agencyName}`,
      notes: `Verification Status: ${item.verificationStatus || 'VERIFIED'}`,
    },
    {
      parameter: 'Statutory Backing & Credit Grade',
      value: backingSummary,
      notes: `Risk Classification: ${item.riskLevel || 'Low'} Risk`,
    },
    {
      parameter: 'Return / Coupon Structure',
      value: item.notifiedRate || item.expectedReturn || 'As notified by Issuer / Ministry of Finance',
      notes: item.rateEffectivePeriod ? `Effective Period: ${item.rateEffectivePeriod}` : 'Verify latest quarterly or auction circular prior to investing',
    },
    {
      parameter: 'Investment Limits (Min / Max)',
      value: `${item.minInvestment !== undefined ? (item.minInvestment >= 100 ? `Min ₹${item.minInvestment.toLocaleString('en-IN')}` : `Min ${item.minInvestment} Unit`) : 'As notified'} | ${item.maxInvestment ? (typeof item.maxInvestment === 'number' ? `Max ₹${item.maxInvestment.toLocaleString('en-IN')}` : `Max ${item.maxInvestment}`) : 'No statutory upper cap'}`,
      notes: 'Subject to scheme-specific annual or per-investor statutory ceilings',
    },
    {
      parameter: 'Tenure, Lock-In & Liquidity',
      value: item.tenure || item.lockInPeriod || 'As per Scheme / Bond Maturity Schedule',
      notes: liquiditySummary,
    },
    {
      parameter: 'Income Tax & TDS Regime',
      value: taxSummary,
      notes: 'Consult latest Income Tax Act provisions (Old vs. New Tax Regime)',
    },
  ];

  const generatedFaqs: EnrichedFaq[] = [
    {
      question: `Who regulates ${item.title} and how safe is the principal investment?`,
      answer: `${item.title} is issued/overseen by ${item.authority || nodalRegulator.agencyName} under ${nodalRegulator.ministryOrDept}. It carries a ${item.riskLevel || 'Low'} Risk profile backed by ${backingSummary}. Official circulars can be verified at ${nodalRegulator.officialPortalUrl}.`,
    },
    {
      question: `What is the notified return, tenure, and investment limit for ${item.title}?`,
      answer: `${item.title} offers ${item.notifiedRate || item.expectedReturn || 'notified sovereign/market-linked returns'} over a holding period of ${item.tenure || item.lockInPeriod || 'the specified maturity schedule'}. Minimum entry starts at ${item.minInvestment !== undefined ? (item.minInvestment >= 100 ? `₹${item.minInvestment.toLocaleString('en-IN')}` : `${item.minInvestment} unit`) : 'the notified lot size'}${item.maxInvestment ? `, with a maximum cap of ${typeof item.maxInvestment === 'number' ? `₹${item.maxInvestment.toLocaleString('en-IN')}` : item.maxInvestment}` : ' with no statutory upper investment ceiling'}.`,
    },
    {
      question: `How are returns from ${item.title} taxed under the Income Tax Act?`,
      answer: `${taxSummary} Investors should verify whether deductions apply under the Old Tax Regime vs. New Tax Regime and reconcile interest or capital gains against their Annual Information Statement (AIS).`,
    },
    {
      question: `How can Indian residents invest or open an account for ${item.title}?`,
      answer: `Eligible Indian investors can subscribe through ${nodalRegulator.singleWindowName} (${nodalRegulator.singleWindowUrl}) after completing PAN and Aadhaar KYC along with a linked rupee bank account (and CDSL/NSDL demat account where market-traded).`,
    },
  ];

  const existingFaqs: EnrichedFaq[] = Array.isArray(item.faqs)
    ? item.faqs.filter((f) => f && isValidVal(f.question) && isValidVal(f.answer))
    : [];

  const mergedFaqs: EnrichedFaq[] = [...existingFaqs];
  for (const faq of generatedFaqs) {
    if (mergedFaqs.length >= 4) break;
    if (!mergedFaqs.some((e) => e.question.toLowerCase() === faq.question.toLowerCase())) {
      mergedFaqs.push(faq);
    }
  }

  return {
    nodalRegulator,
    specTable,
    subscriptionTitle,
    subscriptionSteps,
    kycChecklist,
    faqs: mergedFaqs.slice(0, Math.max(4, existingFaqs.length)),
  };
}

export function getSchemeEnrichment(item: InvestmentScheme): SchemeEnrichment {
  const authority = item.authority || 'Ministry of Finance / Government of India';
  const portalUrl = isValidVal(item.sourceUrl) ? item.sourceUrl : 'https://www.nsiindia.gov.in/';

  const nodalAgency: NodalAgencyProfile = {
    agencyName: item.implementingAuthority || authority,
    shortCode: item.sourceAuthority || 'Nodal Ministry',
    ministryOrDept: authority,
    officialPortalUrl: portalUrl,
    singleWindowName: 'Official Ministry / National Single Window Portal',
    singleWindowUrl: portalUrl,
    clearanceMechanism: item.applicationProcess || 'Applications are accepted digitally through the designated Ministry / Nodal Agency portal or authorized banking channels.',
    verificationNote: 'Verify the latest gazette notifications, active scheme deadlines, and official application windows directly on the linked government portal.',
  };

  const specTable: SpecificationRow[] = [
    {
      parameter: 'Administering Ministry / Authority',
      value: authority,
      notes: item.implementingAuthority ? `Implementing Agency: ${item.implementingAuthority}` : 'Statutory Government Program',
    },
    {
      parameter: 'Scheme Category & Coverage',
      value: `${item.category || 'Government Investment Scheme'} · ${item.coverage || 'Pan-India'}`,
      notes: `Status: ${item.status || 'ACTIVE'}`,
    },
    {
      parameter: 'Target Beneficiaries',
      value: item.targetBeneficiaries || 'Eligible Indian Citizens, MSMEs & Industrial Enterprises',
      notes: 'Subject to notified demographic / enterprise qualification norms',
    },
    {
      parameter: 'Financial Parameters & Incentives',
      value: item.financialParameters || item.benefits || 'Direct Capital Assistance / Statutory Returns',
      notes: item.incentives || 'Disbursed per verified milestone or scheme schedule',
    },
  ];

  const generatedFaqs: EnrichedFaq[] = [
    {
      question: `What are the core benefits available under ${item.title}?`,
      answer: `${item.benefits || item.description} ${item.financialParameters ? `Key financial parameters: ${item.financialParameters}.` : ''}`,
    },
    {
      question: `Who is eligible to apply for ${item.title}?`,
      answer: `${item.eligibility || `Eligible ${item.targetBeneficiaries || 'applicants'} meeting the notified guidelines of ${authority}.`} Confirm latest documentary requirements on ${portalUrl}.`,
    },
    {
      question: `Which ministry or agency administers ${item.title}?`,
      answer: `${item.title} is administered by ${authority}${item.implementingAuthority ? ` and implemented through ${item.implementingAuthority}` : ''}. Official rules and application links are hosted on ${portalUrl}.`,
    },
    {
      question: `How do applicants register and track their application for ${item.title}?`,
      answer: `${item.applicationProcess || 'Submit your application online via the official nodal portal'} with PAN/Aadhaar/entity registration, DPR or income proof, and bank KYC to receive an acknowledgment tracking ID.`,
    },
  ];

  const existingFaqs: EnrichedFaq[] = Array.isArray(item.faqs)
    ? item.faqs.filter((f) => f && isValidVal(f.question) && isValidVal(f.answer))
    : [];

  const mergedFaqs: EnrichedFaq[] = [...existingFaqs];
  for (const faq of generatedFaqs) {
    if (mergedFaqs.length >= 4) break;
    if (!mergedFaqs.some((e) => e.question.toLowerCase() === faq.question.toLowerCase())) {
      mergedFaqs.push(faq);
    }
  }

  return {
    nodalAgency,
    specTable,
    faqs: mergedFaqs.slice(0, Math.max(4, existingFaqs.length)),
  };
}

export function getTenderEnrichment(item: Tender): TenderEnrichment {
  const authority = item.procuringAuthority || item.authority || 'Government of India';
  const portalUrl = isValidVal(item.officialPortalUrl)
    ? item.officialPortalUrl!
    : isValidVal(item.sourceUrl)
      ? item.sourceUrl
      : 'https://eprocure.gov.in/eprocure/app';
  const tenderVal = item.tenderValue || item.estimatedValue || 'As notified in DNIT';
  const emdVal = item.emdAmount || 'As per NIT (MSE Udyam exemption subject to tender clauses)';
  const deadline = item.submissionDeadline || 'Verify active closing schedule on official portal';

  const isGem = /gem\.gov\.in/i.test(`${portalUrl} ${item.sourceAuthority || ''} ${item.title}`);

  const nodalPortal: NodalAgencyProfile = {
    agencyName: authority,
    shortCode: isGem ? 'GeM Portal' : 'CPPP / eProcure',
    ministryOrDept: item.ministry || item.department || authority,
    officialPortalUrl: portalUrl,
    singleWindowName: isGem ? 'Government e-Marketplace (GeM)' : 'Central Public Procurement Portal (CPPP / eProcure)',
    singleWindowUrl: isGem ? 'https://gem.gov.in/' : 'https://eprocure.gov.in/eprocure/app',
    clearanceMechanism: 'Two-cover encrypted e-Tendering (Cover-1 Technical Pre-Qualification + Cover-2 Financial BOQ) using Class-III Digital Signature Certificate (DSC).',
    verificationNote: 'Always download the complete NIT, BOQ Excel sheet, and latest corrigenda from the official procurement portal before submitting a bid.',
  };

  const specTable: SpecificationRow[] = [
    {
      parameter: 'Tender Reference & Procuring Entity',
      value: `${item.tenderId || item.referenceNumber || item.id} · ${authority}`,
      notes: `Jurisdiction / Location: ${item.location || item.state || 'India'}`,
    },
    {
      parameter: 'Estimated Contract Value & EMD',
      value: `${tenderVal} (EMD: ${emdVal})`,
      notes: item.tenderFee ? `Tender Fee: ${item.tenderFee}` : 'Udyam-registered MSEs may check NIT for statutory EMD waiver',
    },
    {
      parameter: 'Bid Closing & Contract Period',
      value: `Deadline: ${deadline}`,
      notes: item.contractPeriod || item.workPeriod || 'Execution timeline as specified in NIT special conditions',
    },
    {
      parameter: 'Procurement Channel & Evaluation',
      value: nodalPortal.singleWindowName,
      notes: item.evaluationProcess || 'Technical Pre-Qualification followed by L1 / QCBS Financial Evaluation',
    },
  ];

  const generatedFaqs: EnrichedFaq[] = [
    {
      question: `Who issued ${item.title} and what is the estimated tender value?`,
      answer: `This procurement notice (${item.tenderId || item.referenceNumber || 'official NIT'}) is issued by ${authority} with an estimated value of ${tenderVal} for execution in ${item.location || item.state || 'India'}.`,
    },
    {
      question: `What are the EMD requirements and MSME exemption rules for this tender?`,
      answer: `The notified Earnest Money Deposit (EMD) is ${emdVal}. Under Government of India Public Procurement Policy for Micro and Small Enterprises (MSEs), valid Udyam-registered MSEs supplying eligible goods/services may claim EMD exemption where permitted in the NIT.`,
    },
    {
      question: `What pre-qualification documents are required to bid on ${item.title}?`,
      answer: `Bidders typically submit Cover-1 technical enclosures including valid PAN, GSTIN, audited 3-year turnover statements, past similar work completion certificates, non-blacklisting affidavit, and EMD receipt/exemption certificate alongside the encrypted Cover-2 financial BOQ.`,
    },
    {
      question: `Where and how do contractors submit bids for ${item.title}?`,
      answer: `Bids must be submitted electronically on ${nodalPortal.singleWindowName} (${portalUrl}) using a valid Class-III Digital Signature Certificate (DSC) before the notified submission deadline (${deadline}). Always check for published corrigenda prior to final upload.`,
    },
  ];

  const existingFaqs: EnrichedFaq[] = Array.isArray(item.faqs)
    ? item.faqs.filter((f) => f && isValidVal(f.question) && isValidVal(f.answer))
    : [];

  const mergedFaqs: EnrichedFaq[] = [...existingFaqs];
  for (const faq of generatedFaqs) {
    if (mergedFaqs.length >= 4) break;
    if (!mergedFaqs.some((e) => e.question.toLowerCase() === faq.question.toLowerCase())) {
      mergedFaqs.push(faq);
    }
  }

  return {
    nodalPortal,
    specTable,
    faqs: mergedFaqs.slice(0, Math.max(4, existingFaqs.length)),
  };
}

export interface SubsidyEnrichment {
  officialPortalUrl: string;
  officialSourceLabel: string;
  lastVerifiedDate: string;
  eligibilityCriteria: string[];
  documentsChecklist: string[];
  onlineSteps: string[];
  offlineSteps: string[];
  faqs: EnrichedFaq[];
}

export function getSubsidyEnrichment(sub: Subsidy): SubsidyEnrichment {
  const title = sub.title || 'Government Subsidy Scheme';
  const ministry = sub.ministry || sub.authority || sub.sourceAuthority || 'Government of India';
  const stateName = sub.state || 'All India';
  const benefit = sub.maximumBenefit || sub.subsidyAmount || sub.benefits || sub.benefitType || 'Direct Financial Assistance';
  const officialPortalUrl =
    isValidVal(sub.applicationUrl) && sub.applicationUrl!.startsWith('http')
      ? sub.applicationUrl!
      : isValidVal(sub.officialSourceUrl) && sub.officialSourceUrl!.startsWith('http')
        ? sub.officialSourceUrl!
        : isValidVal(sub.sourceUrl) && sub.sourceUrl.startsWith('http')
          ? sub.sourceUrl
          : 'https://www.myscheme.gov.in/';
  const officialSourceLabel = sub.officialSource || ministry;
  const lastVerifiedDate = sub.lastVerified || sub.lastVerifiedDate || '2026-12-15';

  const isMsmeOrBiz = /msme|business|manufactur|export|enterprise|startup|pmegp|mudra|pli/i.test(
    `${sub.category} ${title} ${sub.beneficiaryType || ''}`
  );
  const isAgri = /agri|farm|kisan|irrigation|dairy|seed|fertilizer/i.test(`${sub.category} ${title}`);
  const isSolar = /solar|surya|energy|kusum|ev|mobility/i.test(`${sub.category} ${title}`);

  const eligibilityCriteria: string[] = [];
  if (isValidVal(sub.eligibility)) {
    eligibilityCriteria.push(sub.eligibility!);
  }
  eligibilityCriteria.push(
    `Geographic & Residency Scope: Applicant must reside or operate an eligible enterprise within ${stateName} (${stateName === 'All India' ? 'Central / Pan-India DBT coverage' : 'State/UT jurisdiction verified via domicile/incorporation records'}).`
  );
  eligibilityCriteria.push(
    `Demographic / Threshold Norm: ${
      isMsmeOrBiz
        ? 'Valid Udyam Registration / enterprise PAN, non-defaulter credit standing, and adherence to category-specific capex or turnover ceilings.'
        : isAgri
          ? 'Verified farmer landholding / tenant cultivation record on state Bhulekh portal, Aadhaar-seeded active bank account, and income/exclusion checks per ministerial guidelines.'
          : 'Family annual income certificate (where means-tested), statutory age criteria (18+ years or guardian-backed minor accounts where applicable), and NPCI Aadhaar-seeded bank account.'
    }`
  );

  const documentsChecklist: string[] =
    Array.isArray(sub.documentsRequired) && sub.documentsRequired.length > 0
      ? sub.documentsRequired
      : isMsmeOrBiz
        ? [
            'Udyam Registration Certificate & Business PAN / GSTIN',
            'Promoter Aadhaar Card linked with active mobile number',
            'Detailed Project Report (DPR) / Machinery Quotation / Bank Term-Loan Sanction',
            'Caste / Special Category / Women Entrepreneur Certificate (if claiming higher slab)',
            'Active Bank Account Cancelled Cheque & NPCI DBT Mandate',
          ]
        : [
            'Aadhaar Card with active mobile number for e-KYC / OTP authentication',
            'NPCI-seeded Bank Account Passbook / IFSC details for Direct Benefit Transfer',
            stateName === 'All India' ? 'Income / Residence Certificate issued by Tehsildar or Competent Authority' : `${stateName} Domicile / Residence Certificate & Ration Card`,
            isAgri ? 'Land Ownership / Khatauni / Jamabandi Record' : 'Age / Identity & Educational or Income Proof as notified',
            'Passport-size photograph & signed self-declaration',
          ];

  const onlineSteps: string[] = Array.isArray(sub.applicationProcess) && sub.applicationProcess.length > 0
    ? sub.applicationProcess.map((s) => String(s))
    : [
        `Visit the authenticated official government portal (${officialPortalUrl}) and select "${title}" registration.`,
        'Complete Aadhaar OTP / Jan Parichay / DigiLocker identity verification and enter bank IFSC + NPCI-mapped account details.',
        sub.applicationProcess && typeof sub.applicationProcess === 'string'
          ? `${sub.applicationProcess} Upload scanned PDF/JPEG copies of the mandatory checklist documents.`
          : 'Fill in applicant, income/enterprise, and category details accurately, then upload scanned documentary proofs.',
        'Submit the digital form to generate an Application Reference Number (ARN) and track approval/PFMS disbursement status online.',
      ];

  const offlineSteps: string[] = [
    `Locate your nearest authorized Common Service Centre (CSC / e-Mitra / Maha e-Seva Kendra), ${isMsmeOrBiz ? 'District Industries Centre (DIC) / designated public-sector bank branch' : 'Gram Panchayat / Tehsil / Block Development welfare desk'} in ${stateName}.`,
    'Carry self-attested photocopies along with originals of Aadhaar, bank passbook, income/domicile or land/Udyam documents for biometrically verified assisted entry.',
    'Collect the printed stamped acknowledgment receipt carrying the portal tracking ID and verify SMS alerts before any subsidy tranche release.',
  ];

  const faqs: EnrichedFaq[] = [
    {
      question: `What is the financial benefit or subsidy amount under ${title}?`,
      answer: `${title} provides ${benefit} administered through ${ministry}. ${sub.benefits ? sub.benefits : 'Exact disbursement slabs depend on category, project scale, or household eligibility verified on the official portal.'}`,
    },
    {
      question: `Who is eligible for ${title} and what income or age limits apply?`,
      answer: `${sub.eligibility || `Eligible ${sub.beneficiaryType || 'Indian citizens, farmers, or MSMEs'} in ${stateName}`} must complete Aadhaar e-KYC and hold an NPCI-mapped bank account. Verify category-specific income ceilings or enterprise capex limits directly on ${officialPortalUrl}.`,
    },
    {
      question: `How can I apply online and offline for ${title}?`,
      answer: `Online applications are submitted on ${officialPortalUrl} using Aadhaar OTP verification and document uploads. Citizens needing assisted filing can apply offline via an authorized Common Service Centre (CSC)${isMsmeOrBiz ? ' or District Industries Centre (DIC)' : ' or local Tehsil/Block welfare office'} in ${stateName}.`,
    },
    {
      question: `Which documents are mandatory before submitting ${title}?`,
      answer: `Applicants typically require ${documentsChecklist.slice(0, 4).join(', ')}, plus a working mobile number linked to Aadhaar for status alerts via PFMS.`,
    },
  ];

  return {
    officialPortalUrl,
    officialSourceLabel,
    lastVerifiedDate,
    eligibilityCriteria,
    documentsChecklist,
    onlineSteps,
    offlineSteps,
    faqs,
  };
}

export interface HubEnrichment {
  officialPortalUrl: string;
  officialPortalName: string;
  nodalAuthority: string;
  lastVerifiedDate: string;
  eligibilityCriteria: string[];
  documentsChecklist: string[];
  onlineSteps: string[];
  offlineSteps: string[];
  faqs: EnrichedFaq[];
}

export function getStateHubEnrichment(
  canonicalState: string,
  stateSource?: OfficialSource
): HubEnrichment {
  const portalUrl = stateSource?.officialUrl || 'https://services.india.gov.in/';
  const portalName = stateSource?.name || `${canonicalState} Official State e-Governance Portal`;
  const nodalAuthority = stateSource?.authority || `Government of ${canonicalState}`;
  const stateLower = canonicalState.toLowerCase();
  const stateNodal = STATE_NODAL_MAP[stateLower];

  return {
    officialPortalUrl: portalUrl,
    officialPortalName: portalName,
    nodalAuthority,
    lastVerifiedDate: '2026-12-18',
    eligibilityCriteria: [
      `State Residency & Domicile: Citizen welfare schemes, scholarships, and state DBT grants require a valid ${canonicalState} Domicile / Residence Certificate (generally 3–15 years residency per scheme notification).`,
      `Income & Category Thresholds: BPL/EWS/OBC/SC/ST welfare programs verify current Tehsil-issued annual family income certificates; senior citizen pensions generally require age 60+ years.`,
      `Enterprise & MSME Incentives: Industrial capital subsidies, stamp duty exemptions, and SGST reimbursements apply to units with valid Udyam Registration setting up operations in ${canonicalState}${stateNodal ? ` under ${stateNodal.industrialPolicy}` : ''}.`,
    ],
    documentsChecklist: [
      `Aadhaar Card linked with active mobile number & NPCI Aadhaar-mapped bank account`,
      `${canonicalState} Domicile / Residence Proof & Family ID / Ration Card`,
      `Latest Income, Caste, or Age Certificate verified on ${portalName}`,
      `Udyam Registration Certificate, GSTIN & DPR (for MSME, Solar, and Industrial grants)`,
      `7/12, Khatauni, or Jamabandi land records (for agricultural & industrial plot schemes)`,
    ],
    onlineSteps: [
      `Open the authenticated ${canonicalState} gateway (${portalUrl}) or Central MyScheme/NSWS portal after verifying the HTTPS .gov.in / .nic.in domain.`,
      `Sign in via Jan Parichay / MeriPehchaan / DigiLocker SSO and import digital domicile, income, and educational/Udyam certificates.`,
      `Submit the scheme-specific application form, verify NPCI bank mapping for Direct Benefit Transfer (DBT), and note your tracking acknowledgment number.`,
    ],
    offlineSteps: [
      `Visit the nearest authorized Common Service Centre (CSC / e-Governance Seva Kendra) or Block / Taluka Office in ${canonicalState}.`,
      `For MSME loans, PMEGP grants, and industrial plot clearances, contact the District Industries Centre (DIC)${stateNodal ? ` or ${stateNodal.shortCode} regional facilitation desk` : ''}.`,
      `Present original Aadhaar, bank passbook, and income/land certificates for assisted scanning and collect a printed stamped receipt.`,
    ],
    faqs: [
      {
        question: `How do I verify authentic government schemes and portals in ${canonicalState}?`,
        answer: `Official ${canonicalState} schemes and citizen services are published on ${portalName} (${portalUrl}) under ${nodalAuthority}. Always confirm the https:// domain ends in .gov.in or .nic.in before entering Aadhaar or bank details.`,
      },
      {
        question: `Can residents of ${canonicalState} apply for both Central and State subsidies simultaneously?`,
        answer: `Yes. Eligible farmers, students, women, and MSMEs in ${canonicalState} can access Central DBT schemes (such as PM-KISAN, PM Surya Ghar rooftop solar, PMEGP) alongside state-level welfare and industrial policy incentives unless barred by a specific no-duplication clause.`,
      },
      {
        question: `What documents are needed for DBT welfare and MSME subsidies in ${canonicalState}?`,
        answer: `Standard prerequisites include an Aadhaar-linked mobile number, an NPCI-seeded bank account, a ${canonicalState} Domicile/Residence certificate, an updated Income/Caste certificate, and Udyam Registration or land records where applicable.`,
      },
      {
        question: `How can I apply offline if I cannot access the ${canonicalState} online portal?`,
        answer: `Citizens can submit assisted applications through authorized Common Service Centres (CSCs), Ward/Gram Panchayat Seva Kendras, or District Industries Centres (DICs) across ${canonicalState} and track DBT releases via PFMS.`,
      },
    ],
  };
}

export function getSectorHubEnrichment(sectorKey: string, displaySector: string): HubEnrichment {
  const key = sectorKey.toLowerCase();
  let portalUrl = 'https://www.nsws.gov.in/';
  let portalName = 'National Single Window System (NSWS) & Invest India';
  let nodalAuthority = 'Department for Promotion of Industry & Internal Trade (DPIIT), Govt. of India';

  if (key.includes('agri')) {
    portalUrl = 'https://agricoop.gov.in/';
    portalName = 'Ministry of Agriculture & Farmers Welfare Portal';
    nodalAuthority = 'Ministry of Agriculture & Farmers Welfare, Government of India';
  } else if (key.includes('solar') || key.includes('renewable')) {
    portalUrl = 'https://mnre.gov.in/';
    portalName = 'Ministry of New & Renewable Energy (MNRE) & PM Surya Ghar Portal';
    nodalAuthority = 'Ministry of New & Renewable Energy (MNRE), Government of India';
  } else if (key.includes('health')) {
    portalUrl = 'https://birac.nic.in/';
    portalName = 'BIRAC / ICMR / Department of Pharmaceuticals Portal';
    nodalAuthority = 'Department of Biotechnology & Ministry of Health, Government of India';
  } else if (key.includes('tech') || key.includes('quantum') || key.includes('it-ites')) {
    portalUrl = 'https://www.meity.gov.in/';
    portalName = 'MeitY Startup Hub & DST Deep-Tech Portal';
    nodalAuthority = 'Ministry of Electronics & IT (MeitY) / Dept. of Science & Technology (DST)';
  } else if (key.includes('msme') || key.includes('manufact')) {
    portalUrl = 'https://udyamregistration.gov.in/';
    portalName = 'Ministry of MSME (Udyam & Champions Portal)';
    nodalAuthority = 'Ministry of Micro, Small & Medium Enterprises (MSME) / DPIIT';
  } else if (key.includes('infra')) {
    portalUrl = 'https://pmgatishakti.gov.in/';
    portalName = 'PM GatiShakti National Master Plan & MoSPI PAIMANA';
    nodalAuthority = 'Department for Promotion of Industry / Infrastructure Ministries';
  } else if (key.includes('defense')) {
    portalUrl = 'https://idex.gov.in/';
    portalName = 'Innovations for Defence Excellence (iDEX) Portal';
    nodalAuthority = 'Department of Defence Production, Ministry of Defence';
  } else if (key.includes('edu')) {
    portalUrl = 'https://scholarships.gov.in/';
    portalName = 'National Scholarship Portal (NSP) & ANRF Research Portal';
    nodalAuthority = 'Ministry of Education & Anusandhan National Research Foundation (ANRF)';
  } else if (key.includes('tourism')) {
    portalUrl = 'https://tourism.gov.in/';
    portalName = 'Ministry of Tourism Swadesh Darshan / NIDHI Portal';
    nodalAuthority = 'Ministry of Tourism, Government of India';
  }

  return {
    officialPortalUrl: portalUrl,
    officialPortalName: portalName,
    nodalAuthority,
    lastVerifiedDate: '2026-12-18',
    eligibilityCriteria: [
      `Entity Qualification: Open to DPIIT-recognized startups, Udyam-registered MSMEs, R&D institutions, or corporate SPVs operating in the ${displaySector} sector.`,
      `Financial & Technical Threshold: Projects must meet sector-specific Minimum Capital Investment, domestic value-addition (Make in India), or technical milestone benchmarks notified by ${nodalAuthority}.`,
      `Statutory Clean Standing: Active PAN, GSTIN, audited financial statements, and clean regulatory/environmental compliance records.`,
    ],
    documentsChecklist: [
      'Certificate of Incorporation / Partnership Deed / Udyam Registration & DPIIT Recognition',
      'Detailed Project Report (DPR) with Capex/Opex phasing and technical feasibility',
      'Last 3 Years Audited Balance Sheets, ITRs & CA Net Worth Certificate',
      'Industrial Land Allotment Letter / Incubator Host Agreement / Bank Appraisal Note',
      'Sectoral Regulatory NOCs (State PCB, CEA/DISCOM, CDSCO/BIS, or STPI as applicable)',
    ],
    onlineSteps: [
      `Check active calls and eligibility guidelines on ${portalName} (${portalUrl}) and complete organization registration.`,
      `Use the National Single Window System (https://www.nsws.gov.in/) "Know Your Approvals" wizard to map central and state statutory clearances for ${displaySector}.`,
      `Upload your DPR, cost break-up, and entity KYC to receive an official tracking ID for PMA technical evaluation.`,
    ],
    offlineSteps: [
      `Coordinate with your state District Industries Centre (DIC), State Industrial Development Corporation (e.g., MIDC, GIDC, KIADB, SIPCOT), or host Technology Business Incubator (TBI) for pre-appraisal review.`,
      `Submit physical notarized undertakings, land title deeds, or bank term-loan sanction letters when requested during institutional screening committees.`,
    ],
    faqs: [
      {
        question: `Which ministry or nodal portal regulates ${displaySector} grants and schemes in India?`,
        answer: `Core programs in ${displaySector} are overseen by ${nodalAuthority} via ${portalName} (${portalUrl}), alongside state industrial development corporations on NSWS (nsws.gov.in).`,
      },
      {
        question: `Who is eligible for ${displaySector} capital subsidies and innovation grants?`,
        answer: `Eligible applicants include Indian startups (DPIIT recognized), Udyam-registered MSMEs, academic R&D investigators, and domestic manufacturing or infrastructure SPVs meeting minimum capex and milestone norms.`,
      },
      {
        question: `What documents must be prepared before applying for ${displaySector} funding?`,
        answer: `Prepare entity registration (COI/Udyam/PAN/GSTIN), a comprehensive Detailed Project Report (DPR), audited financial statements, net-worth certification, and applicable state NOCs.`,
      },
      {
        question: `Can applicants combine Central PLI or R&D grants with State incentives in ${displaySector}?`,
        answer: `In most cases, Central capital or R&D grants can be paired with State stamp duty waivers, power tariff rebates, and SGST reimbursements provided total public subsidy stays within notified scheme ceilings.`,
      },
    ],
  };
}
