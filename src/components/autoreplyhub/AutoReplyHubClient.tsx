'use client';

import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Contact,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  Loader2,
  Megaphone,
  MessageSquare,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { BRAND } from '@/config/site';
import { trackConversionEvent } from '@/lib/tracking';
import { trackMetaCapiEvent } from '@/lib/meta-capi';

type BillingCycle = 'monthly' | 'quarterly' | 'halfYearly' | 'yearly';

const BILLING_OPTIONS: {
  id: BillingCycle;
  label: string;
  badge?: string;
  months: number;
  suffix: string;
}[] = [
  { id: 'monthly', label: 'Monthly', months: 1, suffix: 'monthly' },
  { id: 'quarterly', label: 'Quarterly', badge: 'Up to 11% off', months: 3, suffix: 'quarterly' },
  { id: 'halfYearly', label: 'Half-yearly', badge: 'Up to 21% off', months: 6, suffix: 'half-yearly' },
  { id: 'yearly', label: 'Yearly', badge: 'Up to 31% off', months: 12, suffix: 'yearly' },
];

const PLANS = [
  {
    name: 'Starter',
    tagline: 'For small businesses launching official WhatsApp automation',
    recommended: false,
    prices: { monthly: 999, quarterly: 2799, halfYearly: 5299, yearly: 9999 },
    highlights: [
      '1 WhatsApp number',
      '2 team members',
      '3 chatbot flows',
      '100 monthly AI replies',
    ],
    included: [
      'Bulk campaigns, templates, reports, catalogue, shared inbox & chatbot automation',
    ],
    excluded: [
      'Leads CRM & Chat assignment',
      'Developer API, Shopify, WooCommerce & Instagram',
    ],
    onboarding: 'Guided onboarding',
    support: 'WhatsApp support',
    cta: 'Get Started with Starter',
  },
  {
    name: 'Growth',
    tagline: 'For growing teams needing Leads CRM, assignment & integrations',
    recommended: true,
    prices: { monthly: 1799, quarterly: 4799, halfYearly: 8499, yearly: 14999 },
    highlights: [
      '1 WhatsApp number',
      '5 team members',
      '10 chatbot flows',
      '250 monthly AI replies',
    ],
    included: [
      'Bulk campaigns, templates, reports, catalogue, shared inbox & chatbot automation',
      'Leads CRM & Chat assignment',
      'Developer API, Shopify, WooCommerce & Instagram',
    ],
    excluded: [],
    onboarding: 'Assisted onboarding with 1 chatbot and 5 templates',
    support: 'Priority WhatsApp and call support',
    cta: 'Get Started with Growth',
  },
  {
    name: 'Pro',
    tagline: 'For high-volume brands, multi-number teams & agencies',
    recommended: false,
    prices: { monthly: 2999, quarterly: 7999, halfYearly: 13999, yearly: 24999 },
    highlights: [
      '3 WhatsApp numbers',
      '15 team members',
      'Unlimited chatbot flows',
      '500 monthly AI replies',
    ],
    included: [
      'Bulk campaigns, templates, reports, catalogue, shared inbox & chatbot automation',
      'Leads CRM & Chat assignment',
      'Developer API, Shopify, WooCommerce & Instagram',
    ],
    excluded: [],
    onboarding: 'Assisted onboarding with 3 chatbots, 10 templates & 2 hours of training',
    support: 'Dedicated account manager',
    cta: 'Get Started with Pro',
  },
];

const PROBLEMS_SOLVED = [
  {
    title: 'Missed Customer Enquiries After Hours',
    desc: 'Leads message on WhatsApp at night or during peak hours and move to competitors when replies take hours.',
  },
  {
    title: 'Scattered Chats on Personal Phones',
    desc: 'Sales and support staff reply from individual phones with no central visibility, assignment, or audit trail.',
  },
  {
    title: 'Unstructured Bulk Outreach',
    desc: 'Sending ad-hoc messages without approved templates or campaign reporting leads to poor delivery and wasted spend.',
  },
  {
    title: 'No Lead Tracking from Ads to Closure',
    desc: 'Ad clicks and website enquiries land in chat threads without status tracking, follow-up tasks, or CRM context.',
  },
];

const PLATFORM_FEATURES = [
  {
    icon: Bot,
    title: 'AI Chatbot & Post-Reply Workflows',
    desc: 'Automate FAQs, lead qualification, post-reply workflows, and multilingual replies in English, Hindi, and Gujarati 24/7.',
  },
  {
    icon: Megaphone,
    title: 'Bulk Campaigns, Segmentation & Retries',
    desc: 'Use advanced audience filters and segmentation, upload Excel contacts, automate campaigns, and retry failed sends automatically.',
  },
  {
    icon: FileText,
    title: 'Interactive Templates (Carousels & Forms)',
    desc: 'Create and manage interactive WhatsApp templates including carousels, WhatsApp forms, media headers, and multiple buttons.',
  },
  {
    icon: BarChart3,
    title: 'Click, Conversion & Campaign Reports',
    desc: 'Track campaign clicks, conversions, and real-time sent, delivered, read, and failed counts for every broadcast.',
  },
  {
    icon: ShoppingBag,
    title: 'Shopify Abandoned Checkout & Catalogue',
    desc: 'Run Shopify abandoned checkout recovery and win-back campaigns, plus showcase product catalogues inside WhatsApp.',
  },
  {
    icon: Users,
    title: 'WhatsApp & Instagram Shared Inbox',
    desc: 'Collaborate across 2 to 15+ team members on WhatsApp and Instagram shared inboxes with role-based access (on applicable plans).',
  },
  {
    icon: Contact,
    title: 'Leads CRM & Chat Assignment',
    desc: 'Track lead stages, assign conversations to team members, and manage follow-ups (Growth & Pro).',
  },
  {
    icon: Code2,
    title: 'Developer API & Webhooks',
    desc: 'Trigger WhatsApp notifications from your ERP, CRM, or website forms via REST API (Growth & Pro).',
  },
  {
    icon: GitBranch,
    title: 'Campaign Automation & Sequences',
    desc: 'Build multi-step post-reply workflows, drip sequences, and smart list follow-ups tailored to customer responses.',
  },
];

const ONBOARDING_STEPS = [
  {
    step: '1. Connect Your Official Number',
    desc: 'Link your business phone number to the official WhatsApp Business API with ₹0 setup fee and onboarding guidance from our team.',
  },
  {
    step: '2. Set Up AI Chatbot & Templates',
    desc: 'Configure your AI assistant, keyword flows, product catalogue, and approved message templates in English, Hindi, or Gujarati.',
  },
  {
    step: '3. Launch Campaigns & Convert Leads',
    desc: 'Send bulk broadcasts, collaborate in your shared team inbox, and track every enquiry through campaign reports and Leads CRM.',
  },
];

const INDUSTRIES = [
  {
    name: 'Doctors & Hospitals',
    desc: 'Automate clinic timings, appointment enquiries, and administrative patient support.',
  },
  {
    name: 'Ecommerce & Shopify',
    desc: 'Sync Shopify orders, send order updates, and share product catalogues on WhatsApp.',
  },
  {
    name: 'Retail & Showrooms',
    desc: 'Drive store walk-ins, festive offers, and instant product enquiries across India.',
  },
  {
    name: 'Manufacturers & Distributors',
    desc: 'Manage dealer enquiries, bulk price lists, and dispatch updates from one inbox.',
  },
  {
    name: 'Education & Coaching',
    desc: 'Handle admission enquiries, batch schedules, fee reminders, and student follow-ups.',
  },
  {
    name: 'Real Estate',
    desc: 'Qualify buyer budgets, share project brochures, and schedule site visits automatically.',
  },
  {
    name: 'Jewellery Businesses',
    desc: 'Showcase collections, book showroom appointments, and send festive launch alerts.',
  },
  {
    name: 'Agriculture & Agro',
    desc: 'Support dealers and farmers in regional languages with product guidance and dispatch alerts.',
  },
  {
    name: 'Digital Marketing Agencies',
    desc: 'Manage client WhatsApp campaigns, lead capture, and multi-number workflows.',
  },
];

const MESSAGE_RATES = [
  {
    type: 'Marketing',
    rate: '₹0.90',
    unit: '/ message',
    desc: 'Promotional offers, product launches, festival broadcasts, and re-engagement campaigns.',
  },
  {
    type: 'Utility',
    rate: '₹0.20',
    unit: '/ message',
    desc: 'Order confirmations, appointment reminders, invoices, and delivery status updates.',
  },
  {
    type: 'Authentication',
    rate: '₹0.20',
    unit: '/ message',
    desc: 'One-time passcodes (OTPs) and account verification messages.',
  },
  {
    type: 'AI Chat Automation',
    rate: '₹1.00',
    unit: '/ chat',
    desc: '₹1.00 deducted per new customer AI chat automation (₹999 wallet recharge = 999 AI chats; repeat replies to the same customer are ₹0).',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Leads from our Meta ads used to wait hours for a reply. With AutoReplyHub AI replies and follow-up flows, enquiries get instant responses and our sales team closes faster.',
    author: 'Dharti Agro',
    role: 'Agricultural Products • Junagadh',
  },
  {
    quote:
      'Patient enquiries arrive round the clock. AutoReplyHub shares clinic timings and appointment enquiry steps automatically, cutting our front-desk phone load in half.',
    author: 'Dr. Bhadja Homeopathy',
    role: 'Healthcare & Clinic • Rajkot',
  },
  {
    quote:
      'Public communication alerts and official broadcasts require dependable delivery and structured template workflows on the official WhatsApp Business API.',
    author: 'Gujarat Police Department',
    role: 'Public Helpline & Awareness',
  },
  {
    quote:
      'Daily darshan updates and festival announcements reach devotees cleanly using approved WhatsApp templates with clear campaign delivery reports.',
    author: 'Shree Swaminarayan Temple',
    role: 'Trust & Devotee Services',
  },
  {
    quote:
      'Distributor order follow-ups are much faster with our shared team inbox. Our sales team collaborates on one official WhatsApp number without confusion.',
    author: 'Bovican (JM Veterinary)',
    role: 'Veterinary & Pharmaceuticals',
  },
  {
    quote:
      'Booking enquiries and customer follow-ups are organized in one place, helping our showroom convert more enquiries into store visits.',
    author: 'Royal Optical Mall',
    role: 'Retail Showroom • Junagadh',
  },
];

const FAQS = [
  {
    q: 'Is AutoReplyHub an official Meta partner using the WhatsApp Business API?',
    a: 'Yes. AutoReplyHub (by Epsilon Technology) is an Official Meta Tech Provider built on the official WhatsApp Business API (Cloud API) with Meta Embedded Signup. Your WhatsApp Business Account (WABA) remains owned by your own Meta Business Manager with full number portability, direct API/webhook access, Meta-approved templates, opt-in broadcasts, and multi-agent shared team inboxes.',
  },
  {
    q: 'What are the subscription plans and is there a setup fee?',
    a: 'AutoReplyHub offers Starter (₹999/month) as an accessible starting plan, Growth (₹1,799/month, Recommended), Pro (₹2,999/month), and Custom Enterprise plans for high-volume teams. Starter, Growth, and Pro have a ₹0 setup fee and exclude 18% GST. Quarterly, half-yearly, and yearly billing options are also available.',
  },
  {
    q: 'How are WhatsApp message & AI chat automation charges billed?',
    a: 'WhatsApp message charges are separate from your subscription plan: ₹0.90 per Marketing message, ₹0.20 per Utility message, and ₹0.20 per Authentication message (excluding 18% GST). AI chat automation deducts ₹1.00 per new customer chat (so ₹999 wallet recharge gives 999 AI chats).',
  },
  {
    q: 'Do you offer a free trial?',
    a: 'No, AutoReplyHub does not offer a free trial. You can explore our interactive live WhatsApp demo or book a guided live demo with our team before subscribing.',
  },
  {
    q: 'Which languages does the AI chatbot and support team cover?',
    a: 'AutoReplyHub supports Gujarati, Hindi, and English for both AI chatbot replies and customer onboarding/support.',
  },
  {
    q: 'What happens to existing AutoReplyHub customers when new pricing launches?',
    a: 'Existing customers retain their agreed subscription pricing and features for 12 months. The Starter, Growth, and Pro pricing structure applies to new customers.',
  },
];

const TRUST_CLIENTS = [
  'Gujarat Police',
  'Dharti Agro',
  'Swaminarayan Temple',
  'Dr. Bhadja Homeopathy',
  'Bovican',
  'Royal Optical Mall',
];

export function AutoReplyHubClient() {
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    email: '',
    phone: '',
    useCase: 'Lead Qualification & CRM',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const activeBilling = BILLING_OPTIONS.find((b) => b.id === billing)!;

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const eventId = `demo_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

    try {
      const [firstName, ...rest] = formData.name.trim().split(/\s+/);
      const res = await fetch('/api/contact-general/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName || formData.name,
          lastName: rest.join(' ') || '-',
          mobile: formData.phone,
          email: formData.email,
          message: `[AUTOREPLYHUB DEMO REQUEST] Business: ${formData.business} | Use Case: ${formData.useCase}`,
          eventId,
        }),
      });

      if (!res.ok) {
        setError('Unable to submit demo request. Please check your details.');
        setLoading(false);
        return;
      }

      trackConversionEvent('demo_request', { source: 'autoreplyhub_page' }, { skipMeta: true });
      trackMetaCapiEvent({
        eventName: 'Lead',
        eventId,
        user: {
          firstName,
          email: formData.email,
          phone: formData.phone,
        },
        customData: {
          content_name: 'AutoReplyHub Demo Request',
          lead_type: formData.useCase,
        },
      });
      setSubmitted(true);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 pt-28 pb-20">
      {/* Hero */}
      <section className="pb-16 border-b border-slate-200/80 bg-gradient-to-b from-blue-50/60 via-white to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 mb-6">
            <ShieldCheck size={14} className="text-blue-600" />
            Official Meta Tech Provider • WhatsApp Business API
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0b1f3a] tracking-tight mb-5 leading-tight">
            Turn WhatsApp Into Your Most Powerful Business Channel.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Automate customer conversations, generate leads, send marketing campaigns and manage customer relationships with AI-powered WhatsApp automation. Starting at{' '}
            <strong className="text-[#0b1f3a]">₹999/month</strong>.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3.5 mb-5">
            <a
              href={BRAND.autoreplyhubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('autoreplyhub_outbound_click', {
                  location: 'autoreplyhub_page_hero',
                })
              }
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/20 transition-all"
            >
              Get Started <ExternalLink size={16} />
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#0b1f3a] border border-slate-300 font-bold text-sm sm:text-base transition-all"
            >
              Book a Live Demo <ArrowRight size={16} />
            </a>
          </div>
          <p className="text-xs text-slate-500 font-medium mb-10">
            ₹0 Setup Fee • Plans excl. 18% GST • Built for businesses across India
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-2xl font-extrabold text-[#0b1f3a]">₹999/mo</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">Starter Plan</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-2xl font-extrabold text-[#0b1f3a]">₹0</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">Setup Fee</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-2xl font-extrabold text-[#0b1f3a]">3 Languages</div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">EN • HI • GU</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Strip */}
      <section className="py-10 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">
            Trusted by 20+ Businesses • Official Meta Tech Provider • Gujarati, Hindi &amp; English Support
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {TRUST_CLIENTS.map((client) => (
              <span
                key={client}
                className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs sm:text-sm font-bold text-[#0b1f3a] shadow-sm"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Problems Solved */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              Why Businesses Switch
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] mb-3">
              Business Problems AutoReplyHub Solves
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Stop losing leads to slow manual replies and disconnected WhatsApp numbers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROBLEMS_SOLVED.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl p-6 bg-slate-50 border border-slate-200/80"
              >
                <Zap className="w-5 h-5 text-orange-600 mb-3" />
                <h3 className="text-base font-extrabold text-[#0b1f3a] mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All-In-One Platform Capabilities */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              All-In-One Platform
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] mb-3">
              Everything You Need on Official WhatsApp Business API
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Run marketing campaigns, automate support, and manage leads from one unified workspace.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0b1f3a] mb-2">{feat.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How AutoReplyHub Works */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              Simple Onboarding
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] mb-3">
              How AutoReplyHub Works
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Go live with guided or assisted onboarding in three straightforward steps.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ONBOARDING_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl p-7 bg-slate-50 border border-slate-200"
              >
                <ShieldCheck className="w-6 h-6 text-blue-600 mb-3" />
                <h3 className="text-lg font-extrabold text-[#0b1f3a] mb-2">{s.step}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries & Shopify Integration */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              Built For Indian Industries
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] mb-3">
              Industry-Specific WhatsApp Solutions
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Explore tailored workflows, use cases, and templates for your business category across India.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.name}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
              >
                <h3 className="text-base font-extrabold text-[#0b1f3a] mb-2">{ind.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-[#0b1f3a] text-white p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-300 mb-2">
                Included in Growth &amp; Pro Plans
              </span>
              <h3 className="text-2xl font-extrabold mb-3">
                WhatsApp + Shopify Integration for D2C Brands
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                Connect your Shopify store with AutoReplyHub to capture orders and checkouts as leads, send timely utility updates (₹0.20/msg) and marketing broadcasts (₹0.90/msg), and share WhatsApp product catalogues directly inside chats.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-blue-200">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" /> Import Shopify orders &amp; checkouts into Leads CRM
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-400" /> Automate COD verification &amp; order confirmations
                </span>
              </div>
            </div>
            <a
              href="#demo"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors"
            >
              Book a Shopify Demo <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section id="pricing" className="py-16 md:py-20 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              Transparent Pricing
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0b1f3a] mb-3">
              Simple Plans That Grow With Your Business
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-8">
              Choose Monthly, Quarterly, Half-yearly, or Yearly billing. All prices exclude 18% GST.
            </p>

            {/* Billing Cycle Switcher */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
              {BILLING_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBilling(opt.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                    billing === opt.id
                      ? 'bg-white text-[#0b1f3a] shadow-sm'
                      : 'text-slate-600 hover:text-[#0b1f3a]'
                  }`}
                >
                  <span>{opt.label}</span>
                  {opt.badge && (
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                      {opt.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
            {PLANS.map((plan) => {
              const total = plan.prices[billing];
              const effectiveMonthly = Math.round(total / activeBilling.months);
              return (
                <div
                  key={plan.name}
                  className={`rounded-3xl p-6 flex flex-col justify-between relative ${
                    plan.recommended
                      ? 'bg-white border-2 border-blue-600 shadow-xl'
                      : 'bg-slate-50 border border-slate-200'
                  }`}
                >
                  {plan.recommended && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full shadow">
                      Recommended
                    </span>
                  )}
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0b1f3a] mb-1">{plan.name}</h3>
                    <p className="text-xs text-slate-600 mb-5 min-h-[32px]">{plan.tagline}</p>

                    <div className="mb-1">
                      <span className="text-3xl font-extrabold text-[#0b1f3a]">
                        ₹{effectiveMonthly.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-500 font-medium"> / month effective</span>
                    </div>
                    <p className="text-xs text-slate-600 font-semibold mb-1">
                      Total payable: ₹{total.toLocaleString('en-IN')} / {activeBilling.suffix}
                    </p>
                    <p className="text-[11px] text-slate-500 mb-5">
                      Excludes 18% GST • ₹0 Setup Fee
                    </p>

                    <ul className="space-y-2 text-xs text-slate-700 mb-5 border-t border-slate-200/80 pt-4">
                      {plan.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 font-bold text-[#0b1f3a]">
                          <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                      {plan.included.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                      {plan.excluded.map((exc) => (
                        <li key={exc} className="flex items-start gap-2 text-slate-400 line-through">
                          <span className="w-4 text-center shrink-0">—</span>
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="text-[11px] text-slate-600 space-y-1 mb-6 bg-white/80 rounded-xl p-3 border border-slate-200/70">
                      <div>
                        <strong>Onboarding:</strong> {plan.onboarding}
                      </div>
                      <div>
                        <strong>Support:</strong> {plan.support}
                      </div>
                    </div>
                  </div>

                  <a
                    href={BRAND.autoreplyhubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm text-center transition-all ${
                      plan.recommended
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20'
                        : 'bg-[#0b1f3a] hover:bg-slate-800 text-white'
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              );
            })}

            {/* Enterprise Card */}
            <div className="rounded-3xl p-6 bg-[#0b1f3a] text-white flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-extrabold mb-1">Enterprise</h3>
                <p className="text-xs text-slate-300 mb-5 min-h-[32px]">
                  Custom high-volume plans for large teams, agencies &amp; multi-brand operations
                </p>
                <div className="text-3xl font-extrabold mb-1">Custom</div>
                <p className="text-xs text-slate-300 mb-5">
                  Excludes 18% GST • Volume discounts available
                </p>
                <ul className="space-y-2 text-xs text-slate-200 mb-5 border-t border-white/10 pt-4">
                  <li className="flex items-start gap-2 font-bold">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>Custom (5+) WhatsApp numbers</span>
                  </li>
                  <li className="flex items-start gap-2 font-bold">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>Custom (25+) team members</span>
                  </li>
                  <li className="flex items-start gap-2 font-bold">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>Unlimited chatbot flows</span>
                  </li>
                  <li className="flex items-start gap-2 font-bold">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>Custom (5,000+) monthly AI replies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Dedicated solution engineer &amp; custom integrations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Dedicated account manager &amp; priority SLA</span>
                  </li>
                </ul>
              </div>
              <a
                href="#demo"
                className="w-full py-3 rounded-xl bg-white text-[#0b1f3a] hover:bg-slate-100 font-bold text-xs sm:text-sm text-center transition-all"
              >
                Contact Sales for Enterprise
              </a>
            </div>
          </div>

          {/* Add-ons & Ownership Note */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                Additional Team Member
              </div>
              <div className="text-lg font-extrabold text-[#0b1f3a]">
                ₹199 <span className="text-xs font-normal text-slate-500">/month (Growth &amp; Pro)</span>
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                Additional AI Replies
              </div>
              <div className="text-lg font-extrabold text-[#0b1f3a]">
                ₹1,000 <span className="text-xs font-normal text-slate-500">per 1,000 AI replies</span>
              </div>
            </div>
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                Official Meta Partner &amp; Ownership
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Your WABA stays under your own Meta Business Manager with full number portability.
              </p>
            </div>
          </div>

          {/* Message & AI Chat Pricing */}
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-7 md:p-9">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0b1f3a] mb-2">
                Simple, Transparent WhatsApp Message &amp; AI Chat Pricing
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Message &amp; AI chat automation charges are separate from your subscription plan and exclude 18% GST. Same rates across Starter, Growth &amp; Pro.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MESSAGE_RATES.map((r) => (
                <div key={r.type} className="bg-white rounded-2xl p-5 border border-slate-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                    {r.type}
                  </div>
                  <div className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
                    {r.rate} <span className="text-xs font-normal text-slate-500">{r.unit}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Stories */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              Customer Stories
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] mb-3">
              Trusted by 20+ Businesses Across India
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              See how clinics, retail showrooms, manufacturers, and institutions use AutoReplyHub.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="text-amber-500 text-sm mb-3">★★★★★</div>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">“{t.quote}”</p>
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#0b1f3a]">{t.author}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              Clear Answers
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600">
              Everything you need to know about AutoReplyHub plans, API messaging, and setup.
            </p>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0b1f3a]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Book a Live Demo */}
      <section id="demo" className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 bg-[#0b1f3a] text-white rounded-3xl p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-2">
                Interactive Experience
              </p>
              <h2 className="text-2xl font-extrabold mb-3">
                Ready to Automate Your Business on WhatsApp?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Launch on the official WhatsApp Business API starting at ₹999/month with ₹0 setup fee and Gujarati, Hindi &amp; English support.
              </p>
              <ul className="space-y-3 text-sm text-slate-200 mb-6">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>Official Meta Tech Provider (Cloud API &amp; Embedded Signup)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>AI Chatbot in English, Hindi &amp; Gujarati</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>Shared Team Inbox, Bulk Excel Campaigns &amp; Leads CRM</span>
                </li>
              </ul>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 mb-4">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-1">
                  Try Live WhatsApp Demo
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-base font-extrabold">+91 73593 15576</span>
                  <a
                    href="https://wa.me/917359315576?text=Hi%2C%20I%20want%20to%20test%20the%20AutoReplyHub%20WhatsApp%20demo."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
                  >
                    <MessageSquare size={14} /> Try on WhatsApp
                  </a>
                </div>
              </div>

              <div className="text-xs text-slate-400 flex items-center gap-2">
                <Globe size={14} className="text-blue-400 shrink-0" />
                <span>
                  Visit{' '}
                  <a
                    href={BRAND.autoreplyhubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline hover:text-blue-300"
                  >
                    autoreplyhub.in
                  </a>{' '}
                  or call{' '}
                  <a href="tel:+917359315576" className="text-white underline">
                    +91 73593 15576
                  </a>
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-7 sm:p-9">
              <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
                Book a Live AutoReplyHub Demo
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                See how embedded signup, AI chatbots, Excel campaigns, Shopify integration, and Leads CRM work for your business.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <div className="font-bold text-base mb-1">Demo Request Confirmed</div>
                  <p className="text-sm">
                    Our team will reach out via WhatsApp or email to schedule your walkthrough.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Business Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.business}
                        onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Primary Use Case
                    </label>
                    <select
                      value={formData.useCase}
                      onChange={(e) => setFormData({ ...formData, useCase: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-blue-600"
                    >
                      <option value="Lead Qualification & CRM">Lead Qualification &amp; CRM</option>
                      <option value="AI Chatbot (EN / HI / GU)">AI Chatbot (EN / HI / GU)</option>
                      <option value="WhatsApp Bulk Campaigns">WhatsApp Bulk Campaigns</option>
                      <option value="Shopify / Ecommerce Integration">
                        Shopify / Ecommerce Integration
                      </option>
                      <option value="API / Webhook Integration">API / Webhook Integration</option>
                    </select>
                  </div>
                  {error && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                      {error}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        Book a Live Demo <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Sparkles size={14} className="text-blue-600" />
                    <span>Official Meta WhatsApp Business API onboarding assistance included (₹0 setup fee).</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
