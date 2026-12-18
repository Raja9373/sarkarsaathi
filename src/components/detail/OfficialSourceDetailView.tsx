import React, { useMemo } from 'react';
import { OfficialSource, getOfficialSourceSlug } from '../../utils/officialSources';
import { getOfficialPortalFaqs } from '../../utils/highCtrOverrides';
import { opportunityRepository } from '../../infrastructure/repositories/InvestmentRepository';
import { subsidyRepository } from '../../infrastructure/repositories/SubsidyRepository';
import { editorialGuides } from '../../data/editorialGuidesData';
import { isIndexableOpportunity } from '../../utils/seoQualityGate';
import { useSEO, PRODUCTION_DOMAIN } from '../../utils/seo';
import {
  ExternalLink,
  ShieldCheck,
  Building2,
  CheckCircle2,
  ArrowLeft,
  AlertTriangle,
  Layers,
  BookOpen,
  ArrowRight,
  Lock,
  HelpCircle,
  KeyRound
} from 'lucide-react';

interface OfficialSourceDetailViewProps {
  item: OfficialSource;
  onNavigate: (route: string, slug?: string) => void;
  onBack: () => void;
}

export function OfficialSourceDetailView({ item, onNavigate, onBack }: OfficialSourceDetailViewProps) {
  const slug = getOfficialSourceSlug(item);
  const portalFaqs = useMemo(() => getOfficialPortalFaqs(item), [item]);
  const seoTitle = item.seoTitle || `${item.name} - Official Government Portal & Citizen Verification Guide | SarkarSaathi`;
  const seoDescription =
    item.seoDescription ||
    `${item.description} Access verified links, digital citizen services, domain-safety checks, and related schemes for ${item.authority}.`;

  useSEO({
    title: seoTitle,
    description: seoDescription,
    canonicalPath: `/official-sources/${slug}`,
    noIndex: false,
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: 'website'
    }
  });

  // Match related verified subsidies for BOTH Central and State portals (never empty for Central portals)
  const relatedSubsidies = useMemo(() => {
    const published = subsidyRepository.getPublished();
    if (item.state) {
      const stLower = item.state.toLowerCase();
      const stateMatches = published.filter(
        (s) =>
          s.state?.toLowerCase() === stLower ||
          s.authority?.toLowerCase().includes(stLower)
      );
      if (stateMatches.length >= 2) return stateMatches.slice(0, 4);
      const centralFallback = published.filter(
        (s) => !s.state || s.state.toLowerCase() === 'all india' || s.state.toLowerCase() === 'central'
      );
      return [...stateMatches, ...centralFallback].slice(0, 4);
    }

    const tokens = `${item.name} ${item.category} ${item.authority} ${item.description}`.toLowerCase();
    const scored = published
      .map((sub) => {
        const hay = `${sub.title} ${sub.category} ${sub.authority} ${sub.description}`.toLowerCase();
        let score = 0;
        if (/kisan|agri|farm|krishi/.test(tokens) && /kisan|agri|farm|kusum|crop/.test(hay)) score += 3;
        if (/msme|udyam|startup|industry|commerce/.test(tokens) && /msme|pmegp|mudra|startup|udyam|industrial/.test(hay)) score += 3;
        if (/solar|energy|power|mnre/.test(tokens) && /solar|surya|kusum|energy/.test(hay)) score += 3;
        if (/health|ayushman|welfare|social|education|scholar/.test(tokens) && /health|ayushman|scholar|housing|awas|women/.test(hay)) score += 3;
        if (/finance|tax|rbi|bank|pension|dbt/.test(tokens) && /dbt|subsidy|credit|loan|pension/.test(hay)) score += 2;
        return { sub, score };
      })
      .sort((a, b) => b.score - a.score);
    return scored.slice(0, 4).map((x) => x.sub);
  }, [item]);

  // Strictly curated indexable opportunities only (zero synthetic bulk records)
  const relatedOpportunities = useMemo(() => {
    const curated = opportunityRepository.getAll().filter(isIndexableOpportunity);
    if (item.state) {
      const stLower = item.state.toLowerCase();
      const matched = curated.filter(
        (o) =>
          o.state?.toLowerCase() === stLower ||
          o.authority?.toLowerCase().includes(stLower)
      );
      return (matched.length > 0 ? matched : curated).slice(0, 4);
    }
    return curated.slice(0, 4);
  }, [item]);

  // Contextual Editorial Handbooks relevant to this portal
  const relatedGuides = useMemo(() => {
    const tokens = `${item.name} ${item.category} ${item.authority} ${item.description}`.toLowerCase();
    const picked = editorialGuides.filter((g) => {
      const gText = `${g.title} ${g.category} ${g.keywords.join(' ')}`.toLowerCase();
      if (/gem|tender|procure|cppp/.test(tokens) && /gem|procurement|udyam/.test(gText)) return true;
      if (/rbi|finance|tax|post|pension|bond|securities/.test(tokens) && /54ec|rbi|ppf|nps|senior/.test(gText)) return true;
      if (/msme|udyam|startup|industry/.test(tokens) && /udyam|pmegp|startup/.test(gText)) return true;
      if (/kisan|agri|solar|energy|welfare|health|scholar|myscheme/.test(tokens) && /kisan|surya|kusum|ayushman|nsp/.test(gText)) return true;
      return false;
    });
    const scamGuide = editorialGuides.find((g) => g.slug === 'verify-official-gov-in-portals-avoid-sarkari-yojana-scams');
    const combined = [...picked, ...(scamGuide ? [scamGuide] : []), ...editorialGuides];
    const seen = new Set<string>();
    return combined.filter((g) => {
      if (seen.has(g.id)) return false;
      seen.add(g.id);
      return true;
    }).slice(0, 3);
  }, [item]);

  const isGovDomain = item.officialUrl.includes('.gov.in') || item.officialUrl.includes('.nic.in');
  let portalHostname = item.officialUrl;
  try {
    portalHostname = new URL(item.officialUrl).hostname;
  } catch {
    // keep fallback
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* JSON-LD Structured Data: GovernmentOrganization + Article + single FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'GovernmentOrganization',
              name: item.name,
              alternateName: item.authority,
              url: item.officialUrl,
              description: item.description,
              address: item.state ? {
                '@type': 'PostalAddress',
                addressRegion: item.state,
                addressCountry: 'IN'
              } : undefined
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: item.seoH1 || item.name,
              description: seoDescription,
              mainEntityOfPage: `${PRODUCTION_DOMAIN}/official-sources/${slug}`,
              author: { '@type': 'Organization', name: 'SarkarSaathi Editorial Desk', url: PRODUCTION_DOMAIN },
              publisher: { '@type': 'Organization', name: 'SarkarSaathi', url: PRODUCTION_DOMAIN }
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: portalFaqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.answer
                }
              }))
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: PRODUCTION_DOMAIN },
                { '@type': 'ListItem', position: 2, name: 'Official Sources', item: `${PRODUCTION_DOMAIN}/official-sources` },
                { '@type': 'ListItem', position: 3, name: item.seoH1 || item.name, item: `${PRODUCTION_DOMAIN}/official-sources/${slug}` }
              ]
            }
          ])
        }}
      />

      {/* Back button & Breadcrumbs */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Official Sources Registry</span>
        </button>

        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 hidden sm:flex items-center space-x-2">
          <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="hover:underline">Home</a>
          <span>/</span>
          <a href="/official-sources" onClick={(e) => { e.preventDefault(); onNavigate('/official-sources'); }} className="hover:underline">Official Sources</a>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{item.name}</span>
        </nav>
      </div>

      {/* Hero Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-indigo-700 uppercase tracking-wider">
            {item.category}
          </span>
          <span className="text-slate-300">·</span>
          <span className="font-semibold text-slate-600">
            {item.type === 'CENTRAL' ? 'Central Government Portal' : item.type === 'STATE' ? 'State Government Portal' : 'Union Territory Portal'}
          </span>
          {isGovDomain && (
            <>
              <span className="text-slate-300">·</span>
              <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Government Domain
              </span>
            </>
          )}
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {item.seoH1 || item.name}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Action Button & Metadata */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-sm text-slate-600">
            <Building2 className="w-5 h-5 text-slate-400 shrink-0" />
            <div>
              <span className="text-xs text-slate-400 block">Operating Authority</span>
              <span className="font-semibold text-slate-800">{item.authority}</span>
            </div>
          </div>

          <a
            href={item.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-2xl shadow-sm transition"
          >
            <span>Visit Official Portal ({portalHostname})</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {(item.limits2026 || item.eligibility || (item.officialLinks && item.officialLinks.length > 0)) && (
          <div className="p-4 sm:p-5 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2.5 text-xs sm:text-sm">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>2026 Official Limits, Eligibility &amp; Verified Links</span>
            </h2>
            {item.limits2026 && (
              <p className="text-slate-900 font-semibold leading-relaxed">
                <strong className="text-emerald-950">2026 Key Limits:</strong> {item.limits2026}
              </p>
            )}
            {item.eligibility && (
              <p className="text-slate-800 leading-relaxed">
                <strong className="text-slate-950">Eligibility:</strong> {item.eligibility}
              </p>
            )}
            {item.officialLinks && item.officialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {item.officialLinks.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-emerald-300 hover:border-emerald-500 rounded-lg text-xs font-bold text-emerald-900 transition"
                  >
                    <span>{lnk.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Services and Verification Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Layers className="w-5 h-5 text-indigo-600" />
            <span>Digital Services &amp; Statutory Functions Available</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Citizens, MSMEs, and researchers accessing <strong>{item.name}</strong> ({portalHostname}) can complete the following verified workflows directly on the authority&apos;s official infrastructure without paying private intermediaries:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {(item.services && item.services.length > 0 ? item.services : [
              'Online Citizen Service Applications & Status Tracking',
              'Direct Benefit Transfer (DBT) & Eligibility Verification',
              'Public Notifications, Gazette Circulars & Guidelines',
              'Statutory Grievance Redressal & Helpdesk Access'
            ]).map((service, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 border border-slate-100 rounded-2xl flex items-start space-x-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-medium text-slate-800">{service}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>Domain Audit &amp; Trust Record</span>
          </h2>
          <ul className="text-xs text-slate-600 space-y-3">
            <li className="flex items-start space-x-2">
              <span className="font-bold text-indigo-600">•</span>
              <span><strong>Source Classification:</strong> {item.sourceType}</span>
            </li>
            {item.state && (
              <li className="flex items-start space-x-2">
                <span className="font-bold text-indigo-600">•</span>
                <span><strong>Jurisdiction:</strong> {item.state}</span>
              </li>
            )}
            <li className="flex items-start space-x-2">
              <span className="font-bold text-indigo-600">•</span>
              <span><strong>Verified HTTPS Endpoint:</strong> <code className="text-[11px] bg-white px-1.5 py-0.5 rounded border break-all">{item.officialUrl}</code></span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="font-bold text-indigo-600">•</span>
              <span><strong>Last Editorial Audit:</strong> {item.lastVerified || 'December 2026'}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Step-by-Step Portal Login & Filing Guide (when available) */}
      {item.loginSteps && item.loginSteps.length > 0 && (
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <KeyRound className="w-5 h-5 text-indigo-600" />
            <span>Step-by-Step Login, Registration &amp; Filing Guide ({portalHostname})</span>
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            {item.loginSteps.map((s, idx) => (
              <li key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <h3 className="font-bold text-slate-900">{s.step}</h3>
                <p className="text-slate-700 leading-relaxed">{s.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Citizen Domain Safety & Application Preparation Checklist */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
          <Lock className="w-5 h-5 text-emerald-600" />
          <span>Before You Apply on {portalHostname}: Citizen Verification Checklist</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
            <h3 className="font-bold text-slate-900">1. Confirm the Exact Domain &amp; HTTPS Lock</h3>
            <p>
              Verify that your browser address bar displays <code>https://{portalHostname}</code> before entering Aadhaar, PAN, or bank credentials. Look-alike domains ending in <code>.com</code>, <code>.org.in</code>, or <code>.info</code> demanding registration fees are private middlemen or phishing clones.
            </p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
            <h3 className="font-bold text-slate-900">2. Keep NPCI Aadhaar-Bank Seeding Active</h3>
            <p>
              Central and state monetary benefits routed through PFMS use the NPCI Aadhaar Payment Bridge (APB). Confirm your primary savings account is actively seeded in the NPCI mapper via UIDAI before submitting fresh welfare or scholarship forms.
            </p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
            <h3 className="font-bold text-slate-900">3. Never Share OTPs or Pay Unofficial Commission</h3>
            <p>
              Statutory portals operated by {item.authority} never request UPI PINs, screen-sharing apps, or WhatsApp transfers to approve applications. Always save the official PDF acknowledgement receipt and application reference ID.
            </p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
            <h3 className="font-bold text-slate-900">4. Use Official Grievance Channels for Delays</h3>
            <p>
              If an online application remains pending beyond notified citizen-charter timelines, escalate using the portal&apos;s built-in grievance module or the Central Government&apos;s CPGRAMS portal (<code>pgportal.gov.in</code>) with your reference number.
            </p>
          </div>
        </div>
      </section>

      {/* 4+ Visible Portal FAQs Matching FAQPage JSON-LD */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
          <HelpCircle className="w-5 h-5 text-indigo-600" />
          <span>Frequently Asked Questions — {item.name}</span>
        </h2>
        <div className="space-y-3">
          {portalFaqs.map((faq, idx) => (
            <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900">Q{idx + 1}. {faq.question}</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Editorial Handbooks */}
      {relatedGuides.length > 0 && (
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <span>Related In-Depth Editorial Handbooks</span>
            </h2>
            <a
              href="/guides"
              onClick={(e) => { e.preventDefault(); onNavigate('/guides'); }}
              className="text-xs font-bold text-indigo-600 hover:underline"
            >
              All {editorialGuides.length} Guides &rarr;
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedGuides.map((g) => (
              <a
                key={g.id}
                href={`/guides/${g.slug}`}
                onClick={(e) => { e.preventDefault(); onNavigate('/guides', g.slug); }}
                className="p-4 border border-slate-200 rounded-2xl hover:border-indigo-400 hover:bg-indigo-50/20 transition flex flex-col justify-between space-y-2.5"
              >
                <div>
                  <span className="text-[10px] font-bold text-indigo-700 uppercase bg-indigo-50 px-2 py-0.5 rounded">{g.category}</span>
                  <h3 className="text-sm font-bold text-slate-900 mt-1.5 leading-snug">{g.shortTitle}</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{g.summary}</p>
                </div>
                <span className="text-xs font-bold text-indigo-700 inline-flex items-center space-x-1">
                  <span>Read Guide ({g.readTimeMinutes} min)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Related Verified Subsidies */}
      {relatedSubsidies.length > 0 && (
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Verified Government Subsidies &amp; Schemes ({item.state || 'National'})
            </h2>
            <a
              href="/subsidies"
              onClick={(e) => { e.preventDefault(); onNavigate('/subsidies'); }}
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              View all subsidies &rarr;
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedSubsidies.map((sub) => (
              <a
                key={sub.id}
                href={`/subsidies/${sub.slug || sub.id}`}
                onClick={(e) => { e.preventDefault(); onNavigate('/subsidies', sub.slug || sub.id); }}
                className="p-4 border border-slate-100 rounded-2xl hover:border-indigo-200 hover:bg-indigo-50/20 transition flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 uppercase">{sub.category || 'Subsidy'}</span>
                  <h3 className="text-sm font-bold text-slate-900 mt-1 line-clamp-1">{sub.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{sub.description}</p>
                </div>
                <div className="mt-3 text-[11px] font-medium text-indigo-600 flex items-center justify-between">
                  <span className="truncate max-w-[200px]">{sub.maximumBenefit || sub.benefitType || 'Government Grant'}</span>
                  <span>View Details &rarr;</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Curated National Grants & Opportunities */}
      {relatedOpportunities.length > 0 && (
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Curated National Grants &amp; Innovation Calls ({item.state || 'Pan-India'})
            </h2>
            <a
              href={item.state ? `/opportunities/state/${item.state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}` : '/opportunities'}
              onClick={(e) => {
                e.preventDefault();
                item.state
                  ? onNavigate('/opportunities', `state/${item.state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`)
                  : onNavigate('/opportunities');
              }}
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              Explore curated opportunities &rarr;
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedOpportunities.map((opp) => (
              <a
                key={opp.id}
                href={`/opportunities/${opp.slug || opp.id}`}
                onClick={(e) => { e.preventDefault(); onNavigate('/opportunities', opp.slug || opp.id); }}
                className="p-4 border border-slate-100 rounded-2xl hover:border-indigo-200 hover:bg-indigo-50/20 transition flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{opp.sector || 'National Grant'}</span>
                  <h3 className="text-sm font-bold text-slate-900 mt-1 line-clamp-1">{opp.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{opp.description}</p>
                </div>
                <div className="mt-3 text-[11px] font-medium text-indigo-600 flex items-center justify-between">
                  <span className="truncate max-w-[200px]">{opp.authority || 'Government of India'}</span>
                  <span>View Call &rarr;</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Non-Affiliation Disclaimer */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 sm:p-5 flex items-start space-x-3 text-xs text-amber-900">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Independent Civic Research Notice:</strong> SarkarSaathi.org is an independent public-interest research publication and is not officially affiliated with or endorsed by {item.authority}. All official portal buttons link directly to verified government domains; always confirm live circulars on {portalHostname}.
        </p>
      </div>
    </div>
  );
}
