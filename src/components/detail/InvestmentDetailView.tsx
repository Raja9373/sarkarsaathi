import React, { useEffect, useMemo } from 'react';
import { Investment } from '../../types';
import { CompletenessBadge } from './CompletenessBadge';
import { SourceTransparencyCard } from './SourceTransparencyCard';
import { DetailCalculator } from './DetailCalculator';
import { PostOfficeRdCalculator } from './PostOfficeRdCalculator';
import { editorialGuides } from '../../data/editorialGuidesData';
import { investmentRepository } from '../../infrastructure/repositories/InvestmentRepository';
import { getInvestmentEnrichment } from '../../utils/detailEnrichment';
import { getInvestmentHighCtrOverride } from '../../utils/highCtrOverrides';
import { PRODUCTION_DOMAIN } from '../../utils/seo';
import {
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  HelpCircle,
  Lock,
  Shield,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  BadgeIndianRupee,
  Layers,
  Sparkles,
  LogOut,
  Table2
} from 'lucide-react';

interface InvestmentDetailViewProps {
  item: Investment;
  onNavigateComparison?: (slug: string) => void;
}

export const InvestmentDetailView: React.FC<InvestmentDetailViewProps> = ({ item, onNavigateComparison }) => {
  const enrichment = useMemo(() => getInvestmentEnrichment(item), [item]);
  const ctrOverride = useMemo(() => getInvestmentHighCtrOverride(item.slug || item.id), [item]);
  const effectiveFaqs = useMemo(
    () => (ctrOverride?.faqs && ctrOverride.faqs.length >= 4 ? ctrOverride.faqs : enrichment.faqs),
    [ctrOverride, enrichment]
  );

  const relatedInvestments = useMemo(() => {
    const all = investmentRepository.getAll().filter((inv) => inv.id !== item.id && inv.slug !== item.slug);
    const sameCategory = all.filter((inv) => inv.category === item.category);
    const sameAuthority = all.filter((inv) => inv.category !== item.category && inv.authority === item.authority);
    const others = all.filter((inv) => inv.category !== item.category && inv.authority !== item.authority);
    return [...sameCategory, ...sameAuthority, ...others].slice(0, 6);
  }, [item]);

  useEffect(() => {
    if (!item) return;

    const canonicalUrl = `${PRODUCTION_DOMAIN}/investments/${item.slug || item.id}`;
    const displayHeadline = ctrOverride?.h1 || item.title;
    const financialProductLd = {
      '@context': 'https://schema.org',
      '@type': 'FinancialProduct',
      name: item.title,
      description: ctrOverride?.description || item.description || `${item.title} — verified sovereign or regulated investment instrument.`,
      category: item.category || 'Government Investment',
      provider: {
        '@type': 'GovernmentOrganization',
        name: item.authority || enrichment.nodalRegulator.agencyName,
        url: enrichment.nodalRegulator.officialPortalUrl,
      },
      url: canonicalUrl,
    };

    const articleLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: ctrOverride?.seoTitle || `${displayHeadline} — Interest Rate, Tax Rules & Subscription Guide`,
      description: ctrOverride?.description || item.description || `${item.title} regulated by ${enrichment.nodalRegulator.agencyName}.`,
      author: {
        '@type': 'Organization',
        name: 'SarkarSaathi Fixed Income & Policy Desk',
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
      mainEntity: effectiveFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };

    const scriptId = 'investment-detail-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify([financialProductLd, articleLd, faqLd]);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [item, enrichment, ctrOverride, effectiveFaqs]);

  const isPPF = item.id === 'inv-ppf' || item.slug === 'public-provident-fund';
  const isPORD = item.slug === 'post-office-recurring-deposit';
  const hasCalculator = !isPORD && (isPPF || item.calculatorType === 'ppf' || item.calculatorType === 'compound');

  const showMinInvestment = item.minInvestment !== undefined && item.minInvestment !== null;
  const showMaxInvestment = Boolean(item.maxInvestment);
  const showReturn = Boolean(item.notifiedRate || item.expectedReturn);
  const showTenure = Boolean(item.tenure || item.lockInPeriod);
  const showRisk = Boolean(item.riskLevel);
  const showAuthority = Boolean(item.authority);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. AT A GLANCE & HEADER */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-xs space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-indigo-700 uppercase tracking-wider">
              {item.category}
            </span>
            <span className="text-slate-300">·</span>
            <span className="font-bold text-emerald-800">
              {item.status}
            </span>
            <CompletenessBadge level={item.completenessLevel || 'COMPLETE'} type="Investment" />
          </div>
          {item.lastVerifiedDate && (
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              Last Verified: {item.lastVerifiedDate}
            </span>
          )}
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-2 sm:mb-3 leading-tight">
            {ctrOverride?.h1 || item.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
            {item.description}
          </p>
        </div>

        {ctrOverride && (
          <div className="p-4 sm:p-5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{ctrOverride.quickAnswerTitle}</span>
            </h2>
            <p className="text-sm text-slate-800 font-medium leading-relaxed">
              {ctrOverride.quickAnswerText}
            </p>
            {ctrOverride.officialLinks && ctrOverride.officialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {ctrOverride.officialLinks.map((lnk) => (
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

        {/* Core Financial Metric Highlights Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 pt-2">
          {showMinInvestment && (
            <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Minimum Investment
              </span>
              <span className="text-base sm:text-lg font-bold text-slate-900">
                {item.minInvestment >= 100 ? `₹${item.minInvestment.toLocaleString('en-IN')}` : `${item.minInvestment} Unit`}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                {item.minInvestment >= 100 ? 'Initial entry amount' : 'Minimum trade lot'}
              </span>
            </div>
          )}

          {showMaxInvestment && (
            <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Maximum Limit
              </span>
              <span className="text-base sm:text-lg font-bold text-slate-900">
                {typeof item.maxInvestment === 'number'
                  ? `₹${item.maxInvestment.toLocaleString('en-IN')}`
                  : item.maxInvestment}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Statutory / Scheme cap</span>
            </div>
          )}

          {showReturn && (
            <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Return / Yield Type
              </span>
              <span className="text-base sm:text-lg font-bold text-emerald-700 truncate block" title={item.notifiedRate || item.expectedReturn}>
                {item.notifiedRate || item.expectedReturn}
              </span>
              <span className="text-[10px] text-emerald-600 font-medium block mt-0.5">
                {item.notifiedRate ? 'Official Notified Rate' : 'Market-Linked Return'}
              </span>
            </div>
          )}

          {showTenure && (
            <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Tenure / Lock-in
              </span>
              <span className="text-base sm:text-lg font-bold text-slate-900">
                {item.tenure || item.lockInPeriod}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Holding horizon</span>
            </div>
          )}

          {showRisk && (
            <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Risk Profile
              </span>
              <span className="text-base sm:text-lg font-bold text-indigo-700 flex items-center space-x-1">
                <Shield className="w-4 h-4 text-indigo-600 inline" />
                <span>{item.riskLevel} Risk</span>
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">
                {item.riskLevel === 'Low' ? 'Capital preservation' : item.riskLevel === 'Medium' ? 'Moderate volatility' : 'High volatility & return'}
              </span>
            </div>
          )}

          {showAuthority && !showMaxInvestment && (
            <div className="bg-slate-50 border border-slate-100 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Authority / Issuer
              </span>
              <span className="text-sm font-bold text-slate-900 truncate block" title={item.authority}>
                {item.authority}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Regulated entity</span>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Post Office RD (6.7%) Maturity Calculator right below Header/H1 */}
      {isPORD && <PostOfficeRdCalculator />}

      {/* High-CTR SDL / NABARD / PORD Comparison Matrix */}
      {ctrOverride?.comparisonTable && (
        <section className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Table2 className="w-5 h-5 text-emerald-600" />
            <span>{ctrOverride.comparisonTable.heading}</span>
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  {ctrOverride.comparisonTable.headers.map((hdr, idx) => (
                    <th key={idx} className="py-3 px-4 font-bold">{hdr}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ctrOverride.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/60 align-top">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3 px-4 leading-relaxed ${
                          cIdx === 0 ? 'font-bold text-slate-900' : cIdx === row.length - 1 ? 'font-semibold text-emerald-800' : 'text-slate-700'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 1B. Official Regulator & Nodal Issuer Portal Box */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0d2244] to-[#113262] text-white rounded-2xl p-5 sm:p-7 shadow-sm border border-blue-900/60 space-y-4">
        <div className="inline-flex items-center gap-2 bg-blue-800/60 border border-blue-400/30 px-3 py-1 rounded-full text-xs font-bold text-blue-100">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Official Regulator &amp; Subscription Portal ({enrichment.nodalRegulator.shortCode})</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 block">
              Statutory Regulator / Nodal Issuer
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
              {enrichment.nodalRegulator.agencyName}
            </h2>
            <p className="text-xs text-blue-100/90">{enrichment.nodalRegulator.ministryOrDept}</p>
            <div className="pt-2">
              <a
                href={enrichment.nodalRegulator.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-emerald-200 underline break-all"
              >
                <span>{enrichment.nodalRegulator.officialPortalUrl}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 block">
              Primary Subscription &amp; Custody Channel
            </span>
            <div className="text-sm sm:text-base font-bold text-white">
              {enrichment.nodalRegulator.singleWindowName}
            </div>
            <p className="text-xs text-blue-100/90 leading-relaxed">
              {enrichment.nodalRegulator.clearanceMechanism}
            </p>
            <div className="pt-2">
              <a
                href={enrichment.nodalRegulator.singleWindowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Access Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <p className="text-[11px] sm:text-xs text-blue-100/85 bg-blue-950/60 border border-blue-800/60 rounded-xl p-3 leading-relaxed">
          <strong className="text-white">Investor Verification Note:</strong> {enrichment.nodalRegulator.verificationNote}
        </p>
      </section>

      {/* Interactive Growth Calculator (if applicable) */}
      {hasCalculator && (
        <DetailCalculator
          productTitle={item.title}
          defaultAnnualRate={7.1}
          lockInYears={15}
          minAmount={item.minInvestment || 500}
          maxAmount={typeof item.maxInvestment === 'number' ? item.maxInvestment : 150000}
        />
      )}

      {/* 1C. Instrument & Tax Specification Table */}
      <section className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
          <Table2 className="w-5 h-5 text-indigo-600" />
          <span>Instrument &amp; Tax Specification Table</span>
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-3 px-4 font-bold w-1/4">Parameter</th>
                <th className="py-3 px-4 font-bold w-2/5">Statutory Terms &amp; Rates</th>
                <th className="py-3 px-4 font-bold">Investor Notes</th>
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

      {/* In-Depth Information Architecture Sections */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-xs space-y-6 sm:space-y-8">
        {/* SECTION 2: What is this? & Overview */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <span>Overview &amp; Purpose</span>
          </h2>
          <div className="prose prose-slate text-sm text-slate-700 leading-relaxed space-y-2">
            <p>{item.description}</p>
            {item.authority && (
              <p className="text-xs text-slate-500">
                Administered / Regulated by: <strong>{item.authority}</strong> under applicable statutory guidelines.
              </p>
            )}
          </div>
        </section>

        {/* SECTION 3: Eligibility (for schemes with specific eligibility details) */}
        {isPPF && (
          <section className="space-y-4 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <span>Who Can Invest &amp; Eligibility Criteria</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                  Eligible Individuals
                </span>
                <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                  <li>Any resident Indian citizen of any age.</li>
                  <li>Parents or legal guardians can open an account on behalf of a minor child.</li>
                  <li>One account per individual across all banks and post offices in India.</li>
                </ul>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                  Ineligible Entities &amp; Restrictions
                </span>
                <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                  <li><strong>Joint Accounts:</strong> Cannot be opened jointly under PPF rules.</li>
                  <li><strong>NRIs:</strong> Cannot open new PPF accounts. (Existing accounts opened before attaining NRI status remain valid till original 15-yr maturity).</li>
                  <li><strong>HUF / Trusts / Companies:</strong> Ineligible to open PPF accounts.</li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 4: Investment / Contribution / Deposit Rules */}
        {(item.depositRules || showMinInvestment || showMaxInvestment) && (
          <section className="space-y-4 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <BadgeIndianRupee className="w-5 h-5 text-indigo-600" />
              <span>Investment &amp; Deposit Rules</span>
            </h2>
            <div className="p-4 bg-indigo-50/40 rounded-2xl border border-indigo-100 space-y-2 text-xs text-slate-700 leading-relaxed">
              {item.depositRules && <p>{item.depositRules}</p>}
              <div className="flex flex-wrap gap-4 pt-2 text-[11px] font-medium text-indigo-950">
                {showMinInvestment && (
                  <span>
                    • Minimum Investment:{' '}
                    <strong>{item.minInvestment >= 100 ? `₹${item.minInvestment.toLocaleString('en-IN')}` : `${item.minInvestment} Unit`}</strong>
                  </span>
                )}
                {showMaxInvestment && (
                  <span>
                    • Maximum Investment:{' '}
                    <strong>{typeof item.maxInvestment === 'number' ? `₹${item.maxInvestment.toLocaleString('en-IN')}` : item.maxInvestment}</strong>
                  </span>
                )}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 5: Returns, Interest & Cash Flow Mechanism */}
        {(item.returnMechanism || item.expectedReturn || item.notifiedRate) && (
          <section className="space-y-4 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <span>Return &amp; Cash Flow Mechanism</span>
            </h2>
            <div className="p-4 bg-emerald-50/40 rounded-2xl border border-emerald-100 space-y-2 text-xs text-slate-700 leading-relaxed">
              {item.returnMechanism && <p>{item.returnMechanism}</p>}
              {item.expectedReturn && (
                <p className="font-semibold text-emerald-900">
                  Expected Return Benchmark / Structure: {item.expectedReturn}
                </p>
              )}
              {item.rateEffectivePeriod && (
                <p className="text-[11px] text-slate-500">
                  Rate Effective Period: {item.rateEffectivePeriod}
                </p>
              )}
            </div>
          </section>
        )}

        {/* SECTION 6: Tenure, Maturity & Extensions */}
        {(item.tenure || item.lockInPeriod || item.maturityRules || item.extensionRules) && (
          <section className="space-y-4 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-indigo-600" />
              <span>Tenure, Lock-In &amp; Maturity Structure</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                <span className="font-bold text-slate-900 block">Holding Period / Lock-In</span>
                <p className="text-slate-700 leading-relaxed">
                  {item.tenure || item.lockInPeriod}
                </p>
              </div>

              {item.maturityRules && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                  <span className="font-bold text-slate-900 block">Maturity Settlement</span>
                  <p className="text-slate-700 leading-relaxed">{item.maturityRules}</p>
                </div>
              )}

              {item.extensionRules && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5 sm:col-span-2">
                  <span className="font-bold text-slate-900 block">Extension Options</span>
                  <p className="text-slate-700 leading-relaxed">{item.extensionRules}</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 7: Taxation & Statutory Treatment */}
        {item.taxTreatment && (
          <section className="space-y-4 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Lock className="w-5 h-5 text-indigo-600" />
              <span>Taxation &amp; Statutory Treatment</span>
            </h2>
            <div className="p-5 bg-emerald-50/60 border border-emerald-200/80 rounded-2xl space-y-3">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
                  Tax Guidelines &amp; Provisions
                </span>
              </div>
              <p className="text-xs text-emerald-900 leading-relaxed">
                {item.taxTreatment}
              </p>
              {item.nominationRules && (
                <div className="pt-2 border-t border-emerald-200/50 text-[11px] text-emerald-950">
                  <strong>Nomination Facility:</strong> {item.nominationRules}
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 8: Risk, Limitations & Important Rules */}
        {((item.importantRules && item.importantRules.length > 0) || (item.risksAndLimitations && item.risksAndLimitations.length > 0) || item.riskLevel) && (
          <section className="space-y-4 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span>Important Rules, Conditions &amp; Risk Considerations</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {item.importantRules && item.importantRules.length > 0 && (
                <div className="p-4 bg-amber-50/50 border border-amber-200/80 rounded-2xl space-y-2">
                  <span className="font-bold text-amber-950 block">Important Rules &amp; Guidelines</span>
                  <ul className="text-amber-900 space-y-1.5 list-disc list-inside">
                    {item.importantRules.map((rule, idx) => (
                      <li key={idx}>{rule}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.risksAndLimitations && item.risksAndLimitations.length > 0 ? (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                  <span className="font-bold text-slate-900 block">Risks &amp; Limitations</span>
                  <ul className="text-slate-700 space-y-1.5 list-disc list-inside">
                    {item.risksAndLimitations.map((risk, idx) => (
                      <li key={idx}>{risk}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                  <span className="font-bold text-slate-900 block">Risk Characteristics</span>
                  <p className="text-slate-700 leading-relaxed">
                    This instrument carries a <strong>{item.riskLevel || 'Standard'} Risk</strong> classification. Investors should review scheme information documents and align investments with their personal risk appetite and investment horizon.
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 9: Withdrawal / Exit / Redemption */}
        {(item.withdrawalRules || item.prematureClosureRules || item.loanFacilityRules) && (
          <section className="space-y-4 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <LogOut className="w-5 h-5 text-indigo-600" />
              <span>Withdrawal, Exit &amp; Redemption Facilities</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {item.withdrawalRules && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                  <span className="font-bold text-slate-900 block">Redemption / Withdrawal Rules</span>
                  <p className="text-slate-700 leading-relaxed">{item.withdrawalRules}</p>
                </div>
              )}

              {item.prematureClosureRules && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                  <span className="font-bold text-slate-900 block">Premature Exit / Closure</span>
                  <p className="text-slate-700 leading-relaxed">{item.prematureClosureRules}</p>
                </div>
              )}

              {item.loanFacilityRules && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5 sm:col-span-2">
                  <span className="font-bold text-slate-900 block">Loan Facility Against Balance</span>
                  <p className="text-slate-700 leading-relaxed">{item.loanFacilityRules}</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 10: Step-by-Step Subscription & KYC Guide (Always Present) */}
        <section className="space-y-4 pt-6 border-t border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            <span>{enrichment.subscriptionTitle}</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                Step-by-Step Subscription Procedure
              </span>
              <ol className="space-y-2.5">
                {item.accountOpeningProcess && item.accountOpeningProcess.length > 0
                  ? item.accountOpeningProcess.map((step, idx) => (
                      <li key={idx} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                        <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="text-slate-700 leading-relaxed">{step}</span>
                      </li>
                    ))
                  : enrichment.subscriptionSteps.map((step) => (
                      <li key={step.stepNumber} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                        <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">
                          {step.stepNumber}
                        </span>
                        <div>
                          <span className="font-bold text-slate-900 block">{step.title}</span>
                          <span className="text-slate-600 leading-relaxed">{step.detail}</span>
                        </div>
                      </li>
                    ))}
              </ol>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                Required KYC &amp; Subscription Documents
              </span>
              <div className="space-y-2">
                {(item.requiredDocuments && item.requiredDocuments.length > 0
                  ? item.requiredDocuments
                  : enrichment.kycChecklist
                ).map((doc, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>

              {item.whereToInvest && (
                <div className="p-3.5 bg-slate-100 rounded-xl text-xs text-slate-600">
                  <span className="font-semibold text-slate-800 block mb-0.5">Where to Invest / Transact:</span>
                  {item.whereToInvest}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 11: Comparison with Peer Investments */}
        {item.comparisonSlugs && item.comparisonSlugs.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Layers className="w-5 h-5 text-indigo-600" />
              <span>Compare with Alternative Instruments</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 hover:border-indigo-300 transition">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">PPF vs NSC</span>
                  <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">15 Yr vs 5 Yr</span>
                </div>
                <p className="text-slate-600">
                  Compare Public Provident Fund (15-year EEE tax-free) against National Savings Certificate (5-year fixed tenure).
                </p>
                <a
                  href="/investments/national-savings-certificate"
                  onClick={(e) => {
                    if (onNavigateComparison) {
                      e.preventDefault();
                      onNavigateComparison('public-provident-fund-vs-national-savings-certificate');
                    }
                  }}
                  className="min-h-[44px] py-2 text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center space-x-1.5"
                >
                  <span>Explore Comparison</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 hover:border-indigo-300 transition">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">PPF vs Sukanya Samriddhi (SSY)</span>
                  <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded">Retirement vs Girl Child</span>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Compare PPF with Sukanya Samriddhi Account dedicated to the education and marriage of the girl child.
                </p>
                <a
                  href="/investments/sukanya-samriddhi-account"
                  onClick={(e) => {
                    if (onNavigateComparison) {
                      e.preventDefault();
                      onNavigateComparison('public-provident-fund-vs-sukanya-samriddhi-account');
                    }
                  }}
                  className="min-h-[44px] py-2 text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center space-x-1.5"
                >
                  <span>Explore Comparison</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 12: 4+ Dynamic, Instrument-Specific FAQs (All Visible in Initial DOM + Matching FAQPage JSON-LD) */}
        <section className="space-y-4 pt-6 border-t border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <HelpCircle className="w-5 h-5 text-indigo-600" />
            <span>Frequently Asked Questions — {item.title}</span>
          </h2>
          <div className="space-y-3">
            {effectiveFaqs.map((faq, idx) => (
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

      {/* 12A. 6 Related Sovereign & Government Investments */}
      {relatedInvestments.length > 0 && (
        <section className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Related Government &amp; Sovereign Investments ({relatedInvestments.length})
            </h2>
            <a href="/investments" className="text-xs font-bold text-indigo-600 hover:underline inline-flex items-center gap-1">
              <span>All Investments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedInvestments.map((rel) => (
              <a
                key={rel.id}
                href={`/investments/${rel.slug}`}
                className="p-4 border border-slate-200/80 rounded-xl hover:border-indigo-300 hover:bg-slate-50 transition flex flex-col justify-between space-y-2"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                    {rel.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mt-1.5 line-clamp-2">{rel.title}</h3>
                </div>
                <div className="text-xs text-slate-600 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="truncate font-semibold text-emerald-700">{rel.notifiedRate || rel.expectedReturn || rel.riskLevel}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 12B. Related Original Editorial Handbooks & Investor Due-Diligence Context */}
      <section className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <span>Related Editorial Handbooks &amp; Tax Analysis</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Before allocating capital into <strong>{item.title}</strong>, compare post-tax returns, statutory lock-in penalties, and liquidity trade-offs across India&apos;s sovereign fixed-income options using our in-depth research guides:
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {(() => {
            const hay = `${item.title} ${item.category} ${item.slug}`.toLowerCase();
            const matched = editorialGuides.filter((g) => {
              const gt = `${g.title} ${g.category} ${g.slug}`.toLowerCase();
              if (/54ec|capital gain/.test(hay) && /54ec/.test(gt)) return true;
              if (/nps|pension|epf|ups|atal/.test(hay) && /nps|senior|ppf/.test(gt)) return true;
              if (/senior|scss|pomis|floating|frsb/.test(hay) && /senior|ppf|rbi/.test(gt)) return true;
              if (/treasury|g-sec|gsec|sdl|state development|green bond|cash management/.test(hay) && /rbi-retail-direct|sovereign-gold-bonds/.test(gt)) return true;
              if (/kvp|nsc|post office|ppf|sukanya/.test(hay) && /ppf|kvp/.test(gt)) return true;
              return g.category === 'Sovereign Investments' || g.category === 'Small Savings';
            });
            return matched.slice(0, 3).map((guide) => (
              <a
                key={guide.id}
                href={`/guides/${guide.slug}`}
                className="p-4 rounded-2xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/20 transition flex flex-col justify-between space-y-2"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">{guide.category}</span>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 mt-1.5 leading-snug">{guide.shortTitle}</h3>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-1 line-clamp-2">{guide.summary}</p>
                </div>
                <span className="text-xs font-bold text-indigo-700 inline-flex items-center space-x-1">
                  <span>Read Complete Guide ({guide.readTimeMinutes} min)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ));
          })()}
        </div>
      </section>

      {/* 13. OFFICIAL SOURCE TRANSPARENCY & VERIFICATION */}
      <SourceTransparencyCard
        authority={item.authority}
        sourceAuthority={item.sourceAuthority}
        sourceUrl={item.sourceUrl}
        verificationStatus={item.verificationStatus}
        lastVerifiedDate={item.lastVerifiedDate || '2026-12-03'}
      />
    </div>
  );
};
