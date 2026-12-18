import { Opportunity, Investment } from '../types';
import { OfficialSource } from './officialSources';

/**
 * Programmatic SEO & AdSense Quality Gate (Phase 6, Phase 9 & AdSense Core Quality Audit)
 *
 * Ensures public XML sitemaps and indexation tags include only genuinely unique,
 * high-utility editorial and government-backed pages, excluding:
 * - Mass-templated / numbered bulk infrastructure opportunity records
 * - Near-duplicate state-swapped SDL stubs, closed/historical debt stubs, private NBFC NCDs,
 *   and generic mutual fund category stubs that dilute site-wide content value
 * - Duplicate state portal link-out pages (already covered by /opportunities/state/:slug)
 *
 * Note: All records remain accessible to users inside the application repository,
 * state/sector filters, and site search. Only search-engine indexation signals
 * (sitemap inclusion, robots meta, and AdSense ad serving) are filtered.
 */

const BULK_ID_PREFIXES = ['paimana-proj-', 'OPP-P1-'];
const BULK_TITLE_PATTERN =
  /#\d+\b|^(?:MoSPI PAIMANA Monitored Infrastructure Project|Strategic .+ Investment Project|Haryana Industrial Investment Project|GIDC Infrastructure Project|Delhi Urban Tech.+Project|DFCCIL Freight Project|PM MITRA Textile Park)\s+#?\d+/i;

export function isIndexableOpportunity(opp: Partial<Opportunity> | null | undefined): boolean {
  if (!opp) return false;
  const id = String(opp.id || '');
  const title = String(opp.title || '').trim();
  const desc = String(opp.description || '').trim();

  if (!title || desc.length < 80) {
    return false;
  }

  // Exclude bulk generated / numbered infrastructure or investment entries
  if (BULK_ID_PREFIXES.some((prefix) => id.startsWith(prefix))) {
    return false;
  }

  if (BULK_TITLE_PATTERN.test(title)) {
    return false;
  }

  // Require numbered suffix check for templated entries ending in digits unless curated call (e.g. BIG Call 29)
  if (/\bProject\s+\d+$/i.test(title) || /\bPark\s+\d+$/i.test(title)) {
    return false;
  }

  return true;
}

export const PRIORITY_GSC_OPP_SLUGS = new Set<string>([
  'ntpc-power-project-50',
  'pidb-industrial-project-1',
  'invest-india-project-1',
  'mospi-paimana-infrastructure-project-3-road-transport-highways',
  'pharma-infrastructure-project-19',
  'haryana-industrial-investment-project-79',
  'gidc-infrastructure-project-10',
  'mospi-paimana-infrastructure-project-689-coal',
  'delhi-urban-tech-logistics-project-40',
  'dfccil-freight-project-49',
  'pm-mitra-textile-park-70',
  'union-territory-investment-project-18',
  'state-energy-infrastructure-project-85',
]);

export function isIndexableOpportunityOrPriority(opp: Partial<Opportunity> | null | undefined): boolean {
  if (!opp) return false;
  const slug = String(opp.slug || '').trim().toLowerCase();
  return isIndexableOpportunity(opp) || PRIORITY_GSC_OPP_SLUGS.has(slug);
}

/**
 * Sovereign & Statutory Investment Indexation Gate
 *
 * Keeps genuinely authoritative, unique Government of India, RBI, Post Office,
 * Statutory Pension, Section 54EC, and Public-Sector ETF instruments indexed while
 * noindexing near-duplicate SDL state clones, historical debt-free stubs, private
 * NBFC NCDs, and off-topic mutual fund category stubs.
 */
const INDEXABLE_INVESTMENT_CATEGORIES = new Set<string>([
  'Tax-Saving Bonds',
  'Small Savings',
  'Pension & Retirement',
  'Retirement & Fixed Income',
  'Fixed Income',
  'Pension',
  'Government Securities',
  'Retirement',
  'Pension & Farmer Welfare',
  'Green Sovereign Securities',
  'Tax Saving Equity',
  'Development Bank Bonds',
  'Capital Gains Bonds',
  'Government Savings Schemes',
  'Infrastructure Bonds',
  'Pensions & Social Security',
]);

const EXPLICIT_INDEXABLE_INVESTMENT_SLUGS = new Set<string>([
  'sovereign-gold-bonds',
  'gold-exchange-traded-funds',
  'electronic-gold-receipts',
  'bharat-22-etf',
  'cpse-etf-disinvestment',
  'bharat-bond-etf-april-2030',
  'sbi-long-term-infrastructure-bonds',
  'powergrid-invit',
  'national-highways-infra-trust',
  'tamil-nadu-state-development-loan',
  'karnataka-state-development-loan',
]);

const EXCLUDED_DUPLICATE_OR_THIN_INVESTMENT_SLUGS = new Set<string>([
  '54ec-capital-gains-bonds', // duplicate of 54ec-capital-gain-bonds
  'sovereign-gold-bond-scheme', // duplicate of sovereign-gold-bonds
  'floating-rate-savings-bonds', // duplicate of rbi-floating-rate-savings-bonds-2020
  'mmtc-pamp-digital-gold', // private digital gold
  'silver-exchange-traded-funds', // non-sovereign commodity ETF
  'bharat-bond-etf-april-2031', // maturity clone of bharat-bond-etf-april-2030
  'bharat-bond-etf-april-2032', // maturity clone
  'bharat-bond-etf-april-2033', // maturity clone
  'nifty-bank-index-etf-fund', // private equity sector ETF
  'nifty-it-sector-index-etf', // private equity sector ETF
  '10-year-constant-maturity-gsec-etf', // generic ETF variant
]);

export function isIndexableInvestment(inv: Partial<Investment> | null | undefined): boolean {
  if (!inv) return false;
  const slug = String(inv.slug || inv.id || '').trim().toLowerCase();
  const category = String(inv.category || '').trim();
  const status = String(inv.status || '').toUpperCase();

  if (!slug || !inv.title) return false;

  // Exclude known duplicate/redundant maturity clones
  if (EXCLUDED_DUPLICATE_OR_THIN_INVESTMENT_SLUGS.has(slug)) {
    return false;
  }

  // Exclude historical/closed or debt-free stub profiles
  if (status.includes('DEBT-FREE') || status.includes('HISTORICAL')) {
    return false;
  }

  if (EXPLICIT_INDEXABLE_INVESTMENT_SLUGS.has(slug)) {
    return true;
  }

  return INDEXABLE_INVESTMENT_CATEGORIES.has(category);
}

/**
 * Official Source Indexation Gate
 *
 * Indexes the 18 Central Government statutory portal hubs (RBI, MyScheme, GeM, CPPP,
 * PM-KISAN, Udyam, Income Tax, etc.) while keeping the 36 state portal link-out pages
 * browsable in-app with noindex, follow to prevent doorway duplication with
 * /opportunities/state/:state pages.
 */
const EXPLICIT_INDEXABLE_OFFICIAL_SOURCE_SLUGS = new Set<string>([
  'west-bengal-portal',
]);

export function isIndexableOfficialSource(src: Partial<OfficialSource> | null | undefined): boolean {
  if (!src || !src.name || !src.officialUrl) return false;
  if (src.type === 'CENTRAL') return true;
  const slug = String(
    src.slug ||
      src.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
  )
    .trim()
    .toLowerCase();
  return EXPLICIT_INDEXABLE_OFFICIAL_SOURCE_SLUGS.has(slug);
}

export function getOpportunityIndexSummary(opportunities: Opportunity[]): {
  total: number;
  indexable: number;
  noindexExcluded: number;
} {
  let indexable = 0;
  for (const opp of opportunities) {
    if (isIndexableOpportunity(opp)) {
      indexable++;
    }
  }
  return {
    total: opportunities.length,
    indexable,
    noindexExcluded: opportunities.length - indexable,
  };
}
