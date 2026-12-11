import React, { useEffect, useMemo } from 'react';
import { Opportunity } from '../../types';
import { SourceTransparencyCard } from './SourceTransparencyCard';
import { opportunityRepository } from '../../infrastructure/repositories/InvestmentRepository';
import { isIndexableOpportunity } from '../../utils/seoQualityGate';
import { getOpportunityEnrichment } from '../../utils/detailEnrichment';
import { PRODUCTION_DOMAIN } from '../../utils/seo';
import {
  MapPin,
  Briefcase,
  Calendar,
  ShieldCheck,
  AlertCircle,
  Landmark,
  FileCheck2,
  Compass,
  Clock,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  ArrowRight,
  Building2,
  ClipboardList,
  Table2
} from 'lucide-react';

interface OpportunityDetailViewProps {
  item: Opportunity;
}

const isValidField = (val?: string): boolean => {
  if (!val) return false;
  const trimmed = val.trim();
  if (trimmed === '' || trimmed.toLowerCase().includes('not specified in the verified source')) {
    return false;
  }
  return true;
};

const PaimanaBanner: React.FC = () => {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-amber-900 space-y-2">
      <div className="flex items-center gap-2 font-bold text-sm">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
        <span>Government Infrastructure Monitoring Record — Not an Open Application</span>
      </div>
      <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
        This record describes a government-monitored infrastructure project. It does not, by itself, establish that applications, tenders, investment participation, or funding are currently open. Consult the linked official source for the applicable status.
      </p>
    </div>
  );
};

const Disclaimer: React.FC<{ item: Opportunity }> = ({ item }) => {
  const isPaimana =
    item.implementingAgency?.includes('PAIMANA') ||
    item.authority?.includes('PAIMANA') ||
    item.sourceAuthority?.includes('PAIMANA') ||
    item.id?.startsWith('paimana-');
  const text = isPaimana
    ? 'This is a government-monitored infrastructure project tracked via official ministry flash reports.'
    : 'This is an informational listing based on the cited official source. Users should verify the latest project status, eligibility, requirements and participation process with the responsible authority before taking any action.';

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-600 flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
      <p>{text}</p>
    </div>
  );
};

const RelatedOpportunities: React.FC<{ item: Opportunity }> = ({ item }) => {
  const allOpportunities = useMemo(() => opportunityRepository.getAll(), []);
  const related = useMemo(() => {
    const itemState = (item.state || '').toLowerCase().trim();
    const itemSector = (item.sector || item.category || '').toLowerCase().trim();
    const candidates = allOpportunities.filter((o) => o.id !== item.id && o.slug !== item.slug);

    const sameStateAndSector: Opportunity[] = [];
    const sameStateOnly: Opportunity[] = [];
    const sameSectorOnly: Opportunity[] = [];
    const curatedFallback: Opportunity[] = [];

    for (const o of candidates) {
      const oState = (o.state || '').toLowerCase().trim();
      const oSector = (o.sector || o.category || '').toLowerCase().trim();
      const stateMatch = Boolean(itemState && !/multiple|all india|pan-india/i.test(itemState) && oState === itemState);
      const sectorMatch = Boolean(itemSector && oSector && (oSector === itemSector || oSector.includes(itemSector) || itemSector.includes(oSector)));

      if (stateMatch && sectorMatch && sameStateAndSector.length < 6) {
        sameStateAndSector.push(o);
      } else if (stateMatch && sameStateOnly.length < 6) {
        sameStateOnly.push(o);
      } else if (sectorMatch && sameSectorOnly.length < 6) {
        sameSectorOnly.push(o);
      } else if (isIndexableOpportunity(o) && curatedFallback.length < 6) {
        curatedFallback.push(o);
      }
    }

    const picked: Opportunity[] = [];
    const seen = new Set<string>();
    const addPool = (pool: Opportunity[]) => {
      // Prioritize curated indexable entries within each pool first
      const sorted = [...pool].sort((a, b) => Number(isIndexableOpportunity(b)) - Number(isIndexableOpportunity(a)));
      for (const entry of sorted) {
        if (picked.length >= 6) break;
        const key = entry.slug || entry.id;
        if (!seen.has(key)) {
          seen.add(key);
          picked.push(entry);
        }
      }
    };

    addPool(sameStateAndSector);
    addPool(sameStateOnly);
    addPool(sameSectorOnly);
    addPool(curatedFallback);
    return picked.slice(0, 6);
  }, [allOpportunities, item]);

  if (related.length === 0) return null;

  const stateSlug =
    item.state && !/multiple|all india|pan-india/i.test(item.state)
      ? item.state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
      : null;
  const sectorSlug = item.sector
    ? item.sector.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    : null;

  return (
    <section className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-slate-900">
          Related Government Opportunities ({related.length} in Same State &amp; Sector)
        </h2>
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          {stateSlug && (
            <a
              href={`/opportunities/state/${stateSlug}`}
              className="text-indigo-600 hover:text-indigo-800 transition inline-flex items-center gap-1"
            >
              <span>All {item.state} Opportunities</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          )}
          {sectorSlug && (
            <a
              href={`/opportunities/sector/${sectorSlug}`}
              className="text-blue-700 hover:text-blue-900 transition inline-flex items-center gap-1"
            >
              <span>{item.sector} Hub</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {related.map((rel) => (
          <a
            key={rel.id}
            href={`/opportunities/${rel.slug || rel.id}`}
            className="p-4 border border-slate-200/80 rounded-xl hover:bg-slate-50 hover:border-indigo-300 transition group flex flex-col justify-between space-y-2"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1 gap-1.5">
                <span className="font-semibold text-indigo-700 truncate">{rel.sector || rel.category || 'Public Project'}</span>
                {rel.state && (
                  <span className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 shrink-0">{rel.state}</span>
                )}
              </div>
              <h3 className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition mb-1 line-clamp-2">
                {rel.title}
              </h3>
            </div>
            <p className="text-xs text-slate-500 line-clamp-1 pt-2 border-t border-slate-100">
              {rel.authority || rel.sourceAuthority || 'Government of India'}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
};

export const OpportunityDetailView: React.FC<OpportunityDetailViewProps> = ({ item }) => {
  const anyItem = item as any;
  const enrichment = useMemo(() => getOpportunityEnrichment(item), [item]);

  const stateSlug =
    item.state && !/multiple|all india|pan-india/i.test(item.state)
      ? item.state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
      : null;
  const sectorSlug = item.sector
    ? item.sector.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    : null;

  useEffect(() => {
    if (!item) return;

    const canonicalUrl = `${PRODUCTION_DOMAIN}/opportunities/${item.slug || item.id}`;

    const govServiceLd = {
      '@context': 'https://schema.org',
      '@type': 'GovernmentService',
      name: item.title,
      description: item.description || `Official government opportunity: ${item.title}`,
      serviceType: item.opportunityType || item.category || 'Government Opportunity',
      provider: {
        '@type': 'GovernmentOrganization',
        name: enrichment.nodalAgency.agencyName,
        url: enrichment.nodalAgency.officialPortalUrl,
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: enrichment.displayState,
      },
      url: canonicalUrl,
    };

    const articleLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${item.title} — Nodal Agency, Incentives & DPR Submission Guide`,
      description: item.description || `${item.title} administered via ${enrichment.nodalAgency.agencyName}.`,
      author: {
        '@type': 'Organization',
        name: 'SarkarSaathi Policy & Infrastructure Research Desk',
        url: PRODUCTION_DOMAIN,
      },
      publisher: {
        '@type': 'Organization',
        name: 'SarkarSaathi',
        url: PRODUCTION_DOMAIN,
      },
      datePublished: item.lastVerifiedDate || anyItem.lastVerified || '2026-09-18',
      dateModified: '2026-12-10',
      mainEntityOfPage: canonicalUrl,
    };

    const breadcrumbLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${PRODUCTION_DOMAIN}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Opportunities',
          item: `${PRODUCTION_DOMAIN}/opportunities`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: item.title,
          item: canonicalUrl,
        },
      ],
    };

    const faqLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: enrichment.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    };

    const scriptId = 'opportunity-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify([govServiceLd, articleLd, breadcrumbLd, faqLd]);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [item, anyItem, enrichment]);

  const isPaimana =
    item.implementingAgency?.includes('PAIMANA') ||
    item.authority?.includes('PAIMANA') ||
    item.sourceAuthority?.includes('PAIMANA') ||
    item.id?.startsWith('paimana-');

  const unverifiedDeadlineRecords = ['opp-birac-big-29', 'opp-meity-tide-2-0', 'opp-dst-nidhi-prayas', 'opp-aim-atal-new-india'];
  const isUnverifiedDeadline = unverifiedDeadlineRecords.includes(item.id);

  const hasFinancials =
    isValidField(item.totalProjectCost) ||
    isValidField(anyItem.investmentRequired) ||
    isValidField(anyItem.fundingRequirement) ||
    isValidField(anyItem.fundingAmount);
  const hasTimeline = isValidField(item.deadline) || isValidField(item.timeline);
  const hasLocation = isValidField(item.state) || isValidField(item.district) || isValidField(anyItem.city) || isValidField(item.sector);
  const hasEligibility = isValidField(item.eligibility);
  const hasApplicationProcess = isValidField(item.applicationProcess);
  const hasRequiredDocs = item.requiredDocuments && item.requiredDocuments.length > 0;

  return (
    <div className="space-y-6">
      {/* 1. Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 lg:p-8 shadow-xs space-y-4 sm:space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          {item.opportunityType && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
              {item.opportunityType}
            </span>
          )}
          {item.state && stateSlug && (
            <a
              href={`/opportunities/state/${stateSlug}`}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1 transition"
              title={`Browse all opportunities in ${item.state}`}
            >
              <MapPin className="w-3 h-3 text-slate-500" />
              <span>{item.state}</span>
              {isValidField(anyItem.district) && <span className="text-slate-500 font-normal">({anyItem.district})</span>}
            </a>
          )}
          {item.sector && sectorSlug && (
            <a
              href={`/opportunities/sector/${sectorSlug}`}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 flex items-center gap-1 transition"
              title={`Browse all ${item.sector} sector opportunities`}
            >
              <Briefcase className="w-3 h-3 text-blue-500" />
              <span>{item.sector}</span>
            </a>
          )}
          {anyItem.projectId && (
            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 text-slate-600">
              ID: {anyItem.projectId}
            </span>
          )}
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
            {item.status || 'VERIFIED'}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">{item.title}</h1>

        {isPaimana && <PaimanaBanner />}

        <Disclaimer item={item} />

        {/* Full Strategic Scope / Opportunity Description */}
        <div className="space-y-3 pt-2">
          {item.description && (
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              {item.description}
            </p>
          )}
          {isValidField(anyItem.opportunityDescription) && anyItem.opportunityDescription !== item.description && (
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <span className="font-bold text-slate-900 block mb-1">Strategic Scope &amp; Project Overview:</span>
              {anyItem.opportunityDescription}
            </div>
          )}
        </div>
      </div>

      {/* 2. Official Nodal Agency & Single-Window Portal Box */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0d2244] to-[#113262] text-white rounded-2xl p-5 sm:p-7 shadow-sm border border-blue-900/60 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 bg-blue-800/60 border border-blue-400/30 px-3 py-1 rounded-full text-xs font-bold text-blue-100">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Official Nodal Agency &amp; Single-Window Portal ({enrichment.nodalAgency.shortCode})</span>
          </div>
          <span className="text-xs font-mono text-blue-200/90">
            Jurisdiction: {enrichment.displayState}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 block">
              Designated State / Central Nodal Agency
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
              {enrichment.nodalAgency.agencyName}
            </h2>
            <p className="text-xs text-blue-100/90">{enrichment.nodalAgency.ministryOrDept}</p>
            <div className="pt-2">
              <a
                href={enrichment.nodalAgency.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-emerald-200 underline break-all"
              >
                <span>{enrichment.nodalAgency.officialPortalUrl}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 block">
              Single-Window Clearance Mechanism
            </span>
            <div className="text-sm sm:text-base font-bold text-white">
              {enrichment.nodalAgency.singleWindowName}
            </div>
            <p className="text-xs text-blue-100/90 leading-relaxed">
              {enrichment.nodalAgency.clearanceMechanism}
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={enrichment.nodalAgency.singleWindowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Open Single-Window Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <p className="text-[11px] sm:text-xs text-blue-100/85 bg-blue-950/60 border border-blue-800/60 rounded-xl p-3 leading-relaxed">
          <strong className="text-white">Verification Advisory:</strong> {enrichment.nodalAgency.verificationNote}
        </p>
      </section>

      {/* 3. Project & Sector Specification Table */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Table2 className="w-5 h-5 text-indigo-600" />
            <span>Project &amp; Sector Specification Table ({enrichment.displaySector})</span>
          </h2>
          <span className="text-xs font-semibold text-slate-500">Central + State Industrial Incentives</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-3 px-4 font-bold w-1/4">Specification Parameter</th>
                <th className="py-3 px-4 font-bold w-2/5">Applicable Benchmark / Policy Tier</th>
                <th className="py-3 px-4 font-bold">Regulatory &amp; Implementation Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {enrichment.specTable.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60 align-top">
                  <td className="py-3 px-4 font-bold text-slate-900">{row.parameter}</td>
                  <td className="py-3 px-4 font-semibold text-indigo-950 leading-relaxed">{row.value}</td>
                  <td className="py-3 px-4 text-slate-600 leading-relaxed">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Key Project Parameters Grid (when record-specific structured metrics exist) */}
      {(hasFinancials || hasTimeline || hasLocation) && (
        <section className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <Compass className="w-4 h-4 text-indigo-600" />
            <span>Verified Record Parameters</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            {isValidField(anyItem.fundingAmount) && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Grant / Funding Ceiling</span>
                <span className="font-bold text-emerald-700">{anyItem.fundingAmount}</span>
              </div>
            )}
            {isValidField(item.totalProjectCost) && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Total Project Cost</span>
                <span className="font-bold text-slate-800">{item.totalProjectCost}</span>
              </div>
            )}
            {isValidField(anyItem.investmentRequired) && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Investment Required</span>
                <span className="font-bold text-slate-800">{anyItem.investmentRequired}</span>
              </div>
            )}
            {isValidField(anyItem.fundingRequirement) && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Funding Requirement</span>
                <span className="font-semibold text-slate-800">{anyItem.fundingRequirement}</span>
              </div>
            )}
            {isValidField(item.deadline) && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Target Deadline</span>
                <span className="font-semibold text-slate-800 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  {item.deadline}
                </span>
                {isUnverifiedDeadline && (
                  <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 p-2 rounded-lg leading-snug">
                    Deadline not independently verified. Please confirm the current application window on the official organizer’s website.
                  </p>
                )}
              </div>
            )}
            {isValidField(item.timeline) && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Implementation Timeline</span>
                <span className="font-semibold text-slate-800 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-indigo-600" />
                  {item.timeline}
                </span>
              </div>
            )}
            {isValidField(item.sector) && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Sector &amp; Domain</span>
                <span className="font-semibold text-slate-800">
                  {item.sector} {item.subSector ? `(${item.subSector})` : ''}
                </span>
              </div>
            )}
            {(isValidField(anyItem.district) || isValidField(anyItem.city) || isValidField(item.state)) && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Location Details</span>
                <span className="font-semibold text-slate-800">
                  {[anyItem.city, anyItem.district, item.state].filter(isValidField).join(', ')}
                </span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. Step-by-Step Application & DPR Submission Guide */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
            <ClipboardList className="w-5 h-5 text-indigo-600 shrink-0" />
            <span>{enrichment.dprGuideTitle}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{enrichment.dprIntro}</p>
        </div>

        <ol className="space-y-3">
          {enrichment.dprSteps.map((step) => (
            <li
              key={step.stepNumber}
              className="flex items-start gap-3.5 p-4 bg-slate-50 rounded-xl border border-slate-100"
            >
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {step.stepNumber}
              </span>
              <div className="space-y-1">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="pt-3 border-t border-slate-100 space-y-3">
          <h3 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
            Mandatory DPR &amp; Regulatory Enclosure Checklist
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {enrichment.dprChecklist.map((doc, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-3 bg-emerald-50/40 border border-emerald-100 rounded-xl text-xs text-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-snug">{doc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Project Governance & Eligibility Guidelines (Record-Specific Additions) */}
      {(item.authority || anyItem.implementingAgency || hasEligibility || hasApplicationProcess || hasRequiredDocs) && (
        <section className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <Landmark className="w-4 h-4 text-indigo-600" />
            <span>Project Governance, Eligibility &amp; Record Citations</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            {item.authority && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Promoting Authority</span>
                <span className="font-semibold text-slate-800">{item.authority}</span>
              </div>
            )}
            {anyItem.implementingAgency && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Implementing Agency</span>
                <span className="font-semibold text-slate-800">{anyItem.implementingAgency}</span>
              </div>
            )}
            {anyItem.projectStage && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Project Status / Stage</span>
                <span className="font-semibold text-emerald-700">{anyItem.projectStage}</span>
              </div>
            )}
            {isValidField(anyItem.contactInformation) && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-bold uppercase text-[10px] block mb-1">Nodal Contact &amp; Office</span>
                <span className="font-semibold text-slate-800">{anyItem.contactInformation}</span>
              </div>
            )}
          </div>

          {(hasEligibility || hasApplicationProcess || hasRequiredDocs) && (
            <div className="space-y-4 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
              {hasEligibility && (
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4 text-indigo-600" />
                    <span>Notified Eligibility Criteria</span>
                  </h3>
                  <p className="leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">{item.eligibility}</p>
                </div>
              )}
              {hasApplicationProcess && (
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900">Official Application Channel</h3>
                  <p className="leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">{item.applicationProcess}</p>
                </div>
              )}
              {hasRequiredDocs && item.requiredDocuments && (
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-900">Record-Specific Documents &amp; Submissions</h3>
                  <ul className="list-disc pl-5 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {item.requiredDocuments.map((doc, idx) => (
                      <li key={idx} className="text-slate-700">
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* 7. 4 Dynamic, Page-Specific FAQs (All Visible in Initial DOM + Matching FAQPage JSON-LD) */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
          <HelpCircle className="w-5 h-5 text-indigo-600" />
          <span>Frequently Asked Questions — {item.title}</span>
        </h2>
        <div className="space-y-3">
          {enrichment.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-slate-200/80 rounded-xl p-4 bg-slate-50/60 space-y-1.5"
            >
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                Q{idx + 1}. {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. 6 Related Opportunities in Same State & Sector */}
      <RelatedOpportunities item={item} />

      {/* 9. Source Transparency Card */}
      <SourceTransparencyCard
        authority={item.authority}
        sourceAuthority={item.sourceAuthority || item.sourceName || enrichment.nodalAgency.agencyName}
        sourceUrl={item.sourceUrl || enrichment.nodalAgency.officialPortalUrl}
        verificationStatus={item.verificationStatus}
        lastVerifiedDate={item.lastVerifiedDate || anyItem.lastVerified}
      />
    </div>
  );
};
