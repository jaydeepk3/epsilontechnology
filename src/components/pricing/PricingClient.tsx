'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, CheckCircle2, Globe } from 'lucide-react';
import { MARKETING_PLANS } from '@/config/site';
import { trackConversionEvent } from '@/lib/tracking';

export function PricingClient() {
  useEffect(() => {
    trackConversionEvent(
      'pricing_page_view',
      { page_name: 'pricing' },
      { oncePerSessionKey: 'pricing_page_view' }
    );
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
            Transparent Commercial Models
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0b1f3a] tracking-tight mb-4">
            Clear Monthly Plans &amp; Productized Solutions
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Predictable monthly retainers for managed marketing and WhatsApp automation, alongside structured setup + retainer or project-based engagements.
          </p>
        </div>

        {/* Digital Marketing Plans */}
        <div className="mb-12">
          <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-6 text-center">
            Managed Digital Marketing Plans (INR)
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {MARKETING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 flex flex-col justify-between ${
                  plan.recommended
                    ? 'bg-[#0b1f3a] text-white border-2 border-orange-500 shadow-2xl'
                    : 'bg-slate-50 text-slate-900 border border-slate-200'
                }`}
              >
                <div>
                  {plan.recommended && (
                    <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-orange-600 text-white mb-4">
                      Recommended
                    </span>
                  )}
                  <h3 className="text-xl font-extrabold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-4xl font-extrabold">{plan.priceInr}</span>
                    <span
                      className={`text-sm ${
                        plan.recommended ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={`text-sm mb-6 ${
                      plan.recommended ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {plan.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.recommended ? 'text-orange-400' : 'text-orange-600'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/growth-assessment/?plan=${plan.id}`}
                  onClick={() =>
                    trackConversionEvent('plan_selected', {
                      plan_name: plan.name,
                      value: plan.id === 'starter' ? 15000 : plan.id === 'growth' ? 20000 : 25000,
                    })
                  }
                  className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-bold text-sm transition-colors ${
                    plan.recommended
                      ? 'bg-orange-600 hover:bg-orange-500 text-white'
                      : 'bg-[#0b1f3a] hover:bg-orange-600 text-white'
                  }`}
                >
                  Choose Your Plan
                  <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs sm:text-sm text-slate-600">
            <strong>Commercial Disclosures:</strong> Advertising budgets (Meta Ads / Google Ads), official WhatsApp messaging usage charges, applicable taxes (GST), and additional on-site production costs are billed separately where applicable. Plans are structured with defined deliverable limits and are not unlimited.
          </div>
        </div>

        {/* AutoReplyHub & Other Models */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 flex flex-col justify-between">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-100 text-orange-800 mb-3">
                Proprietary SaaS
              </span>
              <h3 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
                AutoReplyHub — WhatsApp Automation
              </h3>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-3xl font-extrabold text-[#0b1f3a]">₹1,499</span>
                <span className="text-sm text-slate-600">/month starting</span>
              </div>
              <p className="text-sm text-slate-600 mb-5">
                Official WhatsApp Business API integration, embedded signup, chatbot builder, Excel contact uploads, bulk campaigns, Lead CRM, and automated follow-ups. Meta conversation/messaging charges and plan limits apply separately.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/autoreplyhub/"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm"
              >
                Explore AutoReplyHub <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 flex flex-col justify-between">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0b1f3a] text-white mb-3">
                Systems &amp; Engineering
              </span>
              <h3 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
                Acquisition Systems &amp; Custom Development
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Tailored commercial models based on technical architecture and growth scope:
              </p>
              <ul className="space-y-2 text-sm text-slate-700 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Customer Acquisition &amp; eCommerce Growth:</strong> Setup fee + monthly retainer
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>SEO &amp; AEO Visibility:</strong> Monthly retainer
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Websites, Mobile Apps, eCommerce &amp; Custom SaaS:</strong> Project-based with full source code ownership
                  </span>
                </li>
              </ul>
            </div>
            <Link
              href="/growth-assessment/"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0b1f3a] hover:bg-orange-600 text-white font-bold text-sm transition-colors"
            >
              Get a Scoped Proposal <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* International Pricing */}
        <div className="rounded-3xl bg-[#0b1f3a] text-white p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-600/20 border border-orange-500/30 flex items-center justify-center shrink-0">
              <Globe className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold mb-1">
                Operating Outside India? (UAE, UK, USA, Canada)
              </h3>
              <p className="text-sm text-slate-300 max-w-2xl">
                We work with international businesses and agencies. Request a custom USD, AED, or GBP commercial proposal tailored to your region and deliverables.
              </p>
            </div>
          </div>
          <Link
            href="/contacts/?region=international"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm transition-colors"
          >
            Request International Pricing
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
