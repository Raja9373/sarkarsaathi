/**
 * Automated SEO, Internal Linking, Core Web Vitals Bundle & Content Freshness Auditor.
 * Run via: npm run seo-audit
 * Strictly read-only — never modifies live scheme facts or content automatically.
 */
import fs from 'fs';
import path from 'path';
import { editorialGuides } from '../src/data/editorialGuidesData';
import { investmentRepository, newsRepository } from '../src/infrastructure/repositories/InvestmentRepository';
import { subsidyRepository } from '../src/infrastructure/repositories/SubsidyRepository';
import { questionRepository } from '../src/infrastructure/repositories/QuestionRepository';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SITEMAP_PATH = path.join(ROOT, 'public', 'sitemap.xml');

function daysSince(dateStr?: string): number | null {
  if (!dateStr) return null;
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return null;
  return Math.floor((Date.now() - parsed) / (1000 * 60 * 60 * 24));
}

function main() {
  console.log('==========================================================');
  console.log('  SarkarSaathi SEO Health, Links & Freshness Audit');
  console.log('==========================================================\n');

  if (!fs.existsSync(DIST_DIR) || !fs.existsSync(SITEMAP_PATH)) {
    console.error('Missing dist/ or public/sitemap.xml. Run `npm run generate-sitemap && npm run build` first.');
    process.exit(1);
  }

  const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
    const p = new URL(m[1]).pathname;
    return p === '/' ? '/' : p.replace(/\/$/, '');
  });
  const urlSet = new Set(urls);
  const inbound = new Map<string, number>();
  for (const u of urlSet) inbound.set(u, 0);

  let brokenLinks = 0;
  let missingBreadcrumb = 0;
  let missingHreflang = 0;
  let badH1 = 0;
  let longTitleCount = 0;
  let longDescCount = 0;
  let dupTitles = 0;
  const seenTitles = new Map<string, string[]>();

  for (const u of urlSet) {
    const file = u === '/' ? path.join(DIST_DIR, 'index.html') : path.join(DIST_DIR, u.replace(/^\/+/, ''), 'index.html');
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, 'utf8');

    const title = ((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || '').trim();
    if (title.length > 75) longTitleCount++;
    seenTitles.set(title, [...(seenTitles.get(title) || []), u]);

    const desc = ((html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || '').trim();
    if (desc.length > 165) longDescCount++;

    if (!/rel="alternate"\s+hreflang="en-IN"/i.test(html)) missingHreflang++;

    const mainHtml = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || [])[1] || html;
    const h1Count = [...mainHtml.matchAll(/<h1[^>]*>/gi)].length;
    if (h1Count !== 1) badH1++;

    let hasBreadcrumb = false;
    for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
      try {
        const parsed = JSON.parse(m[1]);
        const list = Array.isArray(parsed) ? parsed : [parsed];
        if (list.some((it) => it?.['@type'] === 'BreadcrumbList' || (Array.isArray(it?.['@type']) && it['@type'].includes('BreadcrumbList')))) {
          hasBreadcrumb = true;
        }
      } catch {
        // handled by comprehensive audit
      }
    }
    if (!hasBreadcrumb && u !== '/') missingBreadcrumb++;

    const seenOut = new Set<string>();
    for (const a of html.matchAll(/<a\s+[^>]*href="(\/[^"#?]*)"/gi)) {
      const target = a[1].replace(/\/$/, '') || '/';
      if (target.startsWith('/assets/') || target.startsWith('/og/') || target.endsWith('.xml') || target.endsWith('.txt')) continue;
      if (target === u || seenOut.has(target)) continue;
      seenOut.add(target);
      if (inbound.has(target)) inbound.set(target, (inbound.get(target) || 0) + 1);
      const tf = target === '/' ? path.join(DIST_DIR, 'index.html') : path.join(DIST_DIR, target.replace(/^\/+/, ''), 'index.html');
      const tfRaw = path.join(DIST_DIR, target.replace(/^\/+/, ''));
      if (!fs.existsSync(tf) && !fs.existsSync(tfRaw)) {
        brokenLinks++;
        console.log(`  [BROKEN LINK] ${target} (from ${u})`);
      }
    }
  }

  for (const [, list] of seenTitles) if (list.length > 1) dupTitles++;
  const orphans = [...inbound.entries()].filter(([u, c]) => u !== '/' && c === 0).map(([u]) => u);
  const lowInbound = [...inbound.entries()].filter(([u, c]) => u !== '/' && c === 1).map(([u]) => u);

  console.log(`Sitemap URLs audited:        ${urlSet.size}`);
  console.log(`Broken internal links:       ${brokenLinks}`);
  console.log(`Orphan pages (0 inbound):    ${orphans.length}`);
  console.log(`Low-inbound pages (1 link):  ${lowInbound.length}`);
  console.log(`Missing BreadcrumbList:      ${missingBreadcrumb}`);
  console.log(`Missing hreflang (en-IN):    ${missingHreflang}`);
  console.log(`Pages with <main> h1 != 1:   ${badH1}`);
  console.log(`Duplicate titles:            ${dupTitles}`);
  console.log(`Titles > 75 chars:           ${longTitleCount}`);
  console.log(`Descriptions > 165 chars:    ${longDescCount}`);

  // JS Bundle Size Check
  const assetsDir = path.join(DIST_DIR, 'assets');
  if (fs.existsSync(assetsDir)) {
    const jsFiles = fs
      .readdirSync(assetsDir)
      .filter((f) => f.endsWith('.js'))
      .map((f) => ({ name: f, kb: Math.round(fs.statSync(path.join(assetsDir, f)).size / 1024) }))
      .sort((a, b) => b.kb - a.kb);
    console.log('\nTop 6 JS Chunks (Core Web Vitals watch):');
    for (const jf of jsFiles.slice(0, 6)) {
      const flag = jf.kb > 800 ? ' [LARGE]' : '';
      console.log(`  ${jf.name.padEnd(36)} ${String(jf.kb).padStart(5)} kB${flag}`);
    }
  }

  // Content Freshness Queue (read-only)
  console.log('\nContent Freshness Queue (>180 days since last verification):');
  const staleItems: Array<{ section: string; slug: string; age: number }> = [];
  for (const s of subsidyRepository.getPublished()) {
    const age = daysSince((s as any).lastVerifiedDate || (s as any).updatedAt);
    if (age !== null && age > 180) staleItems.push({ section: 'subsidies', slug: s.slug || s.id, age });
  }
  for (const inv of investmentRepository.getAll()) {
    const age = daysSince((inv as any).lastVerifiedDate || (inv as any).updatedAt);
    if (age !== null && age > 180) staleItems.push({ section: 'investments', slug: inv.slug || inv.id, age });
  }
  for (const q of questionRepository.getAll(true)) {
    const age = daysSince(q.verified_at);
    if (age !== null && age > 180) staleItems.push({ section: 'questions', slug: q.slug, age });
  }
  for (const n of newsRepository.getAll()) {
    const age = daysSince((n as any).sourceVerificationDate || (n as any).publishedDate);
    if (age !== null && age > 180) staleItems.push({ section: 'news', slug: n.slug || n.id, age });
  }
  for (const g of editorialGuides) {
    const age = daysSince(g.lastVerifiedDate || g.publishedDate);
    if (age !== null && age > 180) staleItems.push({ section: 'guides', slug: g.slug, age });
  }
  staleItems.sort((a, b) => b.age - a.age);
  console.log(`  Records flagged for manual verification: ${staleItems.length}`);
  for (const st of staleItems.slice(0, 10)) {
    console.log(`  - /${st.section}/${st.slug} (${st.age} days)`);
  }

  const hardFails = brokenLinks + orphans.length + missingBreadcrumb + missingHreflang + badH1 + dupTitles;
  if (hardFails > 0) {
    console.error(`\nFAIL: ${hardFails} critical SEO issue(s) found.`);
    process.exit(1);
  }
  console.log('\nPASS: Zero broken links, zero orphans, 100% BreadcrumbList & hreflang, unique titles.');
}

main();
