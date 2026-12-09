'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { VERIFIED_CASE_STUDIES } from '@/config/site';
import { trackConversionEvent } from '@/lib/tracking';

export interface SolutionPageConfig {
  slug: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  audience: string;
  painPoints: string[];
  solutionTitle: string;
  solutionDescription: string;
  howItWorks: { step: string; title: string; description: string }[];
  deliverables: string[];
  benefits: { title: string; description: string }[];
  commercialModel: {
    label: string;
    priceNote: string;
    details: string;
  };
  caseStudySlugs: string[];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaDescription: string;
  primaryCtaText: string;
  primaryCtaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

export function SolutionPageTemplate({ config }: { config: SolutionPageConfig }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    trackConversionEvent(
      'solution_page_view',
      { page_name: config.slug, solution_title: config.eyebrow },
      { oncePerSessionKey: `solution_${config.slug}` }
    );
  }, [config.slug, config.eyebrow]);

  const relatedStudies = VERIFIED_CASE_STUDIES.filter((cs) =>
    config.caseStudySlugs.includes(cs.slug)
  );
  const displayStudies =
    relatedStudies.length > 0 ? relatedStudies : VERIFIED_CASE_STUDIES.slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-orange-600 selection:text-white">
      {/* 1. Problem-Focused Headline */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 mb-5">
            {config.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0b1f3a] tracking-tight leading-[1.14] mb-5">
            {config.headline}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-4">
            {config.subheadline}
          </p>
          <p className="text-sm font-semibold text-[#0b1f3a] mb-8">{config.audience}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              href={config.primaryCtaHref}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-600/20 transition-all"
            >
              {config.primaryCtaText}
              <ArrowRight size={17} />
            </Link>
            <Link
              href={config.secondaryCtaHref || '/contacts/'}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#0b1f3a] border border-slate-300 font-bold text-sm sm:text-base transition-all"
            >
              {config.secondaryCtaText || 'Talk to Our Team'}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Customer Pain Points */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2">
              Common Bottlenecks
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a]">
              Challenges This Solves
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.painPoints.map((point) => (
              <div
                key={point}
                className="bg-white p-6 rounded-2xl border border-slate-200 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <p className="text-sm font-semibold text-slate-800 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Proposed Solution & 4. How the System Works */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2">
              The Epsilon Approach
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] mb-4">
              {config.solutionTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{config.solutionDescription}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {config.howItWorks.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80"
              >
                <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#0b1f3a] text-white mb-4">
                  Step {item.step}
                </span>
                <h3 className="text-base font-extrabold text-[#0b1f3a] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Clear Deliverables & 6. Business Benefits */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2">
                Scope &amp; Execution
              </p>
              <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-6">What You Receive</h2>
              <ul className="space-y-3">
                {config.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <span className="font-medium">{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0b1f3a] text-white rounded-3xl p-7 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">
                Business Impact
              </p>
              <h2 className="text-2xl font-extrabold text-white mb-6">Why It Matters</h2>
              <div className="space-y-4">
                {config.benefits.map((b) => (
                  <div key={b.title} className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-2 font-bold text-sm text-white mb-1">
                      <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
                      {b.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Pricing or Commercial Model */}
      <section className="py-16 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl">
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-1">
                Commercial Model
              </p>
              <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
                {config.commercialModel.label}
              </h2>
              <p className="text-base font-bold text-slate-800 mb-2">
                {config.commercialModel.priceNote}
              </p>
              <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
                {config.commercialModel.details}
              </p>
            </div>
            <div className="flex flex-col gap-2.5 shrink-0 w-full md:w-auto">
              <Link
                href={config.primaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm transition-colors"
              >
                {config.primaryCtaText}
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/pricing/"
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-white border border-slate-300 text-xs font-bold text-[#0b1f3a] hover:bg-slate-50 transition-colors"
              >
                Compare All Plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Case Studies */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2">
                Verified Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a]">
                Related Case Studies
              </h2>
            </div>
            <Link
              href="/portfolio/"
              className="text-sm font-bold text-[#0b1f3a] hover:text-orange-600 inline-flex items-center gap-1"
            >
              All Projects <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayStudies.map((cs) => (
              <Link
                key={cs.slug}
                href={cs.href}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-orange-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {cs.imageUrl && (
                    <div className="relative h-40 w-full bg-slate-100">
                      <Image
                        src={cs.imageUrl}
                        alt={cs.client}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-orange-600 mb-1">
                      {cs.industry}
                    </div>
                    <h3 className="text-base font-extrabold text-[#0b1f3a] mb-2">{cs.client}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">{cs.solution}</p>
                    <p className="text-xs font-semibold text-[#0b1f3a] bg-slate-50 p-2.5 rounded-lg border border-slate-200/70">
                      {cs.outcome}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQs */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-[#0b1f3a]"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-4 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Relevant CTA */}
      <section className="py-16 md:py-20 bg-[#0b1f3a] text-white text-center">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-3xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">{config.ctaTitle}</h2>
          <p className="text-base text-slate-300 mb-8">{config.ctaDescription}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href={config.primaryCtaHref}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm sm:text-base transition-colors"
            >
              {config.primaryCtaText}
              <ArrowRight size={17} />
            </Link>
            <Link
              href="/growth-assessment/"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm sm:text-base transition-colors"
            >
              Take Growth Assessment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
