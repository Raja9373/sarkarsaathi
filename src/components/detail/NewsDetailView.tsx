import React, { useEffect, useMemo } from 'react';
import { NewsItem } from '../../types';
import { CompletenessBadge } from './CompletenessBadge';
import { SourceTransparencyCard } from './SourceTransparencyCard';
import {
  Calendar,
  Building2,
  HelpCircle,
  Scale,
} from 'lucide-react';
import { useSEO } from '../../utils/seo';
import { getNewsHighCtrOverride } from '../../utils/highCtrOverrides';

interface NewsDetailViewProps {
  item: NewsItem;
}

export const NewsDetailView: React.FC<NewsDetailViewProps> = ({ item }) => {
  const ctrOverride = useMemo(
    () => (item ? getNewsHighCtrOverride(item.slug || item.id) : null),
    [item]
  );

  useSEO({
    title: ctrOverride?.seoTitle || `${item.title} | ${item.category || 'Government News'} | SarkarSaathi`,
    description:
      ctrOverride?.description ||
      item.description?.substring(0, 155) ||
      'Official government news and policy update verified by SarkarSaathi.',
    canonicalPath: `/news/${item.slug || item.id}`
  });

  useEffect(() => {
    if (!item || !ctrOverride?.faqs || ctrOverride.faqs.length === 0) return;
    const scriptId = 'news-faq-jsonld';
    const faqLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: ctrOverride.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    };
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(faqLd);
    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [item, ctrOverride]);

  if (!item) return null;

  const displayHeadline = ctrOverride?.h1 || item.title;

  return (
    <div className="space-y-8">
      {/* Header Badge & Title */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-xs space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
              {item.category || 'Official Government Notification'}
            </span>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {item.status || 'PUBLISHED'}
            </span>
            <CompletenessBadge level={item.completenessLevel || 'MOSTLY_COMPLETE'} type="Policy Update" />
          </div>
          <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-mono">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Published: {item.publishedDate}</span>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
            {displayHeadline}
          </h1>

          {ctrOverride && (
            <section className="p-4 sm:p-5 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1.5">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                {ctrOverride.quickAnswerTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed">
                {ctrOverride.quickAnswerText}
              </p>
            </section>
          )}

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
            {item.description}
          </p>
        </div>

        {/* Issuing Authority & Context */}
        <div className="p-3.5 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-indigo-600 shrink-0" />
            <span className="font-semibold text-slate-700">Issuing Authority:</span>
            <span className="font-bold text-slate-900">{item.authorityIssued || item.authority}</span>
          </div>
          {item.effectiveDate && (
            <div className="text-slate-600">
              <span className="font-semibold">Effective Date:</span> <span className="font-mono text-slate-900">{item.effectiveDate}</span>
            </div>
          )}
        </div>
      </div>

      {/* FACT vs SOURCE vs EXPLANATION Triad */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-xs space-y-5 sm:space-y-6">
        <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
          <Scale className="w-5 h-5 text-indigo-600" />
          <span>Factual Analysis &amp; Statutory Breakdown</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 bg-blue-50/60 border border-blue-200/80 rounded-2xl space-y-2">
            <span className="text-xs font-bold text-blue-900 uppercase tracking-wider block">
              1. Official Fact
            </span>
            <p className="text-xs text-blue-950 leading-relaxed">
              {item.factBreakdown?.fact || item.whatChanged || item.description}
            </p>
          </div>

          <div className="p-5 bg-emerald-50/60 border border-emerald-200/80 rounded-2xl space-y-2">
            <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider block">
              2. Authoritative Source
            </span>
            <p className="text-xs text-emerald-950 leading-relaxed">
              {item.factBreakdown?.source || `${item.sourceAuthority} official gazette notification & portal circular.`}
            </p>
          </div>

          <div className="p-5 bg-indigo-50/60 border border-indigo-200/80 rounded-2xl space-y-2">
            <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider block">
              3. Citizen / Investor Impact
            </span>
            <p className="text-xs text-indigo-950 leading-relaxed">
              {item.factBreakdown?.explanation || item.practicalSignificance || 'Updates official rules, timelines, or interest rates applicable to citizens and businesses across India.'}
            </p>
          </div>
        </div>

        {/* Detailed Notification Body */}
        {item.content && (
          <div className="pt-6 border-t border-slate-100 space-y-3">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              Notification Details &amp; Background
            </h3>
            <div className="prose prose-slate text-xs text-slate-700 leading-relaxed space-y-2 whitespace-pre-line">
              {item.content}
            </div>
          </div>
        )}
      </div>

      {/* High-CTR Verified FAQs */}
      {ctrOverride?.faqs && ctrOverride.faqs.length > 0 && (
        <section className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            <span>Frequently Asked Questions — {item.title}</span>
          </h2>
          <div className="space-y-3">
            {ctrOverride.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">Q{idx + 1}. {faq.question}</h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
              </div>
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
        lastVerifiedDate={item.lastVerifiedDate || item.publishedDate}
      />
    </div>
  );
};
