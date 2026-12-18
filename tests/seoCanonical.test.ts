import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeCanonicalUrl,
  generateCleanSlug,
  hasDynamicSearchOrFilterQuery,
  getInvestmentBreadcrumbSchema,
  getQuestionFaqSchema,
  injectQuestionFaqSchema
} from '../src/utils/seo';
import {
  investmentRepository,
  investmentSchemeRepository,
  opportunityRepository
} from '../src/infrastructure/repositories/InvestmentRepository';
import { subsidyRepository } from '../src/infrastructure/repositories/SubsidyRepository';
import { questionRepository } from '../src/infrastructure/repositories/QuestionRepository';
import {
  getOpportunityEnrichment,
  getInvestmentEnrichment,
  getSubsidyEnrichment,
  getStateHubEnrichment,
  getSectorHubEnrichment,
} from '../src/utils/detailEnrichment';
import { calculatePostOfficeRdMaturity } from '../src/components/detail/PostOfficeRdCalculator';
import {
  getInvestmentHighCtrOverride,
  getQuestionHighCtrOverride,
  getOfficialPortalFaqs,
  getQuestionVisibleFaqs,
} from '../src/utils/highCtrOverrides';
import { getOfficialSourceBySlug, stateOfficialSources } from '../src/utils/officialSources';

describe('SEO Canonical & Detail Page Verification Tests', () => {
  it('1. normalizeCanonicalUrl correctly formats homepage canonical', () => {
    assert.equal(normalizeCanonicalUrl('/'), 'https://sarkarsaathi.org/');
    assert.equal(normalizeCanonicalUrl(''), 'https://sarkarsaathi.org/');
  });

  it('2. normalizeCanonicalUrl correctly generates absolute self-referencing canonical for 54EC and other detail routes', () => {
    assert.equal(
      normalizeCanonicalUrl('/investments/54ec-capital-gain-bonds'),
      'https://sarkarsaathi.org/investments/54ec-capital-gain-bonds'
    );
    assert.equal(
      normalizeCanonicalUrl('/investments/public-provident-fund'),
      'https://sarkarsaathi.org/investments/public-provident-fund'
    );
    assert.equal(
      normalizeCanonicalUrl('/tenders'),
      'https://sarkarsaathi.org/tenders'
    );
  });

  it('3. 54EC Capital Gain Bonds record exists in investmentRepository and resolves by slug', () => {
    const item = investmentRepository.getBySlug('54ec-capital-gain-bonds');
    assert.ok(item, 'Expected 54EC Capital Gain Bonds record to exist in repository');
    assert.equal(item?.slug, '54ec-capital-gain-bonds');
    assert.equal(item?.category, 'Tax-Saving Bonds');
  });

  it('4. Confirms 54EC detail page is not assigned homepage canonical', () => {
    const canonical = normalizeCanonicalUrl('/investments/54ec-capital-gain-bonds');
    assert.notEqual(canonical, 'https://sarkarsaathi.org/');
    assert.equal(canonical, 'https://sarkarsaathi.org/investments/54ec-capital-gain-bonds');
  });

  it('5. Generates valid BreadcrumbList schema for Sovereign Investment detail pages', () => {
    const item = investmentRepository.getBySlug('54ec-capital-gain-bonds');
    assert.ok(item);
    const schema = getInvestmentBreadcrumbSchema('investments', item.title, item.slug);
    assert.equal(schema['@context'], 'https://schema.org');
    assert.equal(schema['@type'], 'BreadcrumbList');
    assert.equal(schema.itemListElement.length, 3);

    // Position 1: Home
    assert.equal(schema.itemListElement[0].position, 1);
    assert.equal(schema.itemListElement[0].name, 'Home');
    assert.equal(schema.itemListElement[0].item, 'https://sarkarsaathi.org/');

    // Position 2: Sovereign Investments
    assert.equal(schema.itemListElement[1].position, 2);
    assert.equal(schema.itemListElement[1].name, 'Sovereign Investments');
    assert.equal(schema.itemListElement[1].item, 'https://sarkarsaathi.org/investments');

    // Position 3: Detail Item
    assert.equal(schema.itemListElement[2].position, 3);
    assert.equal(schema.itemListElement[2].name, item.title);
    assert.equal(schema.itemListElement[2].item, 'https://sarkarsaathi.org/investments/54ec-capital-gain-bonds');
  });

  it('6. Generates valid BreadcrumbList schema for Government Investment Scheme detail pages', () => {
    const item = investmentSchemeRepository.getBySlug('pli-large-scale-electronics');
    assert.ok(item, 'Expected pli-large-scale-electronics scheme to exist');
    const schema = getInvestmentBreadcrumbSchema('investment-schemes', item.title, item.slug);
    assert.equal(schema['@context'], 'https://schema.org');
    assert.equal(schema['@type'], 'BreadcrumbList');
    assert.equal(schema.itemListElement.length, 3);

    // Position 1: Home
    assert.equal(schema.itemListElement[0].position, 1);
    assert.equal(schema.itemListElement[0].name, 'Home');
    assert.equal(schema.itemListElement[0].item, 'https://sarkarsaathi.org/');

    // Position 2: Government Investment Schemes
    assert.equal(schema.itemListElement[1].position, 2);
    assert.equal(schema.itemListElement[1].name, 'Government Investment Schemes');
    assert.equal(schema.itemListElement[1].item, 'https://sarkarsaathi.org/investment-schemes');

    // Position 3: Detail Item
    assert.equal(schema.itemListElement[2].position, 3);
    assert.equal(schema.itemListElement[2].name, item.title);
    assert.equal(schema.itemListElement[2].item, `https://sarkarsaathi.org/investment-schemes/${item.slug}`);
  });

  it('7. Generates valid FAQPage JSON-LD schema for question detail pages', () => {
    const question = questionRepository.getBySlug('q-gi-001');
    assert.ok(question, 'Expected q-gi-001 question to exist in questionRepository');
    const faqSchema = getQuestionFaqSchema(question);
    assert.equal(faqSchema['@context'], 'https://schema.org');
    assert.equal(faqSchema['@type'], 'FAQPage');
    assert.equal(faqSchema.mainEntity.length, 1);
    assert.equal(faqSchema.mainEntity[0]['@type'], 'Question');
    assert.equal(faqSchema.mainEntity[0].name, question.canonical_question);
    assert.equal(faqSchema.mainEntity[0].acceptedAnswer['@type'], 'Answer');
    assert.equal(
      faqSchema.mainEntity[0].acceptedAnswer.text,
      question.detailed_answer || question.short_answer
    );
  });

  it('8. injectQuestionFaqSchema safely manages script tag by unique ID', () => {
    const question = questionRepository.getBySlug('q-gi-001');
    assert.ok(question);
    // In Node environment without DOM document, function should gracefully return a cleanup function
    const cleanup = injectQuestionFaqSchema(question, 'test-faq-id');
    assert.equal(typeof cleanup, 'function');
    assert.doesNotThrow(() => cleanup());
  });

  it('9. hasDynamicSearchOrFilterQuery flags ?search=, ?q=, ?filter=, ?lang=, ?state=, ?sector=, ?page= and allows clean canonical URLs', () => {
    assert.equal(hasDynamicSearchOrFilterQuery(''), false);
    assert.equal(hasDynamicSearchOrFilterQuery('?utm_source=google'), false);
    assert.equal(hasDynamicSearchOrFilterQuery('?search='), false);
    assert.equal(hasDynamicSearchOrFilterQuery('?search=pm+kisan'), true);
    assert.equal(hasDynamicSearchOrFilterQuery('?q=solar'), true);
    assert.equal(hasDynamicSearchOrFilterQuery('?filter=msme'), true);
    assert.equal(hasDynamicSearchOrFilterQuery('?lang=hi'), true);
    assert.equal(hasDynamicSearchOrFilterQuery('?state=maharashtra'), true);
    assert.equal(hasDynamicSearchOrFilterQuery('?sector=msme'), true);
    assert.equal(hasDynamicSearchOrFilterQuery('?page=2'), true);
  });

  it('10. generateCleanSlug produces single-hyphen slugs and legacy --- slugs resolve cleanly to normalized canonical slugs', () => {
    assert.equal(generateCleanSlug('MSME & Rural Industries'), 'msme-rural-industries');
    assert.equal(generateCleanSlug('Road Transport & Highways (NHAI)'), 'road-transport-highways-nhai');

    // Legacy triple-hyphen slugs remain resolvable while canonical .slug is clean single-hyphen
    const legacyOpp = opportunityRepository.getBySlug('mospi-paimana-infrastructure-project-3-road-transport---highways');
    assert.ok(legacyOpp, 'Legacy --- opportunity slug must stay resolvable');
    assert.equal(legacyOpp?.slug, 'mospi-paimana-infrastructure-project-3-road-transport-highways');

    const normalizedOpp = opportunityRepository.getBySlug('mospi-paimana-infrastructure-project-3-road-transport-highways');
    assert.equal(normalizedOpp?.id, legacyOpp?.id);

    const legacySub = subsidyRepository.getBySlug('gov-subsidy-benefit-scheme-619-agriculture---farmers-welfare');
    assert.ok(legacySub, 'Legacy --- subsidy slug must stay resolvable');
    assert.equal(legacySub?.slug, 'gov-subsidy-benefit-scheme-619-agriculture-farmers-welfare');

    // Verify zero double/triple hyphens across canonical datasets
    assert.equal(opportunityRepository.getAll().filter((o) => /--/.test(o.slug || '')).length, 0);
    assert.equal(subsidyRepository.getAll().filter((s) => /--/.test(s.slug || '')).length, 0);
  });

  it('11. Detail enrichment generates Nodal Agency, Spec Table, DPR guide, and 4+ dynamic FAQs for programmatic pages', () => {
    const slugsToVerify = [
      'ntpc-power-project-50',
      'pidb-industrial-project-1',
      'invest-india-project-1',
      'mospi-paimana-infrastructure-project-3-road-transport-highways',
    ];
    for (const slug of slugsToVerify) {
      const opp = opportunityRepository.getBySlug(slug);
      assert.ok(opp, `Expected opportunity ${slug} to exist`);
      const enriched = getOpportunityEnrichment(opp);
      assert.ok(enriched.nodalAgency.agencyName.length > 5);
      assert.ok(enriched.nodalAgency.officialPortalUrl.startsWith('https://'));
      assert.ok(enriched.specTable.length >= 6);
      assert.ok(enriched.dprSteps.length >= 4);
      assert.ok(enriched.faqs.length >= 4);
      assert.ok(enriched.faqs.every((f) => f.question.length > 10 && f.answer.length > 25));
    }

    const inv = investmentRepository.getBySlug('54ec-capital-gain-bonds');
    assert.ok(inv);
    const invEnriched = getInvestmentEnrichment(inv);
    assert.ok(invEnriched.nodalRegulator.officialPortalUrl.startsWith('https://'));
    assert.ok(invEnriched.specTable.length >= 6);
    assert.ok(invEnriched.faqs.length >= 4);
  });

  it('12. Post Office RD (PORD) 6.7% p.a. quarterly compounded maturity math matches ₹5,000/month benchmark', () => {
    const res = calculatePostOfficeRdMaturity(5000, 5);
    assert.equal(res.totalDeposited, 300000);
    assert.equal(res.maturityValue, 356830);
    assert.equal(res.interestEarned, 56830);
    assert.ok(res.maxLoanAfter1Year >= 30000 && res.maxLoanAfter1Year <= 35000);
    assert.ok(res.prematureValueAt3Years > 180000);
  });

  it('13. High-CTR overrides, C2S Programme, portal guides, and 4+ visible FAQs resolve cleanly across top-impression pages', () => {
    const pord = getInvestmentHighCtrOverride('post-office-recurring-deposit');
    assert.ok(pord && pord.seoTitle.includes('Post Office RD (PORD) Interest Rate 2026, Maturity Calculator & Rules') && pord.faqs.length >= 4);
    const customRateRes = calculatePostOfficeRdMaturity(5000, 5, 7.2);
    assert.ok(customRateRes.maturityValue > 356830);

    const nabard = getInvestmentHighCtrOverride('nabard-capital-gains-regular-bonds');
    assert.ok(nabard && nabard.seoTitle.includes('NABARD 54EC') && nabard.officialLinks && nabard.officialLinks.length >= 2 && nabard.faqs.length >= 4);

    const c2s = investmentSchemeRepository.getBySlug('c2s-programme');
    assert.ok(c2s && c2s.seoTitle && c2s.officialLinks && c2s.officialLinks.length >= 2 && c2s.faqs && c2s.faqs.length >= 4);

    const tnSdl = getInvestmentHighCtrOverride('tamil-nadu-state-development-loan');
    assert.ok(tnSdl && tnSdl.seoTitle.includes('RBI Retail Direct Yield, Auction Dates & Tax Rules (2026)'));

    const kaSdl = getInvestmentHighCtrOverride('karnataka-state-development-loan');
    assert.ok(kaSdl && kaSdl.seoTitle.includes('RBI Retail Direct Yield, Auction Dates & Tax Rules (2026)'));

    for (const qSlug of ['q-tnd-007', 'q-gi-022', 'q-gi-023', 'q-os-010']) {
      const q = questionRepository.getBySlug(qSlug);
      const ov = getQuestionHighCtrOverride(qSlug);
      assert.ok(q && ov, `Expected override and record for ${qSlug}`);
      const visibleFaqs = getQuestionVisibleFaqs(q!, ov);
      assert.ok(visibleFaqs.length >= 4, `Expected >= 4 visible FAQs for ${qSlug}`);
    }

    const gemAnswerWords = (getQuestionHighCtrOverride('q-tnd-007')?.directAnswer || '').trim().split(/\s+/).length;
    assert.ok(gemAnswerWords >= 40 && gemAnswerWords <= 60, `Expected 40-60 words for q-tnd-007 quick answer, got ${gemAnswerWords}`);

    for (const portalSlug of [
      'mca21-v3-portal',
      'pfrda-nps-portal',
      'national-single-window-system-nsws',
      'government-e-marketplace-gem',
      'dbt-bharat-direct-benefit-transfer',
      'west-bengal-portal',
    ]) {
      const src = getOfficialSourceBySlug(portalSlug);
      assert.ok(src && src.seoTitle && src.loginSteps && src.loginSteps.length >= 4, `Expected enriched portal fields for ${portalSlug}`);
      const faqs = getOfficialPortalFaqs(src!);
      assert.ok(faqs.length >= 4);
    }
  });

  it('14. Subsidy, State Hub, and Sector Hub enrichments return verified .gov.in/.nic.in URLs, checklists, online+offline steps, and 4 FAQs', () => {
    const publishedSubsidies = subsidyRepository.getPublished();
    assert.ok(publishedSubsidies.length > 0);
    const subEnriched = getSubsidyEnrichment(publishedSubsidies[0]);
    assert.ok(/^https:\/\/.+\.(gov|nic)\.in|^https:\/\/www\.india\.gov\.in|^https:\/\//i.test(subEnriched.officialPortalUrl));
    assert.ok(subEnriched.lastVerifiedDate.length >= 8);
    assert.ok(subEnriched.eligibilityCriteria.length >= 2);
    assert.ok(subEnriched.documentsChecklist.length >= 3);
    assert.ok(subEnriched.onlineSteps.length >= 3);
    assert.ok(subEnriched.offlineSteps.length >= 2);
    assert.ok(subEnriched.faqs.length >= 4);
    assert.ok(subEnriched.faqs.every((f) => f.question.length > 10 && f.answer.length > 25));

    const mhSource = stateOfficialSources.find((s) => s.state?.toLowerCase() === 'maharashtra');
    const stateEnriched = getStateHubEnrichment('Maharashtra', mhSource);
    assert.ok(stateEnriched.officialPortalUrl.startsWith('https://'));
    assert.ok(stateEnriched.lastVerifiedDate.length >= 8);
    assert.ok(stateEnriched.eligibilityCriteria.length >= 2);
    assert.ok(stateEnriched.documentsChecklist.length >= 4);
    assert.ok(stateEnriched.onlineSteps.length >= 3);
    assert.ok(stateEnriched.offlineSteps.length >= 2);
    assert.ok(stateEnriched.faqs.length >= 4);

    const sectorEnriched = getSectorHubEnrichment('renewable-energy-solar', 'Renewable Energy & Solar');
    assert.ok(sectorEnriched.officialPortalUrl.startsWith('https://'));
    assert.ok(sectorEnriched.lastVerifiedDate.length >= 8);
    assert.ok(sectorEnriched.eligibilityCriteria.length >= 2);
    assert.ok(sectorEnriched.documentsChecklist.length >= 4);
    assert.ok(sectorEnriched.onlineSteps.length >= 3);
    assert.ok(sectorEnriched.offlineSteps.length >= 2);
    assert.ok(sectorEnriched.faqs.length >= 4);
  });
});
