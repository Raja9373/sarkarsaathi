import React, { useEffect, useMemo } from 'react';
import { InvestmentScheme } from '../../types';
import { CompletenessBadge } from './CompletenessBadge';
import { SourceTransparencyCard } from './SourceTransparencyCard';
import { investmentSchemeRepository } from '../../infrastructure/repositories/InvestmentRepository';
import { getSchemeEnrichment } from '../../utils/detailEnrichment';
import { PRODUCTION_DOMAIN } from '../../utils/seo';
import {
  Building2,
  CheckCircle2,
  FileText,
  HelpCircle,
  Award,
  Lightbulb,
  Layers,
  ShieldCheck,
  Target,
  XCircle,
  AlertTriangle,
  ExternalLink,
  ArrowRight,
  Table2
} from 'lucide-react';

interface SchemeDetailViewProps {
  item: InvestmentScheme;
}

export const SchemeDetailView: React.FC<SchemeDetailViewProps> = ({ item }) => {
  const enrichment = useMemo(() => getSchemeEnrichment(item), [item]);

  const relatedSchemes = useMemo(() => {
    const all = investmentSchemeRepository.getAll().filter((s) => s.id !== item.id && s.slug !== item.slug);
    const sameCat = all.filter((s) => s.category === item.category);
    const others = all.filter((s) => s.category !== item.category);
    return [...sameCat, ...others].slice(0, 6);
  }, [item]);

  useEffect(() => {
    if (!item) return;

    const canonicalUrl = `${PRODUCTION_DOMAIN}/investment-schemes/${item.slug || item.id}`;
    const serviceLd = {
      '@context': 'https://schema.org',
      '@type': 'GovernmentService',
      name: item.title,
      serviceType: item.category || 'Government Investment Scheme',
      description: item.description || `${item.title} administered by ${enrichment.nodalAgency.agencyName}.`,
      provider: {
        '@type': 'GovernmentOrganization',
        name: enrichment.nodalAgency.agencyName,
        url: enrichment.nodalAgency.officialPortalUrl,
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: item.coverage || 'India',
      },
      url: canonicalUrl,
    };

    const articleLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: item.seoTitle || `${item.title} — Official Guidelines, Incentives & Application Steps`,
      description: item.seoDescription || item.description || `${item.title} scheme details.`,
      author: {
        '@type': 'Organization',
        name: 'SarkarSaathi Editorial & Scheme Research Desk',
        url: PRODUCTION_DOMAIN,
      },
      publisher: {
        '@type': 'Organization',
        name: 'SarkarSaathi',
        url: PRODUCTION_DOMAIN,
      },
      dateModified: item.lastVerifiedDate || '2026-12-10',
      mainEntityOfPage: canonicalUrl,
    };

    const faqLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: enrichment.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };

    const scriptId = 'scheme-detail-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify([serviceLd, articleLd, faqLd]);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [item, enrichment]);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header Badge & Title */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-xs space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
              {item.category || 'Government Investment Scheme'}
            </span>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {item.status || 'ACTIVE'}
            </span>
            <CompletenessBadge level={item.completenessLevel || 'MOSTLY_COMPLETE'} type="Scheme" />
          </div>
          {item.lastVerifiedDate && (
            <span className="text-xs text-slate-500 font-mono">
              Last Verified: {item.lastVerifiedDate}
            </span>
          )}
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-2 sm:mb-3">
            {item.seoH1 || item.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
            {item.description}
          </p>
        </div>

        {(item.quickAnswerText || (item.officialLinks && item.officialLinks.length > 0)) && (
          <div className="p-4 sm:p-5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>2026 Grant Limits, Eligibility &amp; Official Portal Links</span>
            </h2>
            {item.quickAnswerText && (
              <p className="text-sm text-slate-800 font-medium leading-relaxed">
                {item.quickAnswerText}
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

        {/* Core Scheme Parameter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-2">
          <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Administering Authority
            </span>
            <span className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2" title={item.authority}>
              {item.authority}
            </span>
          </div>

          {item.implementingAuthority ? (
            <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Implementing Agency
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2" title={item.implementingAuthority}>
                {item.implementingAuthority}
              </span>
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Target Beneficiaries
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2">
                {item.targetBeneficiaries || 'Enterprises, Investors & Industrial Units'}
              </span>
            </div>
          )}

          <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Incentive / Benefit Support
            </span>
            <span className="text-xs sm:text-sm font-bold text-emerald-700 line-clamp-2">
              {item.financialParameters || 'Direct Financial Subsidy / Capital Assistance'}
            </span>
          </div>

          <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              {item.coverage ? 'Geographic Scope' : 'Application Route'}
            </span>
            <span className="text-xs sm:text-sm font-bold text-indigo-700 line-clamp-2">
              {item.coverage || item.applicationProcess || 'Official Ministry Portal'}
            </span>
          </div>
        </div>
      </div>

      {/* Official Nodal Agency Box */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0d2244] to-[#113262] text-white rounded-2xl p-5 sm:p-6 shadow-sm border border-blue-900/60 space-y-3">
        <div className="inline-flex items-center gap-2 bg-blue-800/60 border border-blue-400/30 px-3 py-1 rounded-full text-xs font-bold text-blue-100">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Official Nodal Ministry &amp; Portal ({enrichment.nodalAgency.shortCode})</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-extrabold text-white">{enrichment.nodalAgency.agencyName}</h2>
            <p className="text-xs text-blue-100/90 leading-relaxed">{enrichment.nodalAgency.clearanceMechanism}</p>
          </div>
          <a
            href={enrichment.nodalAgency.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition shrink-0"
          >
            <span>Open Official Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Scheme Specification Table */}
      <section className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
          <Table2 className="w-5 h-5 text-indigo-600" />
          <span>Scheme &amp; Incentive Specification Summary</span>
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-3 px-4 font-bold w-1/4">Parameter</th>
                <th className="py-3 px-4 font-bold w-2/5">Official Specification</th>
                <th className="py-3 px-4 font-bold">Notes</th>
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

      {/* Structured Content Architecture */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-xs space-y-6 sm:space-y-8">
        {/* SECTION 1: How to understand this scheme */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            <span>How to Understand this Scheme</span>
          </h2>
          <div className="p-4 bg-amber-50/50 border border-amber-200/70 rounded-2xl text-xs text-amber-950 leading-relaxed space-y-2">
            <p>
              {item.howToUnderstand ||
                'This scheme is an official government investment promotion initiative designed to stimulate capital formation, industrial capacity, and technological modernization in targeted sectors across India. Beneficiaries must satisfy notified eligibility milestones and submit verifiable audit accounts through the designated nodal agency.'}
            </p>
          </div>
        </section>

        {/* SECTION 2: Objectives & Strategic Purpose */}
        {item.objective && (
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Target className="w-5 h-5 text-indigo-600" />
              <span>Scheme Objectives &amp; Strategic Role</span>
            </h2>
            <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-2xl text-xs text-slate-800 leading-relaxed">
              <p>{item.objective}</p>
            </div>
          </section>
        )}

        {/* SECTION 3: Target Beneficiaries */}
        {item.targetBeneficiaries && item.implementingAuthority && (
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-indigo-600" />
              <span>Target Beneficiaries &amp; Covered Entities</span>
            </h2>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 leading-relaxed">
              <p>{item.targetBeneficiaries}</p>
            </div>
          </section>
        )}

        {/* SECTION 4: Benefits & Incentives */}
        <section className="space-y-3 pt-6 border-t border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Award className="w-5 h-5 text-indigo-600" />
            <span>Key Benefits, Subsidies &amp; Incentives</span>
          </h2>
          <div className="p-5 bg-emerald-50/60 border border-emerald-200/80 rounded-2xl text-xs text-emerald-950 leading-relaxed space-y-2">
            <p className="font-semibold text-emerald-900">{item.benefits}</p>
            {item.incentives && <p className="text-emerald-800">{item.incentives}</p>}
            {item.financialParameters && (
              <div className="pt-2 border-t border-emerald-200/60 text-emerald-900 font-medium">
                <strong>Financial Scale &amp; Parameters: </strong>
                {item.financialParameters}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 5: Eligibility Criteria */}
        <section className="space-y-3 pt-6 border-t border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            <span>Eligibility &amp; Qualification Parameters</span>
          </h2>
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 leading-relaxed space-y-2">
            <p className="font-semibold">{item.eligibility}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Valid corporate/enterprise registration in India</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Compliance with notified sectoral investment thresholds</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Audit-compliant accounting and statutory filings</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Nodal department pre-approval where mandated</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: Application & Registration Process */}
        <section className="space-y-4 pt-6 border-t border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            <span>Step-by-Step Application &amp; Registration Process</span>
          </h2>
          {item.applicationProcess && (
            <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 font-medium">
              <strong>Application Mode: </strong>
              {item.applicationProcess}
            </p>
          )}
          <div className="space-y-2">
            {(item.registrationProcess || [
              'Visit the designated Ministry / Nodal Agency online application portal.',
              'Register your business entity using PAN, GSTIN, and authorized signatory credentials.',
              'Prepare and upload the Detailed Project Report (DPR) along with cost estimates and capex schedules.',
              'Submit statutory compliance certificates, chartered accountant net worth certificates, and bank statements.',
              'Track application approval through the Project Management Agency (PMA) dashboard.',
            ]).map((step, idx) => (
              <div key={idx} className="flex items-start space-x-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">
                  {idx + 1}
                </span>
                <span className="text-slate-700 leading-relaxed">{step}</span>
              </div>
            ))}
          </div>
          <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-2xl text-xs text-slate-700 space-y-1">
            <div className="font-bold text-indigo-900">Offline / Assisted Bank &amp; DIC Channel</div>
            <p className="leading-relaxed">
              Applicants needing physical appraisal or collateral-free credit linking can also submit physical DPR copies and Udyam/PAN KYC through their nearest District Industries Centre (DIC), State Industrial Development Corporation desk, or designated public-sector bank MSME branch.
            </p>
          </div>
        </section>

        {/* SECTION 7: Required Documentation */}
        <section className="space-y-3 pt-6 border-t border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Layers className="w-5 h-5 text-indigo-600" />
            <span>Mandatory Application Documentation</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {(item.requiredDocuments || [
              'Certificate of Incorporation / Registration',
              'GSTIN & PAN Certificates',
              'Detailed Project Report (DPR) with Technical Feasibility',
              'Audited Balance Sheets for past 3 financial years',
              'Bank Appraisal / Sanction Letter for term loan',
              'Land Title / Lease Agreement / Industrial Plot Allotment',
            ]).map((doc, idx) => (
              <div key={idx} className="flex items-center space-x-2.5 p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{doc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 8: Important Conditions & Compliance */}
        {item.importantConditions && item.importantConditions.length > 0 && (
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span>Important Conditions &amp; Operational Compliance</span>
            </h2>
            <div className="space-y-2">
              {item.importantConditions.map((cond, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 p-3 bg-amber-50/50 rounded-xl border border-amber-200/60 text-xs text-amber-950">
                  <span className="font-bold text-amber-700 mt-0.5">•</span>
                  <span>{cond}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 9: Exclusions & Ineligibility */}
        {item.exclusions && item.exclusions.length > 0 && (
          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <XCircle className="w-5 h-5 text-rose-600" />
              <span>Exclusions &amp; Ineligible Profiles</span>
            </h2>
            <div className="space-y-2">
              {item.exclusions.map((ex, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 p-3 bg-rose-50/50 rounded-xl border border-rose-200/60 text-xs text-rose-950">
                  <span className="font-bold text-rose-700 mt-0.5">✕</span>
                  <span>{ex}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 10: 4+ Visible Dynamic FAQs (Always Rendered in Initial DOM + FAQPage JSON-LD) */}
        <section className="space-y-4 pt-6 border-t border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <HelpCircle className="w-5 h-5 text-indigo-600" />
            <span>Frequently Asked Questions — {item.title}</span>
          </h2>
          <div className="space-y-3">
            {enrichment.faqs.map((faq, idx) => (
              <div key={idx} className="border border-slate-200 rounded-2xl p-4 bg-slate-50/60 space-y-1.5">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  Q{idx + 1}. {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 6 Related Investment Schemes */}
      {relatedSchemes.length > 0 && (
        <section className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Related Government Investment Schemes ({relatedSchemes.length})
            </h2>
            <a href="/investment-schemes" className="text-xs font-bold text-indigo-600 hover:underline inline-flex items-center gap-1">
              <span>All Investment Schemes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedSchemes.map((rel) => (
              <a
                key={rel.id}
                href={`/investment-schemes/${rel.slug}`}
                className="p-4 border border-slate-200/80 rounded-xl hover:border-indigo-300 hover:bg-slate-50 transition flex flex-col justify-between space-y-2"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                    {rel.category || 'Government Scheme'}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mt-1.5 line-clamp-2">{rel.title}</h3>
                </div>
                <span className="text-xs text-slate-500 pt-2 border-t border-slate-100 truncate">
                  {rel.authority || 'Government of India'}
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Official Source Transparency */}
      <SourceTransparencyCard
        authority={item.authority}
        sourceAuthority={item.sourceAuthority}
        sourceUrl={item.sourceUrl}
        verificationStatus={item.verificationStatus}
        lastVerifiedDate={item.lastVerifiedDate || '2026-03-16'}
      />
    </div>
  );
};
