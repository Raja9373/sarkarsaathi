import fs from 'fs';
import path from 'path';
import {
  investmentRepository,
  investmentSchemeRepository,
  opportunityRepository,
  tenderRepository,
  newsRepository
} from '../infrastructure/repositories/InvestmentRepository';
import { subsidyRepository } from '../infrastructure/repositories/SubsidyRepository';
import { questionRepository } from '../infrastructure/repositories/QuestionRepository';
import { editorialGuides } from '../data/editorialGuidesData';
import { getAllOfficialSources, getOfficialSourceSlug, stateOfficialSources } from './officialSources';
import {
  isIndexableOpportunity,
  isIndexableInvestment,
  isIndexableOfficialSource
} from './seoQualityGate';

export const BASE_SITE_URL = 'https://sarkarsaathi.org';
export const SITEMAP_LASTMOD = '2026-12-18';

export const SITEMAP_CHILD_FILES = [
  'sitemap-core-guides.xml',
  'sitemap-schemes-subsidies.xml',
  'sitemap-states-opportunities.xml',
  'sitemap-questions.xml',
] as const;

/**
 * Escapes special characters for XML compliance.
 */
export const escapeXml = (str: string): string => {
  return str.replace(/[&<>'"]/g, (tag) => {
    const chars: { [key: string]: string } = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&apos;',
      '"': '&quot;',
    };
    return chars[tag] || tag;
  });
};

/**
 * Phase 10A & Indexing Hygiene:
 * Excludes search, filter, language/state query variants, and fragment URLs from XML sitemaps.
 */
export const isExcludedSearchOrFilterUrl = (url: string): boolean => {
  if (url.includes('?') || url.includes('#')) {
    return true;
  }
  try {
    const parsed = new URL(url.startsWith('http') ? url : `${BASE_SITE_URL}${url}`);
    const pathname = parsed.pathname.toLowerCase();
    if (
      pathname === '/search' ||
      pathname.startsWith('/search/') ||
      pathname === '/filter' ||
      pathname.startsWith('/filter/') ||
      pathname.includes('/filter') ||
      pathname.split('/').includes('search')
    ) {
      return true;
    }
  } catch {
    if (url.includes('?') || url.includes('#') || url.includes('/search') || url.includes('/filter')) {
      return true;
    }
  }
  return false;
};

/**
 * Static pages defined in App.tsx
 */
export const STATIC_APP_ROUTES = [
  '/',
  '/guides',
  '/investments',
  '/investment-schemes',
  '/subsidies',
  '/opportunities',
  '/tenders',
  '/news',
  '/comparisons',
  '/tools',
  '/questions',
  '/official-sources',
  '/about',
  '/contact',
  '/privacy-policy',
  '/disclaimer',
  '/terms'
];

export const SECTOR_ROUTES = [
  'agriculture',
  'infrastructure',
  'healthcare',
  'education',
  'technology',
  'renewable-energy',
  'manufacturing',
  'tourism',
  'msme',
  'defense',
  'it-ites-technology-parks',
  'renewable-energy-solar',
  'quantum-technologies-deep-tech'
];

function wrapUrlsetXml(urls: string[], lastModDate: string = SITEMAP_LASTMOD): string {
  const urlXmlNodes = urls
    .map((url) => `  <url>\n    <loc>${escapeXml(url)}</loc>\n    <lastmod>${lastModDate}</lastmod>\n  </url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlXmlNodes}
</urlset>`;
}

export interface CategorizedSitemapBundle {
  sitemapIndexXml: string;
  consolidatedXml: string;
  childSitemaps: Record<string, string>;
  totalUrls: number;
  counts: {
    coreGuides: number;
    schemesSubsidies: number;
    statesOpportunities: number;
    questions: number;
  };
}

/**
 * Builds pruned, high-value canonical URLs split into focused child XML sitemaps
 * referenced by public/sitemap-index.xml, plus a consolidated public/sitemap.xml.
 *
 * Pruned & excluded from sitemaps:
 * - Bulk templated opportunity doorways (~10,438 records)
 * - Quarantined / unverified subsidy records (996 records)
 * - Duplicate, corporate/NBFC NCD, mutual fund, and near-duplicate SDL stubs (~180 records)
 * - State portal link-out duplicates already covered by /opportunities/state/:state (36 records)
 * - Search, filter, ?lang=, ?state=, ?search= query variants and 404/admin/saved routes
 */
export const buildCategorizedSitemaps = (): CategorizedSitemapBundle => {
  const globalSeen = new Set<string>();
  const coreGuidesUrls: string[] = [];
  const schemesSubsidiesUrls: string[] = [];
  const statesOpportunitiesUrls: string[] = [];
  const questionsUrls: string[] = [];

  const pushUnique = (bucket: string[], rawUrl: string) => {
    if (isExcludedSearchOrFilterUrl(rawUrl) || !rawUrl.startsWith(`${BASE_SITE_URL}/`)) {
      return;
    }
    if (!globalSeen.has(rawUrl)) {
      globalSeen.add(rawUrl);
      bucket.push(rawUrl);
    }
  };

  // Bucket 1: Static Hubs, Editorial Handbooks & Verified Central Statutory Portals
  STATIC_APP_ROUTES.forEach((route) => {
    const cleanPath = route === '/' ? '/' : route;
    pushUnique(coreGuidesUrls, `${BASE_SITE_URL}${cleanPath}`);
  });

  editorialGuides.forEach((g) => {
    if (g.slug) {
      pushUnique(coreGuidesUrls, `${BASE_SITE_URL}/guides/${g.slug}`);
    }
  });

  getAllOfficialSources()
    .filter((s) => isIndexableOfficialSource(s))
    .forEach((s) => {
      const slug = getOfficialSourceSlug(s);
      if (slug) {
        pushUnique(coreGuidesUrls, `${BASE_SITE_URL}/official-sources/${slug}`);
      }
    });

  // Bucket 2: Verified Subsidies, Investment Schemes & Indexable Sovereign Investments
  subsidyRepository
    .getAll(true)
    .filter((i: any) => i.publicationState === 'PUBLISHED' || i.verificationStatus === 'VERIFIED')
    .forEach((sub: any) => {
      const slug = sub.slug || sub.id;
      if (slug) pushUnique(schemesSubsidiesUrls, `${BASE_SITE_URL}/subsidies/${slug}`);
    });

  investmentSchemeRepository.getAll().forEach((sc: any) => {
    const slug = sc.slug || sc.id;
    if (slug) pushUnique(schemesSubsidiesUrls, `${BASE_SITE_URL}/investment-schemes/${slug}`);
  });

  investmentRepository
    .getAll()
    .filter((inv: any) => isIndexableInvestment(inv))
    .forEach((inv: any) => {
      const slug = inv.slug || inv.id;
      if (slug) pushUnique(schemesSubsidiesUrls, `${BASE_SITE_URL}/investments/${slug}`);
    });

  // Bucket 3: State Hubs, Sector Hubs, Curated Opportunities, Tenders & Policy News
  stateOfficialSources.forEach((s) => {
    if (s.state) {
      const stateSlug = s.state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (stateSlug) {
        pushUnique(statesOpportunitiesUrls, `${BASE_SITE_URL}/opportunities/state/${stateSlug}`);
      }
    }
  });

  SECTOR_ROUTES.forEach((sec) => {
    pushUnique(statesOpportunitiesUrls, `${BASE_SITE_URL}/opportunities/sector/${sec}`);
  });

  opportunityRepository
    .getAll()
    .filter((o: any) => isIndexableOpportunity(o))
    .forEach((o: any) => {
      const slug = o.slug || o.id;
      if (slug) pushUnique(statesOpportunitiesUrls, `${BASE_SITE_URL}/opportunities/${slug}`);
    });

  tenderRepository.getAll().forEach((t: any) => {
    const slug = t.slug || t.id;
    if (slug) pushUnique(statesOpportunitiesUrls, `${BASE_SITE_URL}/tenders/${slug}`);
  });

  newsRepository.getAll().forEach((n: any) => {
    const slug = n.slug || n.id;
    if (slug) pushUnique(statesOpportunitiesUrls, `${BASE_SITE_URL}/news/${slug}`);
  });

  // Bucket 4: Verified Multilingual Citizen Q&A Knowledge Base
  questionRepository.getAll(true).forEach((q) => {
    if (q.slug) {
      pushUnique(questionsUrls, `${BASE_SITE_URL}/questions/${q.slug}`);
    }
  });

  const childSitemaps: Record<string, string> = {
    'sitemap-core-guides.xml': wrapUrlsetXml(coreGuidesUrls),
    'sitemap-schemes-subsidies.xml': wrapUrlsetXml(schemesSubsidiesUrls),
    'sitemap-states-opportunities.xml': wrapUrlsetXml(statesOpportunitiesUrls),
    'sitemap-questions.xml': wrapUrlsetXml(questionsUrls),
  };

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP_CHILD_FILES.map(
  (filename) =>
    `  <sitemap>\n    <loc>${escapeXml(`${BASE_SITE_URL}/${filename}`)}</loc>\n    <lastmod>${SITEMAP_LASTMOD}</lastmod>\n  </sitemap>`
).join('\n')}
</sitemapindex>`;

  const allUrls = [
    ...coreGuidesUrls,
    ...schemesSubsidiesUrls,
    ...statesOpportunitiesUrls,
    ...questionsUrls,
  ];

  const consolidatedXml = wrapUrlsetXml(allUrls);

  return {
    sitemapIndexXml,
    consolidatedXml,
    childSitemaps,
    totalUrls: allUrls.length,
    counts: {
      coreGuides: coreGuidesUrls.length,
      schemesSubsidies: schemesSubsidiesUrls.length,
      statesOpportunities: statesOpportunitiesUrls.length,
      questions: questionsUrls.length,
    },
  };
};

/**
 * Generates and writes public/sitemap.xml, public/sitemap-index.xml, and child sitemaps
 * when executed in Node, returning the consolidated XML sitemap string.
 */
export const generateSitemap = (): string => {
  const bundle = buildCategorizedSitemaps();

  try {
    if (typeof process !== 'undefined' && process.cwd) {
      const publicDir = path.join(process.cwd(), 'public');
      fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), bundle.consolidatedXml, 'utf8');
      fs.writeFileSync(path.join(publicDir, 'sitemap-index.xml'), bundle.sitemapIndexXml, 'utf8');
      for (const [filename, xml] of Object.entries(bundle.childSitemaps)) {
        fs.writeFileSync(path.join(publicDir, filename), xml, 'utf8');
      }
    }
  } catch {
    // Non-node environment
  }

  return bundle.consolidatedXml;
};

export const generateSitemapXml = generateSitemap;

export default generateSitemap;
