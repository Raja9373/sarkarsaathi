import { buildCategorizedSitemaps, generateSitemap } from '../src/utils/sitemapGenerator';

generateSitemap();
const bundle = buildCategorizedSitemaps();
console.log(
  `[Auto-Sitemap] Generated sitemap-index.xml (${bundle.totalUrls} canonical URLs across 4 child sitemaps: ` +
    `core-guides=${bundle.counts.coreGuides}, schemes-subsidies=${bundle.counts.schemesSubsidies}, ` +
    `states-opportunities=${bundle.counts.statesOpportunities}, questions=${bundle.counts.questions}) + consolidated public/sitemap.xml.`
);
