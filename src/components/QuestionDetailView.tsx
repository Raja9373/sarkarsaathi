import React, { useState, useEffect, useMemo } from 'react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  ExternalLink, 
  Calendar, 
  BookOpen, 
  Clock, 
  Languages, 
  Share2, 
  HelpCircle,
  ChevronRight,
  Info,
  Building2,
  FileText,
  Table2
} from 'lucide-react';
import { VerifiedQuestionItem } from '../types/question';
import { questionRepository } from '../infrastructure/repositories/QuestionRepository';
import { injectFAQPageSchema } from '../utils/seo';
import { getQuestionHighCtrOverride, getQuestionVisibleFaqs } from '../utils/highCtrOverrides';
import { SocialShareBar, WhatsAppShareBanner } from './SocialShareBar';

interface QuestionDetailProps {
  question: VerifiedQuestionItem;
  onNavigate: (route: string, slug?: string) => void;
  onBack: () => void;
}

export function QuestionDetailView({ question, onNavigate, onBack }: QuestionDetailProps) {
  const [activeLang, setActiveLang] = useState<'en' | 'hi' | 'hinglish'>('en');
  const ctrOverride = useMemo(() => getQuestionHighCtrOverride(question.slug), [question]);

  // Determine available translations
  const hasHindi = !!question.translations?.hi?.detailed_answer;
  const hasHinglish = !!question.translations?.hinglish?.detailed_answer;

  const currentShortAnswer = activeLang === 'hi' && hasHindi
    ? question.translations!.hi!.short_answer
    : activeLang === 'hinglish' && hasHinglish
    ? question.translations!.hinglish!.short_answer
    : (ctrOverride?.directAnswer || question.short_answer);

  const currentDetailedAnswer = activeLang === 'hi' && hasHindi
    ? question.translations!.hi!.detailed_answer
    : activeLang === 'hinglish' && hasHinglish
    ? question.translations!.hinglish!.detailed_answer
    : question.detailed_answer;

  const categoryHubUrl = {
    'Government Investments': '/investments',
    'Investment Schemes': '/investment-schemes',
    'Subsidies & Benefits': '/subsidies',
    'Opportunities': '/opportunities',
    'Tenders': '/tenders',
    'News & Updates': '/news',
    'Official Sources': '/official-sources',
    'Comparisons': '/comparisons',
    'Tools & Calculators': '/tools',
  }[question.category] || '/questions';

  // Find 6 related questions prioritizing same category, then adjacent verified questions
  const sameCategoryQuestions = questionRepository
    .getByCategory(question.category)
    .filter((q) => q.id !== question.id);
  const otherCategoryQuestions = questionRepository
    .getAll(true)
    .filter((q) => q.id !== question.id && q.category !== question.category);
  const relatedQuestions = [...sameCategoryQuestions, ...otherCategoryQuestions].slice(0, 6);

  const visibleFaqs = useMemo(
    () => getQuestionVisibleFaqs(question, ctrOverride),
    [question, ctrOverride]
  );

  // Schema.org Structured Data: Unified WebPage + FAQPage + BreadcrumbList (zero duplicate FAQPage blocks)
  useEffect(() => {
    const scriptId = 'question-webpage-jsonld';
    injectFAQPageSchema(question, relatedQuestions, activeLang, categoryHubUrl, {
      overrideHeadline: ctrOverride?.h1,
      overrideShortAnswer: ctrOverride?.directAnswer,
      extraFaqs: visibleFaqs,
    });

    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [question, activeLang, categoryHubUrl, relatedQuestions, ctrOverride, visibleFaqs]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center space-x-2 text-xs text-slate-500 overflow-x-auto">
        <a 
          href="/" 
          onClick={(e) => { e.preventDefault(); onNavigate('/'); }} 
          className="hover:text-slate-900 transition shrink-0"
        >
          Home
        </a>
        <span>/</span>
        <a 
          href="/questions" 
          onClick={(e) => { e.preventDefault(); onNavigate('/questions'); }} 
          className="hover:text-slate-900 transition shrink-0"
        >
          Questions
        </a>
        <span>/</span>
        <a 
          href={categoryHubUrl} 
          onClick={(e) => {
            e.preventDefault();
            onNavigate(categoryHubUrl);
          }} 
          className="hover:text-slate-900 transition shrink-0"
        >
          {question.category}
        </a>
        <span>/</span>
        <span className="text-slate-800 font-semibold truncate max-w-xs">{question.id}</span>
      </nav>

      {/* Back Button & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <a
          href="/questions"
          onClick={(e) => { e.preventDefault(); onBack(); }}
          className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Questions</span>
        </a>

        <SocialShareBar
          title={question.canonical_question}
          description={question.short_answer}
          category={question.category}
        />
      </div>

      {/* Main Article Container */}
      <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs mb-8">
        {/* Category & Badge Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center space-x-2 text-xs">
            <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
              {question.id}
            </span>
            <span className="text-slate-400">·</span>
            <span className="font-bold text-slate-700">{question.category}</span>
            <span className="text-slate-400">/</span>
            <span className="text-slate-500 font-medium">{question.subcategory}</span>
          </div>

          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Verified Official Fact</span>
          </div>
        </div>

        {/* Descriptive Main Heading */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
          {ctrOverride?.h1 || question.canonical_question}
        </h1>

        {/* Crisp Quick Answer Box Immediately Below H1 (40-60 words) */}
        <div className="bg-blue-50/75 border border-blue-200 p-4 sm:p-5 rounded-xl mb-5">
          <h2 className="text-xs font-extrabold text-blue-900 uppercase tracking-wider mb-1.5 flex items-center">
            <CheckCircle2 className="w-4 h-4 mr-1.5 text-blue-600 shrink-0" />
            Quick Answer Box — 2026 Official Rule
          </h2>
          <p className="text-slate-900 text-sm sm:text-base font-semibold leading-relaxed">
            {currentShortAnswer}
          </p>
        </div>

        {/* High-CTR Comparison Table (e.g., GeM GFR Rule 149 Direct Purchase & L1 Slabs) */}
        {ctrOverride?.comparisonTable && (
          <div className="mb-6">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-3 flex items-center">
              <Table2 className="w-5 h-5 mr-2 text-indigo-600 shrink-0" />
              <span>{ctrOverride.comparisonTable.heading}</span>
            </h2>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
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
                            cIdx === 0 ? 'font-bold text-slate-900' : cIdx === 1 ? 'font-bold text-emerald-800' : 'text-slate-700'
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
          </div>
        )}

        {/* Official Rule Citations & 3 Related Q&A Links Right After Quick Answer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span>Official Rule Citations ({question.source_publisher})</span>
            </h2>
            <p className="text-xs font-semibold text-slate-900 leading-snug">
              {question.source_title}
            </p>
            {question.supporting_claims && question.supporting_claims.length > 0 && (
              <ul className="text-xs text-slate-700 space-y-1">
                {question.supporting_claims.slice(0, 2).map((c, idx) => (
                  <li key={idx} className="leading-snug">
                    <span className="font-semibold text-slate-900">• {c.citation_source}:</span> {c.claim}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap gap-2 pt-1">
              {question.official_source_urls.slice(0, 2).map((url, idx) => (
                <a
                  key={idx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200 hover:border-blue-400 rounded-lg text-[11px] font-bold text-blue-700 transition"
                >
                  <span>{url.replace('https://', '').split('/')[0]}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {relatedQuestions.length > 0 && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>3 Related Verified Q&amp;As</span>
              </h2>
              <ul className="space-y-2">
                {relatedQuestions.slice(0, 3).map((rel) => (
                  <li key={rel.id}>
                    <a
                      href={`/questions/${rel.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/questions', rel.slug);
                      }}
                      className="text-xs font-bold text-blue-800 hover:text-blue-950 hover:underline leading-snug flex items-start justify-between gap-2"
                    >
                      <span>{rel.canonical_question}</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 mt-0.5 text-blue-600" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Language Switcher Bar */}
        {(hasHindi || hasHinglish) && (
          <div className="mb-6 p-2 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs text-slate-600 pl-2">
              <Languages className="w-4 h-4 text-blue-600" />
              <span className="font-semibold">Language / भाषा:</span>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setActiveLang('en')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                  activeLang === 'en'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
              {hasHindi && (
                <button
                  onClick={() => setActiveLang('hi')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    activeLang === 'hi'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  हिन्दी
                </button>
              )}
              {hasHinglish && (
                <button
                  onClick={() => setActiveLang('hinglish')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    activeLang === 'hinglish'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Hinglish
                </button>
              )}
            </div>
          </div>
        )}

        {/* Detailed Statutory Answer */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-slate-600" />
            Detailed Statutory &amp; Procedural Breakdown
          </h2>
          <div className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-3">
            <p>{currentDetailedAnswer}</p>
          </div>
        </div>

        {/* 4+ Visible FAQs Synchronized with FAQPage Structured Data */}
        {visibleFaqs.length > 0 && (
          <div className="mb-8 space-y-3 pt-4 border-t border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 flex items-center">
              <HelpCircle className="w-5 h-5 mr-2 text-blue-600" />
              Frequently Asked Questions — 2026 Rules &amp; Ceilings
            </h2>
            <div className="space-y-3">
              {visibleFaqs.map((faq, idx) => (
                <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <h3 className="text-sm font-bold text-slate-900">Q{idx + 1}. {faq.question}</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Supporting Claims & Legal Citations */}
        {question.supporting_claims && question.supporting_claims.length > 0 && (
          <div className="mb-8 p-5 bg-slate-50 border border-slate-200 rounded-xl">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              Supporting Verifiable Claims &amp; Specific Citations
            </h3>
            <ul className="space-y-2.5">
              {question.supporting_claims.map((claim, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-slate-700 flex items-start space-x-2">
                  <span className="text-blue-600 font-bold mt-0.5">•</span>
                  <div>
                    <span className="font-semibold text-slate-900">{claim.claim}</span>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Citation: <span className="font-medium text-slate-700">{claim.citation_source}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Metadata & Provenance Box */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-slate-50/80 border border-slate-200 rounded-xl mb-8 text-xs text-slate-600">
          <div>
            <span className="block text-slate-400 font-medium mb-0.5">Authoritative Source Document</span>
            <span className="font-bold text-slate-800 text-sm">{question.source_title}</span>
          </div>

          <div>
            <span className="block text-slate-400 font-medium mb-0.5">Issuing Authority / Publisher</span>
            <span className="font-semibold text-slate-800 text-sm flex items-center">
              <Building2 className="w-3.5 h-3.5 mr-1 text-slate-500" />
              {question.source_publisher}
            </span>
          </div>

          <div>
            <span className="block text-slate-400 font-medium mb-0.5">Evidence Tier Classification</span>
            <span className="font-mono font-semibold text-indigo-700">{question.evidence_type}</span>
          </div>

          <div>
            <span className="block text-slate-400 font-medium mb-0.5">Effective Date / Verification Date</span>
            <span className="font-medium text-slate-800">
              {question.effective_date ? `Effective from ${question.effective_date} · ` : ''}
              Audited: {question.verified_at}
            </span>
          </div>
        </div>

        {/* Primary Official Links */}
        <div className="pt-6 border-t border-slate-200">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            Primary Government Links
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {question.official_source_urls.map((url, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold transition"
              >
                <span>{url.replace('https://', '').split('/')[0]}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>
            ))}
            {question.suggested_existing_page && (
              <a
                href={question.suggested_existing_page}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(question.suggested_existing_page);
                }}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-semibold transition"
              >
                <span>Browse Related {question.category} Catalogue</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href="/tools"
              onClick={(e) => { e.preventDefault(); onNavigate('/tools'); }}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-semibold transition"
            >
              <span>Open Financial &amp; Subsidy Calculators</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>
              Compiled &amp; fact-checked by <strong>SarkarSaathi Editorial &amp; Policy Research Desk</strong> · <a href="/about" onClick={(e) => { e.preventDefault(); onNavigate('/about'); }} className="underline hover:text-slate-800">Editorial Methodology</a>
            </span>
            <span>
              Spotted a rule change? <a href="/contact" onClick={(e) => { e.preventDefault(); onNavigate('/contact'); }} className="underline text-blue-700 hover:text-blue-900 font-semibold">Report a correction</a>
            </span>
          </div>
        </div>
      </article>

      {/* WhatsApp Viral Sharing Banner */}
      <WhatsAppShareBanner
        title={question.canonical_question}
        benefit={question.short_answer}
        authority="Verified Official Information"
      />

      {/* Related Questions in Category */}
      {relatedQuestions.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
            <HelpCircle className="w-5 h-5 mr-2 text-blue-600" />
            Related Questions in {question.category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedQuestions.map((rel) => (
              <a
                key={rel.id}
                href={`/questions/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/questions', rel.slug);
                }}
                className="bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-xs transition block flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono font-semibold text-blue-600 mb-1 block">
                    {rel.id}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-800 line-clamp-2 mb-2">
                    {rel.canonical_question}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {rel.short_answer}
                  </p>
                </div>
                <div className="pt-2 mt-3 border-t border-slate-100 text-xs font-semibold text-blue-600 flex items-center justify-between">
                  <span>View Answer</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
