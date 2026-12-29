import fs from 'fs';
import path from 'path';
import {
  investmentRepository,
  investmentSchemeRepository,
  opportunityRepository,
  tenderRepository,
  newsRepository,
} from '../src/infrastructure/repositories/InvestmentRepository';
import { subsidyRepository } from '../src/infrastructure/repositories/SubsidyRepository';
import { questionRepository } from '../src/infrastructure/repositories/QuestionRepository';
import { editorialGuides } from '../src/data/editorialGuidesData';
import {
  centralOfficialSources,
  getAllOfficialSources,
  getOfficialSourceSlug,
  stateOfficialSources,
} from '../src/utils/officialSources';
import { SECTOR_ROUTES } from '../src/utils/sitemapGenerator';
import { isIndexableOpportunity, isIndexableInvestment, isIndexableOfficialSource, PRIORITY_GSC_OPP_SLUGS } from '../src/utils/seoQualityGate';
import {
  getGovernmentServiceSchema,
  getInvestmentBreadcrumbSchema,
  getHubOgImage,
  PRODUCTION_DOMAIN,
} from '../src/utils/seo';
import {
  getOpportunityEnrichment,
  getInvestmentEnrichment,
  getSchemeEnrichment,
  getSubsidyEnrichment,
  getStateHubEnrichment,
  getSectorHubEnrichment,
  getTenderEnrichment,
  NodalAgencyProfile,
  SpecificationRow,
  DprStep,
  EnrichedFaq,
} from '../src/utils/detailEnrichment';
import {
  getInvestmentHighCtrOverride,
  getQuestionHighCtrOverride,
  getNewsHighCtrOverride,
  getSubsidyHighCtrOverride,
  getOfficialPortalFaqs,
  getQuestionVisibleFaqs,
  ComparisonTableData,
} from '../src/utils/highCtrOverrides';

const DIST_DIR = path.resolve(process.cwd(), 'dist');

function renderComparisonTableHtml(table?: ComparisonTableData): string {
  if (!table || !table.rows || table.rows.length === 0) return '';
  return `
    <section class="mt-5">
      <h2 class="text-lg font-bold text-gray-900 mb-2">${escapeHtml(table.heading)}</h2>
      <div class="overflow-x-auto border border-gray-200 rounded-xl">
        <table class="w-full text-left text-sm border-collapse tabular-nums">
          <thead class="bg-gray-50 text-xs uppercase text-gray-600">
            <tr>
              ${table.headers.map((h) => `<th class="p-3 border-b border-gray-200 font-bold">${escapeHtml(h)}</th>`).join('')}
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            ${table.rows.map((row) => `
              <tr>
                ${row.map((cell, cIdx) => `<td class="p-3 align-top ${cIdx === 0 ? 'font-semibold text-gray-900' : cIdx === 1 ? 'font-bold text-emerald-900' : 'text-gray-700'}">${escapeHtml(cell)}</td>`).join('')}
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>`;
}

function renderListSection(title: string, items: unknown, ordered: boolean = false): string {
  if (!items) return '';
  const arr = Array.isArray(items)
    ? items.map((x) => String(x || '').trim()).filter(Boolean)
    : typeof items === 'string' && items.trim()
      ? [items.trim()]
      : [];
  if (arr.length === 0) return '';
  if (arr.length === 1 && !ordered) {
    return `<section class="mt-4"><h2 class="text-lg font-bold text-gray-900 mb-1">${escapeHtml(title)}</h2><p class="text-sm text-gray-700 leading-relaxed">${escapeHtml(arr[0])}</p></section>`;
  }
  const tag = ordered ? 'ol' : 'ul';
  const listClass = ordered ? 'list-decimal' : 'list-disc';
  return `<section class="mt-4"><h2 class="text-lg font-bold text-gray-900 mb-1">${escapeHtml(title)}</h2><${tag} class="${listClass} pl-5 text-sm text-gray-700 space-y-1">${arr.map((entry) => `<li>${escapeHtml(entry)}</li>`).join('')}</${tag}></section>`;
}

function renderNodalAgencyBox(heading: string, nodal: NodalAgencyProfile): string {
  return `
    <section class="mt-5 p-5 bg-indigo-50 rounded-xl border border-indigo-200 space-y-3">
      <div class="text-xs font-bold uppercase tracking-wide text-indigo-800">${escapeHtml(heading)} · ${escapeHtml(nodal.shortCode)}</div>
      <h2 class="text-lg font-bold text-gray-900">${escapeHtml(nodal.agencyName)}</h2>
      <p class="text-xs text-gray-600 font-medium">${escapeHtml(nodal.ministryOrDept)}</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div class="bg-white p-3 rounded-lg border border-indigo-100">
          <div class="text-xs font-bold text-gray-500 uppercase">Official Government Portal</div>
          <a href="${escapeHtml(nodal.officialPortalUrl)}" class="text-blue-700 font-bold underline break-all" target="_blank" rel="noopener noreferrer">${escapeHtml(nodal.officialPortalUrl)}</a>
        </div>
        <div class="bg-white p-3 rounded-lg border border-indigo-100">
          <div class="text-xs font-bold text-gray-500 uppercase">Single-Window Clearance Portal</div>
          <a href="${escapeHtml(nodal.singleWindowUrl)}" class="text-blue-700 font-bold underline break-all" target="_blank" rel="noopener noreferrer">${escapeHtml(nodal.singleWindowName)}</a>
        </div>
      </div>
      <p class="text-sm text-gray-800 leading-relaxed"><strong>Clearance &amp; Approval Mechanism:</strong> ${escapeHtml(nodal.clearanceMechanism)}</p>
      <p class="text-xs text-gray-600">${escapeHtml(nodal.verificationNote)}</p>
    </section>`;
}

function renderSpecTableHtml(heading: string, rows: SpecificationRow[]): string {
  if (!rows || rows.length === 0) return '';
  return `
    <section class="mt-5">
      <h2 class="text-lg font-bold text-gray-900 mb-2">${escapeHtml(heading)}</h2>
      <div class="overflow-x-auto border border-gray-200 rounded-xl">
        <table class="w-full text-left text-sm border-collapse">
          <thead class="bg-gray-50 text-xs uppercase text-gray-600">
            <tr>
              <th class="p-3 border-b border-gray-200 font-bold">Parameter</th>
              <th class="p-3 border-b border-gray-200 font-bold">Specification &amp; Policy Benchmark</th>
              <th class="p-3 border-b border-gray-200 font-bold">Regulatory &amp; Compliance Notes</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            ${rows.map((r) => `
              <tr>
                <td class="p-3 font-semibold text-gray-900 align-top">${escapeHtml(r.parameter)}</td>
                <td class="p-3 font-medium text-emerald-900 align-top">${escapeHtml(r.value)}</td>
                <td class="p-3 text-gray-700 align-top">${escapeHtml(r.notes)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>`;
}

function renderDprStepsHtml(title: string, intro: string, steps: DprStep[], checklist: string[]): string {
  if (!steps || steps.length === 0) return '';
  return `
    <section class="mt-5 p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
      <h2 class="text-lg font-bold text-gray-900">${escapeHtml(title)}</h2>
      ${intro ? `<p class="text-sm text-gray-700 leading-relaxed">${escapeHtml(intro)}</p>` : ''}
      <ol class="list-decimal pl-5 space-y-2 text-sm text-gray-800">
        ${steps.map((s) => `<li><strong>${escapeHtml(s.title)}:</strong> ${escapeHtml(s.detail)}</li>`).join('')}
      </ol>
      ${checklist && checklist.length > 0 ? `
        <div class="pt-3 border-t border-slate-200">
          <h3 class="text-sm font-bold text-gray-900 mb-1">Mandatory Documentation &amp; Submission Checklist</h3>
          <ul class="list-disc pl-5 text-xs text-gray-700 space-y-1">
            ${checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
        </div>` : ''}
    </section>`;
}

function renderEnrichedFaqsHtml(heading: string, faqs: EnrichedFaq[]): string {
  if (!faqs || faqs.length === 0) return '';
  return `
    <section class="mt-6">
      <h2 class="text-lg font-bold text-gray-900 mb-2">${escapeHtml(heading)}</h2>
      <div class="space-y-3">
        ${faqs.map((f) => `<div class="p-4 bg-gray-50 rounded-lg border border-gray-200"><h3 class="font-bold text-sm text-gray-900 mb-1">${escapeHtml(f.question)}</h3><p class="text-sm text-gray-700 leading-relaxed">${escapeHtml(f.answer)}</p></div>`).join('')}
      </div>
    </section>`;
}

function buildFaqSchema(faqs: EnrichedFaq[]): Record<string, any> | null {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

function escapeHtml(str: string = ''): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface BreadcrumbStep {
  name: string;
  path: string;
}

interface PageMeta {
  routePath: string; // e.g., '/subsidies/pm-kisan-samman-nidhi'
  canonicalPath?: string; // defaults to routePath
  omitCanonical?: boolean;
  title: string;
  description: string;
  keywords?: string;
  ogType?: string;
  noIndex?: boolean;
  breadcrumbs?: BreadcrumbStep[];
  jsonLd?: Record<string, any> | Array<Record<string, any>>;
  bodyHtml: string;
}

function buildBreadcrumbSchema(steps: BreadcrumbStep[]): Record<string, any> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: steps.map((step, index) => {
      const cleanPath = step.path.replace(/^\/+|\/+$/g, '').toLowerCase();
      const itemUrl = cleanPath ? `${PRODUCTION_DOMAIN}/${cleanPath}` : `${PRODUCTION_DOMAIN}/`;
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: step.name,
        item: itemUrl,
      };
    }),
  };
}

function buildBreadcrumbNavHtml(steps?: BreadcrumbStep[]): string {
  if (!steps || steps.length === 0) return '';
  const items = steps.map((step, idx) => {
    const isLast = idx === steps.length - 1;
    if (isLast) {
      return `<li aria-current="page" class="font-semibold text-gray-900 truncate">${escapeHtml(step.name)}</li>`;
    }
    return `<li><a href="${escapeHtml(step.path)}" class="text-blue-700 hover:underline">${escapeHtml(step.name)}</a><span aria-hidden="true" class="mx-1.5 text-gray-400">/</span></li>`;
  });
  return `<nav aria-label="Breadcrumb" class="mb-4 text-xs sm:text-sm text-gray-600"><ol class="flex flex-wrap items-center">${items.join('')}</ol></nav>`;
}

function tightenSeoTitle(rawTitle: string): string {
  const clean = String(rawTitle || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= 72) return clean;
  // Remove redundant boilerplate suffixes while keeping exact page identity, 2026 rates & brand
  const compact = clean
    .replace(/\s+[—|-]\s+Official Policy Update\s*\|\s*SarkarSaathi$/i, ' | SarkarSaathi')
    .replace(/\s+[—|-]\s+Verified Rule & Hindi Guide\s*[—|-]\s*SarkarSaathi$/i, ' | SarkarSaathi')
    .replace(/\s+[—|-]\s+Nodal Agency, Incentives & DPR Guide\s*\|\s*SarkarSaathi$/i, ' | SarkarSaathi')
    .replace(/\s+[—|-]\s+Verified Official Government Portal Guide\s*\|\s*SarkarSaathi$/i, ' | SarkarSaathi')
    .replace(/\s*\(2026\)\s+[—|-]\s+Interest Rate, Rules, Calculator & Benefits\s*\|\s*SarkarSaathi$/i, ' (2026) | SarkarSaathi')
    .replace(/\s+[—|-]\s+Official Tender Notice & Value\s*\|\s*SarkarSaathi$/i, ' | SarkarSaathi');
  if (compact.length <= 74) return compact;
  return compact;
}

function tightenMetaDescription(rawDesc: string, maxLen: number = 158): string {
  const clean = String(rawDesc || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const base = lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced;
  return `${base.replace(/[,;:—–\-\s]+$/, '')}…`;
}

function buildHtmlDocument(templateHtml: string, meta: PageMeta): string {
  const cleanCanonical = (meta.canonicalPath || meta.routePath).replace(/^\/+|\/+$/g, '').toLowerCase();
  const canonicalUrl = cleanCanonical ? `${PRODUCTION_DOMAIN}/${cleanCanonical}` : `${PRODUCTION_DOMAIN}/`;
  const ogImage = getHubOgImage(meta.canonicalPath || meta.routePath);
  const safeTitle = escapeHtml(tightenSeoTitle(meta.title));
  const safeDesc = escapeHtml(tightenMetaDescription(meta.description, 158));
  const safeKeywords = meta.keywords ? escapeHtml(meta.keywords) : '';

  let html = templateHtml;

  // 0. Enforce noindex, follow AND strip AdSense script when flagged (AdSense policy hygiene)
  if (meta.noIndex) {
    html = html.replace(
      /<meta\s+name="(robots|googlebot|bingbot)"\s+content="[^"]*"\s*\/?>/gi,
      '<meta name="$1" content="noindex, follow" />'
    );
    html = html.replace(
      /<script[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*>[\s\S]*?<\/script>\s*/gi,
      ''
    );
  }

  // 1. Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);

  // 2. Replace <meta name="description">
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );

  // 3. Replace <meta name="keywords"> if provided
  if (safeKeywords) {
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${safeKeywords}" />`
    );
  }

  // 4. Replace OpenGraph & Twitter meta tags
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${meta.ogType || 'website'}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
  );
  if (meta.omitCanonical) {
    html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>\s*/gi, '');
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/gi, '');
    html = html.replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>\s*/gi, '');
  } else {
    if (/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i.test(html)) {
      html = html.replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
      );
    } else {
      html = html.replace('</head>', `    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />\n  </head>`);
    }
    if (/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i.test(html)) {
      html = html.replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
        `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
      );
    } else {
      html = html.replace('</head>', `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n  </head>`);
    }
    // Self-referencing hreflang tags for Indian English audience worldwide
    html = html.replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>\s*/gi, '');
    if (!meta.noIndex) {
      const hreflangTags = `    <link rel="alternate" hreflang="en-IN" href="${escapeHtml(canonicalUrl)}" />\n    <link rel="alternate" hreflang="x-default" href="${escapeHtml(canonicalUrl)}" />\n`;
      html = html.replace('</head>', `${hreflangTags}  </head>`);
    }
  }
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
  );

  // 5. Inject Page-Specific JSON-LD (plus top-level BreadcrumbList if missing) before </head>
  const schemasToInject: Array<Record<string, any>> = meta.jsonLd
    ? Array.isArray(meta.jsonLd)
      ? [...meta.jsonLd]
      : [meta.jsonLd]
    : [];
  const hasTopLevelBreadcrumb = schemasToInject.some((s) => s['@type'] === 'BreadcrumbList');
  if (meta.breadcrumbs && meta.breadcrumbs.length > 0 && !hasTopLevelBreadcrumb) {
    schemasToInject.push(buildBreadcrumbSchema(meta.breadcrumbs));
  }
  if (schemasToInject.length > 0) {
    const scripts = schemasToInject
      .map((s) => `    <script type="application/ld+json">\n${JSON.stringify(s)}\n    </script>`)
      .join('\n');
    html = html.replace('</head>', `${scripts}\n  </head>`);
  }

  const breadcrumbNavHtml = buildBreadcrumbNavHtml(meta.breadcrumbs);

  // 6. Replace <div id="root">...</div> with page-specific semantic HTML
  const wrappedBody = `    <div id="root">
      <header class="bg-blue-900 text-white py-5 px-4">
        <div class="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <a href="/" class="text-xl font-bold text-white">SarkarSaathi.org</a>
          <nav aria-label="Primary Navigation" class="flex flex-wrap gap-4 text-sm">
            <a href="/guides" class="underline">Guides</a>
            <a href="/subsidies" class="underline">Subsidies</a>
            <a href="/investments" class="underline">54EC &amp; Bonds</a>
            <a href="/investment-schemes" class="underline">Savings Schemes</a>
            <a href="/tenders" class="underline">Tenders</a>
            <a href="/questions" class="underline">Hindi/Hinglish Q&amp;A</a>
            <a href="/tools" class="underline">Calculators</a>
          </nav>
        </div>
      </header>
      <main class="max-w-6xl mx-auto px-4 py-8">
        ${breadcrumbNavHtml}
${meta.bodyHtml}
      </main>
      <footer class="bg-gray-900 text-gray-300 py-6 px-4 mt-12 text-sm">
        <div class="max-w-6xl mx-auto flex flex-wrap justify-between gap-4">
          <p>SarkarSaathi.org — Independent Government Schemes &amp; Sovereign Investments Research Platform.</p>
          <nav class="flex flex-wrap gap-4">
            <a href="/about" class="underline">About</a>
            <a href="/contact" class="underline">Contact</a>
            <a href="/privacy-policy" class="underline">Privacy Policy</a>
            <a href="/disclaimer" class="underline">Disclaimer</a>
            <a href="/terms" class="underline">Terms</a>
          </nav>
        </div>
      </footer>
    </div>`;

  const rootStart = html.indexOf('<div id="root">');
  const bodyEnd = html.lastIndexOf('</body>');
  if (rootStart !== -1 && bodyEnd !== -1 && bodyEnd > rootStart) {
    html = html.substring(0, rootStart) + wrappedBody + '\n  ' + html.substring(bodyEnd);
  } else {
    html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, wrappedBody);
  }

  return html;
}

function writeRouteHtml(templateHtml: string, meta: PageMeta): void {
  const cleanRoute = meta.routePath.replace(/^\/+|\/+$/g, '');
  if (!cleanRoute) return;
  const targetDir = path.join(DIST_DIR, cleanRoute);
  fs.mkdirSync(targetDir, { recursive: true });
  const targetFile = path.join(targetDir, 'index.html');
  const html = buildHtmlDocument(templateHtml, meta);
  fs.writeFileSync(targetFile, html, 'utf8');
}

function runPrerender(): void {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.warn('[Prerender] dist/index.html not found, skipping static pre-render.');
    return;
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf8');
  let generatedCount = 0;

  const publishedSubsidies = subsidyRepository.getPublished();
  const investments = investmentRepository.getAll();
  const schemes = investmentSchemeRepository.getAll();
  const questions = questionRepository.getAll(true);
  const tenders = tenderRepository.getAll();
  const news = newsRepository.getAll();
  const officialSources = getAllOfficialSources();
  const opportunities = opportunityRepository.getAll();
  const curatedOpportunities = opportunities.filter((o) => isIndexableOpportunity(o));

  // Deterministic circular sibling selector so EVERY indexed page receives balanced horizontal inbound links
  function pickCircularSiblings<T>(items: T[], currentIndex: number, count: number, sameGroupFn?: (item: T) => boolean): T[] {
    if (items.length <= 1) return [];
    const selected: T[] = [];
    const seen = new Set<number>([currentIndex]);
    if (sameGroupFn) {
      const groupIndices: number[] = [];
      for (let i = 0; i < items.length; i++) {
        if (sameGroupFn(items[i])) groupIndices.push(i);
      }
      const posInGroup = groupIndices.indexOf(currentIndex);
      if (posInGroup !== -1 && groupIndices.length > 1) {
        for (let step = 1; step < groupIndices.length && selected.length < count; step++) {
          const idx = groupIndices[(posInGroup + step) % groupIndices.length];
          if (!seen.has(idx)) {
            seen.add(idx);
            selected.push(items[idx]);
          }
        }
      }
    }
    for (let step = 1; step < items.length && selected.length < count; step++) {
      const idx = (currentIndex + step) % items.length;
      if (!seen.has(idx)) {
        seen.add(idx);
        selected.push(items[idx]);
      }
    }
    return selected;
  }

  function pickRelatedGuides(contextText: string, limit: number = 2) {
    const hay = contextText.toLowerCase();
    const scored = editorialGuides.map((g, idx) => {
      let score = 0;
      const tokens = [...g.keywords, g.category, g.shortTitle, g.slug.replace(/-/g, ' ')]
        .join(' ')
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length >= 3);
      const uniqueTokens = new Set(tokens);
      for (const tok of uniqueTokens) {
        if (hay.includes(tok)) score += tok.length >= 5 ? 2 : 1;
      }
      return { g, score, idx };
    });
    scored.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
    return scored.slice(0, limit).map((x) => x.g);
  }

  function renderRelatedLinksSection(
    heading: string,
    links: Array<{ href: string; label: string; meta?: string }>
  ): string {
    if (links.length === 0) return '';
    return `<section class="mt-6 pt-5 border-t border-gray-200"><h2 class="text-lg font-bold text-gray-900 mb-3">${escapeHtml(heading)}</h2><ul class="space-y-2 text-sm">${links
      .map(
        (l) =>
          `<li><a href="${escapeHtml(l.href)}" class="font-semibold text-blue-800 hover:underline">${escapeHtml(l.label)}</a>${l.meta ? ` — <span class="text-gray-600">${escapeHtml(l.meta)}</span>` : ''}</li>`
      )
      .join('')}</ul></section>`;
  }

  function buildInvestmentCategoryContext(inv: any): string {
    const cat = String(inv.category || '').toLowerCase();
    const title = String(inv.title || 'This instrument');
    const authority = String(inv.authority || 'Government of India');
    if (cat.includes('state development loan') || cat.includes('sdl')) {
      return `State Development Loans (SDLs) such as ${title} are dated sovereign securities issued by ${authority} and auctioned through the Reserve Bank of India (RBI) e-Kuber platform. Retail investors can participate directly without brokerage via an RBI Retail Direct Gilt (RDG) account or hold units in CDSL/NSDL demat form. Coupons are paid semi-annually directly to the linked bank account, interest carries zero TDS under Section 193(iv) of the Income Tax Act (though taxable at the investor's marginal slab), and secondary liquidity is available on the NDS-OM Odd Lot segment and stock exchange debt platforms.`;
    }
    if (cat.includes('government securit') || cat.includes('g-sec') || cat.includes('treasury') || cat.includes('t-bill') || cat.includes('green bond')) {
      return `${title} is a direct sovereign debt instrument backed by ${authority} with zero sovereign credit default risk. Individual Indian residents can bid in non-competitive RBI primary auctions through the free RBI Retail Direct portal (rbiretaildirect.org.in) or purchase on NSE/BSE debt segments. Investors should match holding horizons with maturity tenures to avoid interim mark-to-market interest rate volatility when exiting before maturity.`;
    }
    if (cat.includes('corporate') || cat.includes('psu') || cat.includes('debenture') || cat.includes('tax-free') || cat.includes('54ec')) {
      return `${title} is a public-sector / institutional fixed-income instrument associated with ${authority}. Before subscribing or buying in the secondary bond market, investors should verify current credit ratings (CRISIL/ICRA/CARE), ISIN details, coupon payment dates, call/put options, and applicable capital-gains or interest taxation rules on official exchange or issuer prospectuses.`;
    }
    if (cat.includes('mutual fund') || cat.includes('etf') || cat.includes('exchange traded')) {
      return `${title} operates within SEBI's regulated mutual fund / ETF framework overseen by ${authority}. Investors should review the Scheme Information Document (SID), expense ratio (Direct vs. Regular plan), tracking error, portfolio credit quality or index constituents, and applicable short-term or long-term capital gains tax rules before allocating capital.`;
    }
    return `${title} is a verified public savings or sovereign investment option administered under ${authority}. Citizens should confirm current quarterly interest rates, minimum/maximum contribution limits, nomination registration, and KYC documentation directly on the official issuer or post-office/bank portal prior to investing.`;
  }

  // 1. Static Hubs & Compliance Pages
  const hubPages: PageMeta[] = [
    {
      routePath: '/guides',
      title: `In-Depth Editorial Handbooks & Government Scheme Guides (${editorialGuides.length} Research Guides) | SarkarSaathi`,
      description: 'Original long-form citizen handbooks with worked Rupee math, statutory comparison tables, and .gov.in citations on Section 54EC bonds, PM Surya Ghar solar, GeM rules, PPF vs SSY vs SCSS, and MSME loans.',
      keywords: 'indian government scheme guides, 54ec bond guide, pm surya ghar subsidy guide, gem procurement rules guide, ppf vs ssy vs scss, pmegp mudra cgtmse guide',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Editorial Guides', path: '/guides' },
      ],
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'SarkarSaathi In-Depth Editorial Handbooks & Policy Guides',
        url: `${PRODUCTION_DOMAIN}/guides`,
        description: 'Original long-form research handbooks covering Indian government schemes, sovereign bonds, small savings tax rules, and public procurement compliance.',
        hasPart: editorialGuides.map((g) => ({
          '@type': 'Article',
          headline: g.title,
          url: `${PRODUCTION_DOMAIN}/guides/${g.slug}`,
          datePublished: g.publishedDate,
          dateModified: g.lastUpdated,
        })),
      },
      bodyHtml: `
        <article class="space-y-6">
          <div class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 space-y-3">
            <div class="text-xs font-bold uppercase tracking-wider text-blue-700">Original Civic Research &amp; Financial Literacy</div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">In-Depth Editorial Handbooks &amp; Statutory Guides (${editorialGuides.length} Guides)</h1>
            <p class="text-gray-700 leading-relaxed">Every handbook in our editorial desk is written from primary Income Tax Act provisions, RBI Master Directions, Ministry of Finance quarterly circulars, and GeM General Terms &amp; Conditions — complete with worked Rupee calculations, side-by-side comparison matrices, and step-by-step troubleshooting checklists.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${editorialGuides
              .map(
                (g) => `
              <section class="bg-white p-6 rounded-xl border border-gray-200 space-y-2">
                <div class="text-xs font-semibold text-indigo-700 uppercase">${escapeHtml(g.category)} · ${g.readTimeMinutes} min read · Updated ${escapeHtml(g.lastUpdated)}</div>
                <h2 class="text-lg font-bold text-gray-900"><a href="/guides/${escapeHtml(g.slug)}" class="text-blue-800 hover:underline">${escapeHtml(g.title)}</a></h2>
                <p class="text-sm text-gray-700 leading-relaxed">${escapeHtml(g.summary)}</p>
                <div class="text-xs text-gray-500 pt-1">By ${escapeHtml(g.authorName)} · Reviewed by ${escapeHtml(g.reviewerName)}</div>
              </section>`
              )
              .join('\n')}
          </div>
        </article>`,
    },
    {
      routePath: '/subsidies',
      title: `Government Subsidies & Sarkari Yojana List 2026 (${publishedSubsidies.length}+ Verified Schemes) | SarkarSaathi`,
      description: `Complete directory of ${publishedSubsidies.length}+ verified Central & State Government subsidies, PM-KISAN, PM Surya Ghar Solar, PMEGP MSME grants, eligibility & online apply links.`,
      keywords: 'sarkari yojana 2026, government subsidies india, pm kisan, pm surya ghar solar subsidy, pmegp loan subsidy, msme grant',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Subsidies & Benefits', path: '/subsidies' },
      ],
      bodyHtml: `
        <h1 class="text-2xl font-bold mb-3">Verified Central &amp; State Government Subsidies Directory (${publishedSubsidies.length} Schemes)</h1>
        <p class="mb-6 text-gray-700">Browse official Direct Benefit Transfer (DBT) welfare schemes, agricultural machinery subsidies, rooftop solar grants, and MSME credit-linked subsidies verified against .gov.in notifications.</p>
        <ul class="space-y-3">
          ${publishedSubsidies
            .map(
              (s) =>
                `<li><a href="/subsidies/${escapeHtml(s.slug)}" class="font-bold text-blue-800 underline">${escapeHtml(s.title)}</a> — <span>${escapeHtml(s.maximumBenefit || s.subsidyAmount || s.category)} (${escapeHtml(s.state || 'All India')})</span></li>`
            )
            .join('\n          ')}
        </ul>`,
    },
    {
      routePath: '/investments',
      title: '54EC Capital Gain Bonds, RBI Floating Rate & Sovereign Bonds (2026 Rates) | SarkarSaathi',
      description: 'Compare REC, PFC & IRFC Section 54EC Capital Gains Tax-Exemption Bonds (5.25% p.a.), RBI Floating Rate Savings Bonds (8.05%), and Sovereign Gold Bonds.',
      keywords: '54ec capital gain bonds, rec 54ec bonds, pfc capital gain bonds, irfc 54ec bond interest rate 2026, rbi floating rate bonds',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Sovereign Investments', path: '/investments' },
      ],
      bodyHtml: `
        <article class="space-y-6">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">Sovereign Bonds, Section 54EC Capital Gains Bonds &amp; Public Sector ETFs</h1>
          <p class="text-gray-700 leading-relaxed">Compare ${investments.filter(isIndexableInvestment).length} verified fixed-income, sovereign-guaranteed, and statutory Government of India investment instruments backed by the Ministry of Finance, RBI, and Post Office — covering Section 54EC LTCG tax exemptions (5.25% p.a.), RBI Floating Rate Bonds (8.05% p.a.), PPF, SSY, SCSS, NPS, G-Secs, T-Bills, Sovereign Gold Bonds, State Development Loans (SDLs), and CPSE/Bharat Bond ETFs.</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div class="p-4 bg-blue-50 rounded-xl border border-blue-200"><h2 class="font-bold text-blue-900 mb-1">Section 54EC Capital Gains Bonds</h2><p class="text-blue-950">Save Long-Term Capital Gains tax up to ₹50 Lakh per financial year via REC, PFC, and IRFC bonds (5-year statutory lock-in, 5.25% p.a. annual payout).</p></div>
            <div class="p-4 bg-emerald-50 rounded-xl border border-emerald-200"><h2 class="font-bold text-emerald-900 mb-1">RBI &amp; Sovereign Debt</h2><p class="text-emerald-950">Zero-default G-Secs, T-Bills, State Development Loans (SDLs), and RBI Floating Rate Savings Bonds via RBI Retail Direct.</p></div>
            <div class="p-4 bg-amber-50 rounded-xl border border-amber-200"><h2 class="font-bold text-amber-900 mb-1">Compare &amp; Calculate</h2><p class="text-amber-950">Use our <a href="/comparisons" class="underline font-bold">Scheme Comparison Matrix</a> and <a href="/tools" class="underline font-bold">Maturity &amp; 54EC Calculators</a> to evaluate post-tax returns.</p></div>
          </div>
          <ul class="space-y-2 bg-white p-6 rounded-xl border border-gray-200">
            ${investments
              .filter(isIndexableInvestment)
              .map(
                (inv) =>
                  `<li><a href="/investments/${escapeHtml(inv.slug)}" class="font-bold text-blue-800 underline">${escapeHtml(inv.title)}</a> — <span>${escapeHtml(inv.expectedReturn || inv.category || 'Sovereign Security')} · ${escapeHtml(inv.authority || 'Government of India')}</span></li>`
              )
              .join('\n          ')}
          </ul>
        </article>`,
    },
    {
      routePath: '/investment-schemes',
      title: 'Post Office & Government Small Savings Schemes 2026 (PPF 7.1%, SSY 8.2%, SCSS 8.2%) | SarkarSaathi',
      description: 'Compare Government of India Small Savings Schemes: Public Provident Fund (PPF), Sukanya Samriddhi Yojana (SSY), Senior Citizen Savings Scheme (SCSS), NSC & KVP.',
      keywords: 'post office schemes 2026, ppf interest rate, sukanya samriddhi yojana calculator, senior citizen savings scheme scss, nsc kvp',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Investment Schemes', path: '/investment-schemes' },
      ],
      bodyHtml: `
        <article class="space-y-6">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">Government Small Savings, Startup Recognition &amp; Post Office Schemes (${schemes.length} Verified Programs)</h1>
          <p class="text-gray-700 leading-relaxed">Explore Ministry of Finance notified Small Savings Schemes (PPF at 7.1% EEE, Sukanya Samriddhi Yojana at 8.2% EEE, Senior Citizens Savings Scheme at 8.2%, NSC, KVP), DPIIT startup credit guarantee schemes, and institutional R&amp;D incentive frameworks with official rules and <a href="/tools" class="text-blue-700 underline font-semibold">maturity calculators</a>.</p>
          <ul class="space-y-2 bg-white p-6 rounded-xl border border-gray-200">
            ${schemes
              .map(
                (sc) =>
                  `<li><a href="/investment-schemes/${escapeHtml(sc.slug)}" class="font-bold text-blue-800 underline">${escapeHtml(sc.title)}</a> — <span>${escapeHtml(sc.authority || 'Ministry of Finance')}</span></li>`
              )
              .join('\n          ')}
          </ul>
        </article>`,
    },
    {
      routePath: '/questions',
      title: 'Sarkari Yojana, 54EC Bonds & Subsidy Q&A in Hindi, Hinglish & English | SarkarSaathi',
      description: `Read ${questions.length}+ verified answers in Hindi (हिंदी), Hinglish, and English on PM-KISAN, MSME subsidies, 54EC Capital Gain Bonds, PPF, and public tenders.`,
      keywords: 'sarkari yojana question answer hindi, 54ec bond faq, pm kisan status kaise check kare, msme subsidy rules',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Citizen Q&A', path: '/questions' },
      ],
      bodyHtml: `
        <article class="space-y-5">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">Verified Citizen Q&amp;A Knowledge Base (${questions.length} Questions in English, Hindi &amp; Hinglish)</h1>
          <p class="text-gray-700 leading-relaxed">Fact-checked regulatory answers on GeM procurement rules (Direct Purchase ₹25,000/₹50,000, L1 limits, Auto-CRAC timelines), Small Savings (PPF, SCSS, SSY, KVP premature closure), Section 54EC Capital Gain Bonds, RBI FRSB, State Development Loans, and official portal verification.</p>
          <ul class="space-y-2 bg-white p-6 rounded-xl border border-gray-200">
            ${questions
              .map(
                (q) =>
                  `<li><a href="/questions/${escapeHtml(q.slug)}" class="font-bold text-blue-800 underline">${escapeHtml(q.canonical_question)}</a> <span class="text-xs text-gray-600">(${escapeHtml(q.category)})</span></li>`
              )
              .join('\n          ')}
          </ul>
        </article>`,
    },
    {
      routePath: '/tenders',
      title: 'Live Government & PSU Tenders (GeM & CPPP eProcure Notices) | SarkarSaathi',
      description: 'Track active Central & State Government tenders, PSU procurement notices, EMD exemptions for MSMEs, and bid submission deadlines.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Public Tenders', path: '/tenders' },
      ],
      bodyHtml: `
        <article class="space-y-5">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">Verified Government &amp; PSU Procurement Tenders (${tenders.length} Notices)</h1>
          <p class="text-gray-700 leading-relaxed">Track verified Central Ministry, State Department, and Maharatna/Navratna PSU tenders sourced from CPPP eProcure and GeM, including estimated contract values, EMD exemptions for Udyam-registered MSEs, Make in India Class-I preference rules, and bid submission steps.</p>
          <ul class="space-y-3 bg-white p-6 rounded-xl border border-gray-200">
            ${tenders
              .map(
                (t) =>
                  `<li><a href="/tenders/${escapeHtml(t.slug)}" class="font-bold text-blue-800 underline">${escapeHtml(t.title)}</a> — <span>${escapeHtml(t.authority || '')} · Value: ${escapeHtml(String(t.tenderValue || t.estimatedValue || 'As notified'))}</span></li>`
              )
              .join('\n          ')}
          </ul>
        </article>`,
    },
    {
      routePath: '/opportunities',
      title: 'India Infrastructure Projects & State Industrial Investment Opportunities | SarkarSaathi',
      description: 'Explore verified infrastructure development projects, industrial parks, and PLI manufacturing investment opportunities across all 28 States and 8 UTs.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Opportunities', path: '/opportunities' },
      ],
      bodyHtml: `
        <article class="space-y-8">
          <div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">India Innovation Grants, Fellowships, Infrastructure &amp; State Investment Opportunities</h1>
            <p class="text-gray-700 leading-relaxed">Browse verified national research grants (BIRAC BIG, DST NIDHI PRAYAS, National Quantum Mission, ANRF), central/state industrial corridor opportunities across all 28 States and 8 Union Territories, and 13 priority technology and infrastructure sectors.</p>
          </div>
          <section class="bg-white p-6 rounded-xl border border-gray-200">
            <h2 class="text-xl font-bold text-gray-900 mb-3">Curated National Grants, Innovation Calls &amp; Fellowships</h2>
            <ul class="space-y-2 text-sm">
              ${opportunities
                .filter((o) => isIndexableOpportunity(o))
                .map(
                  (o) =>
                    `<li><a href="/opportunities/${escapeHtml(o.slug || o.id)}" class="font-bold text-blue-800 underline">${escapeHtml(o.title)}</a> — <span>${escapeHtml(o.authority || 'Government of India')} (${escapeHtml(o.fundingAmount || o.sector || 'National Call')})</span></li>`
                )
                .join('\n              ')}
            </ul>
          </section>
          <section class="bg-white p-6 rounded-xl border border-gray-200">
            <h2 class="text-xl font-bold text-gray-900 mb-3">Browse by Sector (13 Priority Domains)</h2>
            <ul class="flex flex-wrap gap-3 text-sm">
              ${[...SECTOR_ROUTES]
                .map(
                  (sec) =>
                    `<li><a href="/opportunities/sector/${escapeHtml(sec)}" class="px-3 py-1.5 bg-blue-50 text-blue-800 rounded-lg font-medium underline">${escapeHtml(sec.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))}</a></li>`
                )
                .join('\n              ')}
            </ul>
          </section>
          <section class="bg-white p-6 rounded-xl border border-gray-200">
            <h2 class="text-xl font-bold text-gray-900 mb-3">Browse by State &amp; Union Territory (${stateOfficialSources.length} Regions)</h2>
            <ul class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-sm">
              ${stateOfficialSources
                .filter((s) => s.state)
                .map((s) => {
                  const stSlug = s.state!.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                  return `<li><a href="/opportunities/state/${escapeHtml(stSlug)}" class="text-blue-700 underline font-medium">${escapeHtml(s.state!)}</a></li>`;
                })
                .join('\n              ')}
            </ul>
          </section>
        </article>`,
    },
    {
      routePath: '/tools',
      title: 'Sarkari Yojana Subsidy, PPF, Sukanya Samriddhi & 54EC Tax Saving Calculators | SarkarSaathi',
      description: 'Free interactive calculators for Section 54EC Capital Gains Tax Exemption, PPF maturity, Sukanya Samriddhi Yojana (SSY), Senior Citizen Savings Scheme, and MSME subsidies.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Calculators', path: '/tools' },
      ],
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'SarkarSaathi Sovereign Savings & 54EC Tax Calculator Suite',
        url: `${PRODUCTION_DOMAIN}/tools`,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web',
        inLanguage: ['en-IN', 'hi-IN'],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        description: 'Interactive maturity, tax exemption, and subsidy eligibility calculators for PPF, Sukanya Samriddhi Yojana (SSY), Senior Citizen Savings Scheme (SCSS), and Section 54EC Capital Gains Bonds.',
      },
      bodyHtml: `
        <article class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 space-y-6">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">Government Scheme &amp; Sovereign Tax-Saving Calculators (2026)</h1>
          <p class="text-gray-700 leading-relaxed">Use SarkarSaathi's free, browser-local statutory calculators to compute exact maturity projections, Section 54EC Long-Term Capital Gains tax exemptions, quarterly senior citizen payouts, and capital subsidy allocations without creating an account or sharing personal KYC data.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <section class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h2 class="font-bold text-gray-900 text-base">1. Section 54EC Capital Gains Bond Tax Calculator</h2>
              <p class="text-gray-700">Estimate LTCG tax saved under Section 54EC by investing up to ₹50 Lakh per financial year in REC, PFC, or IRFC 5-year bonds at 5.25% p.a. annual interest. Verify the strict 6-month investment window from property sale date.</p>
              <a href="/guides/section-54ec-capital-gain-bonds-complete-guide" class="text-blue-700 underline font-semibold inline-block">Read Complete 54EC Bond Guide →</a>
            </section>
            <section class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h2 class="font-bold text-gray-900 text-base">2. Public Provident Fund (PPF) 15-Year Maturity Calculator</h2>
              <p class="text-gray-700">Model annual compounding at the Ministry of Finance notified 7.1% p.a. EEE rate across 15-year initial lock-in and 5-year extension blocks (₹500 to ₹1,50,000 per financial year).</p>
              <a href="/investments/public-provident-fund" class="text-blue-700 underline font-semibold inline-block">PPF Official Rules &amp; Rates →</a>
            </section>
            <section class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h2 class="font-bold text-gray-900 text-base">3. Sukanya Samriddhi Yojana (SSY) 21-Year Maturity Calculator</h2>
              <p class="text-gray-700">Project tax-free education and marriage corpus for a girl child at 8.2% p.a. annual compounding with 15 years of contributions and maturity at 21 years from account opening.</p>
              <a href="/investments/sukanya-samriddhi-account" class="text-blue-700 underline font-semibold inline-block">SSY Eligibility &amp; Rules →</a>
            </section>
            <section class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h2 class="font-bold text-gray-900 text-base">4. Senior Citizens Savings Scheme (SCSS) Quarterly Income Calculator</h2>
              <p class="text-gray-700">Calculate assured quarterly interest payouts at 8.2% p.a. on deposits up to ₹30 Lakh for citizens aged 60+ (or eligible VRS/defence retirees aged 55+/50+) over a 5-year tenure.</p>
              <a href="/guides/ppf-vs-sukanya-samriddhi-vs-scss-vs-rbi-frsb-comparison" class="text-blue-700 underline font-semibold inline-block">Compare PPF vs SSY vs SCSS vs RBI FRSB →</a>
            </section>
            <section class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h2 class="font-bold text-gray-900 text-base">5. PM Surya Ghar Rooftop Solar Subsidy Calculator</h2>
              <p class="text-gray-700">Compute Central Financial Assistance (₹30,000 for 1 kW, ₹60,000 for 2 kW, capped at ₹78,000 for 3 kW and above) plus net household outlay and monthly electricity bill savings.</p>
              <a href="/guides/pm-surya-ghar-muft-bijli-yojana-rooftop-solar-guide" class="text-blue-700 underline font-semibold inline-block">PM Surya Ghar Solar Subsidy Guide →</a>
            </section>
            <section class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <h2 class="font-bold text-gray-900 text-base">6. PMEGP MSME Margin Money Subsidy Calculator</h2>
              <p class="text-gray-700">Estimate 15%–35% margin money subsidy for General and Special Category entrepreneurs in Urban vs. Rural locations on manufacturing (up to ₹50 Lakh) and service (up to ₹20 Lakh) projects.</p>
              <a href="/guides/pmegp-vs-mudra-vs-cgtmse-msme-subsidy-loan-guide" class="text-blue-700 underline font-semibold inline-block">PMEGP vs Mudra vs CGTMSE Guide →</a>
            </section>
          </div>
          <div class="flex flex-wrap gap-4 text-sm font-medium pt-3 border-t border-gray-200">
            <a href="/investments" class="text-blue-700 underline font-bold">54EC Capital Gain Bonds</a>
            <a href="/investment-schemes" class="text-blue-700 underline font-bold">PPF, SSY &amp; SCSS Schemes</a>
            <a href="/comparisons" class="text-blue-700 underline font-bold">Side-by-Side Comparison Matrix</a>
            <a href="/subsidies" class="text-blue-700 underline font-bold">Government Subsidies Directory</a>
            <a href="/guides" class="text-blue-700 underline font-bold">All ${editorialGuides.length} Editorial Handbooks</a>
          </div>
        </article>`,
    },
    {
      routePath: '/comparisons',
      title: 'Compare PPF vs SSY vs 54EC Bonds vs SCSS vs RBI Floating Rate Bonds | SarkarSaathi',
      description: 'Side-by-side comparison of Indian government investment schemes, interest rates, lock-in periods, and Section 80C / 54EC tax exemptions.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Scheme Comparisons', path: '/comparisons' },
      ],
      bodyHtml: `
        <article class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 space-y-6">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">Side-by-Side Government Scheme &amp; Sovereign Bond Comparison Matrix</h1>
          <p class="text-gray-700 leading-relaxed">Evaluate verified Government of India small savings instruments and sovereign bonds across notified interest rate, Income Tax treatment (Section 80C, Section 10(10D), Section 54EC LTCG exemption), lock-in period, and maximum annual deposit ceiling.</p>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="bg-slate-100 border-b border-gray-300">
                  <th class="p-3 font-bold">Instrument</th>
                  <th class="p-3 font-bold">Notified Rate</th>
                  <th class="p-3 font-bold">Lock-In / Tenure</th>
                  <th class="p-3 font-bold">Investment Limit</th>
                  <th class="p-3 font-bold">Tax Treatment</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr><td class="p-3 font-bold"><a href="/investments/public-provident-fund" class="text-blue-700 underline">Public Provident Fund (PPF)</a></td><td class="p-3">7.1% p.a.</td><td class="p-3">15 Years</td><td class="p-3">₹500 – ₹1.50 Lakh/yr</td><td class="p-3">EEE (Sec 80C + Tax-Free Maturity)</td></tr>
                <tr><td class="p-3 font-bold"><a href="/investments/sukanya-samriddhi-account" class="text-blue-700 underline">Sukanya Samriddhi Yojana (SSY)</a></td><td class="p-3">8.2% p.a.</td><td class="p-3">21 Years (15 yrs deposit)</td><td class="p-3">₹250 – ₹1.50 Lakh/yr</td><td class="p-3">EEE (Sec 80C + Tax-Free Maturity)</td></tr>
                <tr><td class="p-3 font-bold"><a href="/investments/senior-citizens-savings-scheme" class="text-blue-700 underline">Senior Citizens Savings Scheme (SCSS)</a></td><td class="p-3">8.2% p.a. (Quarterly)</td><td class="p-3">5 Years (+3 yrs ext.)</td><td class="p-3">₹1,000 – ₹30 Lakh</td><td class="p-3">Sec 80C Deduction; Interest Taxable</td></tr>
                <tr><td class="p-3 font-bold"><a href="/investments/rbi-floating-rate-savings-bonds-2020" class="text-blue-700 underline">RBI Floating Rate Savings Bonds</a></td><td class="p-3">8.05% p.a. (Half-Yearly)</td><td class="p-3">7 Years</td><td class="p-3">₹1,000 – No Upper Cap</td><td class="p-3">Interest Taxable; Sovereign Backed</td></tr>
                <tr><td class="p-3 font-bold"><a href="/investments/54ec-capital-gain-bonds" class="text-blue-700 underline">54EC Capital Gain Bonds (REC/PFC/IRFC)</a></td><td class="p-3">5.25% p.a. (Annual)</td><td class="p-3">5 Years Non-Transferable</td><td class="p-3">₹10,000 – ₹50 Lakh/FY</td><td class="p-3">100% LTCG Exemption u/s 54EC</td></tr>
                <tr><td class="p-3 font-bold"><a href="/investments/sovereign-gold-bonds" class="text-blue-700 underline">Sovereign Gold Bonds (SGB)</a></td><td class="p-3">2.50% p.a. + Gold Price</td><td class="p-3">8 Years (5th yr exit)</td><td class="p-3">1 gm – 4 kg (Individual)</td><td class="p-3">Capital Gains Tax-Free at Maturity</td></tr>
              </tbody>
            </table>
          </div>
          <section class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm pt-2">
            <div class="p-4 bg-blue-50 rounded-xl border border-blue-200 space-y-1">
              <h2 class="font-bold text-blue-950">Best for Tax-Free Long-Term Wealth</h2>
              <p class="text-blue-900">PPF (7.1%) and Sukanya Samriddhi Yojana (8.2% for a girl child under 10) enjoy full Exempt-Exempt-Exempt (EEE) status — zero tax on maturity interest regardless of tax slab.</p>
            </div>
            <div class="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1">
              <h2 class="font-bold text-emerald-950">Best for Regular Retirement Cashflow</h2>
              <p class="text-emerald-900">Senior Citizens Savings Scheme (8.2% quarterly up to ₹30 Lakh) paired with RBI Floating Rate Savings Bonds (8.05% half-yearly with no upper investment cap) delivers sovereign-backed periodic income.</p>
            </div>
            <div class="p-4 bg-amber-50 rounded-xl border border-amber-200 space-y-1">
              <h2 class="font-bold text-amber-950">Best for Property Capital Gains</h2>
              <p class="text-amber-900">Section 54EC bonds (REC, PFC, IRFC) uniquely shield up to ₹50 Lakh of Long-Term Capital Gains from land or building sales when subscribed within 6 months of transfer.</p>
            </div>
          </section>
          <div class="flex flex-wrap gap-4 text-sm font-medium pt-3 border-t border-gray-200">
            <a href="/tools" class="text-blue-700 underline font-bold">Open Interactive Return Calculators →</a>
            <a href="/guides/ppf-vs-sukanya-samriddhi-vs-scss-vs-rbi-frsb-comparison" class="text-blue-700 underline font-bold">PPF vs SSY vs SCSS Handbook →</a>
            <a href="/guides/section-54ec-capital-gain-bonds-complete-guide" class="text-blue-700 underline font-bold">Section 54EC Bond Guide →</a>
            <a href="/questions" class="text-blue-700 underline font-bold">Read Small Savings &amp; 54EC Q&amp;A →</a>
          </div>
        </article>`,
    },
    {
      routePath: '/news',
      title: 'Latest Government Scheme Notifications, PIB Releases & RBI Updates | SarkarSaathi',
      description: 'Verified policy updates, PIB press releases, subsidy deadline extensions, and small savings interest rate revisions.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Policy News', path: '/news' },
      ],
      bodyHtml: `
        <article class="space-y-5">
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">Official Policy Updates, Gazette Amendments &amp; Regulatory Notifications (${news.length} Briefs)</h1>
          <p class="text-gray-700 leading-relaxed">Structured summaries of official circulars from SEBI, MCA, MeitY, Ministry of Finance, and RBI — explaining what changed, previous vs. new rules, affected beneficiaries, and compliance action items.</p>
          <ul class="space-y-3 bg-white p-6 rounded-xl border border-gray-200">
            ${news
              .map(
                (n) =>
                  `<li><a href="/news/${escapeHtml(n.slug)}" class="font-bold text-blue-800 underline">${escapeHtml(n.title)}</a> — <span class="text-sm text-gray-600">${escapeHtml(n.authority || 'Government of India')} (${escapeHtml(n.publishedDate || '')})</span></li>`
              )
              .join('\n          ')}
          </ul>
        </article>`,
    },
    {
      routePath: '/official-sources',
      title: 'Directory of Verified .gov.in & .nic.in Official Government Portals | SarkarSaathi',
      description: 'Audited registry of official Central Ministries, State Government portals, RBI, NABARD, and SIDBI websites.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Official Sources', path: '/official-sources' },
      ],
      bodyHtml: `
        <article class="space-y-8">
          <div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Verified Official Government Portals (.gov.in &amp; .nic.in Registry — ${officialSources.length} Portals)</h1>
            <p class="text-gray-700 leading-relaxed">Complete audited directory of Central Ministries, statutory regulators (RBI, SEBI, PFRDA, IRDAI), procurement platforms (GeM, CPPP eProcure), and official State/UT single-window portals across India. Always verify official schemes directly on authentic <code>.gov.in</code> or <code>.nic.in</code> domains.</p>
          </div>
          <section class="bg-white p-6 rounded-xl border border-gray-200">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Central Ministries, Statutory Regulators &amp; Procurement Portals (${centralOfficialSources.length})</h2>
            <ul class="space-y-3 text-sm">
              ${centralOfficialSources
                .map((src) => {
                  const slug = getOfficialSourceSlug(src);
                  return `<li><a href="/official-sources/${escapeHtml(slug)}" class="font-bold text-blue-800 underline">${escapeHtml(src.name)}</a> — <span>${escapeHtml(src.authority)} · ${escapeHtml(src.description)}</span></li>`;
                })
                .join('\n              ')}
            </ul>
          </section>
          <section class="bg-white p-6 rounded-xl border border-gray-200">
            <h2 class="text-xl font-bold text-gray-900 mb-4">State &amp; Union Territory Official Citizen &amp; Investment Directories (${stateOfficialSources.length})</h2>
            <ul class="space-y-3 text-sm">
              ${stateOfficialSources
                .filter((src) => src.state)
                .map((src) => {
                  const slug = getOfficialSourceSlug(src);
                  const stSlug = src.state!.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                  return `<li><a href="/official-sources/${escapeHtml(slug)}" class="font-bold text-blue-800 underline">${escapeHtml(src.state!)} — ${escapeHtml(src.name)}</a> · <a href="/opportunities/state/${escapeHtml(stSlug)}" class="text-indigo-700 underline font-semibold">State Schemes</a> · <a href="${escapeHtml(src.officialUrl)}" target="_blank" rel="noopener noreferrer" class="text-emerald-700 underline font-semibold">Official Portal</a> — <span>${escapeHtml(src.authority)} · ${escapeHtml(src.description)}</span></li>`;
                })
                .join('\n              ')}
            </ul>
          </section>
        </article>`,
    },
    {
      routePath: '/about',
      title: 'About SarkarSaathi.org — Editorial Methodology & 4-Stage Verification | SarkarSaathi',
      description: 'Learn about SarkarSaathi.org, our independent civic research mission, and our 4-stage verification workflow for Indian government schemes.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
      ],
      bodyHtml: `
        <article class="bg-white p-6 sm:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-6">
          <div class="inline-block bg-blue-50 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase">Independent Civic Research Platform</div>
          <h1 class="text-3xl font-extrabold text-gray-900">About SarkarSaathi.org &amp; Editorial Methodology</h1>
          <p class="text-base text-gray-700 leading-relaxed">SarkarSaathi.org is an independent, non-governmental civic research and public information platform dedicated to simplifying how Indian citizens, farmers, MSME entrepreneurs, students, and senior citizens discover, evaluate, and understand verified government schemes, sovereign savings instruments, subsidies, and public procurement opportunities.</p>
          
          <h2 class="text-xl font-bold text-gray-900 mt-6 mb-2">Our Mission &amp; Purpose</h2>
          <p class="text-gray-700 leading-relaxed">Across India, central ministries, state departments, and statutory public sector undertakings publish thousands of welfare notifications, capital investment subsidies, tax-saving bonds, and procurement tenders across hundreds of separate portals. For an ordinary citizen or small business owner, understanding exact eligibility rules, calculating maturity returns, preparing mandatory KYC documents, and identifying the authentic <code>.gov.in</code> application link is often overwhelming.</p>
          <p class="text-gray-700 leading-relaxed">SarkarSaathi bridges this critical gap by transforming complex gazette notifications into structured, easy-to-read editorial guides, side-by-side financial comparisons, interactive maturity calculators, and multilingual Q&amp;A explainers in English, Hindi, and Hinglish.</p>
          
          <h2 class="text-xl font-bold text-gray-900 mt-6 mb-2">Our 4-Stage Verification &amp; Data Governance Methodology</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div class="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <h3 class="font-bold text-blue-900 mb-1">Stage 1: Authoritative Source Mapping</h3>
              <p>We only track announcements and guidelines from statutory domains including <code>.gov.in</code>, <code>.nic.in</code>, Reserve Bank of India (<code>rbi.org.in</code>), NABARD, SIDBI, NHB, and official state government portals across all 28 States and 8 Union Territories.</p>
            </div>
            <div class="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <h3 class="font-bold text-blue-900 mb-1">Stage 2: Schema &amp; Claim Validation</h3>
              <p>Every record is audited for five mandatory parameters: Official Scheme Name, Issuing Ministry/Department, Quantified Financial Benefit or Interest Rate, Specific Beneficiary Eligibility Criteria, and Working Official Portal URL.</p>
            </div>
            <div class="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <h3 class="font-bold text-blue-900 mb-1">Stage 3: Plain-Language Editorial Structuring</h3>
              <p>Legalistic circular language is distilled into structured citizen checklists: What is this scheme?, Who is eligible?, What financial benefit is available?, What documents are required?, and Step-by-step application procedure.</p>
            </div>
            <div class="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <h3 class="font-bold text-blue-900 mb-1">Stage 4: Continuous Freshness &amp; Expiry Audits</h3>
              <p>Small savings interest rates (reviewed quarterly by the Ministry of Finance), tender closing deadlines, and subsidy budget windows are audited continuously so citizens always see the last verified date on every page.</p>
            </div>
          </div>

          <h2 class="text-xl font-bold text-gray-900 mt-6 mb-2">Declaration of Editorial Independence &amp; Non-Affiliation</h2>
          <p class="text-sm text-gray-600 bg-amber-50 p-4 rounded-xl border border-amber-200 leading-relaxed">
            SarkarSaathi.org is a privately operated, independent public information platform. We are <strong>NOT affiliated with, endorsed by, sponsored by, or operated by the Government of India, any State Government, or any Ministry/Department</strong>. All official emblems, scheme names, and portal references belong to their respective statutory authorities and are cited strictly for public informational and educational purposes under fair-dealing principles.
          </p>
        </article>`,
    },
    {
      routePath: '/contact',
      title: 'Contact Us & Citizen Grievance / Data Correction Desk | SarkarSaathi',
      description: 'Contact the SarkarSaathi editorial and compliance team to report broken .gov.in links, request scheme updates, or submit general inquiries.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Contact Desk', path: '/contact' },
      ],
      bodyHtml: `
        <article class="bg-white p-6 sm:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-6">
          <div class="inline-block bg-blue-50 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase">Editorial Desk &amp; Citizen Feedback</div>
          <h1 class="text-3xl font-extrabold text-gray-900">Contact SarkarSaathi.org</h1>
          <p class="text-base text-gray-700 leading-relaxed">We welcome feedback from citizens, researchers, CSC operators, and government officials. If you spot an outdated interest rate, a broken official portal link, or wish to suggest a newly notified Central or State government scheme for verification, please reach out to our team.</p>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
            <div class="p-5 bg-gray-50 rounded-xl border border-gray-200">
              <h2 class="font-bold text-gray-900 text-base mb-2">Editorial Desk &amp; Corrections</h2>
              <p class="text-xs text-gray-600 mb-3">For reporting scheme guideline updates, subsidy revisions, or broken .gov.in links:</p>
              <a href="mailto:support@sarkarsaathi.org" class="text-sm font-bold text-blue-700 underline">support@sarkarsaathi.org</a>
            </div>
            <div class="p-5 bg-gray-50 rounded-xl border border-gray-200">
              <h2 class="font-bold text-gray-900 text-base mb-2">Privacy &amp; Grievance Desk</h2>
              <p class="text-xs text-gray-600 mb-3">For data protection, privacy policy questions, or advertising inquiries:</p>
              <a href="mailto:grievance@sarkarsaathi.org" class="text-sm font-bold text-emerald-700 underline">grievance@sarkarsaathi.org</a>
            </div>
            <div class="p-5 bg-gray-50 rounded-xl border border-gray-200">
              <h2 class="font-bold text-gray-900 text-base mb-2">Office &amp; Response Time</h2>
              <p class="text-xs text-gray-600 mb-1">New Delhi, India</p>
              <p class="text-xs text-gray-600">Response Turnaround: <strong>24 to 48 business hours</strong> (Monday–Saturday, 10:00 AM – 6:00 PM IST).</p>
            </div>
          </div>

          <div class="p-4 bg-blue-50 rounded-xl border border-blue-200 text-sm text-blue-900 leading-relaxed">
            <strong>Security Notice:</strong> SarkarSaathi never charges fees for scheme information and will never ask for your Aadhaar number, PAN, bank account password, or OTP. Never disclose sensitive personal credentials to anyone claiming to represent government departments or this platform.
          </div>

          <section class="space-y-2 text-sm text-gray-700">
            <h2 class="text-lg font-bold text-gray-900">How to Submit a Data Correction or Official Gazette Update</h2>
            <p>To help our editorial verification desk review and publish updates rapidly within our 24–48 hour SLA, please include the following details in your email:</p>
            <ul class="list-disc pl-5 space-y-1">
              <li>Exact SarkarSaathi page URL where the outdated rate, deadline, or broken link appears.</li>
              <li>Official <code>.gov.in</code>, <code>.nic.in</code>, RBI, SEBI, or PIB notification link supporting the revised figure or eligibility rule.</li>
              <li>Brief note explaining the specific circular number, effective date, or state portal URL change.</li>
            </ul>
            <p class="pt-2">For official citizen grievances regarding actual government scheme disbursements (such as PM-KISAN DBT failures or PM Surya Ghar DISCOM delays), please use the official <a href="/official-sources" class="text-blue-700 underline font-semibold">Verified .gov.in Official Portals Directory</a> or read our <a href="/about" class="text-blue-700 underline font-semibold">4-Stage Editorial Verification Methodology</a> and <a href="/disclaimer" class="text-blue-700 underline font-semibold">Non-Affiliation Disclaimer</a>.</p>
          </section>

          <section class="space-y-2 text-sm text-gray-700 pt-4 border-t border-gray-200">
            <h2 class="text-lg font-bold text-gray-900">Editorial Independence, Transparency &amp; Public Interest Standards</h2>
            <p>SarkarSaathi.org is maintained independently for public civic literacy across India. We do not accept paid placements to promote unverified schemes, loan apps, or private intermediaries. Every correction request submitted to our desk is logged, checked directly against primary government notifications, and reflected with an updated verification date so readers can always assess recency and accuracy before taking action.</p>
            <p>Media inquiries, academic research citations, and institutional feedback on public digital infrastructure guides are welcomed through the editorial address listed above.</p>
          </section>
        </article>`,
    },
    {
      routePath: '/privacy-policy',
      title: 'Privacy Policy, DPDP Act 2023 Compliance & Google AdSense Cookie Disclosure | SarkarSaathi',
      description: 'Official Privacy Policy for SarkarSaathi.org including Google AdSense DoubleClick DART cookie disclosures, opt-out controls, and DPDP Act 2023 compliance.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
      ],
      bodyHtml: `
        <article class="bg-white p-6 sm:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-6 text-gray-700 text-sm leading-relaxed">
          <div class="inline-block bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase">Privacy, Cookie &amp; Data Protection Policy</div>
          <h1 class="text-3xl font-extrabold text-gray-900">Privacy Policy — SarkarSaathi.org</h1>
          <p class="text-xs text-gray-500">Last Updated &amp; Effective Date: November 1, 2026</p>
          <p class="text-base text-gray-700">At <strong>SarkarSaathi.org</strong> ("we", "our", or "us"), accessible from <code>https://sarkarsaathi.org</code>, protecting visitor privacy is our highest commitment. This Privacy Policy details the types of information we collect, how it is used, and your rights under applicable Indian laws including the Digital Personal Data Protection Act (DPDP Act), 2023.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">1. Zero Sensitive Personal or KYC Data Collection</h2>
          <p>SarkarSaathi.org is an open civic information directory. We do not require account registration, and we never ask for or store sensitive personal or financial identifiers such as Aadhaar numbers, PAN cards, bank account details, IFSC codes, OTPs, or caste/income certificates. All interactive tools (PPF, SSY, SCSS, and 54EC bond calculators) and bookmarking features execute locally within your browser's <code>localStorage</code> and are never transmitted to our servers.</p>

          <div class="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <h2 class="text-lg font-bold text-gray-900">2. Google AdSense &amp; Third-Party Advertising Cookie Disclosure</h2>
            <p>We partner with <strong>Google AdSense</strong> to display advertisements across SarkarSaathi.org to fund ongoing civic research, server infrastructure, and daily verification of government schemes while keeping the service 100% free for all citizens.</p>
            <ul class="list-disc pl-5 space-y-2 text-xs sm:text-sm text-gray-700">
              <li><strong>Third-Party Vendors &amp; Cookies:</strong> Third-party vendors, including Google, use cookies (such as the DoubleClick DART cookie) to serve ads based on a user's prior visits to <code>https://sarkarsaathi.org</code> or other websites on the internet.</li>
              <li><strong>Personalized Advertising:</strong> Google's use of advertising cookies enables it and its partners to serve personalized ads to our visitors based on their visit to our site and/or other sites on the Internet.</li>
              <li><strong>How Users Can Opt Out:</strong> You may opt out of personalized advertising at any time by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" class="text-blue-700 font-bold underline">Google Ads Settings (https://adssettings.google.com)</a>. Alternatively, you can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" class="text-blue-700 font-bold underline">www.aboutads.info/choices</a>.</li>
              <li><strong>Google Privacy Policy:</strong> To learn how Google handles user data in its advertising products, please visit <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" class="text-blue-700 font-bold underline">How Google uses information from sites or apps that use our services</a>.</li>
            </ul>
          </div>

          <h2 class="text-lg font-bold text-gray-900 mt-6">3. Standard Web Server Log Files</h2>
          <p>SarkarSaathi.org follows industry-standard server logging procedures for security and performance optimization. These logs record non-identifiable parameters including IP addresses, browser types, Internet Service Providers (ISPs), date/time stamps, referring/exit pages, and click counts. None of this data is linked to personally identifiable information.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">4. External Links to Government Portals (.gov.in)</h2>
          <p>Our platform contains direct reference links to official government websites (e.g. <code>myscheme.gov.in</code>, <code>pmkisan.gov.in</code>, <code>pmsuryaghar.gov.in</code>, <code>gem.gov.in</code>, and <code>rbi.org.in</code>). Once you click an external link and navigate away from SarkarSaathi.org, our Privacy Policy no longer applies. We encourage citizens to review the privacy statements of every official portal they visit.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">5. Data Protection Officer &amp; Grievance Redressal</h2>
          <p>If you have questions regarding this Privacy Policy or wish to request data deletion for any contact correspondence, please email our Grievance Desk at <a href="mailto:grievance@sarkarsaathi.org" class="text-blue-700 font-bold underline">grievance@sarkarsaathi.org</a>.</p>
        </article>`,
    },
    {
      routePath: '/disclaimer',
      title: 'Official Non-Affiliation & Financial Information Disclaimer | SarkarSaathi',
      description: 'SarkarSaathi.org is an independent information platform and is not affiliated with any government ministry. Read our complete statutory disclaimer.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Disclaimer', path: '/disclaimer' },
      ],
      bodyHtml: `
        <article class="bg-white p-6 sm:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-6 text-gray-700 text-sm leading-relaxed">
          <div class="inline-block bg-amber-50 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase">Statutory &amp; Non-Affiliation Notice</div>
          <h1 class="text-3xl font-extrabold text-gray-900">Disclaimer &amp; Non-Affiliation Notice</h1>
          <p class="text-base text-gray-700">Please read this disclaimer carefully before relying on any information, financial calculations, or scheme guides published on <strong>SarkarSaathi.org</strong>.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">1. Not an Official Government Website</h2>
          <p>SarkarSaathi.org is an independent civic research and informational portal. We are <strong>NOT affiliated with, associated with, authorized by, endorsed by, or in any way officially connected with the Government of India, any State Government, or any Ministry, Department, PSU, or statutory agency</strong>. All official government scheme names, emblems, and portal links are referenced solely for citizen awareness, public education, and fair commentary.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">2. No Financial, Tax, or Legal Advisory</h2>
          <p>Content regarding Sovereign Investments (including Section 54EC Capital Gain Tax Exemption Bonds, Sovereign Gold Bonds, and RBI Floating Rate Bonds) and Small Savings Schemes (including PPF, Sukanya Samriddhi Yojana, SCSS, and Senior Citizen Bonds) is compiled for general educational purposes. It does not constitute certified investment advice, financial planning, or tax advisory under SEBI or Income Tax regulations. Interest rates and tax exemptions are subject to periodic revision by the Ministry of Finance. Always consult a qualified Chartered Accountant or SEBI-registered financial advisor before making investment commitments.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">3. Mandatory Verification on Official Portals</h2>
          <p>While our editorial pipeline verifies records against official gazette notifications, government departments may update eligibility criteria, subsidy allocations, or application windows without notice. Citizens and enterprises must verify all scheme rules, corrigenda, and tender notices directly on the linked official <code>.gov.in</code> or <code>.nic.in</code> portal before submitting any application.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">4. Warning Against Fraudulent Middlemen</h2>
          <p>SarkarSaathi.org never charges fees for scheme guidance, never acts as an intermediary, and never collects fees to expedite government approvals. Apply exclusively through official government portals or authorized Common Service Centres (CSCs).</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">5. Editorial Review, Source Attribution &amp; Corrections</h2>
          <p>Our research desk prioritizes official gazettes, Ministry of Finance circulars, RBI master directions, NABARD/SIDBI guidelines, and authenticated state portals. If you notice any discrepancy between a published summary and a newer official notification, please notify us via our <a href="/contact" class="text-blue-700 font-semibold underline">Editorial Correction Desk</a> along with the authoritative source link so we can review and update the page within 24–48 business hours.</p>
        </article>`,
    },
    {
      routePath: '/terms',
      title: 'Terms of Use & Platform Conditions | SarkarSaathi',
      description: 'Terms and conditions governing the use of SarkarSaathi.org directories, calculators, and research archives.',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Terms of Use', path: '/terms' },
      ],
      bodyHtml: `
        <article class="bg-white p-6 sm:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-6 text-gray-700 text-sm leading-relaxed">
          <div class="inline-block bg-slate-100 text-slate-800 text-xs font-bold px-3 py-1 rounded-full uppercase">Platform Terms &amp; Conditions</div>
          <h1 class="text-3xl font-extrabold text-gray-900">Terms of Use — SarkarSaathi.org</h1>
          <p class="text-xs text-gray-500">Effective Date: November 1, 2026</p>
          <p class="text-base text-gray-700">By accessing and using <strong>SarkarSaathi.org</strong>, you agree to comply with and be bound by these Terms of Service, our Privacy Policy, and our Statutory Disclaimer. If you do not agree with any part of these terms, please discontinue use of the platform.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">1. Permitted Informational &amp; Civic Use</h2>
          <p>SarkarSaathi.org grants visitors a revocable, non-exclusive, non-transferable license to access, view, bookmark, and share compiled scheme guides, financial calculators, and comparison matrices strictly for personal, non-commercial educational and informational use.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">2. Intellectual Property &amp; Editorial Content</h2>
          <p>While underlying statutory facts, public welfare notifications, and government rules are public domain information, all original editorial guides, multilingual translations (Hindi &amp; Hinglish), comparison matrices, visual formatting, and software code on SarkarSaathi.org are protected works under applicable copyright and intellectual property laws.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">3. Limitation of Liability</h2>
          <p>All information, calculators, and tools are provided on an "as-is" and "as-available" basis without warranties of any kind. Under no circumstances shall SarkarSaathi.org, its founders, or contributors be liable for any direct, indirect, incidental, or consequential damages resulting from rejected scheme applications, missed tender deadlines, or changes in government interest rates.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">4. Governing Law &amp; Jurisdiction</h2>
          <p>These Terms shall be governed by and interpreted in accordance with the laws of India. Any disputes arising out of or related to the use of this website shall be subject to the exclusive jurisdiction of the competent courts in New Delhi, India.</p>

          <h2 class="text-lg font-bold text-gray-900 mt-6">5. External Links, Data Updates &amp; Contact Information</h2>
          <p>SarkarSaathi.org includes direct citations to external government portals (<code>.gov.in</code>, <code>.nic.in</code>, and statutory regulatory domains) strictly for citizen convenience. We are not responsible for external portal downtime, revised circulars, or changes to third-party web policies. For questions regarding these Terms, content licensing, or editorial corrections, please review our <a href="/privacy-policy" class="text-blue-700 font-semibold underline">Privacy Policy</a>, <a href="/disclaimer" class="text-blue-700 font-semibold underline">Disclaimer</a>, or contact <a href="mailto:support@sarkarsaathi.org" class="text-blue-700 font-semibold underline">support@sarkarsaathi.org</a>.</p>
        </article>`,
    },
  ];

  for (const hp of hubPages) {
    writeRouteHtml(templateHtml, hp);
    generatedCount++;
  }

  // 1B. All Long-Form Editorial Handbooks (/guides/:slug)
  for (const guide of editorialGuides) {
    const routePath = `/guides/${guide.slug}`;
    const sectionsHtml = guide.sections
      .map((sec) => {
        const parasHtml = sec.paragraphs
          .map((p) => `<p class="text-gray-700 leading-relaxed text-sm sm:text-base">${escapeHtml(p)}</p>`)
          .join('\n');
        const bulletsHtml = sec.bullets && sec.bullets.length > 0
          ? `<ul class="list-disc pl-5 space-y-1.5 text-sm text-gray-700">${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
          : '';
        const tableHtml = sec.table
          ? `<div class="overflow-x-auto my-3"><table class="w-full text-left border-collapse text-sm border border-gray-200"><thead><tr class="bg-slate-100 border-b border-gray-200">${sec.table.headers.map((h) => `<th class="p-3 font-bold text-gray-900">${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody class="divide-y divide-gray-200">${sec.table.rows.map((r) => `<tr>${r.map((cell, ci) => `<td class="p-3 ${ci === 0 ? 'font-semibold text-gray-900' : 'text-gray-700'}">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
          : '';
        const calloutHtml = sec.callout
          ? `<div class="p-4 rounded-xl border ${sec.callout.tone === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-950' : sec.callout.tone === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-blue-50 border-blue-200 text-blue-950'} text-sm"><h3 class="font-bold mb-1">${escapeHtml(sec.callout.title)}</h3><p>${escapeHtml(sec.callout.body)}</p></div>`
          : '';
        return `<section class="space-y-3 pt-4 border-t border-gray-100"><h2 class="text-xl font-bold text-gray-900">${escapeHtml(sec.heading)}</h2>${parasHtml}${tableHtml}${bulletsHtml}${calloutHtml}</section>`;
      })
      .join('\n');

    const faqsHtml = guide.faqs && guide.faqs.length > 0
      ? `<section class="space-y-3 pt-6 border-t border-gray-200"><h2 class="text-xl font-bold text-gray-900">Frequently Asked Questions</h2><div class="space-y-3">${guide.faqs.map((f) => `<div class="p-4 bg-gray-50 rounded-lg border border-gray-200"><h3 class="font-bold text-sm text-gray-900 mb-1">${escapeHtml(f.question)}</h3><p class="text-sm text-gray-700 leading-relaxed">${escapeHtml(f.answer)}</p></div>`).join('')}</div></section>`
      : '';

    const sourcesHtml = guide.primarySources && guide.primarySources.length > 0
      ? `<section class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2"><h2 class="text-base font-bold text-gray-900">Primary Statutory &amp; Official Portal Citations</h2><ul class="list-disc pl-5 text-sm space-y-1">${guide.primarySources.map((src) => `<li><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer" class="text-blue-700 underline font-medium">${escapeHtml(src.label)}</a></li>`).join('')}</ul></section>`
      : '';

    const relatedHtml = guide.relatedLinks && guide.relatedLinks.length > 0
      ? `<section class="pt-4 border-t border-gray-200 space-y-2"><h2 class="text-base font-bold text-gray-900">Related Tools &amp; Scheme Profiles</h2><div class="flex flex-wrap gap-4 text-sm font-medium">${guide.relatedLinks.map((rl) => `<a href="${escapeHtml(rl.slug ? `${rl.path}/${rl.slug}` : rl.path)}" class="text-blue-700 underline font-bold">${escapeHtml(rl.label)}</a>`).join('')}<a href="/guides" class="text-blue-700 underline font-bold">← All Editorial Handbooks</a></div></section>`
      : '';

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.metaDescription,
      datePublished: guide.publishedDate,
      dateModified: guide.lastUpdated,
      inLanguage: 'en-IN',
      author: {
        '@type': 'Organization',
        name: guide.authorName,
        url: PRODUCTION_DOMAIN,
      },
      publisher: {
        '@type': 'Organization',
        name: 'SarkarSaathi',
        url: PRODUCTION_DOMAIN,
        logo: {
          '@type': 'ImageObject',
          url: `${PRODUCTION_DOMAIN}/icon-192x192.png`,
        },
      },
      mainEntityOfPage: `${PRODUCTION_DOMAIN}${routePath}`,
    };

    writeRouteHtml(templateHtml, {
      routePath,
      title: `${guide.title} | SarkarSaathi`,
      description: guide.metaDescription,
      keywords: guide.keywords.join(', '),
      ogType: 'article',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Editorial Guides', path: '/guides' },
        { name: guide.shortTitle, path: routePath },
      ],
      jsonLd: articleSchema,
      bodyHtml: `
        <article class="bg-white p-6 sm:p-10 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div class="text-xs font-semibold text-indigo-700 uppercase tracking-wide">${escapeHtml(guide.category)} · ${guide.readTimeMinutes} Min Read · Published ${escapeHtml(guide.publishedDate)} · Updated ${escapeHtml(guide.lastUpdated)}</div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">${escapeHtml(guide.title)}</h1>
          <p class="text-base text-gray-700 leading-relaxed font-medium bg-slate-50 p-4 rounded-xl border border-slate-200">${escapeHtml(guide.summary)}</p>
          <div class="text-xs text-gray-600">Author: <strong>${escapeHtml(guide.authorName)}</strong> (${escapeHtml(guide.authorRole)}) · Reviewed by: <strong>${escapeHtml(guide.reviewerName)}</strong></div>
          ${sectionsHtml}
          ${faqsHtml}
          ${sourcesHtml}
          ${relatedHtml}
        </article>`,
    });
    generatedCount++;
  }

  // 2. All Verified Subsidies (/subsidies/:slug)
  for (let subIdx = 0; subIdx < publishedSubsidies.length; subIdx++) {
    const sub = publishedSubsidies[subIdx];
    const slug = sub.slug || sub.id;
    const benefit = sub.maximumBenefit || sub.subsidyAmount || sub.benefitType || 'Government Financial Assistance';
    const ministry = sub.ministry || sub.authority || 'Government of India';
    const stateName = sub.state || 'All India';
    const routePath = `/subsidies/${slug}`;
    const subEnrich = getSubsidyEnrichment(sub);
    const subCtr = getSubsidyHighCtrOverride(slug);
    const effectiveSubFaqs = subCtr?.faqs && subCtr.faqs.length >= 3 ? subCtr.faqs : subEnrich.faqs;
    const siblingSubsidies = pickCircularSiblings(
      publishedSubsidies,
      subIdx,
      6,
      (x) => (x.state || 'All India') === stateName || x.category === sub.category
    );
    const matchedGuides = pickRelatedGuides(`${sub.title} ${sub.category} ${sub.description || ''} ${stateName}`, 2);
    const siblingSubHtml = renderRelatedLinksSection(
      `Related Verified ${sub.category || 'Government'} Subsidies (${siblingSubsidies.length})`,
      siblingSubsidies.map((s) => ({
        href: `/subsidies/${s.slug || s.id}`,
        label: s.title,
        meta: `${s.maximumBenefit || s.subsidyAmount || s.category} (${s.state || 'All India'})`,
      }))
    );
    const guideSubHtml = renderRelatedLinksSection(
      'Recommended In-Depth Editorial Handbooks',
      matchedGuides.map((g) => ({
        href: `/guides/${g.slug}`,
        label: g.title,
        meta: `${g.readTimeMinutes} min read`,
      }))
    );
    const subFaqsHtml = renderEnrichedFaqsHtml(`Frequently Asked Questions — ${sub.title}`, effectiveSubFaqs);
    const subFaqSchema = buildFaqSchema(effectiveSubFaqs);
    const subSchemas: Array<Record<string, any>> = [
      getGovernmentServiceSchema(sub),
      ...(subFaqSchema ? [subFaqSchema] : []),
    ];
    const subQuickAnswerHtml = subCtr
      ? `<section class="p-4 sm:p-5 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2"><h2 class="text-xs font-extrabold text-emerald-900 uppercase tracking-wider">${escapeHtml(subCtr.quickAnswerTitle)}</h2><p class="text-sm sm:text-base text-gray-900 font-medium leading-relaxed">${escapeHtml(subCtr.quickAnswerText)}</p></section>`
      : '';
    const subH1 = subCtr?.h1 || `${sub.title} (2026): Benefit, Eligibility & Online Application`;

    const bodyHtml = `
      <article class="bg-white p-6 rounded-xl border border-gray-200 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-emerald-700">
          <span>${escapeHtml(sub.category)} · ${escapeHtml(stateName)} · Verified Scheme</span>
          <span class="bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full font-mono text-emerald-800">Verified: ${escapeHtml(subEnrich.lastVerifiedDate)}</span>
        </div>
        <h1 class="text-2xl font-bold text-gray-900">${escapeHtml(subH1)}</h1>
        ${subQuickAnswerHtml}
        <p class="text-gray-700 leading-relaxed">${escapeHtml(sub.description || sub.shortDescription || '')}</p>
        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg text-sm">
          <div><dt class="font-bold text-gray-600">Nodal Ministry / Authority:</dt><dd>${escapeHtml(ministry)}</dd></div>
          <div><dt class="font-bold text-gray-600">Subsidy / Financial Benefit:</dt><dd class="font-bold text-emerald-800">${escapeHtml(benefit)}</dd></div>
          <div><dt class="font-bold text-gray-600">Target Beneficiary:</dt><dd>${escapeHtml(sub.beneficiaryType || 'Eligible Indian Citizens / MSMEs / Farmers')}</dd></div>
          <div><dt class="font-bold text-gray-600">Geographic Coverage &amp; Mode:</dt><dd>${escapeHtml(stateName)}${sub.applicationMode ? ` · ${escapeHtml(sub.applicationMode)}` : ''}</dd></div>
          <div class="sm:col-span-2"><dt class="font-bold text-gray-600">Official Government Portal (.gov.in / .nic.in):</dt><dd><a href="${escapeHtml(subEnrich.officialPortalUrl)}" class="text-blue-700 font-bold underline" target="_blank" rel="noopener noreferrer">${escapeHtml(subEnrich.officialSourceLabel)} — ${escapeHtml(subEnrich.officialPortalUrl)}</a></dd></div>
        </dl>
        ${sub.benefits ? renderListSection('Detailed Scheme Benefits & Assistance Structure', sub.benefits, false) : ''}
        ${renderListSection('Eligibility Criteria & Income / Demographic Thresholds (पात्रता मापदंड)', subEnrich.eligibilityCriteria, false)}
        ${renderListSection('Exact Required Documents Checklist (आवश्यक दस्तावेज)', subEnrich.documentsChecklist, false)}
        ${renderListSection('How to Apply Online (ऑनलाइन आवेदन प्रक्रिया)', subEnrich.onlineSteps, true)}
        ${renderListSection('Offline Application via CSC / District Nodal Office (ऑफलाइन प्रक्रिया)', subEnrich.offlineSteps, true)}
        ${sub.sourceNotes ? `<p class="text-xs text-gray-600 bg-slate-50 p-3 rounded-lg"><strong>Verification Note:</strong> ${escapeHtml(sub.sourceNotes)}</p>` : ''}
        ${subFaqsHtml}
        ${siblingSubHtml}
        ${guideSubHtml}
        <div class="text-xs text-gray-500 pt-4 border-t flex flex-wrap gap-4">
          <a href="/subsidies" class="underline text-blue-700 font-semibold">← Browse All ${publishedSubsidies.length} Verified Subsidies</a>
          <a href="/guides" class="underline text-blue-700 font-semibold">In-Depth Editorial Handbooks</a>
          <a href="/questions" class="underline text-blue-700 font-semibold">Scheme Eligibility Q&amp;A</a>
          <a href="/tools" class="underline text-blue-700 font-semibold">Subsidy &amp; Tax Calculators</a>
        </div>
      </article>`;

    const pageMeta: PageMeta = {
      routePath,
      title: subCtr?.seoTitle || `${sub.title} (2026) — ${benefit}, Eligibility & Online Apply | SarkarSaathi`,
      description: subCtr?.description || `${sub.title} (${ministry}): Get ${benefit}. Check 2026 eligibility rules, required documents, beneficiary status, and official .gov.in online application link.`,
      keywords: `${sub.title}, ${sub.title} online apply, ${sub.title} eligibility, ${sub.category} subsidy, ${stateName} sarkari yojana`,
      ogType: 'article',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Subsidies & Benefits', path: '/subsidies' },
        { name: sub.title, path: routePath },
      ],
      jsonLd: subSchemas,
      bodyHtml,
    };

    writeRouteHtml(templateHtml, pageMeta);
    generatedCount++;

    // Also pre-render /schemes/pm-kisan alias with canonical to /subsidies/pm-kisan-samman-nidhi
    if (slug === 'pm-kisan-samman-nidhi') {
      writeRouteHtml(templateHtml, {
        ...pageMeta,
        routePath: '/schemes/pm-kisan',
        canonicalPath: '/subsidies/pm-kisan-samman-nidhi',
      });
      generatedCount++;
    }
  }

  // 3. All Sovereign & Statutory Investments (/investments/:slug) — all public canonical routes are index, follow
  const indexableInvestments = investments.filter(isIndexableInvestment);
  for (let invIdx = 0; invIdx < investments.length; invIdx++) {
    const inv = investments[invIdx];
    const slug = inv.slug || inv.id;
    const routePath = `/investments/${slug}`;
    const minInv = inv.minInvestment ? `₹${inv.minInvestment.toLocaleString('en-IN')}` : 'As notified';
    const maxInv = inv.maxInvestment ? (typeof inv.maxInvestment === 'number' ? `₹${inv.maxInvestment.toLocaleString('en-IN')}` : inv.maxInvestment) : 'No upper limit';
    const returnVal = inv.expectedReturn || inv.notifiedRate || 'Sovereign Rate';
    const lockVal = inv.lockInPeriod || inv.tenure || 'Statutory Tenure';
    const taxVal = inv.taxTreatment || 'Section 54EC / Section 80C as applicable';
    const enrichment = getInvestmentEnrichment(inv);
    const ctrOverride = getInvestmentHighCtrOverride(slug);
    const effectiveFaqs = ctrOverride?.faqs || enrichment.faqs;
    const pageTitle = ctrOverride?.seoTitle || `${inv.title} — Interest Rate (${returnVal}), Tax Exemption & Rules | SarkarSaathi`;
    const pageH1 = ctrOverride?.h1 || inv.title;
    const pageDescription =
      ctrOverride?.description ||
      `${inv.title}: Check current interest rate (${returnVal}), sovereign backing (${inv.authority || 'Government of India'}), Section 54EC / 80C tax exemption, lock-in period (${lockVal}), and application steps.`;

    const faqsHtml = renderEnrichedFaqsHtml('Frequently Asked Questions (Regulatory & Tax Rules)', effectiveFaqs);
    const quickAnswerLinksHtml =
      ctrOverride?.officialLinks && ctrOverride.officialLinks.length > 0
        ? `<div class="flex flex-wrap gap-2 pt-1">${ctrOverride.officialLinks
            .map(
              (lnk) =>
                `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1 bg-white border border-emerald-300 rounded-lg text-xs font-bold text-emerald-900 underline">${escapeHtml(lnk.label)} ↗</a>`
            )
            .join('')}</div>`
        : '';
    const quickAnswerHtml = ctrOverride
      ? `<section class="p-4 sm:p-5 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2"><h2 class="text-xs font-extrabold text-emerald-900 uppercase tracking-wider">${escapeHtml(ctrOverride.quickAnswerTitle)}</h2><p class="text-sm sm:text-base text-gray-900 font-medium leading-relaxed">${escapeHtml(ctrOverride.quickAnswerText)}</p>${quickAnswerLinksHtml}</section>`
      : '';
    const pordCalculatorGuideHtml =
      slug === 'post-office-recurring-deposit'
        ? `<section class="p-5 bg-blue-50/70 rounded-xl border border-blue-200 space-y-2"><h2 class="text-base sm:text-lg font-bold text-gray-900">Post Office RD (PORD) 6.7% Quarterly Compounding &amp; Loan / Exit Rules (2026)</h2><p class="text-sm text-gray-700 leading-relaxed">India Post computes 5-Year Recurring Deposit maturity using quarterly compounding at <strong>6.7% p.a.</strong> (₹100 minimum monthly deposit, multiples of ₹10, no upper ceiling). For example, ₹5,000/month over 60 months totals ₹3,00,000 deposited and matures at <strong>₹3,56,830</strong> (₹56,830 sovereign interest). A <strong>50% loan facility</strong> is allowed after 12 monthly deposits at RD rate + 2% (8.7% p.a.), and premature closure is allowed after 3 years at the Post Office Savings Account rate (4.0% p.a.).</p></section>`
        : '';
    const comparisonTableHtml = ctrOverride?.comparisonTable ? renderComparisonTableHtml(ctrOverride.comparisonTable) : '';

    const docsHtml = inv.requiredDocuments && inv.requiredDocuments.length > 0
      ? `<section class="mt-4"><h2 class="text-lg font-bold text-gray-900 mb-1">Required Documents (KYC Checklist)</h2><ul class="list-disc pl-5 text-sm text-gray-700 space-y-1">${inv.requiredDocuments.map(d => `<li>${escapeHtml(d)}</li>`).join('')}</ul></section>`
      : '';

    const processHtml = inv.accountOpeningProcess && inv.accountOpeningProcess.length > 0
      ? `<section class="mt-4"><h2 class="text-lg font-bold text-gray-900 mb-1">How to Invest &amp; Application Procedure</h2><ol class="list-decimal pl-5 text-sm text-gray-700 space-y-1">${inv.accountOpeningProcess.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ol></section>`
      : '';

    const invAny = inv as any;
    const extraInvSections = [
      renderListSection('Deposit, Denominations & Subscription Rules', invAny.depositRules),
      renderListSection('Return Mechanism & Interest Payout Schedule', invAny.returnMechanism),
      renderListSection('Premature Withdrawal, Exit & Redemption Rules', invAny.withdrawalRules),
      renderListSection('Loan Facility & Collateral Usage', invAny.loanFacilityRules),
      renderListSection('Key Statutory Conditions & Important Rules', invAny.importantRules),
    ].filter(Boolean).join('\n');

    const categoryContextHtml = `<section class="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200"><h2 class="text-base font-bold text-gray-900 mb-1">Investor Access, Liquidity &amp; Regulatory Context</h2><p class="text-sm text-gray-700 leading-relaxed">${escapeHtml(buildInvestmentCategoryContext(inv))}</p></section>`;

    const idxInIndexable = indexableInvestments.findIndex((x) => (x.slug || x.id) === slug);
    const siblingInvestments = pickCircularSiblings(
      indexableInvestments,
      idxInIndexable >= 0 ? idxInIndexable : invIdx % Math.max(1, indexableInvestments.length),
      6,
      (x) => x.category === inv.category
    );
    const invGuides = pickRelatedGuides(`${inv.title} ${inv.category || ''} ${inv.description || ''} ${taxVal}`, 2);
    const siblingInvHtml = renderRelatedLinksSection(
      `Related Sovereign &amp; Statutory Investment Instruments`,
      siblingInvestments.map((x) => ({
        href: `/investments/${x.slug || x.id}`,
        label: x.title,
        meta: `${x.expectedReturn || x.category || 'Verified Instrument'} · ${x.authority || 'Government of India'}`,
      }))
    );
    const invGuideHtml = renderRelatedLinksSection(
      'In-Depth Investment & Tax Handbooks',
      invGuides.map((g) => ({
        href: `/guides/${g.slug}`,
        label: g.title,
        meta: `${g.readTimeMinutes} min read`,
      }))
    );

    const financialProductSchema = {
      '@context': 'https://schema.org',
      '@type': 'FinancialProduct',
      name: inv.title,
      description: pageDescription,
      category: inv.category || 'Sovereign Fixed Income',
      url: `${PRODUCTION_DOMAIN}${routePath}`,
      provider: {
        '@type': 'Organization',
        name: enrichment.nodalRegulator.agencyName,
        url: enrichment.nodalRegulator.officialPortalUrl,
      },
      feesAndCommissionsSpecification: taxVal,
    };
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: ctrOverride?.h1 || `${inv.title} — Interest Rate (${returnVal}), Tax Exemption & Official Subscription Guide`,
      description: pageDescription,
      mainEntityOfPage: `${PRODUCTION_DOMAIN}${routePath}`,
      author: { '@type': 'Organization', name: 'SarkarSaathi Editorial Desk', url: PRODUCTION_DOMAIN },
      publisher: { '@type': 'Organization', name: 'SarkarSaathi', url: PRODUCTION_DOMAIN },
    };
    const invFaqSchema = buildFaqSchema(effectiveFaqs);
    const invSchemas: Array<Record<string, any>> = [
      financialProductSchema,
      articleSchema,
      getInvestmentBreadcrumbSchema('investments', inv.title, slug),
      ...(invFaqSchema ? [invFaqSchema] : []),
    ];

    writeRouteHtml(templateHtml, {
      routePath,
      title: pageTitle,
      description: pageDescription,
      ogType: 'article',
      noIndex: !isIndexableInvestment(inv),
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Sovereign Investments', path: '/investments' },
        { name: inv.title, path: routePath },
      ],
      jsonLd: invSchemas,
      bodyHtml: `
        <article class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div class="text-xs font-semibold text-blue-700 uppercase tracking-wide">Sovereign Investment · ${escapeHtml(inv.riskLevel || 'Low')} Risk · ${escapeHtml(inv.category || 'Government Bond')} · ${escapeHtml(inv.authority || 'Government of India')}</div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">${escapeHtml(pageH1)}</h1>
          <p class="text-base text-gray-700 leading-relaxed">${escapeHtml(inv.description || '')}</p>
          ${quickAnswerHtml}
          ${pordCalculatorGuideHtml}

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Return / Interest</span><strong class="text-base text-emerald-800">${escapeHtml(returnVal)}</strong></div>
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Lock-In Period</span><strong class="text-gray-900">${escapeHtml(lockVal)}</strong></div>
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Min Investment</span><strong class="text-gray-900">${escapeHtml(minInv)}</strong></div>
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Max Investment</span><strong class="text-gray-900">${escapeHtml(maxInv)}</strong></div>
          </div>

          ${comparisonTableHtml}

          <div class="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-sm text-emerald-950">
            <h2 class="font-bold mb-1">Tax Exemption &amp; Benefits</h2>
            <p>${escapeHtml(taxVal)}</p>
          </div>

          ${renderNodalAgencyBox('Official Regulator & Issuer Portal', enrichment.nodalRegulator)}
          ${renderSpecTableHtml('Instrument & Tax Specification Matrix', enrichment.specTable)}
          ${renderDprStepsHtml(enrichment.subscriptionTitle, '', enrichment.subscriptionSteps, enrichment.kycChecklist)}
          ${extraInvSections}
          ${categoryContextHtml}
          ${docsHtml}
          ${processHtml}
          ${faqsHtml}
          ${siblingInvHtml}
          ${invGuideHtml}

          <div class="pt-4 border-t border-gray-200 flex flex-wrap gap-4 text-sm font-medium">
            <a href="/investments" class="text-blue-700 underline font-bold">← All Sovereign Investments &amp; 54EC Bonds</a>
            <a href="/comparisons" class="text-blue-700 underline font-bold">Compare With PPF, SSY &amp; SCSS</a>
            <a href="/tools" class="text-blue-700 underline font-bold">Tax &amp; Return Calculators</a>
            <a href="/guides" class="text-blue-700 underline font-bold">Editorial Handbooks</a>
          </div>
        </article>`,
    });
    generatedCount++;
  }

  // 4. All Investment Schemes (/investment-schemes/:slug)
  for (let scIdx = 0; scIdx < schemes.length; scIdx++) {
    const sc = schemes[scIdx];
    const slug = sc.slug || sc.id;
    const routePath = `/investment-schemes/${slug}`;
    const enrichment = getSchemeEnrichment(sc);

    const faqsHtml = renderEnrichedFaqsHtml('Frequently Asked Questions (Eligibility & Guidelines)', enrichment.faqs);

    const docsHtml = sc.requiredDocuments && sc.requiredDocuments.length > 0
      ? `<section class="mt-4"><h2 class="text-lg font-bold text-gray-900 mb-1">Mandatory Required Documents</h2><ul class="list-disc pl-5 text-sm text-gray-700 space-y-1">${sc.requiredDocuments.map(d => `<li>${escapeHtml(d)}</li>`).join('')}</ul></section>`
      : '';

    const processHtml = sc.registrationProcess && sc.registrationProcess.length > 0
      ? `<section class="mt-4"><h2 class="text-lg font-bold text-gray-900 mb-1">Step-by-Step Application &amp; Account Opening</h2><ol class="list-decimal pl-5 text-sm text-gray-700 space-y-1">${sc.registrationProcess.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ol></section>`
      : (sc.applicationProcess ? `<section class="mt-4"><h2 class="text-lg font-bold text-gray-900 mb-1">Application Procedure</h2><p class="text-sm text-gray-700">${escapeHtml(sc.applicationProcess)}</p></section>` : '');

    const siblingSchemes = pickCircularSiblings(schemes, scIdx, 6, (x) => (x as any).category === (sc as any).category);
    const scGuides = pickRelatedGuides(`${sc.title} ${sc.authority || ''} ${sc.description || ''}`, 2);
    const siblingSchemeHtml = renderRelatedLinksSection(
      'Related Government Savings & Institutional Schemes',
      siblingSchemes.map((x) => ({
        href: `/investment-schemes/${x.slug || x.id}`,
        label: x.title,
        meta: x.authority || 'Government of India',
      }))
    );
    const scGuideHtml = renderRelatedLinksSection(
      'Recommended Policy & Tax Handbooks',
      scGuides.map((g) => ({
        href: `/guides/${g.slug}`,
        label: g.title,
        meta: `${g.readTimeMinutes} min read`,
      }))
    );

    const schemeSchema = {
      '@context': 'https://schema.org',
      '@type': 'GovernmentService',
      name: sc.title,
      serviceType: sc.category || 'Government Investment & Incentive Scheme',
      description: sc.description || `${sc.title} administered by ${enrichment.nodalAgency.agencyName}.`,
      url: `${PRODUCTION_DOMAIN}${routePath}`,
      provider: {
        '@type': 'GovernmentOrganization',
        name: enrichment.nodalAgency.agencyName,
        url: enrichment.nodalAgency.officialPortalUrl,
      },
    };
    const scAny = sc as any;
    const scTitle = scAny.seoTitle || `${sc.title} (2026) — Interest Rate, Rules, Calculator & Benefits | SarkarSaathi`;
    const scH1 = scAny.seoH1 || `${sc.title} (2026 Rules & Guidelines)`;
    const scDescription =
      scAny.seoDescription ||
      `${sc.title} (${sc.authority || 'Ministry of Finance'}): Complete guide to 2026 interest rates, eligibility criteria, tax exemptions, and step-by-step application rules.`;
    const scQuickLinksHtml =
      Array.isArray(scAny.officialLinks) && scAny.officialLinks.length > 0
        ? `<div class="flex flex-wrap gap-2 pt-2">${scAny.officialLinks
            .map(
              (lnk: { label: string; url: string }) =>
                `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1 bg-white border border-emerald-300 rounded-lg text-xs font-bold text-emerald-900 underline">${escapeHtml(lnk.label)} ↗</a>`
            )
            .join('')}</div>`
        : '';

    const schemeArticleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: scTitle,
      description: scDescription,
      mainEntityOfPage: `${PRODUCTION_DOMAIN}${routePath}`,
      author: { '@type': 'Organization', name: 'SarkarSaathi Editorial Desk', url: PRODUCTION_DOMAIN },
      publisher: { '@type': 'Organization', name: 'SarkarSaathi', url: PRODUCTION_DOMAIN },
    };
    const scFaqSchema = buildFaqSchema(enrichment.faqs);
    const scSchemas: Array<Record<string, any>> = [
      schemeSchema,
      schemeArticleSchema,
      getInvestmentBreadcrumbSchema('investment-schemes', sc.title, slug),
      ...(scFaqSchema ? [scFaqSchema] : []),
    ];

    writeRouteHtml(templateHtml, {
      routePath,
      title: scTitle,
      description: scDescription,
      ogType: 'article',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Investment Schemes', path: '/investment-schemes' },
        { name: sc.title, path: routePath },
      ],
      jsonLd: scSchemas,
      bodyHtml: `
        <article class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div class="text-xs font-semibold text-emerald-700 uppercase tracking-wide">Government Investment &amp; Savings Scheme · ${escapeHtml(sc.authority || 'Ministry of Finance')}</div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">${escapeHtml(scH1)}</h1>
          <p class="text-base text-gray-700 leading-relaxed">${escapeHtml(sc.description || '')}</p>

          ${
            scAny.quickAnswerText || scQuickLinksHtml
              ? `<div class="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-sm text-emerald-950 space-y-1.5">
                  <h2 class="text-xs font-extrabold uppercase tracking-wider text-emerald-900">2026 Grant Limits, Eligibility &amp; Official Portal Links</h2>
                  ${scAny.quickAnswerText ? `<p class="font-medium leading-relaxed">${escapeHtml(scAny.quickAnswerText)}</p>` : ''}
                  ${scQuickLinksHtml}
                </div>`
              : ''
          }

          ${sc.financialParameters ? `
          <div class="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-sm text-emerald-950">
            <h2 class="font-bold mb-1">Financial Parameters &amp; Notified Rates</h2>
            <p>${escapeHtml(sc.financialParameters)}</p>
          </div>` : ''}

          ${renderNodalAgencyBox('Official Nodal Ministry & Single-Window Portal', enrichment.nodalAgency)}
          ${renderSpecTableHtml('Scheme Specification & Compliance Table', enrichment.specTable)}

          ${sc.benefits ? `
          <section class="mt-4">
            <h2 class="text-lg font-bold text-gray-900 mb-1">Key Benefits &amp; Sovereign Guarantee</h2>
            <p class="text-sm text-gray-700 leading-relaxed">${escapeHtml(sc.benefits)}</p>
          </section>` : ''}

          ${sc.eligibility ? `
          <section class="mt-4">
            <h2 class="text-lg font-bold text-gray-900 mb-1">Eligibility Criteria &amp; Target Beneficiaries</h2>
            <p class="text-sm text-gray-700 leading-relaxed">${escapeHtml(sc.eligibility)}</p>
          </section>` : ''}

          ${docsHtml}
          ${processHtml}
          ${faqsHtml}
          ${siblingSchemeHtml}
          ${scGuideHtml}

          <div class="pt-4 border-t border-gray-200 flex flex-wrap gap-4 text-sm font-medium">
            <a href="/investment-schemes" class="text-blue-700 underline font-bold">← All Investment &amp; Savings Schemes</a>
            <a href="/investments" class="text-blue-700 underline font-bold">54EC Capital Gain Bonds</a>
            <a href="/tools" class="text-blue-700 underline font-bold">Maturity Calculators</a>
            <a href="/guides" class="text-blue-700 underline font-bold">Editorial Handbooks</a>
          </div>
        </article>`,
    });
    generatedCount++;
  }

  // 5. All Verified Citizen Questions (/questions/:slug) with English + Hindi + Hinglish answers!
  for (let qIdx = 0; qIdx < questions.length; qIdx++) {
    const q = questions[qIdx];
    const routePath = `/questions/${q.slug}`;
    const ctrOverride = getQuestionHighCtrOverride(q.slug);
    const pageTitle = ctrOverride?.seoTitle || `${q.canonical_question} | Verified Rule & Hindi Guide — SarkarSaathi`;
    const pageH1 = ctrOverride?.h1 || q.canonical_question;
    const directAnswer = ctrOverride?.directAnswer || q.short_answer;
    const pageDescription = (ctrOverride?.description || q.short_answer).slice(0, 160);
    const visibleFaqs = getQuestionVisibleFaqs(q, ctrOverride);
    const visibleFaqsHtml = renderEnrichedFaqsHtml('Frequently Asked Questions — 2026 Rules & Citations', visibleFaqs);
    const qComparisonTableHtml = ctrOverride?.comparisonTable ? renderComparisonTableHtml(ctrOverride.comparisonTable) : '';

    const hiQ = q.translations?.hi?.canonical_question || '';
    const hiA = q.translations?.hi?.detailed_answer || q.translations?.hi?.short_answer || '';
    const hinglishQ = q.translations?.hinglish?.canonical_question || '';
    const hinglishA = q.translations?.hinglish?.detailed_answer || q.translations?.hinglish?.short_answer || '';

    const siblingQuestions = pickCircularSiblings(questions, qIdx, 6, (x) => x.category === q.category);
    const qGuides = pickRelatedGuides(`${q.canonical_question} ${q.category} ${q.subcategory} ${(q.keywords || []).join(' ')}`, 2);
    const siblingQHtml = renderRelatedLinksSection(
      `Related Verified Q&A in ${q.category}`,
      siblingQuestions.map((sq) => ({
        href: `/questions/${sq.slug}`,
        label: sq.canonical_question,
        meta: sq.subcategory,
      }))
    );
    const qGuideHtml = renderRelatedLinksSection(
      'In-Depth Editorial Handbooks for This Topic',
      qGuides.map((g) => ({
        href: `/guides/${g.slug}`,
        label: g.title,
        meta: `${g.readTimeMinutes} min read`,
      }))
    );

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': ['WebPage', 'FAQPage'],
      '@id': `${PRODUCTION_DOMAIN}${routePath}#webpage`,
      url: `${PRODUCTION_DOMAIN}${routePath}`,
      name: pageH1,
      description: directAnswer,
      dateModified: q.verified_at || '2026-11-15',
      mainEntity: visibleFaqs.map((vf, idx) => ({
        '@type': 'Question',
        name: vf.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: idx === 0 && q.detailed_answer && !ctrOverride?.extraFaqs ? q.detailed_answer : vf.answer,
        },
      })),
      breadcrumb: buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Verified Q&A', path: '/questions' },
        { name: pageH1, path: routePath },
      ]),
    };

    writeRouteHtml(templateHtml, {
      routePath,
      title: pageTitle,
      description: pageDescription,
      keywords: [...(q.keywords || []), q.category, q.subcategory].join(', '),
      ogType: 'article',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Verified Q&A', path: '/questions' },
        { name: pageH1, path: routePath },
      ],
      jsonLd: faqSchema,
      bodyHtml: `
        <article class="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
          <div class="text-xs font-semibold text-blue-700">${escapeHtml(q.category)} · ${escapeHtml(q.subcategory)} · Source: ${escapeHtml(q.source_publisher)} · <a href="/about" class="underline">Verified by SarkarSaathi Editorial Desk</a></div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">${escapeHtml(pageH1)}</h1>
          <section class="bg-blue-50 p-4 rounded-xl border border-blue-200 space-y-1">
            <h2 class="text-xs font-extrabold text-blue-900 uppercase tracking-wider">Quick Answer Box — 2026 Official Rule</h2>
            <p class="text-gray-900 font-semibold leading-relaxed">${escapeHtml(directAnswer)}</p>
          </section>
          ${qComparisonTableHtml}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section class="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs">
              <h2 class="font-extrabold uppercase tracking-wider text-slate-800">Official Rule Citations (${escapeHtml(q.source_publisher)})</h2>
              <p class="font-semibold text-slate-900">${escapeHtml(q.source_title)}</p>
              ${
                q.supporting_claims && q.supporting_claims.length > 0
                  ? `<ul class="space-y-1 text-slate-700">${q.supporting_claims
                      .slice(0, 2)
                      .map((c) => `<li><strong>${escapeHtml(c.citation_source)}:</strong> ${escapeHtml(c.claim)}</li>`)
                      .join('')}</ul>`
                  : ''
              }
              <div class="flex flex-wrap gap-2 pt-1">${(q.official_source_urls || [])
                .slice(0, 2)
                .map(
                  (u) =>
                    `<a href="${escapeHtml(u)}" target="_blank" rel="noopener noreferrer" class="underline font-bold text-blue-700">${escapeHtml(
                      u.replace('https://', '').split('/')[0]
                    )} ↗</a>`
                )
                .join('')}</div>
            </section>
            <section class="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs">
              <h2 class="font-extrabold uppercase tracking-wider text-slate-800">3 Related Verified Q&amp;As</h2>
              <ul class="space-y-1.5">${siblingQuestions
                .slice(0, 3)
                .map(
                  (sq) =>
                    `<li><a href="/questions/${escapeHtml(sq.slug)}" class="font-bold text-blue-800 underline">${escapeHtml(
                      sq.canonical_question
                    )} →</a></li>`
                )
                .join('')}</ul>
            </section>
          </div>
          <div class="text-gray-700 leading-relaxed">${escapeHtml(q.detailed_answer)}</div>
          ${visibleFaqsHtml}
          ${
            hiA
              ? `<section class="pt-4 border-t border-gray-100"><h2 class="text-lg font-bold text-gray-900">हिंदी में जानकारी: ${escapeHtml(hiQ)}</h2><p class="text-gray-700 mt-1">${escapeHtml(hiA)}</p></section>`
              : ''
          }
          ${
            hinglishA
              ? `<section class="pt-4 border-t border-gray-100"><h2 class="text-lg font-bold text-gray-900">Hinglish Guide: ${escapeHtml(hinglishQ)}</h2><p class="text-gray-700 mt-1">${escapeHtml(hinglishA)}</p></section>`
              : ''
          }
          ${
            q.alternate_phrasings && q.alternate_phrasings.length > 0
              ? `<section class="pt-4 border-t border-gray-100"><h2 class="text-base font-bold text-gray-900 mb-1">Common Search Phrasings &amp; Related Queries</h2><ul class="list-disc pl-5 text-sm text-gray-700 space-y-1">${q.alternate_phrasings.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul></section>`
              : ''
          }
          ${
            q.supporting_claims && q.supporting_claims.length > 0
              ? `<section class="pt-4 border-t border-gray-100"><h2 class="text-base font-bold text-gray-900 mb-1">Verified Regulatory Citations</h2><ul class="list-disc pl-5 text-sm text-gray-700 space-y-1">${q.supporting_claims.map((c) => `<li><strong>${escapeHtml(c.citation_source)}:</strong> ${escapeHtml(c.claim)}</li>`).join('')}</ul></section>`
              : ''
          }
          ${
            q.reviewer_notes
              ? `<div class="p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-950"><strong>Editorial Advisory:</strong> ${escapeHtml(q.reviewer_notes)}</div>`
              : ''
          }
          <p class="text-xs text-gray-500 pt-3">Primary Authority: <a href="${escapeHtml(q.source_url)}" class="underline text-blue-700" rel="noopener noreferrer">${escapeHtml(q.source_title)}</a> · Last Verified: ${escapeHtml(q.verified_at || '2026-11-15')}</p>
          ${siblingQHtml}
          ${qGuideHtml}
          <div class="flex flex-wrap gap-4 pt-2 border-t text-sm">
            <a href="/questions" class="text-blue-700 underline">← Back to Citizen Q&amp;A Hub</a>
            <a href="/guides" class="text-blue-700 underline">Editorial Handbooks</a>
            <a href="/tools" class="text-blue-700 underline">Tax &amp; Maturity Calculators</a>
            <a href="/subsidies" class="text-blue-700 underline">Verified Subsidies Directory</a>
          </div>
        </article>`,
    });
    generatedCount++;
  }

  // 6. All Tenders (/tenders/:slug) & News (/news/:slug) & Official Sources (/official-sources/:slug)
  for (let tIdx = 0; tIdx < tenders.length; tIdx++) {
    const t = tenders[tIdx];
    const tAny = t as any;
    const slug = t.slug || t.id;
    const routePath = `/tenders/${slug}`;
    const tenderVal = tAny.tenderValue || tAny.estimatedValue || 'As per tender schedule';
    const emdVal = tAny.emdAmount || tAny.bidSecurity || 'See DNIT / MSE Exemption';
    const deadline = tAny.submissionDeadline || tAny.closingDate || 'Refer CPPP / GeM Notice';
    const portalUrl = tAny.nitDocumentUrl || tAny.officialDocumentUrl || tAny.officialPortalUrl || tAny.sourceUrl || '#';
    const enrichment = getTenderEnrichment(t);

    const tenderFaqsHtml = renderEnrichedFaqsHtml('Tender Participation & Compliance FAQs', enrichment.faqs);

    const siblingTenders = pickCircularSiblings(tenders, tIdx, 6);
    const tGuides = pickRelatedGuides(`gem procurement tender public sector msme ${t.title} ${t.authority || ''}`, 2);
    const siblingTenderHtml = renderRelatedLinksSection(
      'Related Government & PSU Procurement Tenders',
      siblingTenders.map((st) => ({
        href: `/tenders/${st.slug || st.id}`,
        label: st.title,
        meta: `${st.authority || 'PSU Notice'} · ${(st as any).tenderValue || (st as any).estimatedValue || 'Open Bid'}`,
      }))
    );
    const tenderGuideHtml = renderRelatedLinksSection(
      'Public Procurement & MSME Compliance Handbooks',
      tGuides.map((g) => ({
        href: `/guides/${g.slug}`,
        label: g.title,
        meta: `${g.readTimeMinutes} min read`,
      }))
    );

    const tenderSchema = {
      '@context': 'https://schema.org',
      '@type': 'GovernmentService',
      name: t.title,
      serviceType: tAny.tenderType || 'Government Public Procurement Tender',
      description: `${t.title} issued by ${t.authority || 'Government Authority'}. Estimated Value: ${tenderVal}.`,
      url: `${PRODUCTION_DOMAIN}${routePath}`,
      provider: {
        '@type': 'GovernmentOrganization',
        name: enrichment.nodalPortal.agencyName,
        url: enrichment.nodalPortal.officialPortalUrl,
      },
    };
    const tenderArticleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${t.title} — PSU / Government Tender Notice & Bid Guide`,
      description: `${t.title} issued by ${t.authority || 'Government Authority'}. Estimated Value: ${tenderVal}.`,
      mainEntityOfPage: `${PRODUCTION_DOMAIN}${routePath}`,
      author: { '@type': 'Organization', name: 'SarkarSaathi Editorial Desk', url: PRODUCTION_DOMAIN },
      publisher: { '@type': 'Organization', name: 'SarkarSaathi', url: PRODUCTION_DOMAIN },
    };
    const tenderFaqSchema = buildFaqSchema(enrichment.faqs);
    const tenderSchemas: Array<Record<string, any>> = [
      tenderSchema,
      tenderArticleSchema,
      ...(tenderFaqSchema ? [tenderFaqSchema] : []),
    ];

    writeRouteHtml(templateHtml, {
      routePath,
      title: `${t.title} — PSU / Government Tender Notice (${tenderVal}) | SarkarSaathi`,
      description: `${t.title} issued by ${t.authority || 'Government Authority'}. Estimated Value: ${tenderVal}, EMD: ${emdVal}, Closing Date: ${deadline}. Official eProcure / GeM bid guide.`,
      ogType: 'article',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Public Tenders', path: '/tenders' },
        { name: t.title, path: routePath },
      ],
      jsonLd: tenderSchemas,
      bodyHtml: `
        <article class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div class="text-xs font-semibold text-blue-700 uppercase tracking-wide">${escapeHtml(tAny.tenderType || 'Public Tender')} · ${escapeHtml(tAny.tenderId || tAny.referenceNumber || 'Verified Notice')} · ${escapeHtml(tAny.status || 'OPEN')}</div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">${escapeHtml(t.title)}</h1>
          <p class="text-base text-gray-700 leading-relaxed">${escapeHtml(tAny.detailedDescription || t.description || '')}</p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Issuing Authority</span><strong class="text-gray-900">${escapeHtml(t.authority || tAny.procuringAuthority || 'Government of India')}</strong></div>
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Estimated Value</span><strong class="text-emerald-800">${escapeHtml(String(tenderVal))}</strong></div>
            <div><span class="block text-xs font-bold text-gray-500 uppercase">EMD / Bid Security</span><strong class="text-gray-900">${escapeHtml(String(emdVal))}</strong></div>
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Submission Deadline</span><strong class="text-gray-900">${escapeHtml(String(deadline))}</strong></div>
          </div>
          ${renderNodalAgencyBox('Official e-Procurement & Tender Portal', enrichment.nodalPortal)}
          ${renderSpecTableHtml('Procurement Specification & Compliance Table', enrichment.specTable)}
          ${tAny.scopeOfWork ? renderListSection('Scope of Work & Technical Procurement', tAny.scopeOfWork) : ''}
          ${tAny.eligibilityCriteria || tAny.eligibility ? renderListSection('Bidder Eligibility & Technical Qualifications', tAny.eligibilityCriteria || tAny.eligibility) : ''}
          ${tAny.requiredDocuments || tAny.documentsRequired ? renderListSection('Mandatory Cover-1 & Cover-2 Bid Documents', tAny.requiredDocuments || tAny.documentsRequired) : ''}
          ${tAny.bidSubmissionProcess || tAny.howToRespond ? renderListSection('Online Bid Submission & Evaluation Procedure', [tAny.bidSubmissionProcess, tAny.evaluationProcess, tAny.howToRespond].filter(Boolean)) : ''}
          ${tAny.paymentTerms ? renderListSection('Contract Period & Payment Terms', [tAny.contractPeriod ? `Contract Duration: ${tAny.contractPeriod}` : '', tAny.paymentTerms].filter(Boolean)) : ''}
          ${tAny.importantConditions ? renderListSection('Statutory Terms & Important Conditions', tAny.importantConditions) : ''}
          ${tenderFaqsHtml}
          <div class="p-4 bg-blue-50 rounded-xl border border-blue-200 text-sm">
            <span class="font-bold text-blue-900">Official Procurement Portal: </span>
            <a href="${escapeHtml(portalUrl)}" class="text-blue-700 font-bold underline" target="_blank" rel="noopener noreferrer">${escapeHtml(tAny.officialSource || tAny.sourceName || 'CPPP / GeM Official Notice')}</a>
          </div>
          ${siblingTenderHtml}
          ${tenderGuideHtml}
          <div class="pt-4 border-t border-gray-200 flex flex-wrap gap-4 text-sm font-medium">
            <a href="/tenders" class="text-blue-700 underline font-bold">← All Government &amp; PSU Tenders</a>
            <a href="/official-sources" class="text-blue-700 underline font-bold">eProcure &amp; GeM Official Portals</a>
            <a href="/questions" class="text-blue-700 underline font-bold">GeM Procurement Rules Q&amp;A</a>
          </div>
        </article>`,
    });
    generatedCount++;
  }

  for (let nIdx = 0; nIdx < news.length; nIdx++) {
    const n = news[nIdx];
    const nAny = n as any;
    const slug = n.slug || n.id;
    const routePath = `/news/${slug}`;
    const newsCtr = getNewsHighCtrOverride(slug);
    const desc = newsCtr?.description || (n.description || nAny.whatHappened || n.title).slice(0, 160);
    const newsH1 = newsCtr?.h1 || n.title;
    const newsTitle = newsCtr?.seoTitle || `${n.title} — Official Policy Update | SarkarSaathi`;
    const newsQuickAnswerHtml = newsCtr
      ? `<section class="p-4 sm:p-5 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2"><h2 class="text-xs font-extrabold text-emerald-900 uppercase tracking-wider">${escapeHtml(newsCtr.quickAnswerTitle)}</h2><p class="text-sm sm:text-base text-gray-900 font-medium leading-relaxed">${escapeHtml(newsCtr.quickAnswerText)}</p></section>`
      : '';
    const newsSchema = {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: newsH1,
      description: desc,
      datePublished: nAny.publishedDate || '2026-10-01',
      dateModified: nAny.sourceVerificationDate || nAny.publishedDate || '2026-12-27',
      author: {
        '@type': 'Organization',
        name: 'SarkarSaathi Editorial Desk',
        url: PRODUCTION_DOMAIN,
      },
      publisher: {
        '@type': 'Organization',
        name: 'SarkarSaathi',
        url: PRODUCTION_DOMAIN,
      },
      mainEntityOfPage: `${PRODUCTION_DOMAIN}${routePath}`,
    };

    const newsAuthority = nAny.authority || 'Government of India';
    const newsCategory = nAny.category || 'Policy Update';
    const newsPublished = nAny.publishedDate || '2026-10-01';
    const newsVerified = nAny.sourceVerificationDate || nAny.publishedDate || '2026-11-15';
    const newsNotification = nAny.officialNotification || nAny.circularNumber || nAny.sourceName || 'Official Gazette Notification';
    const newsSourceHref = nAny.sourceUrl && /^https?:\/\//i.test(String(nAny.sourceUrl)) ? String(nAny.sourceUrl) : 'https://www.india.gov.in/';

    const derivedNewsFaqs =
      newsCtr?.faqs && newsCtr.faqs.length >= 3
        ? newsCtr.faqs
        : Array.isArray(nAny.faqs) && nAny.faqs.length >= 4
        ? nAny.faqs.slice(0, 4).map((f: any) => ({ question: String(f.question || ''), answer: String(f.answer || '') }))
        : [
            {
              question: `Which authority issued the "${n.title}" policy update?`,
              answer: `This ${newsCategory.toLowerCase()} update is issued by ${newsAuthority} and tracked against official reference "${newsNotification}". Readers should always confirm final operative clauses on the linked official portal.`,
            },
            {
              question: `Who is primarily impacted by this ${newsCategory.toLowerCase()} announcement?`,
              answer: nAny.whoIsAffected
                ? String(nAny.whoIsAffected)
                : `Citizens, registered MSMEs, institutional investors, and state implementing agencies governed by ${newsAuthority} guidelines should review the eligibility thresholds, compliance timelines, and documentation requirements.`,
            },
            {
              question: `What action should eligible applicants or stakeholders take next?`,
              answer: nAny.actionRequired
                ? String(nAny.actionRequired)
                : `Verify your registration status, required statutory certificates, and revised rule deadlines directly via the official ${newsAuthority} portal before submitting any new application or filing.`,
            },
            {
              question: `Where can I verify the original notification and effective dates?`,
              answer: `Published on ${newsPublished} and last verified on ${newsVerified}. Always cross-check amendments, gazette circulars, and FAQs directly at ${newsSourceHref} before making financial or compliance decisions.`,
            },
          ];

    const newsFaqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: derivedNewsFaqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    };

    const newsFaqsHtml = renderEnrichedFaqsHtml('Policy Update & Compliance FAQs', derivedNewsFaqs);

    const siblingNews = pickCircularSiblings(news, nIdx, 4);
    const nGuides = pickRelatedGuides(`${n.title} ${newsCategory} ${newsAuthority} ${n.description || ''}`, 2);
    const siblingNewsHtml = renderRelatedLinksSection(
      'More Verified Policy Updates & Gazette Briefs',
      siblingNews.map((sn) => ({
        href: `/news/${sn.slug || sn.id}`,
        label: sn.title,
        meta: `${(sn as any).authority || 'Government of India'} (${(sn as any).publishedDate || '2026'})`,
      }))
    );
    const newsGuideHtml = renderRelatedLinksSection(
      'Related Editorial Research Handbooks',
      nGuides.map((g) => ({
        href: `/guides/${g.slug}`,
        label: g.title,
        meta: `${g.readTimeMinutes} min read`,
      }))
    );

    const newsSnapshotTable = `
          <section class="mt-4 overflow-x-auto">
            <h2 class="text-lg font-bold text-gray-900 mb-2">Official Notification Snapshot</h2>
            <table class="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <tbody class="divide-y divide-gray-200">
                <tr class="bg-gray-50"><th class="text-left px-4 py-2.5 font-semibold text-gray-700 w-1/3">Issuing Authority</th><td class="px-4 py-2.5 text-gray-900">${escapeHtml(newsAuthority)}</td></tr>
                <tr><th class="text-left px-4 py-2.5 font-semibold text-gray-700">Policy Category</th><td class="px-4 py-2.5 text-gray-900">${escapeHtml(newsCategory)}</td></tr>
                <tr class="bg-gray-50"><th class="text-left px-4 py-2.5 font-semibold text-gray-700">Notification / Reference</th><td class="px-4 py-2.5 text-gray-900">${escapeHtml(newsNotification)}</td></tr>
                <tr><th class="text-left px-4 py-2.5 font-semibold text-gray-700">Published / Last Verified</th><td class="px-4 py-2.5 text-gray-900">${escapeHtml(newsPublished)} · Verified: ${escapeHtml(newsVerified)}</td></tr>
                <tr class="bg-gray-50"><th class="text-left px-4 py-2.5 font-semibold text-gray-700">Official Source URL</th><td class="px-4 py-2.5"><a href="${escapeHtml(newsSourceHref)}" class="text-blue-700 font-bold underline" target="_blank" rel="noopener noreferrer">${escapeHtml(newsSourceHref)}</a></td></tr>
              </tbody>
            </table>
          </section>`;

    writeRouteHtml(templateHtml, {
      routePath,
      title: newsTitle,
      description: desc,
      ogType: 'article',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Policy News', path: '/news' },
        { name: n.title, path: routePath },
      ],
      jsonLd: [newsSchema, newsFaqSchema],
      bodyHtml: `
        <article class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div class="text-xs font-semibold text-blue-700 uppercase tracking-wide">${escapeHtml(newsCategory)} · ${escapeHtml(newsAuthority)} · Published ${escapeHtml(newsPublished)} · Verified: ${escapeHtml(newsVerified)}</div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">${escapeHtml(newsH1)}</h1>
          ${newsQuickAnswerHtml}
          <p class="text-base text-gray-700 leading-relaxed">${escapeHtml(nAny.content || n.description || '')}</p>
          ${newsSnapshotTable}
          ${nAny.whatHappened ? renderListSection('What Happened & Regulatory Notification', nAny.whatHappened) : ''}
          ${nAny.whatChanged || nAny.newRule ? renderListSection('Key Policy Changes (Previous Rule vs. New Rule)', [nAny.whatChanged, nAny.previousRule ? `Previous Rule: ${nAny.previousRule}` : '', nAny.newRule ? `New Rule: ${nAny.newRule}` : ''].filter(Boolean)) : ''}
          ${nAny.importantNumbers ? renderListSection('Key Figures, Thresholds & Highlights', nAny.importantNumbers) : ''}
          ${nAny.whyItMatters || nAny.whatThisUpdateMeans ? renderListSection('Why This Policy Update Matters', [nAny.whyItMatters, nAny.whatThisUpdateMeans, nAny.practicalImpact].filter(Boolean)) : ''}
          ${nAny.whoIsAffected || nAny.actionRequired ? renderListSection('Who Is Affected & Compliance Action Required', [nAny.whoIsAffected ? `Beneficiaries / Stakeholders: ${nAny.whoIsAffected}` : '', nAny.actionRequired ? `Action Required: ${nAny.actionRequired}` : ''].filter(Boolean)) : ''}
          ${nAny.importantConditions ? renderListSection('Important Regulatory Conditions', nAny.importantConditions) : ''}
          <section class="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-sm text-emerald-950 space-y-1.5">
            <h2 class="font-bold text-emerald-900">Verification &amp; Compliance Checklist (Online &amp; Offline)</h2>
            <p><strong>Online Verification:</strong> Open the linked official portal (<code>${escapeHtml(newsSourceHref)}</code>) to download the signed circular, annexures, and latest amendment notices before submitting applications.</p>
            <p><strong>Offline / Nodal Desk Check:</strong> For state-implemented programmes, confirm local cut-off dates and physical document requirements with your district industries centre, bank branch, or nodal department helpdesk.</p>
          </section>
          ${newsFaqsHtml}
          <div class="p-4 bg-blue-50 rounded-xl border border-blue-200 text-sm">
            <span class="font-bold text-blue-900">Official Notification Reference: </span>
            <span>${escapeHtml(newsNotification)} · </span>
            <a href="${escapeHtml(newsSourceHref)}" class="text-blue-700 font-bold underline" target="_blank" rel="noopener noreferrer">Official Authority Source</a>
          </div>
          ${siblingNewsHtml}
          ${newsGuideHtml}
          <div class="pt-4 border-t border-gray-200 flex flex-wrap gap-4 text-sm font-medium">
            <a href="/news" class="text-blue-700 underline font-bold">← All Policy Updates</a>
            <a href="/guides" class="text-blue-700 underline font-bold">Editorial Handbooks</a>
            <a href="/subsidies" class="text-blue-700 underline font-bold">Verified Subsidies</a>
            <a href="/investments" class="text-blue-700 underline font-bold">Sovereign Investments</a>
            <a href="/tenders" class="text-blue-700 underline font-bold">Public Tenders</a>
          </div>
        </article>`,
    });
    generatedCount++;
  }

  for (let srcIdx = 0; srcIdx < officialSources.length; srcIdx++) {
    const src = officialSources[srcIdx];
    const srcAny = src as any;
    const slug = getOfficialSourceSlug(src);
    if (!slug) continue;
    const routePath = `/official-sources/${slug}`;
    const portalHref = srcAny.officialUrl || srcAny.url || '#';
    const stateName = srcAny.state ? String(srcAny.state) : '';
    const stateSlug = stateName ? stateName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : '';
    const stateLower = stateName.toLowerCase();

    // Match verified subsidies & national grants relevant to this State/UT or Central Authority
    const relevantSubsidies = stateName
      ? publishedSubsidies
          .filter((sub) => {
            const st = String(sub.state || 'All India').toLowerCase();
            return st.includes(stateLower) || st === 'all india' || st === 'central';
          })
          .slice(0, 6)
      : publishedSubsidies
          .filter((sub) => {
            const hay = `${sub.ministry || ''} ${sub.authority || ''} ${sub.officialSource || ''} ${sub.title} ${sub.category}`.toLowerCase();
            const keys = `${src.name} ${src.authority} ${src.description || ''}`
              .toLowerCase()
              .split(/[^a-z0-9]+/)
              .filter((w) => w.length >= 4 && !['portal', 'india', 'government', 'official', 'ministry', 'national', 'central', 'schemes'].includes(w));
            return keys.some((k) => hay.includes(k));
          })
          .slice(0, 6);

    const fallbackSubsidies = relevantSubsidies.length >= 3 ? relevantSubsidies : publishedSubsidies.slice((srcIdx * 3) % Math.max(1, publishedSubsidies.length - 5), ((srcIdx * 3) % Math.max(1, publishedSubsidies.length - 5)) + 5);

    const relevantGrants = curatedOpportunities
      .filter((o) => {
        if (stateName) {
          const oSt = String(o.state || o.location || 'All India').toLowerCase();
          return oSt.includes(stateLower) || oSt.includes('all india') || oSt === 'india' || oSt === 'central';
        }
        return true;
      })
      .slice((srcIdx * 2) % Math.max(1, curatedOpportunities.length - 4), ((srcIdx * 2) % Math.max(1, curatedOpportunities.length - 4)) + 4);

    const siblingPortals = pickCircularSiblings(
      officialSources,
      srcIdx,
      4
    );
    const portalGuides = pickRelatedGuides(`verify gov.in official portal scam safety ${src.name} ${src.authority} ${src.description || ''}`, 2);

    const portalSubsidiesHtml = renderRelatedLinksSection(
      stateName ? `Verified Government Subsidies Accessible to ${stateName} Citizens` : `Verified Subsidies & Welfare Schemes Linked to ${src.name}`,
      fallbackSubsidies.map((s) => ({
        href: `/subsidies/${s.slug || s.id}`,
        label: s.title,
        meta: `${s.maximumBenefit || s.subsidyAmount || s.category} (${s.state || 'All India'})`,
      }))
    );

    const portalGrantsHtml = renderRelatedLinksSection(
      stateName ? `Curated National Innovation Grants & Fellowships Open in ${stateName}` : 'Curated National Innovation Grants & Public Programs',
      relevantGrants.map((o) => ({
        href: `/opportunities/${o.slug || o.id}`,
        label: o.title,
        meta: `${o.authority || 'Government of India'} (${o.fundingAmount || o.sector || 'National Program'})`,
      }))
    );

    const siblingPortalsHtml = renderRelatedLinksSection(
      'Related Central Ministry & Statutory Regulator Portals',
      siblingPortals.map((sp) => ({
        href: `/official-sources/${getOfficialSourceSlug(sp)}`,
        label: sp.name,
        meta: sp.authority,
      }))
    );

    const portalGuidesHtml = renderRelatedLinksSection(
      'Portal Verification & Scheme Eligibility Handbooks',
      portalGuides.map((g) => ({
        href: `/guides/${g.slug}`,
        label: g.title,
        meta: `${g.readTimeMinutes} min read`,
      }))
    );

    const portalTitle = src.seoTitle || `${src.name} — Verified Official Government Portal Guide | SarkarSaathi`;
    const portalH1 = src.seoH1 || `${src.name} — Official Citizen Portal Guide`;
    const portalDescription =
      src.seoDescription ||
      `${src.name} (${src.authority}): Official .gov.in portal link (${portalHref}), verified digital citizen services, applicable subsidies, and domain security checklist.`;
    const portalFaqs = getOfficialPortalFaqs(src);
    const portalFaqsHtml = renderEnrichedFaqsHtml(`Frequently Asked Questions — ${src.name}`, portalFaqs);
    const loginStepsHtml =
      src.loginSteps && src.loginSteps.length > 0
        ? renderListSection(`How to Login & File Services on ${src.name} (Step-by-Step 2026)`, src.loginSteps, true)
        : '';

    const govOrgSchema = {
      '@context': 'https://schema.org',
      '@type': 'GovernmentOrganization',
      name: src.authority || src.name,
      alternateName: src.name,
      description: src.description,
      url: portalHref,
      areaServed: {
        '@type': 'AdministrativeArea',
        name: stateName || 'India',
      },
      mainEntityOfPage: `${PRODUCTION_DOMAIN}${routePath}`,
    };
    const portalArticleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: portalH1,
      description: portalDescription,
      mainEntityOfPage: `${PRODUCTION_DOMAIN}${routePath}`,
      author: { '@type': 'Organization', name: 'SarkarSaathi Editorial Desk', url: PRODUCTION_DOMAIN },
      publisher: { '@type': 'Organization', name: 'SarkarSaathi', url: PRODUCTION_DOMAIN },
    };
    const portalFaqSchema = buildFaqSchema(portalFaqs);
    const portalSchemas: Array<Record<string, any>> = [
      govOrgSchema,
      portalArticleSchema,
      ...(portalFaqSchema ? [portalFaqSchema] : []),
    ];

    writeRouteHtml(templateHtml, {
      routePath,
      title: portalTitle,
      description: portalDescription,
      ogType: 'article',
      noIndex: !isIndexableOfficialSource(src),
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Official Sources', path: '/official-sources' },
        { name: src.name, path: routePath },
      ],
      jsonLd: portalSchemas,
      bodyHtml: `
        <article class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div class="text-xs font-semibold text-emerald-700 uppercase tracking-wide">${escapeHtml(srcAny.category || srcAny.type || 'Official Portal')} · ${escapeHtml(srcAny.sourceType || 'Government Authority')}${srcAny.lastVerified ? ` · Verified ${escapeHtml(srcAny.lastVerified)}` : ''}</div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">${escapeHtml(portalH1)}</h1>
          ${
            srcAny.limits2026 || srcAny.eligibility || (Array.isArray(srcAny.officialLinks) && srcAny.officialLinks.length > 0)
              ? `<section class="p-4 sm:p-5 bg-emerald-50 rounded-xl border border-emerald-200 text-sm text-emerald-950 space-y-2">
                  <h2 class="text-xs font-extrabold uppercase tracking-wider text-emerald-900">2026 Official Limits, Eligibility &amp; Verified Links</h2>
                  ${srcAny.limits2026 ? `<p class="font-semibold">${escapeHtml(srcAny.limits2026)}</p>` : ''}
                  ${srcAny.eligibility ? `<p><strong>Eligibility:</strong> ${escapeHtml(srcAny.eligibility)}</p>` : ''}
                  ${
                    Array.isArray(srcAny.officialLinks) && srcAny.officialLinks.length > 0
                      ? `<div class="flex flex-wrap gap-2 pt-1">${srcAny.officialLinks
                          .map(
                            (lnk: { label: string; url: string }) =>
                              `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1 bg-white border border-emerald-300 rounded-lg text-xs font-bold text-emerald-900 underline">${escapeHtml(
                                lnk.label
                              )} ↗</a>`
                          )
                          .join('')}</div>`
                      : ''
                  }
                </section>`
              : ''
          }
          <p class="text-base text-gray-700 leading-relaxed">${escapeHtml(src.description || '')} Citizens, farmers, students, and MSME enterprises ${stateName ? `in ${escapeHtml(stateName)}` : 'across India'} should rely exclusively on this authenticated official portal for online registrations, beneficiary status verification, certificate downloads, and grievance tracking.</p>
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
            <div><dt class="font-bold text-gray-600">Statutory / Issuing Authority:</dt><dd class="font-semibold text-gray-900">${escapeHtml(src.authority || 'Government of India')}</dd></div>
            <div><dt class="font-bold text-gray-600">Jurisdiction Coverage:</dt><dd>${escapeHtml(stateName || 'All India (Central)')}</dd></div>
            <div class="sm:col-span-2"><dt class="font-bold text-gray-600">Authenticated Official Government Domain:</dt><dd><a href="${escapeHtml(portalHref)}" class="text-blue-700 font-bold underline" target="_blank" rel="noopener noreferrer">${escapeHtml(portalHref)}</a></dd></div>
          </dl>
          ${srcAny.services && srcAny.services.length > 0 ? renderListSection('Verified Digital Citizen & Enterprise Services Available', srcAny.services, false) : ''}
          ${loginStepsHtml}
          <section class="p-4 bg-amber-50 rounded-xl border border-amber-200 text-sm text-amber-950 space-y-2">
            <h2 class="font-bold text-base text-amber-950">How to Verify Authenticity &amp; Apply Safely on ${escapeHtml(src.name)}</h2>
            <ol class="list-decimal pl-5 space-y-1 text-xs sm:text-sm">
              <li>Confirm that your browser address bar displays HTTPS encryption and the exact authenticated government domain (<code>${escapeHtml(portalHref)}</code>) before entering Aadhaar, PAN, or bank details.</li>
              <li>Ensure your bank account is NPCI Aadhaar-seeded (DBT enabled) and mobile number is linked with UIDAI for instant e-KYC OTP verification on government welfare and subsidy applications.</li>
              <li>Never pay middlemen or unofficial third-party websites claiming expedited approvals; official statutory fees, if any, are collected solely through the portal's integrated e-Treasury / BharatKosh gateway or authorized Common Service Centres (CSCs).</li>
            </ol>
          </section>
          ${portalFaqsHtml}
          ${portalSubsidiesHtml}
          ${portalGrantsHtml}
          ${siblingPortalsHtml}
          ${portalGuidesHtml}
          <div class="pt-4 border-t border-gray-200 flex flex-wrap gap-4 text-sm font-medium">
            <a href="/official-sources" class="text-blue-700 underline font-bold">← All ${officialSources.length} Verified Official Portals</a>
            ${stateSlug ? `<a href="/opportunities/state/${escapeHtml(stateSlug)}" class="text-blue-700 underline font-bold">${escapeHtml(stateName)} Opportunities &amp; Schemes</a>` : ''}
            <a href="/guides/verify-official-gov-in-portals-avoid-sarkari-yojana-scams" class="text-blue-700 underline font-bold">Anti-Scam Portal Verification Guide</a>
            <a href="/subsidies" class="text-blue-700 underline font-bold">Central &amp; State Subsidies</a>
            <a href="/tenders" class="text-blue-700 underline font-bold">Public Tenders</a>
          </div>
        </article>`,
    });
    generatedCount++;
  }

  // 7. State & Sector Landing Pages (STRICTLY Curated Indexable Opportunities + State-First Verified Subsidies & Tenders — ZERO synthetic boilerplate templates!)

  for (const st of stateOfficialSources) {
    if (!st.state) continue;
    const stateSlug = st.state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!stateSlug) continue;
    const stateLower = st.state.toLowerCase();

    const exactStateOpps = curatedOpportunities.filter((o) => {
      const oState = `${o.state || ''} ${o.location || ''}`.toLowerCase();
      return oState.includes(stateLower);
    });
    const panIndiaOpps = curatedOpportunities.filter((o) => {
      if (exactStateOpps.includes(o)) return false;
      const oState = String(o.state || o.location || 'Pan-India').toLowerCase();
      return (
        oState.includes('pan-india') ||
        oState.includes('pan india') ||
        oState.includes('all india') ||
        oState === 'india' ||
        oState === 'central'
      );
    });
    const stateCuratedOpps = [...exactStateOpps, ...panIndiaOpps].slice(0, 14);

    const exactStateSubsidies = publishedSubsidies.filter((sub) =>
      String(sub.state || '').toLowerCase().includes(stateLower)
    );
    const centralSubsidies = publishedSubsidies.filter((sub) => {
      if (exactStateSubsidies.includes(sub)) return false;
      const subState = String(sub.state || 'All India').toLowerCase();
      return subState === 'all india' || subState === 'central' || subState === 'pan-india';
    });
    const stateSubsidies = [...exactStateSubsidies, ...centralSubsidies].slice(0, 12);

    const stateTenders = tenders
      .filter((t) => `${t.state || ''} ${t.location || ''}`.toLowerCase().includes(stateLower))
      .slice(0, 6);

    const stateGuides = pickRelatedGuides(`${st.state} ${st.description || ''} ${(st.services || []).join(' ')} msme solar subsidy`, 2);

    const oppListHtml = stateCuratedOpps.length > 0
      ? `<section class="mt-6"><h2 class="text-lg font-bold text-gray-900 mb-3">Verified ${exactStateOpps.length > 0 ? `${escapeHtml(st.state)} &amp; ` : ''}National Innovation Grants Applicable in ${escapeHtml(st.state)} (${stateCuratedOpps.length})</h2><ul class="space-y-3">${stateCuratedOpps.map(o => `<li><a href="/opportunities/${escapeHtml(o.slug || o.id)}" class="font-bold text-blue-800 underline">${escapeHtml(o.title)}</a> — <span class="text-sm text-gray-600">${escapeHtml(o.authority || 'Government of India')} · ${escapeHtml(o.state || 'Pan-India')} (${escapeHtml(o.fundingAmount || o.sector || 'National Program')})</span></li>`).join('\n')}</ul></section>`
      : '';

    const subsidyListHtml = stateSubsidies.length > 0
      ? `<section class="mt-6"><h2 class="text-lg font-bold text-gray-900 mb-3">${exactStateSubsidies.length > 0 ? `${escapeHtml(st.state)} State &amp; ` : 'Verified Central '}Government Subsidies Open in ${escapeHtml(st.state)} (${stateSubsidies.length})</h2><ul class="space-y-2.5">${stateSubsidies.map(sub => `<li><a href="/subsidies/${escapeHtml(sub.slug)}" class="font-bold text-emerald-800 underline">${escapeHtml(sub.title)}</a> — <span class="text-sm text-gray-600">${escapeHtml(sub.maximumBenefit || sub.subsidyAmount || sub.category)} (${escapeHtml(sub.state || 'Central / All India')})</span></li>`).join('\n')}</ul></section>`
      : '';

    const tenderListHtml = stateTenders.length > 0
      ? `<section class="mt-6"><h2 class="text-lg font-bold text-gray-900 mb-3">Active Public &amp; PSU Tenders in ${escapeHtml(st.state)} (${stateTenders.length})</h2><ul class="space-y-2.5">${stateTenders.map(t => `<li><a href="/tenders/${escapeHtml(t.slug || t.id)}" class="font-bold text-indigo-800 underline">${escapeHtml(t.title)}</a> — <span class="text-sm text-gray-600">${escapeHtml(t.authority || 'Government Department')} · ${escapeHtml(String((t as any).tenderValue || (t as any).estimatedValue || 'Open Bid'))}</span></li>`).join('\n')}</ul></section>`
      : '';

    const servicesHtml = st.services && st.services.length > 0
      ? `<section class="mt-4"><h2 class="text-base font-bold text-gray-900 mb-2">Verified Digital Citizen &amp; Business Services on ${escapeHtml(st.name)}</h2><ul class="list-disc pl-5 text-sm text-gray-700 space-y-1.5">${st.services.map(s => `<li><strong>${escapeHtml(s)}</strong> — Accessible directly via ${escapeHtml(st.state!)}'s authenticated <a href="${escapeHtml(st.officialUrl || '')}" target="_blank" rel="noopener noreferrer" class="text-blue-700 underline">${escapeHtml(st.name)}</a> portal or authorized state Common Service Centres (CSCs).</li>`).join('')}</ul></section>`
      : '';

    const stateGuideHtml = renderRelatedLinksSection(
      `Recommended Handbooks for Citizens & MSMEs in ${st.state}`,
      stateGuides.map((g) => ({
        href: `/guides/${g.slug}`,
        label: g.title,
        meta: `${g.readTimeMinutes} min read`,
      }))
    );

    const stateEnrich = getStateHubEnrichment(st.state, st);
    const stateFaqsHtml = renderEnrichedFaqsHtml(`Frequently Asked Questions — ${st.state} Subsidies & Portals`, stateEnrich.faqs);
    const stateFaqSchema = buildFaqSchema(stateEnrich.faqs);

    writeRouteHtml(templateHtml, {
      routePath: `/opportunities/state/${stateSlug}`,
      title: `${st.state} Government Opportunities, Verified Subsidies & Official Portal | SarkarSaathi`,
      description: `Explore verified ${st.state} citizen portal services (${st.name}), ${exactStateSubsidies.length > 0 ? `${st.state} state & ` : ''}Central subsidies, startup grants, and public programs in ${st.state}.`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Opportunities', path: '/opportunities' },
        { name: st.state, path: `/opportunities/state/${stateSlug}` },
      ],
      jsonLd: stateFaqSchema ? [stateFaqSchema] : undefined,
      bodyHtml: `
        <article class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-emerald-700 uppercase">
            <span>Verified State Governance Directory · ${escapeHtml(st.type || 'State')} · ${escapeHtml(st.authority)}</span>
            <span class="bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-mono text-emerald-800">Verified: ${escapeHtml(stateEnrich.lastVerifiedDate)}</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">${escapeHtml(st.state)} Government Subsidies, Innovation Grants &amp; Official Portal (${escapeHtml(st.name)})</h1>
          <p class="text-gray-700 leading-relaxed">${escapeHtml(st.description || '')} Citizens, farmers, students, and Udyam-registered MSMEs residing or operating in ${escapeHtml(st.state)} can use this verified state directory to access authenticated ${escapeHtml(st.type === 'UT' ? 'Union Territory' : 'State')} e-Governance workflows alongside Central Ministry welfare and startup grants.</p>
          <div class="text-sm bg-blue-50 p-4 rounded-xl border border-blue-200 space-y-1">
            <div><span class="font-bold text-blue-900">Official ${escapeHtml(st.state)} Portal (.gov.in / .nic.in): </span><a href="${escapeHtml(stateEnrich.officialPortalUrl)}" class="text-blue-700 font-bold underline" target="_blank" rel="noopener noreferrer">${escapeHtml(st.name)} (${escapeHtml(stateEnrich.officialPortalUrl)})</a></div>
            <div class="text-xs text-blue-900">Nodal Authority: ${escapeHtml(st.authority)} · Always confirm <code>https://</code> government domain ownership before uploading Aadhaar, land records, or Udyam certificates.</div>
          </div>
          ${servicesHtml}
          ${subsidyListHtml}
          ${renderListSection(`Eligibility Criteria & Income / Domicile Rules in ${st.state}`, stateEnrich.eligibilityCriteria, false)}
          ${renderListSection(`Required Documents Checklist for ${st.state} Schemes`, stateEnrich.documentsChecklist, false)}
          ${renderListSection(`Step-by-Step Online Application (${st.name})`, stateEnrich.onlineSteps, true)}
          ${renderListSection(`Offline Application via CSC / District Industries Centre in ${st.state}`, stateEnrich.offlineSteps, true)}
          ${tenderListHtml}
          ${oppListHtml}
          ${stateFaqsHtml}
          ${stateGuideHtml}
          <div class="pt-4 border-t border-gray-100 mt-6 flex flex-wrap gap-4 text-sm font-medium">
            <a href="/opportunities" class="text-blue-700 underline">← Curated National Grants</a>
            <a href="/subsidies" class="text-blue-700 underline">All Verified Subsidies</a>
            <a href="/guides" class="text-blue-700 underline">In-Depth Editorial Handbooks</a>
            <a href="/official-sources" class="text-blue-700 underline">Official Portals Directory</a>
          </div>
        </article>`,
    });
    generatedCount++;
  }

  const allSectorRoutes = Array.from(new Set([
    ...SECTOR_ROUTES,
    'it-ites-technology-parks',
    'renewable-energy-solar',
    'quantum-technologies-deep-tech'
  ]));

  const sectorKeywordMap: Record<string, RegExp> = {
    'agriculture': /agri|farm|kisan|food|rural|dairy|fisheries|biotech/i,
    'infrastructure': /infra|transport|urban|smart|housing|rail|port|logistics|civil/i,
    'healthcare': /health|bio|med|pharma|icmr|birac|clinical|ayush/i,
    'education': /edu|scholar|fellow|research|student|skill|anrf|dst|academic|science/i,
    'technology': /tech|it|digital|ai|cyber|quantum|software|electronics|semiconductor|meity|deeptech/i,
    'renewable-energy': /solar|energy|power|clean|green|ev|battery|climate|wind|hydrogen/i,
    'renewable-energy-solar': /solar|energy|power|clean|green|surya|kusum|hydrogen/i,
    'manufacturing': /manufact|pli|msme|textile|industrial|hardware|electronics|make in india/i,
    'tourism': /tourism|culture|heritage|hospitality|handicraft|artisan/i,
    'msme': /msme|startup|entrepreneur|business|pmegp|mudra|seed|grant|incubation/i,
    'defense': /defen|space|aero|idex|drdo|isro|security|drone/i,
    'it-ites-technology-parks': /tech|it|software|stpi|meity|digital|startup|electronics|ai|cyber/i,
    'quantum-technologies-deep-tech': /quantum|deep|ai|tech|research|dst|anrf|semiconductor|space/i,
  };

  for (const sec of allSectorRoutes) {
    let secLabel = sec.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    if (sec === 'it-ites-technology-parks') secLabel = 'IT, ITeS & Technology Parks';
    if (sec === 'renewable-energy-solar') secLabel = 'Renewable Energy & Solar';
    if (sec === 'quantum-technologies-deep-tech') secLabel = 'Quantum Technologies & Deep Tech';

    const secRegex = sectorKeywordMap[sec] || new RegExp(sec.split('-').filter(Boolean).join('|'), 'i');
    const matchedCuratedOpps = curatedOpportunities.filter((o) => {
      const hay = `${o.title} ${o.sector || ''} ${o.subSector || ''} ${o.description || ''} ${o.authority || ''}`;
      return secRegex.test(hay);
    });
    const secOpps = (matchedCuratedOpps.length > 0 ? matchedCuratedOpps : curatedOpportunities).slice(0, 12);

    const secSubsidies = publishedSubsidies.filter((sub) => {
      const hay = `${sub.title} ${sub.category || ''} ${sub.description || ''}`;
      return secRegex.test(hay);
    });
    const relatedSecSubsidies = (secSubsidies.length >= 4 ? secSubsidies : [...secSubsidies, ...publishedSubsidies.filter((s) => !secSubsidies.includes(s))]).slice(0, 6);

    const secEnrich = getSectorHubEnrichment(sec, secLabel);
    const secFaqsHtml = renderEnrichedFaqsHtml(`Frequently Asked Questions — ${secLabel}`, secEnrich.faqs);
    const secFaqSchema = buildFaqSchema(secEnrich.faqs);
    const secGuides = pickRelatedGuides(`${secLabel} subsidy grant msme solar`, 2);
    const secGuideHtml = renderRelatedLinksSection(
      `Recommended Handbooks for ${secLabel}`,
      secGuides.map((g) => ({
        href: `/guides/${g.slug}`,
        label: g.title,
        meta: `${g.readTimeMinutes} min read`,
      }))
    );

    const oppListHtml = secOpps.length > 0
      ? `<section class="mt-6"><h2 class="text-lg font-bold text-gray-900 mb-3">Curated ${escapeHtml(secLabel)} National Grants &amp; Fellowships (${secOpps.length})</h2><ul class="space-y-3">${secOpps.map(o => `<li><a href="/opportunities/${escapeHtml(o.slug || o.id)}" class="font-bold text-blue-800 underline">${escapeHtml(o.title)}</a> — <span class="text-sm text-gray-600">${escapeHtml(o.authority || 'Government of India')} (${escapeHtml(o.fundingAmount || o.sector || 'National Program')})</span></li>`).join('\n')}</ul></section>`
      : '';

    const secSubsidyHtml = relatedSecSubsidies.length > 0
      ? `<section class="mt-6"><h2 class="text-lg font-bold text-gray-900 mb-3">Related Verified ${escapeHtml(secLabel)} Subsidies (${relatedSecSubsidies.length})</h2><ul class="space-y-2">${relatedSecSubsidies.map(sub => `<li><a href="/subsidies/${escapeHtml(sub.slug)}" class="font-bold text-emerald-800 underline">${escapeHtml(sub.title)}</a> — <span class="text-sm text-gray-600">${escapeHtml(sub.maximumBenefit || sub.subsidyAmount || sub.category)} (${escapeHtml(sub.state || 'All India')})</span></li>`).join('\n')}</ul></section>`
      : '';

    writeRouteHtml(templateHtml, {
      routePath: `/opportunities/sector/${sec}`,
      title: `${secLabel} Government Grants, Subsidies & Fellowships | SarkarSaathi`,
      description: `Browse verified Central and State government grants, research fellowships, subsidies, and startup funding programs in the ${secLabel} sector across India.`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Opportunities', path: '/opportunities' },
        { name: secLabel, path: `/opportunities/sector/${sec}` },
      ],
      jsonLd: secFaqSchema ? [secFaqSchema] : undefined,
      bodyHtml: `
        <article class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-blue-700 uppercase">
            <span>Verified Sector Research Directory · ${escapeHtml(secEnrich.nodalAuthority)}</span>
            <span class="bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-mono text-emerald-800">Verified: ${escapeHtml(secEnrich.lastVerifiedDate)}</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">${escapeHtml(secLabel)} — Verified Government Grants, Fellowships &amp; Subsidies</h1>
          <p class="text-gray-700 leading-relaxed">Explore curated Central Ministry innovation calls, R&amp;D fellowships, startup prototyping grants, and capital subsidy schemes relevant to the ${escapeHtml(secLabel)} ecosystem in India. Every listing links directly to verified <code>.gov.in</code> or statutory agency portals.</p>
          <div class="text-sm bg-blue-50 p-4 rounded-xl border border-blue-200">
            <span class="font-bold text-blue-900">Nodal Portal: </span>
            <a href="${escapeHtml(secEnrich.officialPortalUrl)}" target="_blank" rel="noopener noreferrer" class="text-blue-700 font-bold underline">${escapeHtml(secEnrich.officialPortalName)} (${escapeHtml(secEnrich.officialPortalUrl)})</a>
          </div>
          ${oppListHtml}
          ${secSubsidyHtml}
          ${renderListSection(`Eligibility Criteria & Capital Thresholds (${secLabel})`, secEnrich.eligibilityCriteria, false)}
          ${renderListSection(`Mandatory DPR & Statutory Documents Checklist`, secEnrich.documentsChecklist, false)}
          ${renderListSection(`Step-by-Step Online Portal Application`, secEnrich.onlineSteps, true)}
          ${renderListSection(`Offline DIC & Nodal Agency Coordination`, secEnrich.offlineSteps, true)}
          ${secFaqsHtml}
          ${secGuideHtml}
          <div class="pt-4 border-t border-gray-100 mt-6 flex flex-wrap gap-4 text-sm font-medium">
            <a href="/opportunities" class="text-blue-700 underline">← All Curated Grants</a>
            <a href="/guides" class="text-blue-700 underline">In-Depth Editorial Handbooks</a>
            <a href="/tenders" class="text-blue-700 underline">Public Tenders</a>
            <a href="/investments" class="text-blue-700 underline">Sovereign Investments</a>
          </div>
        </article>`,
    });
    generatedCount++;
  }

  // 8. All Curated Indexable Opportunities (in sitemap-index.xml) + High-Priority GSC Programmatic Slugs (all index, follow & fully enriched)
  const indexableOpportunities = curatedOpportunities;
  const priorityProgrammaticOpportunities = opportunities.filter(
    (o) => PRIORITY_GSC_OPP_SLUGS.has(o.slug) && !isIndexableOpportunity(o)
  );
  const targetOpportunities = [...indexableOpportunities, ...priorityProgrammaticOpportunities];

  const seenOpps = new Set<string>();
  for (let oppIdx = 0; oppIdx < targetOpportunities.length; oppIdx++) {
    const opp = targetOpportunities[oppIdx];
    const oppAny = opp as any;
    const slug = opp.slug || opp.id;
    if (!slug || seenOpps.has(slug)) continue;
    seenOpps.add(slug);
    const isIndexed = isIndexableOpportunity(opp);
    const cost = oppAny.fundingAmount || opp.totalProjectCost || 'As per official notification';
    const loc = [opp.district, opp.location, opp.state].filter(Boolean).join(', ') || 'All India';
    const statusVal = opp.projectStatus || opp.projectStage || oppAny.status || 'Active';
    const sectorVal = [opp.sector, opp.subSector].filter(Boolean).join(' · ') || 'Innovation & Development';
    const authorityVal = opp.authority || oppAny.implementingAgency || 'Government of India';
    const routePath = `/opportunities/${slug}`;
    const enrichment = getOpportunityEnrichment(opp);

    const oppFaqsHtml = renderEnrichedFaqsHtml('Frequently Asked Questions (Clearances, Incentives & DPR)', enrichment.faqs);

    const richSections = [
      oppAny.projectDescription ? renderListSection('Program Overview & Statutory Objective', oppAny.projectDescription) : '',
      oppAny.opportunityDescription ? renderListSection('Funding Scope & Strategic Opportunity', oppAny.opportunityDescription) : '',
      oppAny.investorProfile ? renderListSection('Ideal Applicant / Institutional Profile', oppAny.investorProfile) : '',
      oppAny.eligibility ? renderListSection('Eligibility Criteria & Qualifying Conditions', oppAny.eligibility) : '',
      opp.infrastructureDetails ? renderListSection('Infrastructure & Technical Scope', opp.infrastructureDetails) : '',
      oppAny.applicationProcess ? renderListSection('Step-by-Step Application Process', oppAny.applicationProcess, Array.isArray(oppAny.applicationProcess)) : '',
      opp.participationProcess && opp.participationProcess.length > 0 ? renderListSection('Participation & Selection Workflow', opp.participationProcess, true) : '',
      oppAny.requiredDocuments ? renderListSection('Mandatory Documents & Proposal Checklist', oppAny.requiredDocuments) : '',
      oppAny.importantConditions ? renderListSection('Statutory Conditions & Compliance Rules', oppAny.importantConditions) : '',
      oppAny.howToEvaluate ? renderListSection('How Applicants Should Evaluate This Grant', oppAny.howToEvaluate) : '',
    ].filter(Boolean).join('\n');

    const curatedIdx = curatedOpportunities.findIndex((c) => (c.slug || c.id) === slug);
    const siblingOpps = isIndexed && curatedIdx !== -1
      ? pickCircularSiblings(curatedOpportunities, curatedIdx, 6, (x) => x.state === opp.state || x.sector === opp.sector)
      : pickCircularSiblings(
          opportunities.filter((o) => (o.slug || o.id) !== slug && (o.state === opp.state || o.sector === opp.sector)).length >= 6
            ? opportunities.filter((o) => (o.slug || o.id) !== slug && (o.state === opp.state || o.sector === opp.sector))
            : curatedOpportunities,
          oppIdx % Math.max(1, curatedOpportunities.length),
          6
        );
    const oppGuides = pickRelatedGuides(`${opp.title} ${sectorVal} ${authorityVal} ${opp.description || ''}`, 2);
    const siblingOppHtml = renderRelatedLinksSection(
      `Related Opportunities in ${enrichment.displayState} &amp; ${enrichment.displaySector}`,
      siblingOpps.map((so) => ({
        href: `/opportunities/${so.slug || so.id}`,
        label: so.title,
        meta: `${so.authority || 'Government of India'} (${(so as any).fundingAmount || so.sector || 'National Program'})`,
      }))
    );
    const oppGuideHtml = renderRelatedLinksSection(
      'Recommended Editorial Handbooks & Compliance Guides',
      oppGuides.map((g) => ({
        href: `/guides/${g.slug}`,
        label: g.title,
        meta: `${g.readTimeMinutes} min read`,
      }))
    );

    const oppSchema = {
      '@context': 'https://schema.org',
      '@type': 'GovernmentService',
      name: opp.title,
      serviceType: oppAny.opportunityType || `${enrichment.displaySector} Government Opportunity`,
      description: opp.description || `${opp.title} administered by ${enrichment.nodalAgency.agencyName}.`,
      url: `${PRODUCTION_DOMAIN}${routePath}`,
      provider: {
        '@type': 'GovernmentOrganization',
        name: enrichment.nodalAgency.agencyName,
        url: enrichment.nodalAgency.officialPortalUrl,
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: enrichment.displayState,
      },
    };
    const oppArticleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${opp.title} (${enrichment.displayState}) — Nodal Agency, Incentives & DPR Guide`,
      description: `${opp.title} (${enrichment.displaySector}): Nodal agency ${enrichment.nodalAgency.agencyName}, capital outlay & incentives, and step-by-step DPR submission guide.`,
      mainEntityOfPage: `${PRODUCTION_DOMAIN}${routePath}`,
      author: { '@type': 'Organization', name: 'SarkarSaathi Editorial Desk', url: PRODUCTION_DOMAIN },
      publisher: { '@type': 'Organization', name: 'SarkarSaathi', url: PRODUCTION_DOMAIN },
    };
    const oppFaqSchema = buildFaqSchema(enrichment.faqs);
    const oppSchemas: Array<Record<string, any>> = [
      oppSchema,
      oppArticleSchema,
      ...(oppFaqSchema ? [oppFaqSchema] : []),
    ];

    const rawStateSlug = opp.state && !/^(all india|pan[- ]india|multiple|central|national)/i.test(opp.state.trim())
      ? opp.state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
      : '';
    const validStateSlugs = new Set(
      stateOfficialSources.map((s) =>
        (s.state || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
      )
    );
    const stateSlugMatch = rawStateSlug && validStateSlugs.has(rawStateSlug) ? rawStateSlug : '';

    writeRouteHtml(templateHtml, {
      routePath,
      title: `${opp.title} (${enrichment.displayState}) — Nodal Agency, Incentives & DPR Guide | SarkarSaathi`,
      description: `${opp.title} (${enrichment.displaySector}): Nodal Agency ${enrichment.nodalAgency.shortCode}. Outlay: ${cost}. Check industrial policy incentives, single-window portal & DPR steps.`,
      ogType: 'article',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Opportunities', path: '/opportunities' },
        { name: opp.title, path: routePath },
      ],
      jsonLd: oppSchemas,
      bodyHtml: `
        <article class="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div class="text-xs font-semibold text-blue-700 uppercase tracking-wide">${escapeHtml(oppAny.opportunityType || 'Government Opportunity')} · ${escapeHtml(sectorVal)} · ${escapeHtml(statusVal)}</div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">${escapeHtml(opp.title)}</h1>
          <p class="text-base text-gray-700 leading-relaxed">${escapeHtml(opp.description || '')}</p>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Funding / Outlay</span><strong class="text-emerald-800">${escapeHtml(cost)}</strong></div>
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Coverage / Location</span><strong class="text-gray-900">${escapeHtml(loc)}</strong></div>
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Implementing Agency</span><strong class="text-gray-900">${escapeHtml(authorityVal)}</strong></div>
            <div><span class="block text-xs font-bold text-gray-500 uppercase">Timeline / Status</span><strong class="text-gray-900">${escapeHtml(oppAny.timeline || oppAny.deadline || statusVal)}</strong></div>
          </div>

          ${renderNodalAgencyBox('Official Nodal Agency & Single-Window Portal', enrichment.nodalAgency)}
          ${renderSpecTableHtml('Project & Sector Specification Matrix', enrichment.specTable)}
          ${renderDprStepsHtml(enrichment.dprGuideTitle, enrichment.dprIntro, enrichment.dprSteps, enrichment.dprChecklist)}
          ${richSections}
          ${oppFaqsHtml}

          <div class="p-4 bg-blue-50 rounded-xl border border-blue-200 text-sm">
            <span class="font-bold text-blue-900">Official Source Citation: </span>
            <a href="${escapeHtml(opp.sourceUrl || enrichment.nodalAgency.officialPortalUrl)}" class="text-blue-700 font-bold underline" target="_blank" rel="noopener noreferrer">${escapeHtml(opp.sourceAuthority || opp.sourceName || enrichment.nodalAgency.agencyName)}</a>
          </div>

          ${siblingOppHtml}
          ${oppGuideHtml}

          <div class="pt-4 border-t border-gray-200 flex flex-wrap gap-4 text-sm font-medium">
            <a href="/opportunities" class="text-blue-700 underline font-bold">← All Opportunities &amp; National Grants</a>
            ${stateSlugMatch ? `<a href="/opportunities/state/${escapeHtml(stateSlugMatch)}" class="text-blue-700 underline font-bold">${escapeHtml(enrichment.displayState)} Opportunities Hub</a>` : ''}
            <a href="/guides" class="text-blue-700 underline font-bold">In-Depth Editorial Handbooks</a>
            <a href="/subsidies" class="text-blue-700 underline font-bold">Subsidies Directory</a>
            <a href="/tenders" class="text-blue-700 underline font-bold">Public Tenders</a>
          </div>
        </article>`,
    });
    generatedCount++;
  }

  // 9. Static 404.html & 410.html (Prevents Soft-404 indexing and provides clean user navigation)
  const notFoundMeta: PageMeta = {
    routePath: '/404',
    omitCanonical: true,
    noIndex: true,
    title: '404 Page Not Found - SarkarSaathi',
    description: 'The requested scheme, investment, or government page could not be found on SarkarSaathi.',
    bodyHtml: `
      <article class="bg-white p-8 rounded-xl border border-gray-200 shadow-sm max-w-2xl mx-auto space-y-4">
        <div class="text-xs font-bold uppercase tracking-wider text-rose-700">HTTP 404 · Page Not Found</div>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">Scheme or Resource Not Found</h1>
        <p class="text-sm sm:text-base text-gray-700 leading-relaxed">The requested URL does not exist or may have been moved. Browse our verified directories below to locate active government schemes, subsidies, and sovereign investments.</p>
        <div class="flex flex-wrap gap-3 pt-2 text-sm font-bold">
          <a href="/subsidies" class="px-4 py-2 bg-emerald-700 text-white rounded-lg">Verified Subsidies</a>
          <a href="/investments" class="px-4 py-2 bg-blue-800 text-white rounded-lg">Sovereign Investments</a>
          <a href="/guides" class="px-4 py-2 bg-gray-800 text-white rounded-lg">Editorial Guides</a>
          <a href="/" class="px-4 py-2 bg-gray-100 text-gray-900 rounded-lg border border-gray-300">SarkarSaathi Home</a>
        </div>
      </article>`,
  };
  writeRouteHtml(templateHtml, notFoundMeta);
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), buildHtmlDocument(templateHtml, notFoundMeta), 'utf8');
  generatedCount++;

  const goneMeta: PageMeta = {
    routePath: '/410',
    omitCanonical: true,
    noIndex: true,
    title: '410 Scheme Retired or Archived - SarkarSaathi',
    description: 'This legacy scheme entry has been retired from active publication.',
    bodyHtml: `
      <article class="bg-white p-8 rounded-xl border border-gray-200 shadow-sm max-w-2xl mx-auto space-y-4">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-700">HTTP 410 · Retired Scheme</div>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-gray-900">Scheme Entry Retired or Archived</h1>
        <p class="text-sm sm:text-base text-gray-700 leading-relaxed">This provisional scheme URL has been permanently retired because verified official government guidelines were superseded or unavailable. Explore active verified schemes below.</p>
        <div class="flex flex-wrap gap-3 pt-2 text-sm font-bold">
          <a href="/subsidies" class="px-4 py-2 bg-emerald-700 text-white rounded-lg">Browse Verified Subsidies</a>
          <a href="/investment-schemes" class="px-4 py-2 bg-blue-800 text-white rounded-lg">Small Savings Schemes</a>
          <a href="/" class="px-4 py-2 bg-gray-100 text-gray-900 rounded-lg border border-gray-300">SarkarSaathi Home</a>
        </div>
      </article>`,
  };
  writeRouteHtml(templateHtml, goneMeta);
  generatedCount++;

  console.log(`[Prerender-Static-SEO] Generated ${generatedCount} static HTML pages with unique <title>, canonical, JSON-LD, and semantic body in dist/.`);
}

runPrerender();
