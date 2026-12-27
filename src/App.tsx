import React, { useState, useEffect, useLayoutEffect, Suspense, lazy } from 'react';
import { Navbar, Footer } from './components/Navigation';
import { HomeView, GenericHubView, DetailView, OfficialSourcesView } from './components/Hubs';
import { AboutPage, ContactPage, PrivacyPolicyPage, DisclaimerPage, TermsPage } from './components/LegalPages';
import { StateLandingView, SectorLandingView } from './components/HubsLanding';
import { SubsidyHubView, SubsidyDetailView } from './components/SubsidyViews';
import { GuidesHubView, GuideDetailView } from './components/GuidesViews';
import { QuestionsHubView } from './components/QuestionsHubView';
import { QuestionDetailView } from './components/QuestionDetailView';
import { investmentRepository, investmentSchemeRepository, opportunityRepository, tenderRepository, newsRepository } from './infrastructure/repositories/InvestmentRepository';
import { subsidyRepository } from './infrastructure/repositories/SubsidyRepository';
import { questionRepository } from './infrastructure/repositories/QuestionRepository';
import { getGuideBySlug } from './data/editorialGuidesData';
import { getOfficialSourceBySlug, getOfficialSourceSlug, stateOfficialSources } from './utils/officialSources';
import {
  getInvestmentHighCtrOverride,
  getQuestionHighCtrOverride,
  getNewsHighCtrOverride,
  getSubsidyHighCtrOverride,
} from './utils/highCtrOverrides';
import {
  isIndexableOpportunity,
  isIndexableInvestment,
  isIndexableOfficialSource,
  isIndexableOpportunityOrPriority
} from './utils/seoQualityGate';
import { 
  updateSEO, 
  injectStructuredData, 
  getInvestmentBreadcrumbSchema, 
  injectGovernmentServiceSchema,
  getHubOgImage,
  PRODUCTION_DOMAIN
} from './utils/seo';

const ComparisonsView = lazy(() => import('./components/Hubs').then(m => ({ default: m.ComparisonsView })));
const ToolsView = lazy(() => import('./components/Hubs').then(m => ({ default: m.ToolsView })));
const SearchView = lazy(() => import('./components/SearchView').then(m => ({ default: m.SearchView })));
const SavedView = lazy(() => import('./components/SavedAndRecent').then(m => ({ default: m.SavedView })));
const RecentlyViewedView = lazy(() => import('./components/SavedAndRecent').then(m => ({ default: m.RecentlyViewedView })));
const AdminImport = lazy(() => import('./components/AdminImport').then(m => ({ default: m.AdminImport })));
const NotFoundView = lazy(() => import('./components/NotFoundView').then(m => ({ default: m.NotFoundView })));
const OfficialSourceDetailView = lazy(() => import('./components/detail/OfficialSourceDetailView').then(m => ({ default: m.OfficialSourceDetailView })));

const VALID_ROUTES = [
  '/',
  '/guides',
  '/investments',
  '/investment-schemes',
  '/subsidies',
  '/opportunities',
  '/tenders',
  '/news',
  '/saved',
  '/recently-viewed',
  '/comparisons',
  '/tools',
  '/questions',
  '/official-sources',
  '/about',
  '/contact',
  '/privacy-policy',
  '/disclaimer',
  '/terms',
  '/admin/import',
  '/search'
];

const VALID_HUBS = ['/guides', '/investments', '/investment-schemes', '/opportunities', '/tenders', '/news', '/subsidies', '/official-sources', '/questions'];

export default function App() {
  const getInitialRouteState = () => {
    if (typeof window === 'undefined') return { route: '/', slug: null };
    const path = window.location.pathname;
    if (path === '/') return { route: '/', slug: null };

    const parts = path.split('/').filter(Boolean);
    if (parts.length === 0) return { route: '/', slug: null };

    const root = `/${parts[0]}`;

    if (parts.length === 1) {
      const normalizedRoot = root.endsWith('.html') ? root.slice(0, -5) : root;
      if (normalizedRoot === '/index') {
        return { route: '/', slug: null };
      }
      if (normalizedRoot === '/compare') {
        return { route: '/comparisons', slug: null };
      }
      if (normalizedRoot === '/calculators') {
        return { route: '/tools', slug: null };
      }
      if (normalizedRoot === '/complaints') {
        return { route: '/contact', slug: null };
      }
      if (VALID_ROUTES.includes(normalizedRoot) || normalizedRoot === '/search') {
        return { route: normalizedRoot, slug: null };
      }
      return { route: '/404', slug: null };
    }

    if (VALID_HUBS.includes(root)) {
      const slug = parts.slice(1).join('/');
      // Legacy alias: /investment-schemes/pli-food-processing -> /subsidies/pli-scheme-food-processing-industry-plisfpi
      if (root === '/investment-schemes' && slug === 'pli-food-processing') {
        return { route: '/subsidies', slug: 'pli-scheme-food-processing-industry-plisfpi' };
      }
      let exists = true;
      if (root === '/investments') exists = !!investmentRepository.getBySlug(slug);
      else if (root === '/investment-schemes') exists = !!investmentSchemeRepository.getBySlug(slug);
      else if (root === '/opportunities') {
        if (slug.startsWith('state/') || slug.startsWith('sector/')) exists = true;
        else exists = !!opportunityRepository.getBySlug(slug);
      }
      else if (root === '/tenders') exists = !!tenderRepository.getBySlug(slug);
      else if (root === '/news') exists = !!newsRepository.getBySlug(slug);
      else if (root === '/subsidies') exists = !!subsidyRepository.getBySlug(slug);
      else if (root === '/official-sources') exists = !!getOfficialSourceBySlug(slug);
      else if (root === '/questions') exists = !!questionRepository.getBySlug(slug);
      else if (root === '/guides') exists = !!getGuideBySlug(slug);

      if (!exists) {
        return { route: '/404', slug: null };
      }
      return { route: root, slug };
    }

    // Legacy state/service URLs (e.g. /karnataka/aadhaar-update, /dadra-nagar-haveli-daman-diu/land-jamabandi-records)
    const rawStateSlug = parts[0].toLowerCase();
    const stateSlugAliases: Record<string, string> = {
      'dadra-nagar-haveli-daman-diu': 'dadra-nagar-haveli-and-daman-diu',
      'jammu-and-kashmir': 'jammu-kashmir',
      'andaman-and-nicobar-islands': 'andaman-nicobar-islands',
    };
    const candidateStateSlug = stateSlugAliases[rawStateSlug] || rawStateSlug;
    const matchedState = stateOfficialSources.find(
      (s) => s.state && s.state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === candidateStateSlug
    );
    if (matchedState) {
      return { route: '/opportunities', slug: `state/${candidateStateSlug}` };
    }

    if (root === '/state' && parts[1]) {
      const candidateStateSlug = stateSlugAliases[parts[1].toLowerCase()] || parts[1].toLowerCase();
      return { route: '/opportunities', slug: `state/${candidateStateSlug}` };
    }

    if (root === '/schemes' || root === '/scheme' || root === '/yojana') {
      const slug = parts.slice(1).join('/');
      if (!slug) {
        return { route: '/investment-schemes', slug: null };
      }
      let targetSlug = slug;
      if (slug === 'pm-kisan') {
        targetSlug = 'pm-kisan-samman-nidhi';
      }
      if (subsidyRepository.getBySlug(targetSlug)) {
        return { route: '/subsidies', slug: targetSlug };
      }
      if (investmentSchemeRepository.getBySlug(targetSlug)) {
        return { route: '/investment-schemes', slug: targetSlug };
      }
    }

    if (root === '/service') {
      const slug = parts.slice(1).join('/');
      if (!slug) {
        return { route: '/official-sources', slug: null };
      }
      if (getOfficialSourceBySlug(slug)) {
        return { route: '/official-sources', slug };
      }
      if (subsidyRepository.getBySlug(slug)) {
        return { route: '/subsidies', slug };
      }
      if (opportunityRepository.getBySlug(slug)) {
        return { route: '/opportunities', slug };
      }
    }

    if (root === '/search') {
      return { route: '/search', slug: null };
    }

    return { route: '/404', slug: null };
  };

  const initial = getInitialRouteState();
  const [currentRoute, setCurrentRoute] = useState(initial.route);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initial.slug);

  useEffect(() => {
    const handlePopState = () => {
      const initial = getInitialRouteState();
      setCurrentRoute(initial.route);
      setSelectedSlug(initial.slug);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useLayoutEffect(() => {
    // Normalize trailing slash, legacy .html extensions, or legacy ---/-- slugs in browser address bar
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname;
      if (pathname === '/index.html') {
        window.history.replaceState({}, '', '/' + window.location.search + window.location.hash);
      } else if (pathname.endsWith('.html') && VALID_ROUTES.includes(pathname.slice(0, -5))) {
        const clean = pathname.slice(0, -5) + window.location.search + window.location.hash;
        window.history.replaceState({}, '', clean);
      } else if (/--/.test(pathname)) {
        const clean = pathname.replace(/-{2,}/g, '-').replace(/\/+$/, '') + window.location.search + window.location.hash;
        window.history.replaceState({}, '', clean);
      } else if (pathname !== '/' && pathname.endsWith('/')) {
        const clean = pathname.replace(/\/+$/, '') + window.location.search + window.location.hash;
        window.history.replaceState({}, '', clean);
      }
    }

    // Clean up structured data script tags if not on corresponding detail page
    if (typeof document !== 'undefined') {
      const existingBreadcrumb = document.getElementById('investment-breadcrumb-jsonld');
      if (existingBreadcrumb && (!selectedSlug || (currentRoute !== '/investments' && currentRoute !== '/investment-schemes'))) {
        existingBreadcrumb.remove();
      }
      const existingInvDetail = document.getElementById('investment-detail-jsonld');
      if (existingInvDetail && (!selectedSlug || currentRoute !== '/investments')) {
        existingInvDetail.remove();
      }
      const existingSchemeDetail = document.getElementById('scheme-detail-jsonld');
      if (existingSchemeDetail && (!selectedSlug || currentRoute !== '/investment-schemes')) {
        existingSchemeDetail.remove();
      }
      const existingOppDetail = document.getElementById('opportunity-jsonld');
      if (existingOppDetail && (!selectedSlug || currentRoute !== '/opportunities')) {
        existingOppDetail.remove();
      }
      const existingTenderDetail = document.getElementById('tender-json-ld');
      if (existingTenderDetail && (!selectedSlug || currentRoute !== '/tenders')) {
        existingTenderDetail.remove();
      }
      const existingQuestionFaq = document.getElementById('question-faq-jsonld');
      if (existingQuestionFaq && (!selectedSlug || currentRoute !== '/questions')) {
        existingQuestionFaq.remove();
      }
      const existingSubsidyService = document.getElementById('subsidy-service-jsonld');
      if (existingSubsidyService && (!selectedSlug || currentRoute !== '/subsidies')) {
        existingSubsidyService.remove();
      }
      const existingToolsApp = document.getElementById('tools-webapp-jsonld');
      if (existingToolsApp && currentRoute !== '/tools') {
        existingToolsApp.remove();
      }
    }

    if (currentRoute === '/404') {
      if (typeof document !== 'undefined') {
        document.getElementById('investment-breadcrumb-jsonld')?.remove();
        document.getElementById('question-faq-jsonld')?.remove();
        document.getElementById('subsidy-service-jsonld')?.remove();
      }
      updateSEO({
        title: 'Page Not Found - SarkarSaathi',
        description: 'The requested page could not be found on SarkarSaathi.',
        noIndex: true,
      });
      return;
    }

    if (selectedSlug) {
      if (currentRoute === '/investments') {
        const item = investmentRepository.getBySlug(selectedSlug);
        if (item) {
          const invSlug = item.slug || selectedSlug;
          const canonicalPath = `/investments/${invSlug}`;
          const ogImage = getHubOgImage(canonicalPath);
          const ctrOverride = getInvestmentHighCtrOverride(invSlug);
          const seoTitle = ctrOverride?.seoTitle || `${item.title} - Sovereign Investments, Interest & Tax Exemption | SarkarSaathi`;
          const seoDesc = ctrOverride?.description || (item.description 
            ? `${item.title}: ${item.description.slice(0, 130)}...`
            : `Explore ${item.title} sovereign backing, interest rates, Section 54EC / 80C tax exemption rules, 5-year lock-in period and official application guide.`);
          updateSEO({
            title: seoTitle,
            description: seoDesc,
            canonicalPath,
            keywords: `${item.title}, sovereign bonds, 54ec capital gains tax, rbi sovereign gold bonds, tax exemption india, sarkar saathi`,
            noIndex: !isIndexableInvestment(item),
            openGraph: {
              title: ctrOverride?.seoTitle || `${item.title} - Sovereign Investment & Tax Guide`,
              description: ctrOverride?.description || item.description || `Sovereign backed returns & capital gains tax exemptions. Explore interest rates, eligibility & verified details.`,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'article',
              image: ogImage,
              imageAlt: `${item.title} - Sovereign Investment Guide`,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          injectStructuredData(
            'investment-breadcrumb-jsonld',
            getInvestmentBreadcrumbSchema('investments', item.title, invSlug)
          );
          return;
        }
      } else if (currentRoute === '/investment-schemes') {
        const item = investmentSchemeRepository.getBySlug(selectedSlug);
        if (item) {
          const canonicalPath = `/investment-schemes/${selectedSlug}`;
          const ogImage = getHubOgImage(canonicalPath);
          const seoTitle = item.seoTitle || `${item.title} - Government Savings Scheme, Rates & Calculator | SarkarSaathi`;
          const seoDesc = item.seoDescription || (item.description 
            ? `${item.title}: ${item.description.slice(0, 130)}...`
            : `Complete guide for ${item.title}: interest rates, tenure, maturity calculations, tax benefits under Section 80C, and official post office application rules.`);
          updateSEO({
            title: seoTitle,
            description: seoDesc,
            canonicalPath,
            keywords: `${item.title}, small savings scheme, ppf, sukanya samriddhi, post office scheme, government savings india`,
            openGraph: {
              title: seoTitle,
              description: seoDesc,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'article',
              image: ogImage,
              imageAlt: `${item.title} - Government Savings Scheme`,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          injectStructuredData(
            'investment-breadcrumb-jsonld',
            getInvestmentBreadcrumbSchema('investment-schemes', item.title, selectedSlug)
          );
          return;
        }
      } else if (currentRoute === '/opportunities') {
        if (selectedSlug.startsWith('state/')) {
          const state = selectedSlug.split('/')[1];
          const normalizedState = state.toLowerCase().replace(/[^a-z0-9]+/g, '');
          const matchedSource = stateOfficialSources.find((s) => {
            if (!s.state) return false;
            const stNorm = s.state.toLowerCase().replace(/[^a-z0-9]+/g, '');
            return stNorm === normalizedState || stNorm.includes(normalizedState) || normalizedState.includes(stNorm);
          });
          const displayState = matchedSource?.state || state.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
          const canonicalPath = `/opportunities/state/${state}`;
          const ogImage = getHubOgImage(canonicalPath);
          updateSEO({
            title: `${displayState} Government Opportunities, Verified Subsidies & Official Portal | SarkarSaathi`,
            description: `Explore verified ${displayState} citizen portal services, Central & State government subsidies, startup grants, and innovation fellowships applicable in ${displayState}.`,
            canonicalPath,
            keywords: `${displayState} government schemes, ${displayState} grants, ${displayState} startup opportunities, sarkarsaathi`,
            openGraph: {
              title: `${displayState} Government Opportunities & Subsidies Directory`,
              description: `Explore verified ${displayState} citizen portal services, Central & State government subsidies, and open national grants.`,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'website',
              image: ogImage,
              imageAlt: `${displayState} Government Opportunities`,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          return;
        }
        if (selectedSlug.startsWith('sector/')) {
          const sector = selectedSlug.split('/')[1];
          let displaySector = sector.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
          if (sector.toLowerCase() === 'it-ites-technology-parks' || sector.toLowerCase() === 'technology') {
            displaySector = 'IT, ITeS & Technology Parks';
          } else if (sector.toLowerCase() === 'renewable-energy-solar' || sector.toLowerCase() === 'renewable-energy') {
            displaySector = 'Renewable Energy & Solar';
          } else if (sector.toLowerCase() === 'quantum-technologies-deep-tech') {
            displaySector = 'Quantum Technologies & Deep Tech';
          }
          const canonicalPath = `/opportunities/sector/${sector}`;
          const ogImage = getHubOgImage(canonicalPath);
          updateSEO({
            title: `${displaySector} Government Grants, Subsidies & Fellowships | SarkarSaathi`,
            description: `Explore verified central and state government grants, research fellowships, and innovation funding in the ${displaySector} sector across India.`,
            canonicalPath,
            keywords: `${displaySector} government grants, ${displaySector} schemes, india innovation funding`,
            openGraph: {
              title: `${displaySector} Government Grants & Opportunities`,
              description: `Explore verified central and state public opportunities, development grants, and innovation funding in ${displaySector}.`,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'website',
              image: ogImage,
              imageAlt: `${displaySector} Opportunities`,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          return;
        }
        const item = opportunityRepository.getBySlug(selectedSlug);
        if (item) {
          const canonicalPath = `/opportunities/${item.slug || selectedSlug}`;
          const ogImage = getHubOgImage(canonicalPath);
          updateSEO({
            title: `${item.title} - Government Opportunity & Grant | SarkarSaathi`,
            description: `Verified government opportunity: ${item.title}. Authority: ${item.authority || 'Government of India'}. Funding: ${item.fundingAmount || 'Check notice'}. Eligibility & apply guide.`,
            canonicalPath,
            keywords: `${item.title}, government grant, ${item.authority || 'govt of india'}, research fellowship, public opportunity`,
            noIndex: !isIndexableOpportunityOrPriority(item),
            openGraph: {
              title: `${item.title} - Government Grant & Opportunity`,
              description: `Funding: ${item.fundingAmount || 'Official Grant'}. Authority: ${item.authority || 'Govt of India'}. Full eligibility & apply link on SarkarSaathi.`,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'article',
              image: ogImage,
              imageAlt: `${item.title} - Government Opportunity`,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          return;
        }
      } else if (currentRoute === '/tenders') {
        const item = tenderRepository.getBySlug(selectedSlug);
        if (item) {
          const canonicalPath = `/tenders/${item.slug || item.tenderId || item.referenceNumber || selectedSlug}`;
          const ogImage = getHubOgImage(canonicalPath);
          const tenderVal = item.tenderValue || item.estimatedValue || 'Check tender notice';
          updateSEO({
            title: `${item.title} - Official Tender Notice & Value | SarkarSaathi`,
            description: `Official government tender: ${item.title}. Authority: ${item.authority || 'Government of India'}. Value: ${tenderVal}. Deadline & bid details.`,
            canonicalPath,
            keywords: `${item.title}, government tender, gem portal tender, eprocurement india, public tender notice`,
            openGraph: {
              title: `${item.title} - Government Tender Notice`,
              description: `Estimated Value: ${tenderVal}. Issuing Authority: ${item.authority || 'Govt of India'}. Official procurement link on SarkarSaathi.`,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'article',
              image: ogImage,
              imageAlt: `${item.title} - Tender Notice`,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          return;
        }
      } else if (currentRoute === '/news') {
        const item = newsRepository.getBySlug(selectedSlug);
        if (item) {
          const slug = item.slug || item.id || selectedSlug;
          const canonicalPath = `/news/${slug}`;
          const ogImage = getHubOgImage(canonicalPath);
          const newsCtr = getNewsHighCtrOverride(slug);
          const desc = newsCtr?.description || item.description || item.whatHappened || item.title;
          const seoTitle = newsCtr?.seoTitle || `${item.title} - Official Policy News & Updates | SarkarSaathi`;
          const ogTitle = newsCtr?.seoTitle || `${item.title} - SarkarSaathi Policy News`;
          updateSEO({
            title: seoTitle,
            description: desc.length > 165 ? `${desc.slice(0, 162)}...` : desc,
            canonicalPath,
            keywords: `${item.title}, government policy news, gazette notification, ministry updates`,
            openGraph: {
              title: ogTitle,
              description: desc.length > 165 ? `${desc.slice(0, 162)}...` : desc,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'article',
              image: ogImage,
              imageAlt: `${item.title} - Policy News`,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          return;
        }
      } else if (currentRoute === '/subsidies') {
        const item = subsidyRepository.getBySlug(selectedSlug);
        if (item) {
          const isQuarantined = item.publicationState === 'QUARANTINED' || item.verificationStatus === 'UNVERIFIED';
          const slug = item.slug || item.id || selectedSlug;
          const canonicalPath = `/subsidies/${slug}`;
          const ogImage = getHubOgImage(canonicalPath);
          const benefit = item.maximumBenefit || item.benefits || item.benefitType || 'Government Subsidy';
          const authority = item.ministry || item.authority || 'Government of India';
          const subCtr = !isQuarantined ? getSubsidyHighCtrOverride(slug) : null;
          updateSEO({
            title: isQuarantined
              ? `${item.title} (Under Review) - Government Subsidy | SarkarSaathi`
              : subCtr?.seoTitle || `${item.title} - Subsidy Amount, Eligibility & Apply Online | SarkarSaathi`,
            description:
              subCtr?.description ||
              (item.description
                ? `${item.title}: ${item.description.slice(0, 130)}...`
                : `Official government subsidy scheme: ${item.title}. Benefit: ${benefit}. Authority: ${authority}. Check full eligibility and official application portal.`),
            canonicalPath,
            keywords: `${item.title}, government subsidy, ${item.category || 'subsidy'}, apply online, dbt bharat, ${authority}`,
            noIndex: isQuarantined,
            openGraph: {
              title: isQuarantined
                ? `${item.title} (Under Review)`
                : subCtr?.seoTitle || `${item.title} - Government Subsidy & Benefits`,
              description:
                subCtr?.description ||
                `Benefit: ${benefit}. Implementing Ministry: ${authority}. Check verified eligibility criteria & official application portal on SarkarSaathi.`,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'article',
              image: ogImage,
              imageAlt: `${item.title} - Government Subsidy`,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          if (!isQuarantined) {
            injectGovernmentServiceSchema(item);
          }
          return;
        }
      } else if (currentRoute === '/official-sources') {
        const item = getOfficialSourceBySlug(selectedSlug);
        if (item) {
          const canonicalSlug = getOfficialSourceSlug(item) || selectedSlug;
          const canonicalPath = `/official-sources/${canonicalSlug}`;
          const ogImage = getHubOgImage(canonicalPath);
          const seoTitle = item.seoTitle || `${item.name} - Official Government Portal & Services | SarkarSaathi`;
          const seoDesc = item.seoDescription || `${item.description} Access verified direct government links, digital citizen services, and related public schemes for ${item.authority}.`;
          updateSEO({
            title: seoTitle,
            description: seoDesc,
            canonicalPath,
            keywords: `${item.name}, ${item.authority}, official government portal, citizen digital services`,
            noIndex: !isIndexableOfficialSource(item),
            openGraph: {
              title: item.seoTitle || `${item.name} - Official Government Portal & Services`,
              description: seoDesc,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'website',
              image: ogImage,
              imageAlt: `${item.name} Official Portal`,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          return;
        }
      } else if (currentRoute === '/questions') {
        const item = questionRepository.getBySlug(selectedSlug);
        if (item) {
          const canonicalPath = `/questions/${item.slug}`;
          const ogImage = getHubOgImage(canonicalPath);
          const ctrOverride = getQuestionHighCtrOverride(item.slug);
          const seoTitle = ctrOverride?.seoTitle || `${item.canonical_question} | SarkarSaathi Verified Q&A`;
          const rawDesc = ctrOverride?.description || item.short_answer;
          const seoDesc = rawDesc.length > 158 ? `${rawDesc.slice(0, 155)}...` : rawDesc;
          updateSEO({
            title: seoTitle,
            description: seoDesc,
            canonicalPath,
            keywords: `${item.canonical_question}, sarkarsaathi qa, government schemes faq, how to apply, eligibility rules`,
            openGraph: {
              title: seoTitle,
              description: seoDesc,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'article',
              image: ogImage,
              imageAlt: `${ctrOverride?.h1 || item.canonical_question} - SarkarSaathi Verified Answer`,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          return;
        }
      } else if (currentRoute === '/guides') {
        const guide = getGuideBySlug(selectedSlug);
        if (guide) {
          const canonicalPath = `/guides/${guide.slug}`;
          const ogImage = getHubOgImage(canonicalPath);
          updateSEO({
            title: `${guide.title} | SarkarSaathi`,
            description: guide.metaDescription,
            canonicalPath,
            keywords: guide.keywords.join(', '),
            openGraph: {
              title: guide.title,
              description: guide.metaDescription,
              url: `${PRODUCTION_DOMAIN}${canonicalPath}`,
              type: 'article',
              image: ogImage,
              imageAlt: guide.title,
              imageWidth: '1200',
              imageHeight: '630',
            },
          });
          return;
        }
      }

      // If selectedSlug was provided but item does not exist, trigger genuine 404 SEO (no soft 404)
      if (typeof document !== 'undefined') {
        document.getElementById('investment-breadcrumb-jsonld')?.remove();
        document.getElementById('question-faq-jsonld')?.remove();
      }
      updateSEO({
        title: 'Page Not Found - SarkarSaathi',
        description: 'The requested page could not be found on SarkarSaathi.',
        canonicalPath: typeof window !== 'undefined' ? window.location.pathname : undefined,
        noIndex: true,
      });
      return;
    }

    interface RouteSEOConfig {
      title: string;
      description: string;
      keywords?: string;
      openGraph?: {
        title?: string;
        description?: string;
        image?: string;
        imageAlt?: string;
        imageWidth?: string;
        imageHeight?: string;
        type?: string;
      };
      noIndex?: boolean;
    }

    const ROUTE_SEO: Record<string, RouteSEOConfig> = {
      '/': {
        title: 'SarkarSaathi - Government Schemes, Subsidies, MSME Grants & Tenders in India',
        description: 'Independent information platform for verified central and state government schemes, PM Kisan, MSME subsidies, solar benefits, 54EC bonds, PPF, and public tenders.',
        keywords: 'sarkari yojana, pm kisan samman nidhi, ladli behna yojana, pm surya ghar muft bijli yojana, msme subsidy, 54ec capital gain bonds, tenders india, dbt bharat',
        openGraph: {
          title: 'SarkarSaathi - Verified Government Schemes, Subsidies & Editorial Guides',
          description: 'Independent Indian civic research platform publishing original guides, verified government schemes, subsidies, sovereign bonds, and public tenders.',
          image: `${PRODUCTION_DOMAIN}/og/home.svg`,
          imageAlt: 'SarkarSaathi - India Government Schemes and Subsidies Platform',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/guides': {
        title: 'In-Depth Editorial Handbooks & Government Scheme Guides (2026) | SarkarSaathi',
        description: 'Original long-form research guides with worked Rupee calculations on Section 54EC bonds, PM Surya Ghar rooftop solar, GeM procurement rules, PPF vs SSY vs SCSS, and MSME loans.',
        keywords: 'indian government scheme guides, 54ec bond guide, pm surya ghar subsidy guide, gem procurement rules guide, ppf vs ssy vs scss, pmegp mudra cgtmse guide',
        openGraph: {
          title: 'In-Depth Editorial Handbooks & Policy Guides (2026) - SarkarSaathi',
          description: 'Original citizen handbooks backed by primary .gov.in and RBI statutory citations.',
          image: `${PRODUCTION_DOMAIN}/og/home.svg`,
          imageAlt: 'SarkarSaathi Editorial Handbooks',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/subsidies': {
        title: 'Government Subsidies, Grants & Financial Incentives Directory | SarkarSaathi',
        description: 'Search and discover central and state government subsidies for agriculture, MSMEs, solar rooftop energy, EV mobility, housing, and manufacturing in India.',
        keywords: 'government subsidies india, agriculture subsidy, msme subsidy, solar rooftop subsidy, pm surya ghar, pmegp capital subsidy, dbt schemes',
        openGraph: {
          title: 'Government Subsidies, Grants & Financial Incentives - SarkarSaathi',
          description: 'Discover verified central and state subsidies for farmers, MSMEs, solar rooftop energy, and business grants.',
          image: `${PRODUCTION_DOMAIN}/og/subsidies.svg`,
          imageAlt: 'Government Subsidies & Benefits Directory',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/investments': {
        title: 'Sovereign Investments, 54EC Capital Gain Bonds & SGB | SarkarSaathi',
        description: 'Browse secure government-backed savings instruments, 54EC capital gain tax exemption bonds, Sovereign Gold Bonds, and sovereign investment options across India.',
        keywords: 'sovereign investments, 54ec capital gain bonds, rec 54ec bonds, pfc bonds, sovereign gold bonds sgb, tax exemption property sale',
        openGraph: {
          title: 'Sovereign Investments & 54EC Capital Gain Bonds - SarkarSaathi',
          description: 'Save capital gains tax with 54EC bonds (REC/PFC/NHAI) and explore Sovereign Gold Bonds with RBI backing.',
          image: `${PRODUCTION_DOMAIN}/og/investments.svg`,
          imageAlt: 'Sovereign Investments & Bonds Directory',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/investment-schemes': {
        title: 'Government Investment Schemes, PPF & Small Savings Rates | SarkarSaathi',
        description: 'Comprehensive catalogue of central and state government investment schemes, PPF, Sukanya Samriddhi, Senior Citizen Savings Scheme, and small savings plans.',
        keywords: 'government investment schemes, public provident fund ppf, sukanya samriddhi yojana ssy, senior citizen savings scheme scss, post office schemes',
        openGraph: {
          title: 'Government Investment Schemes & Small Savings - SarkarSaathi',
          description: 'Compare interest rates, tax benefits under Section 80C, and tenure for PPF, SSY, SCSS, and government savings schemes.',
          image: `${PRODUCTION_DOMAIN}/og/schemes.svg`,
          imageAlt: 'Government Savings Schemes Catalogue',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/tenders': {
        title: 'Government Tenders, GeM Portal Notices & Public Procurement | SarkarSaathi',
        description: 'Track official central and state government tenders, contracts, RFPs, and public procurement notices across India with verified EMD and bid details.',
        keywords: 'government tenders india, gem portal tenders, cppp eprocurement, central public procurement, state tenders',
        openGraph: {
          title: 'Government Tenders & Public Procurements - SarkarSaathi',
          description: 'Track official tenders from central ministries, state departments, and PSUs with verified tender values and deadlines.',
          image: `${PRODUCTION_DOMAIN}/og/tenders.svg`,
          imageAlt: 'Government Tenders & Public Procurements',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/opportunities': {
        title: 'Government Opportunities, Innovation Grants & Fellowships | SarkarSaathi',
        description: 'Verified directory of government opportunities, startup innovation grants, research fellowships, and public tenders across 36 Indian states and UTs.',
        keywords: 'government opportunities, startup grants india, research fellowships, birac grants, anrf core grants, innovation funding',
        openGraph: {
          title: 'Government Opportunities, Grants & Fellowships - SarkarSaathi',
          description: 'Explore research fellowships, startup grants, and public opportunities from BIRAC, ANRF, ICMR, and state departments.',
          image: `${PRODUCTION_DOMAIN}/og/opportunities.svg`,
          imageAlt: 'Government Opportunities & Grants',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/questions': {
        title: 'Questions & Verified Answers on Government Schemes | SarkarSaathi',
        description: 'Browse verified, fact-checked answers to essential citizen questions across government investments, small savings schemes, subsidies, and official portals.',
        keywords: 'government schemes faq, sarkari yojana questions answers, pm kisan status kaise check kare, solar subsidy apply kaise kare, sarkarsaathi qa',
        openGraph: {
          title: 'Questions & Verified Answers - SarkarSaathi',
          description: 'Get verified, multi-language answers to common questions about eligibility, application processes, and benefits for government schemes.',
          image: `${PRODUCTION_DOMAIN}/og/questions.svg`,
          imageAlt: 'Government Scheme Q&A',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/news': {
        title: 'Official Policy News, Notifications & Gazette Releases | SarkarSaathi',
        description: 'Latest verified announcements, policy notifications, and government releases aggregated from official ministries and statutory authorities.',
        keywords: 'government policy news, ministry announcements, gazette notifications india, dbt updates, economic policy releases',
        openGraph: {
          title: 'Official Policy News & Releases - SarkarSaathi',
          description: 'Latest policy notifications, scheme amendments, and official releases from central and state ministries.',
          image: `${PRODUCTION_DOMAIN}/og/home.svg`,
          imageAlt: 'SarkarSaathi Policy News',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/comparisons': {
        title: 'Government Scheme Comparisons & Financial Analysis | SarkarSaathi',
        description: 'Compare sovereign investment schemes side-by-side: interest rates, lock-in periods, Section 80C / 54EC tax benefits, and risk ratings.',
        keywords: 'compare government schemes, ppf vs ssy, 54ec bonds comparison, tax saving investment compare',
        openGraph: {
          title: 'Scheme Comparisons & Financial Analysis - SarkarSaathi',
          description: 'Side-by-side comparison of interest rates, lock-in periods, and tax advantages of sovereign investment instruments.',
          image: `${PRODUCTION_DOMAIN}/og/investments.svg`,
          imageAlt: 'Government Scheme Comparisons',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/tools': {
        title: 'Government Scheme Calculators & Financial Tools | SarkarSaathi',
        description: 'Free financial calculators for PPF maturity, Sukanya Samriddhi returns, Senior Citizen Savings Scheme interest, NPS, and government bonds.',
        keywords: 'ppf calculator, sukanya samriddhi calculator, scss calculator, capital gain tax bond calculator, government returns calculator',
        openGraph: {
          title: 'Financial Tools & Scheme Calculators - SarkarSaathi',
          description: 'Calculate maturity values, interest payouts, and tax savings for PPF, SSY, SCSS, and 54EC bonds.',
          image: `${PRODUCTION_DOMAIN}/og/schemes.svg`,
          imageAlt: 'Financial Tools & Calculators',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/official-sources': {
        title: 'Official Government Sources & Portals Directory | SarkarSaathi',
        description: 'Verified directory of official central and state government portals, scheme registries, GeM, and citizen service digital endpoints.',
        keywords: 'official government portals india, myscheme portal, dbt bharat, gem portal, national scholarship portal, gov in directory',
        openGraph: {
          title: 'Official Government Sources & Portals - SarkarSaathi',
          description: 'Curated directory of authentic .gov.in portals, national scheme registries, and statutory government endpoints.',
          image: `${PRODUCTION_DOMAIN}/og/home.svg`,
          imageAlt: 'Official Government Sources Directory',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/about': {
        title: 'About SarkarSaathi - Independent Public Information Platform',
        description: 'Learn about SarkarSaathi mission, methodology, transparency commitment, and our verification process for government public data.',
        openGraph: {
          title: 'About SarkarSaathi - Independent Public Information Platform',
          description: 'Learn about our mission to make verified government schemes, subsidies, and tenders accessible to every Indian citizen.',
          image: `${PRODUCTION_DOMAIN}/og/home.svg`,
          imageAlt: 'About SarkarSaathi',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/contact': {
        title: 'Contact Us - SarkarSaathi Editorial & Verification Team',
        description: 'Get in touch with the SarkarSaathi editorial and verification team for inquiries, corrections, feedback, or official source suggestions.',
        openGraph: {
          title: 'Contact SarkarSaathi',
          description: 'Reach our editorial and verification team for inquiries, source suggestions, or data corrections.',
          image: `${PRODUCTION_DOMAIN}/og/home.svg`,
          imageAlt: 'Contact SarkarSaathi',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/privacy-policy': {
        title: 'Privacy Policy - SarkarSaathi.org',
        description: 'Privacy policy and data protection disclosures for visitors to SarkarSaathi.org. We respect user privacy with zero tracking.',
        openGraph: {
          title: 'Privacy Policy - SarkarSaathi',
          description: 'Privacy policy and data protection disclosures for visitors to SarkarSaathi.org.',
          image: `${PRODUCTION_DOMAIN}/og/home.svg`,
          imageAlt: 'Privacy Policy',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/disclaimer': {
        title: 'Disclaimer & Non-Affiliation - SarkarSaathi.org',
        description: 'Independent civic research publication disclaimer and non-affiliation notice regarding official government data and statutory portals.',
        openGraph: {
          title: 'Disclaimer & Non-Affiliation - SarkarSaathi',
          description: 'Independent civic research publication notice: SarkarSaathi.org is an independent public-interest portal not affiliated with any government body.',
          image: `${PRODUCTION_DOMAIN}/og/home.svg`,
          imageAlt: 'Disclaimer',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/terms': {
        title: 'Terms of Service & Usage - SarkarSaathi.org',
        description: 'Terms of service and usage guidelines for visitors and users of the SarkarSaathi public information platform.',
        openGraph: {
          title: 'Terms of Service - SarkarSaathi',
          description: 'Terms of service and usage guidelines for SarkarSaathi.org.',
          image: `${PRODUCTION_DOMAIN}/og/home.svg`,
          imageAlt: 'Terms of Service',
          imageWidth: '1200',
          imageHeight: '630',
          type: 'website',
        },
      },
      '/search': {
        title: 'Search Verified Government Schemes & Tenders | SarkarSaathi',
        description: 'Search through thousands of verified government schemes, subsidies, public tenders, and sovereign investment options across India.',
        noIndex: true,
      },
      '/saved': {
        title: 'Saved Items - SarkarSaathi',
        description: 'Your bookmarked government schemes, subsidies, and opportunities.',
        noIndex: true,
      },
      '/recently-viewed': {
        title: 'Recently Viewed - SarkarSaathi',
        description: 'Your recently viewed schemes and opportunities on SarkarSaathi.',
        noIndex: true,
      },
      '/admin/import': {
        title: 'Admin Data Ingestion - SarkarSaathi',
        description: 'Administrative data import tool for SarkarSaathi.',
        noIndex: true,
      },
    };

    const config = ROUTE_SEO[currentRoute] || {
      title: 'SarkarSaathi - Government Schemes, Opportunities & Public Services',
      description: 'Independent information platform for verified government schemes, startup grants, research fellowships, and public opportunities.',
      image: `${PRODUCTION_DOMAIN}/og/home.svg`,
    };

    updateSEO({
      title: config.title,
      description: config.description,
      canonicalPath: currentRoute,
      keywords: config.keywords,
      openGraph: config.openGraph,
      noIndex: config.noIndex,
    });

    if (currentRoute === '/tools') {
      injectStructuredData('tools-webapp-jsonld', {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'SarkarSaathi Government Scheme & Return Calculators',
        url: `${PRODUCTION_DOMAIN}/tools`,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        description: 'Free interactive calculators for PPF maturity, Sukanya Samriddhi Yojana (SSY), Senior Citizen Savings Scheme (SCSS), and Section 54EC capital gain tax bonds.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      });
    }
  }, [currentRoute, selectedSlug]);

  const navigate = (route: string, slug?: string) => {
    let baseRoute = route;
    let itemSlug = slug || null;

    if (!itemSlug && baseRoute.startsWith('/') && baseRoute !== '/') {
      const parts = baseRoute.split('/').filter(Boolean);
      if (parts.length >= 2) {
        const root = `/${parts[0]}`;
        if (VALID_HUBS.includes(root)) {
          baseRoute = root;
          itemSlug = parts.slice(1).join('/');
        }
      }
    }

    const fullPath = itemSlug ? `${baseRoute}/${itemSlug}` : baseRoute;
    window.history.pushState({}, '', fullPath);
    
    // re-validate via getInitialRouteState logic or direct assignment
    const parts = fullPath.split('/').filter(Boolean);
    if (parts.length === 0) {
      setCurrentRoute('/');
      setSelectedSlug(null);
    } else {
      const root = `/${parts[0]}`;
      if (parts.length === 1) {
        if (root === '/compare') {
          setCurrentRoute('/comparisons');
          setSelectedSlug(null);
        } else if (root === '/calculators') {
          setCurrentRoute('/tools');
          setSelectedSlug(null);
        } else if (root === '/complaints') {
          setCurrentRoute('/contact');
          setSelectedSlug(null);
        } else if (VALID_ROUTES.includes(root) || root === '/search') {
          setCurrentRoute(root);
          setSelectedSlug(null);
        } else {
          setCurrentRoute('/404');
          setSelectedSlug(null);
        }
      } else if (VALID_HUBS.includes(root)) {
        let exists = true;
        if (root === '/investments') exists = !!investmentRepository.getBySlug(itemSlug || '');
        else if (root === '/investment-schemes') exists = !!investmentSchemeRepository.getBySlug(itemSlug || '');
        else if (root === '/opportunities') {
          if (itemSlug?.startsWith('state/') || itemSlug?.startsWith('sector/')) exists = true;
          else exists = !!opportunityRepository.getBySlug(itemSlug || '');
        }
        else if (root === '/tenders') exists = !!tenderRepository.getBySlug(itemSlug || '');
        else if (root === '/news') exists = !!newsRepository.getBySlug(itemSlug || '');
        else if (root === '/subsidies') exists = !!subsidyRepository.getBySlug(itemSlug || '');
        else if (root === '/official-sources') exists = !!getOfficialSourceBySlug(itemSlug || '');
        else if (root === '/questions') exists = !!questionRepository.getBySlug(itemSlug || '');
        else if (root === '/guides') exists = !!getGuideBySlug(itemSlug || '');

        if (!exists) {
          setCurrentRoute('/404');
          setSelectedSlug(null);
        } else {
          setCurrentRoute(root);
          setSelectedSlug(itemSlug);
        }
      } else if (root === '/state' && itemSlug) {
        setCurrentRoute('/opportunities');
        setSelectedSlug(`state/${itemSlug}`);
      } else if (root === '/schemes' || root === '/scheme' || root === '/yojana') {
        let targetSlug = itemSlug || '';
        if (targetSlug === 'pm-kisan') {
          targetSlug = 'pm-kisan-samman-nidhi';
        }
        if (subsidyRepository.getBySlug(targetSlug)) {
          setCurrentRoute('/subsidies');
          setSelectedSlug(targetSlug);
        } else if (investmentSchemeRepository.getBySlug(targetSlug)) {
          setCurrentRoute('/investment-schemes');
          setSelectedSlug(targetSlug);
        } else {
          setCurrentRoute('/404');
          setSelectedSlug(null);
        }
      } else if (root === '/service' && itemSlug) {
        if (getOfficialSourceBySlug(itemSlug)) {
          setCurrentRoute('/official-sources');
          setSelectedSlug(itemSlug);
        } else if (subsidyRepository.getBySlug(itemSlug)) {
          setCurrentRoute('/subsidies');
          setSelectedSlug(itemSlug);
        } else if (opportunityRepository.getBySlug(itemSlug)) {
          setCurrentRoute('/opportunities');
          setSelectedSlug(itemSlug);
        } else {
          setCurrentRoute('/404');
          setSelectedSlug(null);
        }
      } else {
        setCurrentRoute('/404');
        setSelectedSlug(null);
      }
    }
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    const requestedPath =
      typeof window !== 'undefined'
        ? `${window.location.pathname}${window.location.search}${window.location.hash}`
        : undefined;

    const renderNotFound = (routeContext: string) => (
      <NotFoundView
        onNavigate={navigate}
        requestedPath={requestedPath}
        routeContext={routeContext}
      />
    );

    if (selectedSlug) {
      if (currentRoute === '/investments') {
        const item = investmentRepository.getBySlug(selectedSlug);
        if (!item) return renderNotFound('missing-investment-slug');
        injectStructuredData(
          'investment-breadcrumb-jsonld',
          getInvestmentBreadcrumbSchema('investments', item.title, selectedSlug)
        );
        return <DetailView item={item} type="Investments" onBack={() => navigate('/investments')} onNavigateComparison={(slug) => navigate('/investments', slug)} />;
      }
      if (currentRoute === '/investment-schemes') {
        const item = investmentSchemeRepository.getBySlug(selectedSlug);
        if (!item) return renderNotFound('missing-investment-scheme-slug');
        injectStructuredData(
          'investment-breadcrumb-jsonld',
          getInvestmentBreadcrumbSchema('investment-schemes', item.title, selectedSlug)
        );
        return <DetailView item={item} type="Investment Schemes" onBack={() => navigate('/investment-schemes')} />;
      }
      if (currentRoute === '/opportunities') {
        if (selectedSlug?.startsWith('state/')) {
          const state = selectedSlug.split('/')[1];
          return <StateLandingView state={state} onNavigate={navigate} />;
        }
        if (selectedSlug?.startsWith('sector/')) {
          const sector = selectedSlug.split('/')[1];
          return <SectorLandingView sector={sector} onNavigate={navigate} />;
        }
        const item = opportunityRepository.getBySlug(selectedSlug);
        if (!item) return renderNotFound('missing-opportunity-slug');
        return <DetailView item={item} type="Opportunities" onBack={() => navigate('/opportunities')} />;
      }
      if (currentRoute === '/tenders') {
        const item = tenderRepository.getBySlug(selectedSlug);
        if (!item) return renderNotFound('missing-tender-slug');
        return <DetailView item={item} type="Tenders" onBack={() => navigate('/tenders')} />;
      }
      if (currentRoute === '/news') {
        const item = newsRepository.getBySlug(selectedSlug);
        if (!item) return renderNotFound('missing-news-slug');
        return <DetailView item={item} type="News" onBack={() => navigate('/news')} />;
      }
      if (currentRoute === '/subsidies') {
        const item = subsidyRepository.getBySlug(selectedSlug);
        if (!item) return renderNotFound('missing-subsidy-slug');
        return <SubsidyDetailView item={item} onBack={() => navigate('/subsidies')} onNavigate={navigate} />;
      }
      if (currentRoute === '/official-sources') {
        const item = getOfficialSourceBySlug(selectedSlug);
        if (!item) return renderNotFound('missing-official-source-slug');
        return <OfficialSourceDetailView item={item} onNavigate={navigate} onBack={() => navigate('/official-sources')} />;
      }
      if (currentRoute === '/questions') {
        const item = questionRepository.getBySlug(selectedSlug);
        if (!item) return renderNotFound('missing-question-slug');
        return <QuestionDetailView question={item} onNavigate={navigate} onBack={() => navigate('/questions')} />;
      }
      if (currentRoute === '/guides') {
        const guide = getGuideBySlug(selectedSlug);
        if (!guide) return renderNotFound('missing-guide-slug');
        return <GuideDetailView guide={guide} onNavigate={navigate} />;
      }
    }

    switch (currentRoute) {
      case '/':
        return <HomeView onNavigate={navigate} />;
      case '/guides':
        return <GuidesHubView onNavigate={navigate} />;
      case '/investments':
        return <GenericHubView title="Sovereign & Government Investments" type="investments" items={investmentRepository.getAll()} repository={investmentRepository} onNavigate={navigate} />;
      case '/investment-schemes':
        return <GenericHubView title="Government Investment Schemes" type="investment-schemes" items={investmentSchemeRepository.getAll()} repository={investmentSchemeRepository} onNavigate={navigate} />;
      case '/subsidies':
        return <SubsidyHubView onNavigate={navigate} />;
      case '/opportunities':
        return <GenericHubView title="Verified National Grants, Innovation Calls & Fellowships" type="opportunities" items={opportunityRepository.getAll().filter(isIndexableOpportunity)} onNavigate={navigate} />;
      case '/tenders':
        return <GenericHubView title="Government Tenders & Procurements" type="tenders" items={tenderRepository.getAll()} repository={tenderRepository} onNavigate={navigate} />;
      case '/news':
        return <GenericHubView title="Official Policy News & Releases" type="news" items={newsRepository.getAll()} repository={newsRepository} onNavigate={navigate} />;
      case '/saved':
        return <SavedView onNavigate={navigate} />;
      case '/recently-viewed':
        return <RecentlyViewedView onNavigate={navigate} />;
      case '/comparisons':
        return <ComparisonsView onNavigate={navigate} />;
      case '/tools':
        return <ToolsView onNavigate={navigate} />;
      case '/questions':
        return <QuestionsHubView onNavigate={navigate} />;
      case '/official-sources':
        return <OfficialSourcesView onNavigate={navigate} />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
      case '/privacy-policy':
        return <PrivacyPolicyPage />;
      case '/disclaimer':
        return <DisclaimerPage />;
      case '/terms':
        return <TermsPage />;
      case '/admin/import':
        return <AdminImport />;
      case '/404':
        return renderNotFound('unmatched-route');
      default:
        if (currentRoute.startsWith('/search')) {
            const query = new URLSearchParams(window.location.search).get('q') || '';
            return <SearchView query={query} onNavigate={navigate} />;
        }
        return renderNotFound('fallback-route');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main className="flex-grow">
        <Suspense
          fallback={
            <div className="max-w-5xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
              Loading verified government data...
            </div>
          }
        >
          {renderContent()}
        </Suspense>
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
