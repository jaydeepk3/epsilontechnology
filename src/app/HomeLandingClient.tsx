'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Award,
  AlertCircle,
  Layers,
  Target,
  MessageSquare,
  BarChart3,
  Globe,
  Cpu,
  ChevronDown,
  Stethoscope,
  ShoppingCart,
  Building2,
  Rocket,
  ShieldCheck,
  ExternalLink,
  Workflow,
  Users,
  Sparkles,
  Check,
  XCircle,
} from 'lucide-react';
import {
  BRAND,
  VERIFIED_STATS,
  CLIENT_LOGOS,
  GROWTH_LOOP_STAGES,
  PRODUCTIZED_SOLUTIONS,
  MARKETING_PLANS,
  AUTOREPLYHUB_FEATURES,
  VERIFIED_CASE_STUDIES,
  HOME_FAQS,
} from '@/config/site';
import { trackConversionEvent } from '@/lib/tracking';

const ecosystemNodes = [
  {
    title: 'Acquisition Channels',
    subtitle: 'Meta Ads · SEO · AEO · Local Maps',
    icon: Target,
  },
  {
    title: 'Conversion Assets',
    subtitle: 'Websites · Landing Pages · Forms',
    icon: Globe,
  },
  {
    title: 'AutoReplyHub',
    subtitle: 'WhatsApp API · Chatbots · Routing',
    icon: MessageSquare,
  },
  {
    title: 'CRM & Follow-Up',
    subtitle: 'Qualification · Pipelines · Workflows',
    icon: Workflow,
  },
  {
    title: 'Analytics & CAPI',
    subtitle: 'Server-Side Tracking · KPI Reporting',
    icon: BarChart3,
  },
];

const businessProblems = [
  'You have a website, but it doesn’t generate enough enquiries.',
  'You run advertisements, but leads don’t convert.',
  'You receive enquiries, but follow-ups are inconsistent.',
  'Your competitors are more visible on Google and AI search.',
  'You spend too much time managing repetitive tasks.',
  'You work with multiple vendors without clear accountability.',
];

const acquisitionJourneySteps = [
  'Advertisement or Organic Search',
  'Landing Page',
  'WhatsApp or Lead Form',
  'Automated Qualification',
  'CRM',
  'Follow-up',
  'Sales or Appointments',
  'Remarketing',
];

const acquisitionKpis = [
  { name: 'Cost per lead', desc: 'Track media efficiency across campaigns and channels.' },
  { name: 'Qualified enquiries', desc: 'Filter out low-intent clicks before your team follows up.' },
  { name: 'Lead response time', desc: 'Respond in seconds via AutoReplyHub instead of hours.' },
  { name: 'Conversion rate', desc: 'Measure landing page and follow-up stage drop-offs.' },
  { name: 'Customer acquisition cost', desc: 'Connect ad spend and retainer cost to closed deals.' },
  { name: 'Return on ad spend', desc: 'Tracked server-side where transaction data is measurable.' },
];

const industries = [
  {
    title: 'Doctors & Hospitals',
    icon: Stethoscope,
    href: '/doctor-marketing/',
    points: [
      'Healthcare websites',
      'Digital visibility',
      'Patient enquiry management',
      'Compliance-conscious marketing and automation',
    ],
  },
  {
    title: 'eCommerce Brands',
    icon: ShoppingCart,
    href: '/ecommerce-growth/',
    points: [
      'Shopify and WooCommerce development',
      'Performance marketing',
      'Conversion optimization',
      'Customer retention',
    ],
  },
  {
    title: 'Local & Service Businesses',
    icon: Building2,
    href: '/local-business-growth/',
    points: [
      'Local visibility',
      'Google Business Profile',
      'Customer acquisition',
      'WhatsApp automation',
    ],
  },
  {
    title: 'Startups & Enterprises',
    icon: Rocket,
    href: '/custom-saas-development/',
    points: [
      'Mobile application development',
      'Custom software',
      'SaaS platforms',
      'Business workflow automation',
    ],
  },
];

const differentiators = [
  {
    title: 'Marketing and software development under one roof',
    desc: 'Your campaigns, landing pages, CRM pipelines, and custom applications are built by one integrated team—eliminating vendor handoff gaps.',
  },
  {
    title: 'Proprietary SaaS products',
    desc: 'We build and operate our own software, including AutoReplyHub, giving clients proven automation infrastructure rather than stitched-together third-party tools.',
  },
  {
    title: 'Connected customer acquisition systems',
    desc: 'Every ad click, search visit, and WhatsApp message flows into a single trackable pipeline from first touch to follow-up.',
  },
  {
    title: 'Transparent monthly pricing',
    desc: 'Clear INR retainers starting at ₹15,000/month for marketing and ₹1,499/month for AutoReplyHub, with separate ad spend disclosure.',
  },
  {
    title: 'Technology ownership and clear commercial terms',
    desc: 'When we build your custom website, mobile app, eCommerce store, or SaaS platform, you own your custom source code.',
  },
  {
    title: 'Measurable performance reporting',
    desc: 'Server-side Meta CAPI, GA4, and CRM attribution show what is actually driving qualified enquiries and conversions.',
  },
  {
    title: 'Long-term business partnerships',
    desc: 'Over 7+ years and 100+ delivered projects across India, UAE, UK, USA, and Canada, we focus on sustainable operational value.',
  },
];

const whiteLabelCapabilities = [
  'White-label WhatsApp automation',
  'White-label SaaS platforms',
  'Website development partnerships',
  'Mobile application development partnerships',
  'Custom software development',
  'Source code licensing for eligible products',
];

export default function HomeLandingClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-orange-600 selection:text-white overflow-x-hidden">
      {/* ─── SECTION 1: HERO ────────────────────────────────────────────────── */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200/80 overflow-hidden">
        <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-[#0b1f3a]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left: Messaging & CTAs */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b1f3a]/5 border border-[#0b1f3a]/15 text-[#0b1f3a] font-bold text-xs tracking-widest uppercase mb-5"
              >
                TECHNOLOGY. GROWTH. AUTOMATION.
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#0b1f3a] leading-[1.12] tracking-tight mb-6"
              >
                Your Business Needs More Than Marketing.{' '}
                <span className="text-orange-600">It Needs a Growth System.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mb-8"
              >
                We build customer acquisition systems, automate business operations and develop digital products that help businesses grow, convert and scale.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="flex flex-col sm:flex-row gap-3.5 mb-8"
              >
                <a
                  href="#solutions"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-600/20 transition-all"
                >
                  Explore Growth Solutions
                  <ArrowRight size={18} />
                </a>
                <Link
                  href="/contacts/"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#0b1f3a] border border-slate-300 font-bold text-sm sm:text-base transition-all"
                >
                  Discuss Your Project
                </Link>
              </motion.div>

              {/* Verified Meta Partner Pill */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/meta-certified-partner/"
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-orange-300 transition-colors text-xs font-bold text-slate-800"
                >
                  <Award className="w-4 h-4 text-orange-600 shrink-0" />
                  <span>Meta Ads Partner — Excellence Impact Leader</span>
                </Link>
                <span className="text-xs font-semibold text-slate-500">
                  Serving India, UAE, UK, USA &amp; Canada
                </span>
              </div>
            </div>

            {/* Right: Connected Business Growth Ecosystem Visual */}
            <div className="lg:col-span-5">
              <div className="bg-[#0b1f3a] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center justify-between border-b border-slate-700/70 pb-4 mb-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400">
                      System Architecture
                    </p>
                    <h2 className="text-lg font-bold text-white mt-0.5">
                      Connected Growth Ecosystem
                    </h2>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-slate-200 border border-white/10">
                    Unified Pipeline
                  </span>
                </div>

                <div className="space-y-3">
                  {ecosystemNodes.map((node, idx) => (
                    <div
                      key={node.title}
                      className="flex items-center gap-3.5 p-3 rounded-xl bg-white/5 border border-white/10"
                    >
                      <div className="w-9 h-9 rounded-lg bg-orange-600/20 border border-orange-500/30 flex items-center justify-center shrink-0">
                        <node.icon className="w-4 h-4 text-orange-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-white leading-tight">{node.title}</div>
                        <div className="text-xs text-slate-300 mt-0.5">{node.subtitle}</div>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">0{idx + 1}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-700/70 flex items-center justify-between text-xs text-slate-300">
                  <span>Marketing + Software + Automation</span>
                  <Link
                    href="/growth-assessment/"
                    className="text-orange-400 hover:text-orange-300 font-bold inline-flex items-center gap-1"
                  >
                    Assess Your Stack <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Verified Statistics & Client Logos Strip */}
          <div className="mt-14 pt-10 border-t border-slate-200">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mb-10">
              {VERIFIED_STATS.map((stat) => (
                <div key={stat.label} className="text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a]">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                Trusted by Businesses, Hospitals &amp; Organizations
              </p>
              <div className="flex flex-wrap items-center gap-6 md:gap-8">
                {CLIENT_LOGOS.map((logo) => (
                  <div
                    key={logo.name}
                    className="relative h-9 w-24 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all"
                    title={logo.name}
                  >
                    <Image
                      src={logo.src}
                      alt={logo.name}
                      fill
                      className="object-contain"
                      sizes="96px"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 2: BUSINESS PROBLEMS ───────────────────────────────────── */}
      <section className="py-20 md:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
              The Disconnection Problem
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] tracking-tight mb-4">
              Your Digital Tools Are Working. But Are They Working Together?
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Most businesses invest in disconnected websites, ads, and chat tools—losing enquiries in the gaps between them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {businessProblems.map((problem) => (
              <div
                key={problem}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex items-start gap-3.5"
              >
                <AlertCircle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <p className="text-slate-800 font-semibold text-[15px] leading-snug">{problem}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#0b1f3a] text-white rounded-2xl px-6 py-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-base md:text-lg font-bold text-center md:text-left">
              Epsilon connects your marketing, technology and automation into one measurable growth system.
            </p>
            <Link
              href="/growth-assessment/"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm transition-colors"
            >
              Find Your Growth Solution
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SECTION 3: THE EPSILON GROWTH LOOP ─────────────────────────────── */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
              Our Operating Framework
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] tracking-tight mb-4">
              The Epsilon Growth Loop
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Six connected stages that turn attention into qualified conversations, closed business, and repeat customers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GROWTH_LOOP_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="relative rounded-2xl p-6 bg-slate-50 border border-slate-200/80 hover:border-orange-300 hover:bg-white transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#0b1f3a] text-white">
                    Stage {stage.step}
                  </span>
                  <span className="text-xs font-bold text-orange-600">{stage.title}</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0b1f3a] mb-1.5">{stage.title}</h3>
                <p className="text-xs font-bold text-orange-700 mb-3">{stage.channels}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: PRODUCTIZED BUSINESS SOLUTIONS ──────────────────────── */}
      <section id="solutions" className="py-20 md:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
              Outcome-Focused Solutions
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] tracking-tight mb-4">
              Choose What You Want to Achieve.
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Select the growth system, managed service, SaaS product, or custom software solution aligned with your business stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCTIZED_SOLUTIONS.map((sol) => (
              <div
                key={sol.id}
                className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-lg hover:border-orange-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-extrabold text-slate-400 tracking-widest">
                      {sol.number}
                    </span>
                    {sol.badge && (
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                        {sol.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0b1f3a] mb-2">{sol.title}</h3>
                  <p className="text-sm font-semibold text-slate-700 mb-3">{sol.audience}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{sol.summary}</p>

                  <ul className="space-y-2 mb-6">
                    {sol.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Pricing Model: <span className="text-[#0b1f3a]">{sol.pricingModel}</span>
                  </div>
                  <Link
                    href={sol.href}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0b1f3a] hover:bg-orange-600 text-white font-bold text-sm transition-colors"
                  >
                    {sol.ctaText}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: FLAGSHIP CUSTOMER ACQUISITION SYSTEM ────────────────── */}
      <section className="py-20 md:py-24 bg-[#0b1f3a] text-white border-b border-slate-800">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-3">
              Flagship Growth Solution
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              More Leads Are Not Enough. You Need a System That Converts Them.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Instead of running isolated ad campaigns, Epsilon builds and manages the entire customer acquisition pipeline—from traffic and landing pages to automated WhatsApp qualification, CRM tracking, and follow-up.
            </p>
          </div>

          {/* Complete Customer Acquisition Journey */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-5">
              End-to-End Customer Acquisition Journey
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {acquisitionJourneySteps.map((step, i) => (
                <div key={step} className="flex items-center gap-2.5">
                  <div className="px-3.5 py-2.5 rounded-xl bg-[#071426] border border-slate-700 text-xs sm:text-sm font-bold text-white">
                    {step}
                  </div>
                  {i < acquisitionJourneySteps.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-orange-400 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Business KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {acquisitionKpis.map((kpi) => (
              <div key={kpi.name} className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-base font-bold text-white mb-1">{kpi.name}</h3>
                <p className="text-sm text-slate-300">{kpi.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4">
            <p className="text-xs text-slate-400 max-w-xl">
              Performance depends on industry, offer, ad budget, and sales follow-up execution. We focus on transparent tracking and measurable pipeline improvements rather than guaranteed sales claims.
            </p>
            <Link
              href="/customer-acquisition-system/"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm transition-colors shadow-lg shadow-orange-600/20"
            >
              Build My Customer Acquisition System
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SECTION 6: AUTOREPLYHUB SAAS SHOWCASE ──────────────────────────── */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
                BUILT BY EPSILON TECHNOLOGY
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] tracking-tight mb-4">
                Turn WhatsApp Into Your Business Growth Engine.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-6">
                Manage customer conversations, automate replies, capture leads and run WhatsApp campaigns using one platform.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mb-6">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Entry-Level SaaS Plan
                </div>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="text-3xl font-extrabold text-[#0b1f3a]">₹1,499</span>
                  <span className="text-sm font-semibold text-slate-600">/month</span>
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Official Meta WhatsApp Business API messaging charges, wallet top-ups, applicable taxes, and plan-specific usage limits apply separately.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={BRAND.autoreplyhubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('autoreplyhub_outbound_click', { location: 'homepage' })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm transition-colors"
                >
                  Explore AutoReplyHub
                  <ExternalLink size={15} />
                </a>
                <Link
                  href="/autoreplyhub/"
                  onClick={() => trackConversionEvent('demo_request', { source: 'homepage_autoreplyhub' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#0b1f3a] border border-slate-300 font-bold text-sm transition-colors"
                >
                  Request a Demo
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0b1f3a]">
                      Verified Platform Capabilities
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Built for sales teams, clinics, eCommerce stores, and service businesses
                    </p>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-100 text-orange-800">
                    autoreplyhub.in
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {AUTOREPLYHUB_FEATURES.map((feat) => (
                    <div
                      key={feat.title}
                      className="bg-white p-4 rounded-xl border border-slate-200/80"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-1" />
                        <div>
                          <h4 className="text-sm font-bold text-[#0b1f3a]">{feat.title}</h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {feat.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 7: TRANSPARENT MONTHLY PRICING ──────────────────────────── */}
      <section className="py-20 md:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
              Transparent Monthly Retainers
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] tracking-tight mb-4">
              Managed Digital Marketing Plans
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Clear monthly packages with defined deliverables—no hidden fees or vague promises.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-8">
            {MARKETING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${
                  plan.recommended
                    ? 'bg-[#0b1f3a] text-white border-2 border-orange-500 shadow-2xl relative'
                    : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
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
                      className={`text-sm font-medium ${
                        plan.recommended ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={`text-sm mb-6 leading-relaxed ${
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

          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
              <strong>Important Commercial Note:</strong> Advertising budgets (Meta Ads / Google Ads), official WhatsApp messaging usage charges, applicable taxes (GST), and additional on-site video or production costs are separate where applicable.
            </p>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contacts/?region=international"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-orange-500 text-xs font-bold text-[#0b1f3a] transition-colors"
              >
                Request International Pricing
              </Link>
              <Link
                href="/pricing/"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0b1f3a] transition-colors"
              >
                View Full Pricing Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 8: INDUSTRIES WE HELP ──────────────────────────────────── */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
              Industry Verticals
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] tracking-tight mb-4">
              Different Businesses. Different Challenges. Connected Solutions.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind) => (
              <Link
                key={ind.title}
                href={ind.href}
                className="group bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-orange-300 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#0b1f3a] group-hover:bg-orange-600 text-white flex items-center justify-center mb-5 transition-colors">
                    <ind.icon size={20} />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0b1f3a] mb-4">{ind.title}</h3>
                  <ul className="space-y-2.5 mb-6">
                    {ind.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b1f3a] group-hover:text-orange-600">
                  Explore Solutions <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 9: CASE STUDIES ────────────────────────────────────────── */}
      <section className="py-20 md:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
                Verified Portfolio &amp; Outcomes
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] tracking-tight">
                Real Businesses. Real Solutions. Real Results.
              </h2>
            </div>
            <Link
              href="/portfolio/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b1f3a] hover:text-orange-600 transition-colors"
            >
              View All Case Studies <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {VERIFIED_CASE_STUDIES.map((cs) => (
              <div
                key={cs.slug}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {cs.imageUrl && (
                    <div className="relative h-44 w-full bg-slate-100 border-b border-slate-100">
                      <Image
                        src={cs.imageUrl}
                        alt={`${cs.client} — ${cs.category}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                        {cs.industry}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">{cs.country}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0b1f3a] mb-3">{cs.client}</h3>

                    <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                      <p>
                        <strong className="text-slate-900">Challenge:</strong> {cs.challenge}
                      </p>
                      <p>
                        <strong className="text-slate-900">Solution:</strong> {cs.solution}
                      </p>
                      <p>
                        <strong className="text-slate-900">Strategy:</strong> {cs.strategy}
                      </p>
                      <p className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 text-[#0b1f3a] font-semibold">
                        Outcome: {cs.outcome}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-5">
                  <Link
                    href={cs.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b1f3a] hover:text-orange-600"
                  >
                    Read Case Study <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 10: WHY EPSILON IS DIFFERENT ───────────────────────────── */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
              Why Epsilon Technology
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] tracking-tight mb-4">
              We Don’t Just Run Campaigns. We Build Growth Systems.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((diff) => (
              <div
                key={diff.title}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80"
              >
                <ShieldCheck className="w-6 h-6 text-orange-600 mb-3" />
                <h3 className="text-base font-extrabold text-[#0b1f3a] mb-2">{diff.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{diff.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 11: WHITE-LABEL SOLUTIONS ──────────────────────────────── */}
      <section className="py-20 md:py-24 bg-[#0b1f3a] text-white border-b border-slate-800">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-3">
                B2B Agency &amp; Technology Partnerships
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                Your Brand. Our Technology.
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
                Partner with Epsilon Technology to deliver WhatsApp automation, SaaS platforms, websites, mobile applications, and custom software under your own brand—with faster delivery, reduced engineering overhead, and recurring revenue opportunities.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {whiteLabelCapabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/white-label/"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm transition-colors shadow-lg shadow-orange-600/20"
              >
                Become a White-Label Partner
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4">
                <h3 className="text-lg font-bold text-white">Built for Partners Who Want To:</h3>
                {[
                  {
                    title: 'Ship Faster Without Hiring Full Dev Teams',
                    desc: 'Leverage our production-tested engineering and SaaS infrastructure.',
                  },
                  {
                    title: 'Build Recurring SaaS & Retainer Revenue',
                    desc: 'Offer branded WhatsApp automation and software subscriptions to your clients.',
                  },
                  {
                    title: 'License Eligible Source Code',
                    desc: 'Deploy under your own domain, branding, and commercial terms.',
                  },
                ].map((item) => (
                  <div key={item.title} className="p-4 rounded-xl bg-[#071426] border border-slate-800">
                    <div className="text-sm font-bold text-white">{item.title}</div>
                    <div className="text-xs text-slate-300 mt-1">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 12: FREQUENTLY ASKED QUESTIONS ─────────────────────────── */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
              Clarity &amp; Policies
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f3a] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-[#0b1f3a] hover:bg-slate-50 transition-colors"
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

      {/* ─── SECTION 13: FINAL CTA ──────────────────────────────────────────── */}
      <section className="py-20 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0b1f3a] tracking-tight mb-5">
            What Is Stopping Your Business From Growing?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Tell us your business goals. We&apos;ll help you identify the right combination of marketing, technology and automation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/growth-assessment/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-600/20 transition-all"
            >
              Get My Business Growth Assessment
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/contacts/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-slate-100 text-[#0b1f3a] border border-slate-300 font-bold text-sm sm:text-base transition-all"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
