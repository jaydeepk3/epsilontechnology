'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { trackConversionEvent } from '@/lib/tracking';
import { trackMetaCapiEvent } from '@/lib/meta-capi';

const BUSINESS_TYPES = [
  'Doctor or hospital',
  'eCommerce',
  'Local business',
  'Professional or consultant',
  'Startup',
  'Agency',
  'Other',
];

const PRIMARY_GOALS = [
  'Improve online visibility',
  'Generate more leads',
  'Increase sales',
  'Automate business operations',
  'Develop a website or application',
  'Find a white-label technology partner',
];

const CHALLENGES_BY_GOAL: Record<string, string[]> = {
  'Improve online visibility': [
    'Low visibility on Google Search & Google Maps',
    'Competitors appear in AI search results instead of us',
    'Inconsistent social media presence',
    'Outdated website with weak SEO structure',
  ],
  'Generate more leads': [
    'Website gets traffic but very few enquiries',
    'Ads bring clicks or low-quality leads',
    'Slow or inconsistent follow-up with enquiries',
    'No clear tracking of cost per lead or ROI',
  ],
  'Increase sales': [
    'High cart abandonment or drop-offs at checkout',
    'Low repeat purchase rate from existing customers',
    'Ad spend is not scaling profitably',
    'Disconnected store, CRM, and WhatsApp follow-ups',
  ],
  'Automate business operations': [
    'Manual WhatsApp replies taking too much staff time',
    'Enquiries scattered across personal phones and spreadsheets',
    'No automated lead qualification or reminders',
    'Need official WhatsApp Business API & CRM sync',
  ],
  'Develop a website or application': [
    'Need a high-converting custom website or web app',
    'Need an iOS/Android mobile application',
    'Building a SaaS platform or internal software',
    'Replacing a slow or rigid legacy system',
  ],
  'Find a white-label technology partner': [
    'Want to offer WhatsApp automation under our agency brand',
    'Need reliable web/mobile development capacity',
    'Looking for white-label SaaS or source code licensing',
    'Need faster delivery without hiring a full engineering team',
  ],
};

const MONTHLY_BUDGETS = [
  'Below ₹5,000',
  '₹5,000–₹15,000',
  '₹15,000–₹25,000',
  '₹25,000–₹50,000',
  'Above ₹50,000',
  'Not decided',
];

const PROJECT_BUDGETS = [
  '₹50,000 – ₹1,50,000 ($600 – $1,800)',
  '₹1,50,000 – ₹4,00,000 ($1,800 – $4,800)',
  '₹4,00,000 – ₹10,00,000 ($4,800 – $12,000)',
  'Above ₹10,00,000 ($12,000+)',
  'Not decided',
];

const COUNTRY_CODES = [
  { code: '+91', label: 'IN (+91)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+1', label: 'US/CA (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+61', label: 'AU (+61)' },
  { code: '+65', label: 'SG (+65)' },
];

interface Recommendation {
  title: string;
  href: string;
  reason: string;
  secondaryHref: string;
  secondaryLabel: string;
}

function getRecommendation(
  businessType: string,
  primaryGoal: string,
  challenges: string[]
): Recommendation {
  if (businessType === 'Agency' || primaryGoal === 'Find a white-label technology partner') {
    return {
      title: 'White-Label Solutions & Agency Partnership',
      href: '/white-label/',
      reason:
        'Based on your agency profile and partnership goals, our White-Label SaaS, WhatsApp automation, and engineering partnerships let you deliver under your own brand.',
      secondaryHref: '/autoreplyhub/',
      secondaryLabel: 'Explore AutoReplyHub',
    };
  }

  if (primaryGoal === 'Develop a website or application') {
    const isAppOrSaas = challenges.some(
      (c) => c.toLowerCase().includes('mobile') || c.toLowerCase().includes('saas')
    );
    return isAppOrSaas
      ? {
          title: 'Custom Software, Mobile App & SaaS Development',
          href: '/custom-saas-development/',
          reason:
            'Your project goals point toward custom product engineering with full source code ownership and scalable backend architecture.',
          secondaryHref: '/services/mobile-app-development/',
          secondaryLabel: 'Mobile App Development',
        }
      : {
          title: 'Conversion-Focused Website Development',
          href: '/services/web-development/',
          reason:
            'A fast Next.js website built for SEO, AEO, and lead capture will establish a high-converting foundation for your business.',
          secondaryHref: '/customer-acquisition-system/',
          secondaryLabel: 'Explore Acquisition Systems',
        };
  }

  if (primaryGoal === 'Automate business operations') {
    return {
      title: 'AutoReplyHub — WhatsApp Business Automation',
      href: '/autoreplyhub/',
      reason:
        'AutoReplyHub automates WhatsApp replies, lead qualification, bulk campaigns, and CRM follow-ups starting at ₹1,499/month.',
      secondaryHref: '/business-automation/',
      secondaryLabel: 'Explore Business Automation',
    };
  }

  if (businessType === 'eCommerce' && primaryGoal === 'Increase sales') {
    return {
      title: 'eCommerce Growth System',
      href: '/ecommerce-growth/',
      reason:
        'Combines storefront conversion optimization, performance marketing, and automated WhatsApp cart recovery and retention.',
      secondaryHref: '/services/ecommerce-development/',
      secondaryLabel: 'eCommerce Development',
    };
  }

  if (primaryGoal === 'Improve online visibility') {
    if (businessType === 'Local business' || businessType === 'Doctor or hospital') {
      return {
        title: 'Search & AI Visibility (SEO, AEO & Local Maps)',
        href: '/seo-aeo/',
        reason:
          'Optimizes your Google Business Profile, local search presence, and structured content so buyers find you across Google and AI search.',
        secondaryHref:
          businessType === 'Doctor or hospital' ? '/doctor-marketing/' : '/local-business-growth/',
        secondaryLabel:
          businessType === 'Doctor or hospital' ? 'Doctor Growth Solutions' : 'Local Business Growth',
      };
    }
    return {
      title: 'Managed Digital Marketing + SEO & AEO',
      href: '/digital-marketing-services/',
      reason:
        'Structured monthly visibility across social media, Meta Ads, Google Business Profile, and search.',
      secondaryHref: '/pricing/',
      secondaryLabel: 'View Monthly Plans',
    };
  }

  return {
    title: 'Flagship Customer Acquisition System',
    href: '/customer-acquisition-system/',
    reason:
      'Connects targeted ads and search with conversion landing pages, AutoReplyHub WhatsApp qualification, CRM pipelines, and measurable follow-ups.',
    secondaryHref: '/pricing/',
    secondaryLabel: 'View Transparent Pricing',
  };
}

export function GrowthAssessmentFunnel({ initialPlan }: { initialPlan?: string }) {
  const [step, setStep] = useState(1);
  const [businessType, setBusinessType] = useState('');
  const [primaryGoal, setPrimaryGoal] = useState('');
  const [challenges, setChallenges] = useState<string[]>([]);
  const [budget, setBudget] = useState(
    initialPlan === 'starter'
      ? '₹15,000–₹25,000'
      : initialPlan === 'growth'
      ? '₹15,000–₹25,000'
      : initialPlan === 'scale'
      ? '₹25,000–₹50,000'
      : ''
  );

  const [contact, setContact] = useState({
    name: '',
    businessName: '',
    email: '',
    countryCode: '+91',
    whatsappNumber: '',
    website: '',
    country: 'India',
    consent: true,
    companyWebsiteTrap: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    trackConversionEvent(
      'growth_assessment_start',
      { initial_plan: initialPlan || 'none' },
      { oncePerSessionKey: 'growth_assessment_start' }
    );
  }, [initialPlan]);

  const isDevGoal = primaryGoal === 'Develop a website or application';
  const budgetOptions = isDevGoal ? PROJECT_BUDGETS : MONTHLY_BUDGETS;
  const challengeOptions =
    CHALLENGES_BY_GOAL[primaryGoal] || CHALLENGES_BY_GOAL['Generate more leads'];

  const toggleChallenge = (item: string) => {
    setChallenges((prev) =>
      prev.includes(item) ? prev.filter((c) => c !== item) : [...prev, item]
    );
  };

  const recommendation = getRecommendation(businessType, primaryGoal, challenges);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!contact.name.trim() || !contact.email.trim() || !contact.whatsappNumber.trim()) {
      setError('Please enter your name, email, and WhatsApp number.');
      return;
    }
    if (!contact.consent) {
      setError('Please confirm consent so our team can contact you.');
      return;
    }

    setSubmitting(true);
    const eventId = `ga_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

    try {
      let utm_source = '';
      let utm_medium = '';
      let utm_campaign = '';
      let utm_content = '';
      let fbclid = '';
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        utm_source = params.get('utm_source') || '';
        utm_medium = params.get('utm_medium') || '';
        utm_campaign = params.get('utm_campaign') || '';
        utm_content = params.get('utm_content') || '';
        fbclid = params.get('fbclid') || '';
      }

      const res = await fetch('/api/growth-assessment/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...contact,
          businessType,
          primaryGoal,
          challenges,
          budget,
          recommendedSolution: recommendation.title,
          eventId,
          utm_source,
          utm_medium,
          utm_campaign,
          utm_content,
          fbclid,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Submission failed. Please try again.');
        setSubmitting(false);
        return;
      }

      trackConversionEvent(
        'growth_assessment_complete',
        {
          business_type: businessType,
          primary_goal: primaryGoal,
          recommended_solution: recommendation.title,
          country: contact.country,
        },
        { skipMeta: true }
      );

      trackMetaCapiEvent({
        eventName: 'Lead',
        eventId,
        user: {
          firstName: contact.name.trim(),
          email: contact.email.trim(),
          phone: `${contact.countryCode}${contact.whatsappNumber.trim()}`,
        },
        customData: {
          content_name: 'Business Growth Assessment',
          lead_type: recommendation.title,
        },
      });

      setSubmitted(true);
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 md:p-10 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold mb-5">
          <CheckCircle2 size={15} />
          Assessment Submitted
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] mb-3">
          Your Recommended Growth Path
        </h2>
        <p className="text-sm text-slate-600 mb-6">
          Thank you, <strong>{contact.name}</strong>. Based on your business profile and goals, here is the system we recommend:
        </p>

        <div className="rounded-2xl bg-[#0b1f3a] text-white p-6 mb-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
            <Sparkles size={14} /> Recommended Solution
          </div>
          <h3 className="text-xl font-extrabold mb-2">{recommendation.title}</h3>
          <p className="text-sm text-slate-300 leading-relaxed mb-5">{recommendation.reason}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={recommendation.href}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm transition-colors"
            >
              Explore {recommendation.title}
              <ArrowRight size={15} />
            </Link>
            <Link
              href={recommendation.secondaryHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors"
            >
              {recommendation.secondaryLabel}
            </Link>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Our team has received your assessment and will reach out via WhatsApp or email within 4 business hours (10AM–7PM IST).
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 md:p-10 max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
          <span>Step {step} of 5</span>
          <span>{Math.round((step / 5) * 100)}% Complete</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-orange-600 transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1: Business Type */}
      {step === 1 && (
        <div>
          <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
            What type of business do you operate?
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Select the category that best describes your organization.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {BUSINESS_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setBusinessType(type);
                  setStep(2);
                }}
                className={`p-4 rounded-xl border text-left font-bold text-sm transition-all ${
                  businessType === type
                    ? 'border-orange-600 bg-orange-50 text-orange-900'
                    : 'border-slate-200 hover:border-orange-400 text-slate-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Primary Goal */}
      {step === 2 && (
        <div>
          <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
            What is your primary goal right now?
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Choose the main outcome you want to achieve over the next 90 days.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {PRIMARY_GOALS.map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => {
                  setPrimaryGoal(goal);
                  setChallenges([]);
                  setStep(3);
                }}
                className={`p-4 rounded-xl border text-left font-bold text-sm transition-all ${
                  primaryGoal === goal
                    ? 'border-orange-600 bg-orange-50 text-orange-900'
                    : 'border-slate-200 hover:border-orange-400 text-slate-800'
                }`}
              >
                {goal}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-[#0b1f3a]"
          >
            <ArrowLeft size={15} /> Back
          </button>
        </div>
      )}

      {/* Step 3: Current Challenges */}
      {step === 3 && (
        <div>
          <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
            Which challenges are slowing you down?
          </h2>
          <p className="text-sm text-slate-600 mb-6">Select all that apply.</p>
          <div className="space-y-3 mb-8">
            {challengeOptions.map((item) => {
              const selected = challenges.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleChallenge(item)}
                  className={`w-full p-4 rounded-xl border text-left font-semibold text-sm flex items-center justify-between gap-3 transition-all ${
                    selected
                      ? 'border-orange-600 bg-orange-50 text-orange-900'
                      : 'border-slate-200 hover:border-orange-300 text-slate-800'
                  }`}
                >
                  <span>{item}</span>
                  <CheckCircle2
                    size={18}
                    className={selected ? 'text-orange-600 shrink-0' : 'text-slate-300 shrink-0'}
                  />
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-[#0b1f3a]"
            >
              <ArrowLeft size={15} /> Back
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm"
            >
              Continue <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Budget */}
      {step === 4 && (
        <div>
          <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
            {isDevGoal ? 'What is your estimated project budget?' : 'What is your monthly budget range?'}
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            This helps us tailor commercial options alongside your technical requirements.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {budgetOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setBudget(opt);
                  setStep(5);
                }}
                className={`p-4 rounded-xl border text-left font-bold text-sm transition-all ${
                  budget === opt
                    ? 'border-orange-600 bg-orange-50 text-orange-900'
                    : 'border-slate-200 hover:border-orange-400 text-slate-800'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(3)}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-[#0b1f3a]"
          >
            <ArrowLeft size={15} /> Back
          </button>
        </div>
      )}

      {/* Step 5: Contact Information */}
      {step === 5 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-1">
            Where should we send your Growth Assessment?
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            See your recommended solution immediately after submitting.
          </p>

          {/* Honeypot */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={contact.companyWebsiteTrap}
            onChange={(e) => setContact({ ...contact, companyWebsiteTrap: e.target.value })}
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
              <input
                type="text"
                required
                value={contact.name}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
                placeholder="Full name"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Business Name</label>
              <input
                type="text"
                value={contact.businessName}
                onChange={(e) => setContact({ ...contact, businessName: e.target.value })}
                placeholder="Company or clinic name"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
              <input
                type="email"
                required
                value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                WhatsApp Number *
              </label>
              <div className="flex gap-2">
                <select
                  value={contact.countryCode}
                  onChange={(e) => setContact({ ...contact, countryCode: e.target.value })}
                  className="px-2.5 py-3 rounded-xl border border-slate-300 text-xs font-semibold bg-slate-50 focus:outline-none focus:border-orange-600"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  required
                  value={contact.whatsappNumber}
                  onChange={(e) => setContact({ ...contact, whatsappNumber: e.target.value })}
                  placeholder="98765 43210"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Website (Optional)
              </label>
              <input
                type="text"
                value={contact.website}
                onChange={(e) => setContact({ ...contact, website: e.target.value })}
                placeholder="https://..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Country *</label>
              <input
                type="text"
                required
                value={contact.country}
                onChange={(e) => setContact({ ...contact, country: e.target.value })}
                placeholder="India, UAE, UK, USA..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
              />
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-600 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={contact.consent}
              onChange={(e) => setContact({ ...contact, consent: e.target.checked })}
              className="mt-0.5 rounded border-slate-300 text-orange-600 focus:ring-orange-600"
            />
            <span>
              I agree to be contacted by Epsilon Technology via WhatsApp or email regarding my business growth assessment.
            </span>
          </label>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between pt-3">
            <button
              type="button"
              onClick={() => setStep(4)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-[#0b1f3a]"
            >
              <ArrowLeft size={15} /> Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-lg shadow-orange-600/20 disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Generating Recommendation...
                </>
              ) : (
                <>
                  Get My Growth Recommendation <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
            <ShieldCheck size={14} className="text-orange-600" />
            <span>Your details are confidential and never shared with third parties.</span>
          </div>
        </form>
      )}
    </div>
  );
}
