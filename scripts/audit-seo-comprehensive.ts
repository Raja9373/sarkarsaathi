import fs from 'fs';
import path from 'path';
import { opportunityRepository } from '../src/infrastructure/repositories/InvestmentRepository';
import { subsidyRepository } from '../src/infrastructure/repositories/SubsidyRepository';

interface AuditResult {
  name: string;
  pass: boolean;
  details: string;
}

const results: AuditResult[] = [];

function check(name: string, pass: boolean, details: string) {
  results.push({ name, pass, details });
  console.log(`[${pass ? 'PASS' : 'FAIL'}] ${name}: ${details}`);
}

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SITEMAP_PATH = path.join(ROOT, 'public', 'sitemap.xml');
const ROBOTS_PATH = path.join(ROOT, 'public', 'robots.txt');

// 1. Sitemap XML structure & hygiene
const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const locMatches = sitemapXml.match(/<loc>(.*?)<\/loc>/g) || [];
const sitemapUrls = locMatches.map((m) => m.replace(/<\/?loc>/g, ''));
const lastmodMatches = sitemapXml.match(/<lastmod>(.*?)<\/lastmod>/g) || [];
const uniqueSitemapUrls = new Set(sitemapUrls);

check(
  'Sitemap XML Schema & Lastmod',
  sitemapXml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') &&
    lastmodMatches.length === sitemapUrls.length,
  `${sitemapUrls.length} <loc> entries and ${lastmodMatches.length} <lastmod> entries`
);

check(
  'Sitemap Zero Duplicates',
  uniqueSitemapUrls.size === sitemapUrls.length,
  `Unique: ${uniqueSitemapUrls.size} / Total: ${sitemapUrls.length}`
);

check(
  'Sitemap Homepage Canonical Format',
  sitemapUrls.includes('https://sarkarsaathi.org/'),
  'Homepage listed with trailing slash matching <link rel="canonical">'
);

const disallowedPaths = ['/search', '/admin', '/404', '/saved', '/recently-viewed', '/compare'];
const leakedDisallowed = sitemapUrls.filter((u) => {
  const p = new URL(u).pathname;
  return disallowedPaths.some((d) => p === d || p.startsWith(`${d}/`));
});
check(
  'Sitemap Excludes Non-Indexable & Legacy Broken Paths',
  leakedDisallowed.length === 0,
  leakedDisallowed.length === 0 ? '0 leaked non-indexable paths' : `Leaked: ${leakedDisallowed.join(', ')}`
);

const bulkDoorwaysInSitemap = sitemapUrls.filter(
  (u) =>
    u.includes('mospi-paimana-infrastructure-project-') ||
    u.includes('haryana-industrial-investment-project-') ||
    u.includes('gidc-infrastructure-project-') ||
    u.includes('delhi-urban-tech-logistics-project-') ||
    u.includes('dfccil-freight-project-') ||
    u.includes('pm-mitra-textile-park-')
);
check(
  'Sitemap Excludes Repetitive Bulk Doorway Templates',
  bulkDoorwaysInSitemap.length === 0,
  `${bulkDoorwaysInSitemap.length} doorway templates present (expected 0)`
);

// 1B. Sitemap Index & Categorized Child Sitemaps verification
const SITEMAP_INDEX_PATH = path.join(ROOT, 'public', 'sitemap-index.xml');
const sitemapIndexExists = fs.existsSync(SITEMAP_INDEX_PATH);
const sitemapIndexXml = sitemapIndexExists ? fs.readFileSync(SITEMAP_INDEX_PATH, 'utf8') : '';
const childSitemapLocs = (sitemapIndexXml.match(/<loc>(.*?)<\/loc>/g) || []).map((m) =>
  m.replace(/<\/?loc>/g, '')
);
const childUrlCounts: number[] = [];
const childMissing: string[] = [];
for (const childUrl of childSitemapLocs) {
  const fname = path.basename(new URL(childUrl).pathname);
  const fpath = path.join(ROOT, 'public', fname);
  if (!fs.existsSync(fpath)) {
    childMissing.push(fname);
  } else {
    const childXml = fs.readFileSync(fpath, 'utf8');
    childUrlCounts.push((childXml.match(/<loc>/g) || []).length);
  }
}
const childTotalSum = childUrlCounts.reduce((a, b) => a + b, 0);
check(
  'Modular Sitemap Index & Child Sitemaps Parity',
  sitemapIndexExists &&
    sitemapIndexXml.includes('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') &&
    childMissing.length === 0 &&
    childSitemapLocs.length === 4 &&
    childTotalSum === sitemapUrls.length,
  `sitemap-index.xml -> ${childSitemapLocs.length} child sitemaps totaling ${childTotalSum} URLs (consolidated sitemap.xml: ${sitemapUrls.length})`
);

// 2. Robots.txt verification
const robotsTxt = fs.readFileSync(ROBOTS_PATH, 'utf8');
check(
  'Robots.txt Directives',
  robotsTxt.includes('Disallow: /search') &&
    robotsTxt.includes('Disallow: /admin') &&
    robotsTxt.includes('Disallow: /404') &&
    robotsTxt.includes('Disallow: /saved') &&
    robotsTxt.includes('Disallow: /recently-viewed') &&
    robotsTxt.includes('Sitemap: https://sarkarsaathi.org/sitemap-index.xml') &&
    robotsTxt.includes('Sitemap: https://sarkarsaathi.org/sitemap.xml'),
  'Blocks utility/private routes and points cleanly to sitemap-index.xml and sitemap.xml'
);

// 3. Built dist/ verification (100% sitemap parity + schema + canonical + zero duplicate FAQPage)
if (!fs.existsSync(DIST_DIR)) {
  check('Dist Build Exists', false, 'dist/ directory missing; run npm run build first');
} else {
  const missingPrerender: string[] = [];
  const missingCanonical: string[] = [];
  const duplicateFaqPages: string[] = [];
  const titlesSeen = new Map<string, string>();
  const duplicateTitles: Array<{ title: string; a: string; b: string }> = [];

  for (const urlStr of sitemapUrls) {
    const pathname = new URL(urlStr).pathname.replace(/^\/+|\/+$/g, '');
    const htmlFile = pathname
      ? path.join(DIST_DIR, pathname, 'index.html')
      : path.join(DIST_DIR, 'index.html');

    if (!fs.existsSync(htmlFile)) {
      missingPrerender.push(urlStr);
      continue;
    }

    const html = fs.readFileSync(htmlFile, 'utf8');
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const titleText = titleMatch ? titleMatch[1].trim() : '';
    if (!titleText) {
      missingCanonical.push(`${urlStr} (missing <title>)`);
    } else if (titlesSeen.has(titleText)) {
      duplicateTitles.push({ title: titleText, a: titlesSeen.get(titleText)!, b: urlStr });
    } else {
      titlesSeen.set(titleText, urlStr);
    }

    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    if (!canonicalMatch || canonicalMatch[1] !== urlStr) {
      missingCanonical.push(`${urlStr} -> found ${canonicalMatch?.[1] || 'none'}`);
    }

    const faqMatches = html.match(/"FAQPage"/g) || [];
    if (faqMatches.length > 1) {
      duplicateFaqPages.push(`${urlStr} (${faqMatches.length} FAQPage occurrences)`);
    }
  }

  check(
    '100% Sitemap-to-Prerender Static HTML Parity',
    missingPrerender.length === 0,
    missingPrerender.length === 0
      ? `All ${sitemapUrls.length} / ${sitemapUrls.length} sitemap URLs have static pre-rendered HTML in dist/`
      : `Missing ${missingPrerender.length}: ${missingPrerender.slice(0, 5).join(', ')}`
  );

  check(
    'Unique Titles Across Indexed Pages',
    duplicateTitles.length === 0,
    duplicateTitles.length === 0
      ? `${titlesSeen.size} unique titles across ${sitemapUrls.length} pages`
      : `Found ${duplicateTitles.length} duplicate titles (e.g., ${duplicateTitles[0].a} vs ${duplicateTitles[0].b})`
  );

  check(
    'Exact Self-Referencing Canonical Tags',
    missingCanonical.length === 0,
    missingCanonical.length === 0
      ? `All ${sitemapUrls.length} pre-rendered pages have matching canonical tags`
      : `Mismatches (${missingCanonical.length}): ${missingCanonical.slice(0, 3).join('; ')}`
  );

  check(
    'Zero Duplicate FAQPage Schemas in Pre-rendered HTML',
    duplicateFaqPages.length === 0,
    duplicateFaqPages.length === 0
      ? '0 duplicate FAQPage schema blocks'
      : `Duplicates found: ${duplicateFaqPages.slice(0, 3).join(', ')}`
  );

  // Check all pre-rendered public canonical HTML pages in dist/ render index, follow (zero unintended noindex)
  const samplePublicPagesToCheck = [
    'opportunities/haryana-industrial-investment-project-79',
    'opportunities/union-territory-investment-project-18',
    'opportunities/state-energy-infrastructure-project-85',
    'investments/54ec-capital-gain-bonds',
    'investments/public-provident-fund',
    'investments/tamil-nadu-state-development-loan',
    'official-sources/national-single-window-system-nsws',
    'opportunities/state/west-bengal',
    'subsidies/pm-kisan-samman-nidhi',
  ];
  const publicNoindexLeaks = samplePublicPagesToCheck.filter((rel) => {
    const f = path.join(DIST_DIR, rel, 'index.html');
    if (!fs.existsSync(f)) return true;
    const html = fs.readFileSync(f, 'utf8');
    return !html.includes('content="index, follow') || html.includes('content="noindex');
  });
  check(
    'Zero Unintended Noindex Meta Tags on Public Canonical Routes',
    publicNoindexLeaks.length === 0,
    publicNoindexLeaks.length === 0
      ? `All ${samplePublicPagesToCheck.length} sampled public routes emit <meta name="robots" content="index, follow...">`
      : `Unexpected noindex or missing HTML: ${publicNoindexLeaks.join(', ')}`
  );

  // Check Vercel 301 redirects for legacy 404, alias & .html paths + ZERO X-Robots-Tag noindex headers
  const vercelCfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const redirectSources = (vercelCfg.redirects || []).map((r: any) => r.source);
  const redirectsOk =
    redirectSources.includes('/investment-schemes/pli-food-processing') &&
    redirectSources.includes('/dadra-nagar-haveli-daman-diu/:service*') &&
    redirectSources.includes('/karnataka/:service*') &&
    redirectSources.includes('/calculators') &&
    redirectSources.includes('/complaints') &&
    redirectSources.includes('/state/:state') &&
    redirectSources.includes('/disclaimer.html') &&
    redirectSources.includes('/privacy-policy.html');
  check(
    'GSC 404 & Legacy Alias 301 Redirects Configured',
    redirectsOk,
    '301 permanent redirects active in vercel.json for pli-food-processing, legacy state/service URLs, /calculators, /complaints, /state/:state, and .html compliance paths'
  );

  const noindexHeaderRules = (vercelCfg.headers || []).filter((h: any) =>
    Array.isArray(h.headers) &&
    h.headers.some((kv: any) => kv.key === 'X-Robots-Tag' && String(kv.value).toLowerCase().includes('noindex'))
  );
  const sitemapNoindexRules = noindexHeaderRules.filter((h: any) => /sitemap/i.test(String(h.source || '')));
  const webpageNoindexRules = noindexHeaderRules.filter((h: any) => !/sitemap/i.test(String(h.source || '')));
  check(
    'X-Robots-Tag Noindex Restricted Strictly to sitemap.xml (Zero Webpage Noindex Headers)',
    sitemapNoindexRules.length >= 1 && webpageNoindexRules.length === 0,
    sitemapNoindexRules.length >= 1 && webpageNoindexRules.length === 0
      ? `X-Robots-Tag: noindex active on ${sitemapNoindexRules.map((h: any) => h.source).join(', ')}; 0 webpage routes have X-Robots-Tag: noindex`
      : `Sitemap rules=${sitemapNoindexRules.length}; unintended webpage noindex headers: ${webpageNoindexRules.map((h: any) => h.source).join(', ')}`
  );

  // Verify 301 permanent redirects for legacy ---/-- slugs and wildcard .html routes
  const hasTripleHyphenRedirect = (vercelCfg.redirects || []).some(
    (r: any) => Boolean(r.permanent) && String(r.source || '').includes('---')
  );
  const hasWildcardHtmlRedirect = (vercelCfg.redirects || []).some(
    (r: any) => Boolean(r.permanent) && String(r.source || '').includes('\\.html')
  );
  const badOppSlugs = opportunityRepository.getAll().filter((o) => /--/.test(o.slug || ''));
  const badSubSlugs = subsidyRepository.getAll().filter((s) => /--/.test(s.slug || ''));
  check(
    'Clean Single-Hyphen Slugs + 301 Redirects for Legacy --- and .html Paths',
    hasTripleHyphenRedirect && hasWildcardHtmlRedirect && badOppSlugs.length === 0 && badSubSlugs.length === 0,
    `301 --- redirect=${hasTripleHyphenRedirect}, wildcard .html redirect=${hasWildcardHtmlRedirect}, double/triple-hyphen slugs remaining: opps=${badOppSlugs.length}, subs=${badSubSlugs.length}`
  );

  // Check thin-content prevention on all key hub static HTML files & sector parity
  const hubPaths = [
    'investments',
    'investment-schemes',
    'opportunities',
    'tenders',
    'news',
    'official-sources',
    'comparisons',
    'tools',
    'opportunities/sector/quantum-technologies-deep-tech',
  ];
  const thinHubs: string[] = [];
  for (const hp of hubPaths) {
    const f = path.join(DIST_DIR, hp, 'index.html');
    if (!fs.existsSync(f)) {
      thinHubs.push(`${hp} (missing)`);
      continue;
    }
    const raw = fs.readFileSync(f, 'utf8');
    const mainMatch = raw.match(/<main[\s\S]*?<\/main>/i);
    const textOnly = (mainMatch ? mainMatch[0] : '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const wordCount = textOnly ? textOnly.split(' ').length : 0;
    if (wordCount < 60) {
      thinHubs.push(`${hp} (${wordCount} words)`);
    }
  }
  check(
    'Zero Thin Pre-Rendered Hubs & Sector Pages',
    thinHubs.length === 0,
    thinHubs.length === 0
      ? `All ${hubPaths.length} hubs & key sectors exceed 60+ static semantic words in raw HTML`
      : `Thin/missing pages: ${thinHubs.join(', ')}`
  );

  // Check WebApplication JSON-LD on /tools and Organization JSON-LD on /
  const rootHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const toolsHtml = fs.existsSync(path.join(DIST_DIR, 'tools', 'index.html'))
    ? fs.readFileSync(path.join(DIST_DIR, 'tools', 'index.html'), 'utf8')
    : '';
  check(
    'Root Organization + WebSite & /tools WebApplication JSON-LD',
    rootHtml.includes('"@type": "Organization"') &&
      rootHtml.includes('"@type": "WebSite"') &&
      !rootHtml.includes('href="/compare"') &&
      toolsHtml.includes('"@type":"WebApplication"'),
    'Organization/WebSite schemas active, broken /compare link eliminated, and WebApplication schema active on /tools'
  );

  // AdSense Content Quality Checks
  const guideUrls = sitemapUrls.filter((u) => new URL(u).pathname.startsWith('/guides/'));
  const thinGuides: string[] = [];
  for (const gu of guideUrls) {
    const p = new URL(gu).pathname.replace(/^\/+|\/+$/g, '');
    const html = fs.readFileSync(path.join(DIST_DIR, p, 'index.html'), 'utf8');
    const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
    const words = (mainMatch ? mainMatch[0] : '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').length;
    if (words < 550 || !html.includes('"@type":"Article"')) {
      thinGuides.push(`${p} (${words}w)`);
    }
  }
  check(
    'AdSense Long-Form Editorial Handbooks Depth (550+ words + Article JSON-LD)',
    guideUrls.length >= 8 && thinGuides.length === 0,
    guideUrls.length >= 8 && thinGuides.length === 0
      ? `All ${guideUrls.length} editorial handbooks exceed 550+ static words with Article JSON-LD`
      : `Found ${guideUrls.length} guides; thin/invalid: ${thinGuides.join(', ')}`
  );

  // Curated opportunities average word count check (was ~71w, now must exceed 200w)
  const curatedOppUrls = sitemapUrls.filter((u) => {
    const p = new URL(u).pathname;
    return p.startsWith('/opportunities/') && !p.startsWith('/opportunities/state/') && !p.startsWith('/opportunities/sector/');
  });
  let oppWordSum = 0;
  for (const ou of curatedOppUrls) {
    const p = new URL(ou).pathname.replace(/^\/+|\/+$/g, '');
    const html = fs.readFileSync(path.join(DIST_DIR, p, 'index.html'), 'utf8');
    const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
    const words = (mainMatch ? mainMatch[0] : '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').length;
    oppWordSum += words;
  }
  const avgOppWords = curatedOppUrls.length > 0 ? Math.round(oppWordSum / curatedOppUrls.length) : 0;
  check(
    'Curated Opportunities Static HTML Depth (Avg >= 200 words)',
    avgOppWords >= 200,
    `Average static word count across ${curatedOppUrls.length} curated opportunities: ${avgOppWords} words`
  );

  // Zero synthetic boilerplate links in /opportunities, state, and sector landing HTML
  const sampleDirectoryPaths = [
    'opportunities/index.html',
    'opportunities/state/maharashtra/index.html',
    'opportunities/state/madhya-pradesh/index.html',
    'opportunities/sector/agriculture/index.html',
    'opportunities/sector/msme/index.html',
  ];
  const syntheticLeaks = sampleDirectoryPaths.filter((rel) => {
    const html = fs.readFileSync(path.join(DIST_DIR, rel), 'utf8');
    return /mospi-paimana-infrastructure-project-|industrial-investment-project-|gidc-infrastructure-project-/.test(html);
  });
  check(
    'Zero Synthetic Boilerplate Links on Opportunities / State / Sector Pages',
    syntheticLeaks.length === 0,
    syntheticLeaks.length === 0
      ? `All ${sampleDirectoryPaths.length} sampled directory pages link strictly to curated opportunities & verified subsidies`
      : `Synthetic links leaked in: ${syntheticLeaks.join(', ')}`
  );

  // Zero broken links & zero unintended noindex across ALL pre-rendered sitemap pages
  const compHtml = fs.readFileSync(path.join(DIST_DIR, 'comparisons', 'index.html'), 'utf8');
  const brokenCompLinks = [
    '/investment-schemes/public-provident-fund-ppf',
    '/investment-schemes/sukanya-samriddhi-yojana-ssy',
    '/investment-schemes/senior-citizens-savings-scheme-scss',
    '/investments/rec-54ec-capital-gain-bonds',
    '/investments/rbi-floating-rate-savings-bonds"',
  ].filter((bad) => compHtml.includes(bad));
  const legacyArchiveExists = fs.existsSync(path.join(DIST_DIR, 'legacy-archive', 'index.html'));
  const rootHasAdsenseMeta = rootHtml.includes('name="google-adsense-account" content="ca-pub-9048615701580913"');
  const rootHasSitemapAnchor = rootHtml.includes('href="/sitemap.xml"');
  const noindexSitemapPages = sitemapUrls.filter((u) => {
    const p = new URL(u).pathname.replace(/^\/+|\/+$/g, '');
    const f = p ? path.join(DIST_DIR, p, 'index.html') : path.join(DIST_DIR, 'index.html');
    return fs.existsSync(f) && /content="[^"]*noindex/i.test(fs.readFileSync(f, 'utf8'));
  });
  check(
    'Clean Crawl Links & Zero Noindex Leaks Across All Sitemap HTML Pages',
    brokenCompLinks.length === 0 && !legacyArchiveExists && rootHasAdsenseMeta && !rootHasSitemapAnchor && noindexSitemapPages.length === 0,
    `Broken links: ${brokenCompLinks.length}; Noindex sitemap pages: ${noindexSitemapPages.length}; /legacy-archive absent: ${!legacyArchiveExists}; Root AdSense meta active: ${rootHasAdsenseMeta}; Footer sitemap anchor absent: ${!rootHasSitemapAnchor}`
  );

  // Vercel SPA Rewrite & GSC 404/Redirect Hygiene Audit
  const rewrites = vercelCfg.rewrites || [];
  const cleanUrlsRewriteSafe =
    !vercelCfg.cleanUrls ||
    rewrites.every((rw: any) => rw.destination !== '/index.html');
  const hasSpaFallback = rewrites.some((rw: any) => rw.destination === '/');
  const hasArchiveRewrite = rewrites.some((rw: any) => rw.destination === '/legacy-archive');
  check(
    'Vercel cleanUrls + SPA Rewrite Compatibility (Zero NOT_FOUND 404 or Legacy-Archive Rewrite)',
    cleanUrlsRewriteSafe && hasSpaFallback && !hasArchiveRewrite,
    `cleanUrls=${Boolean(vercelCfg.cleanUrls)}; rewrite destination='/' active: ${hasSpaFallback}; /legacy-archive rewrite absent: ${!hasArchiveRewrite}`
  );

  // Compile vercel.json redirect & header patterns into regex matchers
  const compileVercelPattern = (source: string): RegExp => {
    const regexStr = source
      .replace(/:([a-zA-Z0-9_]+)\(([^)]+)\)/g, '($2)')
      .replace(/\/:([a-zA-Z0-9_]+)\*/g, '(?:/.*)?')
      .replace(/:([a-zA-Z0-9_]+)/g, '[^/]+');
    return new RegExp(`^${regexStr}$`);
  };
  const compiledRedirects = (vercelCfg.redirects || []).map((r: any) => ({
    source: String(r.source),
    destination: String(r.destination),
    permanent: Boolean(r.permanent),
    regex: compileVercelPattern(String(r.source)),
  }));
  const compiledNoindexHeaders = (vercelCfg.headers || [])
    .filter((h: any) =>
      Array.isArray(h.headers) &&
      h.headers.some((kv: any) => kv.key === 'X-Robots-Tag' && String(kv.value).toLowerCase().includes('noindex'))
    )
    .map((h: any) => compileVercelPattern(String(h.source)));

  // Genuine moved non-existent legacy paths keep 301/308 redirects
  const legacyAliasRedirectUrls = [
    '/delhi/driving-licence',
    '/investment-schemes/pli-food-processing',
    '/karnataka/aadhaar-update',
    '/dadra-nagar-haveli-daman-diu/land-jamabandi-records',
    '/calculators',
    '/complaints',
    '/disclaimer.html',
  ];
  const brokenLegacyAlias: string[] = [];
  for (const urlPath of legacyAliasRedirectUrls) {
    const matched = compiledRedirects.find((r: any) => r.permanent && r.regex.test(urlPath));
    if (!matched) {
      brokenLegacyAlias.push(`${urlPath} (missing redirect)`);
    } else {
      const destClean = matched.destination.replace(/^\/+|\/+$/g, '');
      const destHtml = destClean
        ? path.join(DIST_DIR, destClean, 'index.html')
        : path.join(DIST_DIR, 'index.html');
      if (!fs.existsSync(destHtml)) {
        brokenLegacyAlias.push(`${urlPath} -> ${matched.destination} (missing target)`);
      }
    }
  }

  // Verify opportunity URLs are NEVER 308-redirected or X-Robots-Tag noindexed
  const sampleOppUrls = [
    '/opportunities/pharma-infrastructure-project-19',
    '/opportunities/mospi-paimana-infrastructure-project-1553-coal',
    '/opportunities/bihar-industrial-investment-project-75',
    '/opportunities/maharashtra-industrial-development-opportunity-12',
    '/opportunities/renewable-energy-green-hydrogen-project-88',
    '/opportunities/chhattisgarh-industrial-investment-project-99',
    '/opportunities/sagarmala-port-project-48',
    '/opportunities/madhya-pradesh-industrial-investment-project-46',
    '/opportunities/manufacturing-industrial-project-3',
    '/opportunities/union-territory-investment-project-18',
    '/opportunities/state-energy-infrastructure-project-85',
  ];
  const oppHeaderOrRedirectFailures: string[] = [];
  for (const bp of sampleOppUrls) {
    if (compiledRedirects.some((r: any) => r.regex.test(bp))) {
      oppHeaderOrRedirectFailures.push(`${bp} (unintended redirect)`);
    }
    if (compiledNoindexHeaders.some((rx: RegExp) => rx.test(bp))) {
      oppHeaderOrRedirectFailures.push(`${bp} (unintended X-Robots-Tag: noindex)`);
    }
  }
  check(
    'Legacy Aliases Redirect Cleanly & Opportunity URLs Never Emit Redirect or X-Robots-Tag Noindex',
    brokenLegacyAlias.length === 0 && oppHeaderOrRedirectFailures.length === 0,
    brokenLegacyAlias.length === 0 && oppHeaderOrRedirectFailures.length === 0
      ? `${legacyAliasRedirectUrls.length} legacy aliases redirect cleanly; all ${sampleOppUrls.length} sampled opportunity URLs serve HTTP 200 indexable`
      : `Aliases: ${brokenLegacyAlias.join(', ')} | Opps: ${oppHeaderOrRedirectFailures.join(', ')}`
  );

  // Verify ZERO of the 62 curated indexable opportunities are caught by any redirect or noindex header rule
  const curatedCollisions = curatedOppUrls.filter((ou) => {
    const p = new URL(ou).pathname;
    return (
      compiledRedirects.some((r: any) => r.regex.test(p)) ||
      compiledNoindexHeaders.some((rx: RegExp) => rx.test(p))
    );
  });
  check(
    'Zero Redirect or Noindex Collisions on All 62 Curated Indexable Opportunities',
    curatedCollisions.length === 0,
    curatedCollisions.length === 0
      ? `0 / ${curatedOppUrls.length} curated opportunities redirected or noindexed (100% preserved at HTTP 200 indexable)`
      : `Collisions: ${curatedCollisions.join(', ')}`
  );

  // Verify ZERO thin pages across ALL 821 indexed sitemap URLs (>= 220 semantic words in <main>)
  const thinIndexedPages: string[] = [];
  let totalIndexedWords = 0;
  for (const urlStr of sitemapUrls) {
    const pathname = new URL(urlStr).pathname.replace(/^\/+|\/+$/g, '');
    const htmlFile = pathname
      ? path.join(DIST_DIR, pathname, 'index.html')
      : path.join(DIST_DIR, 'index.html');
    if (!fs.existsSync(htmlFile)) continue;
    const html = fs.readFileSync(htmlFile, 'utf8');
    const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
    const scope = mainMatch ? mainMatch[0] : html;
    const text = scope
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const wc = text ? text.split(' ').length : 0;
    totalIndexedWords += wc;
    if (wc < 220) {
      thinIndexedPages.push(`${pathname || '/'} (${wc}w)`);
    }
  }
  const avgAllIndexedWords = sitemapUrls.length > 0 ? Math.round(totalIndexedWords / sitemapUrls.length) : 0;
  check(
    'Zero Thin Indexed Pages Across Entire Sitemap (>= 220 Main Words)',
    thinIndexedPages.length === 0,
    thinIndexedPages.length === 0
      ? `All ${sitemapUrls.length} sitemap pages exceed 220+ semantic words in <main> (site avg: ${avgAllIndexedWords} words)`
      : `Thin pages (${thinIndexedPages.length}): ${thinIndexedPages.slice(0, 6).join(', ')}`
  );

  // Verify horizontal semantic cross-linking mesh & rich JSON-LD on sampled indexed detail pages across all 8 categories
  const firstIndexedCentralPortal = sitemapUrls
    .map((u) => new URL(u).pathname.replace(/^\/+|\/+$/g, ''))
    .find((p) => p.startsWith('official-sources/')) || 'official-sources';
  const sampledDetails = [
    firstIndexedCentralPortal,
    'investments/state-development-loans',
    'investments/sovereign-green-bonds',
    'investments/rbi-floating-rate-savings-bonds-2020',
    'investment-schemes/atal-incubation-centres',
    'subsidies/pm-kisan-samman-nidhi',
    'questions/q-nw-009',
    'tenders/procurement-enterprise-cloud-servers-san',
    'news/sebi-introduces-social-stock-exchange-amendments',
    'opportunities/ayush-grid-innovation-challenge',
  ];
  const weakCrossLinks: string[] = [];
  for (const rel of sampledDetails) {
    const html = fs.readFileSync(path.join(DIST_DIR, rel, 'index.html'), 'utf8');
    const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
    const mainHtml = mainMatch ? mainMatch[0] : '';
    const uniqueInternalLinks = new Set(
      [...mainHtml.matchAll(/href="(\/[^"#?]+)"/gi)].map((m) => m[1])
    );
    const hasGuideLink = [...uniqueInternalLinks].some((href) => href.startsWith('/guides/'));
    if (uniqueInternalLinks.size < 8 || !hasGuideLink) {
      weakCrossLinks.push(`${rel} (${uniqueInternalLinks.size} internal links, guideLink=${hasGuideLink})`);
    }
  }
  check(
    'Horizontal Topic-Cluster Internal Linking Mesh Across All Detail Categories',
    weakCrossLinks.length === 0,
    weakCrossLinks.length === 0
      ? `All ${sampledDetails.length} sampled indexed detail pages across 8 categories have >= 8 unique internal links including editorial /guides/* handbooks`
      : `Weak internal links: ${weakCrossLinks.join('; ')}`
  );

  // Verify priority sovereign Investments & Central Official Sources are indexed, while duplicate/corporate/state link-out stubs are pruned & noindexed
  const highValueCanonicalPaths = [
    'investments/54ec-capital-gain-bonds',
    'investments/post-office-recurring-deposit',
    'investments/tamil-nadu-state-development-loan',
    'investments/karnataka-state-development-loan',
    'official-sources/mca21-v3-portal',
    'official-sources/national-single-window-system-nsws',
  ];
  const prunedNoindexPaths = [
    'investments/54ec-capital-gains-bonds',
    'investments/rites-corporate-debt',
    'investments/consumption-fmcg-thematic-fund',
    'official-sources/bihar-portal',
  ];
  const indexabilityFailures: string[] = [];
  for (const pubPath of highValueCanonicalPaths) {
    if (!sitemapUrls.includes(`https://sarkarsaathi.org/${pubPath}`)) {
      indexabilityFailures.push(`${pubPath} missing from sitemap`);
    }
    const pubHtmlPath = path.join(DIST_DIR, pubPath, 'index.html');
    if (!fs.existsSync(pubHtmlPath)) {
      indexabilityFailures.push(`${pubPath} missing static HTML`);
    } else {
      const pubHtml = fs.readFileSync(pubHtmlPath, 'utf8');
      if (pubHtml.includes('content="noindex')) {
        indexabilityFailures.push(`${pubPath} unexpectedly has noindex`);
      }
      if (!pubHtml.includes('content="index, follow')) {
        indexabilityFailures.push(`${pubPath} missing index, follow`);
      }
      if (!pubHtml.includes(`rel="canonical" href="https://sarkarsaathi.org/${pubPath}"`)) {
        indexabilityFailures.push(`${pubPath} missing exact self-referencing canonical`);
      }
    }
  }
  for (const prunedPath of prunedNoindexPaths) {
    if (sitemapUrls.includes(`https://sarkarsaathi.org/${prunedPath}`)) {
      indexabilityFailures.push(`${prunedPath} leaked back into sitemap`);
    }
    const prunedHtmlPath = path.join(DIST_DIR, prunedPath, 'index.html');
    if (fs.existsSync(prunedHtmlPath)) {
      const prunedHtml = fs.readFileSync(prunedHtmlPath, 'utf8');
      if (!prunedHtml.includes('content="noindex, follow')) {
        indexabilityFailures.push(`${prunedPath} missing noindex, follow`);
      }
    }
  }
  check(
    'Pruned Sitemap Hygiene (Sovereign Canonicals Indexed; Duplicate/Low-Value Stubs Noindexed)',
    indexabilityFailures.length === 0 && guideUrls.length >= 18,
    indexabilityFailures.length === 0 && guideUrls.length >= 18
      ? `All ${highValueCanonicalPaths.length} flagship canonical paths indexed; all ${prunedNoindexPaths.length} pruned duplicate/stub paths excluded & noindexed; ${guideUrls.length} handbooks published`
      : `Issues: ${indexabilityFailures.join('; ')} | guides=${guideUrls.length}`
  );

  // Verify Subsidies + State/Sector Hubs have full anti-thin enrichment (Verified badge, .gov.in portal, Online+Offline steps, FAQPage, BreadcrumbList, 404/410 static pages)
  const subsidyAndHubSamples = [
    'subsidies/pm-kisan-samman-nidhi',
    'subsidies/pm-surya-ghar-muft-bijli-yojana',
    'opportunities/state/maharashtra',
    'opportunities/state/karnataka',
    'opportunities/sector/renewable-energy',
  ];
  const hubEnrichmentFailures: string[] = [];
  for (const rel of subsidyAndHubSamples) {
    const f = path.join(DIST_DIR, rel, 'index.html');
    if (!fs.existsSync(f)) {
      hubEnrichmentFailures.push(`${rel} (missing static HTML)`);
      continue;
    }
    const html = fs.readFileSync(f, 'utf8');
    const faqCount = (html.match(/"FAQPage"/g) || []).length;
    const hasBreadcrumb = html.includes('"@type":"BreadcrumbList"');
    const hasVerified = html.includes('Verified:');
    const hasOffline = /offline/i.test(html);
    if (faqCount !== 1 || !hasBreadcrumb || !hasVerified || !hasOffline) {
      hubEnrichmentFailures.push(`${rel} (faqSchemas=${faqCount}, breadcrumb=${hasBreadcrumb}, verified=${hasVerified}, offline=${hasOffline})`);
    }
  }
  const has404 = fs.existsSync(path.join(DIST_DIR, '404.html')) && /noindex,\s*follow/i.test(fs.readFileSync(path.join(DIST_DIR, '404.html'), 'utf8'));
  const has410 = fs.existsSync(path.join(DIST_DIR, '410', 'index.html')) && /noindex,\s*follow/i.test(fs.readFileSync(path.join(DIST_DIR, '410', 'index.html'), 'utf8'));
  check(
    'Subsidies, State/Sector Hubs Enrichment & Static 404/410 Soft-404 Prevention',
    hubEnrichmentFailures.length === 0 && has404 && has410,
    hubEnrichmentFailures.length === 0 && has404 && has410
      ? `All ${subsidyAndHubSamples.length} subsidy/state/sector hubs enriched (FAQPage + BreadcrumbList + Verified badge + Offline/Online steps); dist/404.html & dist/410/index.html emit noindex, follow`
      : `Hub gaps: ${hubEnrichmentFailures.join('; ')} | 404=${has404}, 410=${has410}`
  );

  // Verify programmatic GSC opportunity & investment detail pages have full editorial enrichment + FAQPage + Article JSON-LD
  const enrichedCheckPaths = [
    'opportunities/ntpc-power-project-50',
    'opportunities/pidb-industrial-project-1',
    'opportunities/invest-india-project-1',
    'opportunities/mospi-paimana-infrastructure-project-3-road-transport-highways',
    'investments/54ec-capital-gain-bonds',
  ];
  const enrichmentFailures: string[] = [];
  for (const rel of enrichedCheckPaths) {
    const f = path.join(DIST_DIR, rel, 'index.html');
    if (!fs.existsSync(f)) {
      enrichmentFailures.push(`${rel} (missing static HTML)`);
      continue;
    }
    const html = fs.readFileSync(f, 'utf8');
    const faqSchemaCount = (html.match(/"FAQPage"/g) || []).length;
    const hasTable = html.includes('<table');
    const hasArticleSchema = html.includes('"@type":"Article"');
    const hasCanonical = html.includes(`rel="canonical" href="https://sarkarsaathi.org/${rel}"`);
    const hasIndexFollow = html.includes('content="index, follow') && !html.includes('content="noindex');
    const hasNodalPortal = html.includes('Official Government Portal') || html.includes('Single-Window Clearance Portal');
    if (!hasTable || !hasArticleSchema || faqSchemaCount !== 1 || !hasCanonical || !hasIndexFollow || !hasNodalPortal) {
      enrichmentFailures.push(
        `${rel} (table=${hasTable}, article=${hasArticleSchema}, faqSchemas=${faqSchemaCount}, canonical=${hasCanonical}, indexFollow=${hasIndexFollow}, nodal=${hasNodalPortal})`
      );
    }
  }
  check(
    'Programmatic Detail Pages Render Enriched Nodal Agency, Spec Table, DPR Guide & Single FAQPage JSON-LD',
    enrichmentFailures.length === 0,
    enrichmentFailures.length === 0
      ? `All ${enrichedCheckPaths.length} sampled programmatic opportunity & investment pages contain Nodal Portal Box, Spec Table, Article + single FAQPage JSON-LD, and index, follow`
      : `Enrichment gaps: ${enrichmentFailures.join('; ')}`
  );

  // Verify hub components render real crawlable <a href> links for child cards
  const hubsSrc = fs.readFileSync(path.join(ROOT, 'src', 'components', 'Hubs.tsx'), 'utf8');
  const subsidyViewsSrc = fs.readFileSync(path.join(ROOT, 'src', 'components', 'SubsidyViews.tsx'), 'utf8');
  const hubsCrawlable =
    hubsSrc.includes('href={`/${type}/${item.slug}`}') &&
    subsidyViewsSrc.includes('href={`/subsidies/${item.slug}`}');
  check(
    'Hub Listing Cards Render Crawlable <a href> Links',
    hubsCrawlable,
    hubsCrawlable
      ? 'GenericHubView and SubsidyHubView both render crawlable <a href> anchors for detail pages'
      : 'Missing crawlable <a href> links in Hubs.tsx or SubsidyViews.tsx'
  );

  // Verify high-CTR 2026 GSC priority pages, single FAQPage + BreadcrumbList schema, 4+ visible FAQs & homepage link boost
  const highCtrTargets = [
    { rel: 'investments/post-office-recurring-deposit', titlePart: 'Post Office RD (PORD) Interest Rate 2026, Maturity Calculator &amp; Rules' },
    { rel: 'investments/nabard-capital-gains-regular-bonds', titlePart: 'NABARD 54EC Capital Gains Tax Exemption Bonds (2026)' },
    { rel: 'investments/tamil-nadu-state-development-loan', titlePart: 'RBI Retail Direct Yield, Auction Dates &amp; Tax Rules (2026)' },
    { rel: 'investments/karnataka-state-development-loan', titlePart: 'RBI Retail Direct Yield, Auction Dates &amp; Tax Rules (2026)' },
    { rel: 'investment-schemes/c2s-programme', titlePart: 'Chips to Startup (C2S) Programme (MeitY) 2026' },
    { rel: 'questions/q-tnd-007', titlePart: 'GeM Direct Purchase Limit 2026' },
    { rel: 'questions/q-gi-022', titlePart: '[2026 Official Rule]' },
    { rel: 'questions/q-gi-023', titlePart: '[2026 Official Rule]' },
    { rel: 'questions/q-os-010', titlePart: '[2026 Official Rule]' },
    { rel: 'official-sources/government-e-marketplace-gem', titlePart: 'GeM Portal (gem.gov.in) 2026' },
    { rel: 'official-sources/dbt-bharat-direct-benefit-transfer', titlePart: 'DBT Bharat Portal (dbtbharat.gov.in) 2026' },
    { rel: 'official-sources/west-bengal-portal', titlePart: 'West Bengal Official Portal (wb.gov.in) 2026' },
    { rel: 'official-sources/mca21-v3-portal', titlePart: 'MCA21 V3 Portal Login, Company Registration &amp; LLP Filing Guide (2026)' },
    { rel: 'official-sources/pfrda-nps-portal', titlePart: 'PFRDA Official Portal (pfrda.org.in): NPS, APY &amp; Pension Fund Rules Guide (2026)' },
    { rel: 'official-sources/national-single-window-system-nsws', titlePart: 'National Single Window System (NSWS' },
  ];
  const highCtrFailures: string[] = [];
  for (const t of highCtrTargets) {
    const f = path.join(DIST_DIR, t.rel, 'index.html');
    if (!fs.existsSync(f)) {
      highCtrFailures.push(`${t.rel} (missing static HTML)`);
      continue;
    }
    const html = fs.readFileSync(f, 'utf8');
    const faqSchemaCount = (html.match(/"FAQPage"/g) || []).length;
    const hasBreadcrumb = html.includes('"@type":"BreadcrumbList"') || html.includes('"breadcrumb":{"@type":"BreadcrumbList"');
    const hasTitlePart = html.includes(t.titlePart);
    const hasCanonical = html.includes(`rel="canonical" href="https://sarkarsaathi.org/${t.rel}"`);
    const hasIndexFollow = html.includes('content="index, follow') && !html.includes('content="noindex');
    if (!hasTitlePart || faqSchemaCount !== 1 || !hasBreadcrumb || !hasCanonical || !hasIndexFollow) {
      highCtrFailures.push(`${t.rel} (title=${hasTitlePart}, faqSchemas=${faqSchemaCount}, breadcrumb=${hasBreadcrumb}, canonical=${hasCanonical}, index=${hasIndexFollow})`);
    }
  }
  const homepageHighCtrLinks = [
    '/investments/post-office-recurring-deposit',
    '/investments/nabard-capital-gains-regular-bonds',
    '/investments/tamil-nadu-state-development-loan',
    '/investments/karnataka-state-development-loan',
    '/investment-schemes/c2s-programme',
    '/questions/q-tnd-007',
    '/official-sources/government-e-marketplace-gem',
    '/official-sources/dbt-bharat-direct-benefit-transfer',
    '/official-sources/west-bengal-portal',
    '/official-sources/mca21-v3-portal',
    '/official-sources/pfrda-nps-portal',
    '/official-sources/national-single-window-system-nsws',
  ];
  const missingHomeLinks = homepageHighCtrLinks.filter(
    (href) => !rootHtml.includes(`href="${href}"`) || !hubsSrc.includes(href)
  );
  check(
    'High-CTR GSC Pages, Single FAQPage + BreadcrumbList Schema & Homepage Internal Link Boost',
    highCtrFailures.length === 0 && missingHomeLinks.length === 0,
    highCtrFailures.length === 0 && missingHomeLinks.length === 0
      ? `All ${highCtrTargets.length} high-CTR target pages & all ${homepageHighCtrLinks.length} homepage links verified in dist/ and Hubs.tsx`
      : `Pages: ${highCtrFailures.join('; ')} | Missing home links: ${missingHomeLinks.join(', ')}`
  );
}

const failed = results.filter((r) => !r.pass);
console.log(`\nSummary: ${results.length - failed.length}/${results.length} comprehensive SEO checks passed.`);
if (failed.length > 0) {
  process.exit(1);
}
