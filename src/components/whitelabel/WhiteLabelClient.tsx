'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  Layers,
  Handshake,
  KeyRound,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { trackConversionEvent } from '@/lib/tracking';
import { trackMetaCapiEvent } from '@/lib/meta-capi';

const capabilities = [
  {
    title: 'White-Label WhatsApp Automation',
    desc: 'Offer official WhatsApp Business API, chatbots, bulk campaigns, and Lead CRM under your own brand.',
  },
  {
    title: 'White-Label SaaS Platforms',
    desc: 'Deploy multi-tenant SaaS infrastructure without spending months building core engineering from scratch.',
  },
  {
    title: 'Website Development Partnerships',
    desc: 'Next.js, custom business websites, and high-converting landing pages delivered on time for your clients.',
  },
  {
    title: 'Mobile Application Development Partnerships',
    desc: 'Cross-platform iOS and Android apps built with React Native and backed by production APIs.',
  },
  {
    title: 'Custom Software Development',
    desc: 'Dedicated engineering capacity for client portals, internal tools, and API integrations.',
  },
  {
    title: 'Source Code Licensing',
    desc: 'License eligible Epsilon software products for independent deployment and commercial control.',
  },
];

export function WhiteLabelClient() {
  const [formData, setFormData] = useState({
    name: '',
    agencyName: '',
    email: '',
    mobile: '',
    country: 'India',
    interest: 'White-Label WhatsApp Automation',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const eventId = `wl_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

    try {
      const [firstName, ...rest] = formData.name.trim().split(/\s+/);
      const lastName = rest.join(' ') || '-';

      const res = await fetch('/api/contact-general/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName || formData.name,
          lastName,
          mobile: formData.mobile,
          email: formData.email,
          message: `[WHITE-LABEL ENQUIRY] Agency: ${formData.agencyName} | Country: ${formData.country} | Interest: ${formData.interest} | Notes: ${formData.message}`,
          eventId,
        }),
      });

      if (!res.ok) {
        setError('Unable to submit enquiry. Please verify your details and try again.');
        setLoading(false);
        return;
      }

      trackConversionEvent(
        'whitelabel_enquiry',
        { interest: formData.interest, country: formData.country },
        { skipMeta: true }
      );
      trackMetaCapiEvent({
        eventName: 'Lead',
        eventId,
        user: {
          firstName,
          lastName,
          email: formData.email,
          phone: formData.mobile,
        },
        customData: {
          content_name: 'White-Label Partnership Enquiry',
          lead_type: formData.interest,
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
    <div className="min-h-screen bg-white text-slate-900 pt-32 pb-20">
      {/* Hero */}
      <section className="pb-16 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 mb-5">
            B2B Technology &amp; Agency Partnerships
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0b1f3a] tracking-tight mb-5">
            Your Brand. Our Technology.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Epsilon Technology partners with digital agencies, consultants, resellers, and software businesses in India and internationally to deliver white-label WhatsApp automation, SaaS platforms, and custom engineering.
          </p>
          <a
            href="#partner-form"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-600/20"
          >
            Become a White-Label Partner
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* Capabilities */}
      <section id="partnerships" className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2">
              Verified Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a]">
              What You Can Offer Under Your Brand
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-orange-600 mb-3" />
                <h3 className="text-lg font-extrabold text-[#0b1f3a] mb-2">{cap.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Licensing */}
      <section id="licensing" className="py-16 md:py-20 bg-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Layers,
                title: 'Faster Client Delivery',
                desc: 'Launch branded WhatsApp automation, websites, and mobile apps in weeks instead of building internal engineering teams.',
              },
              {
                icon: Handshake,
                title: 'Reduced Development Overhead',
                desc: 'Avoid fixed payroll overhead while scaling technical capacity across Next.js, React Native, Node.js, and SaaS.',
              },
              {
                icon: KeyRound,
                title: 'Recurring Revenue & Licensing',
                desc: 'Build predictable monthly software revenue with white-label SaaS or license eligible source code for full control.',
              },
            ].map((b) => (
              <div key={b.title} className="p-7 rounded-2xl bg-[#0b1f3a] text-white">
                <b.icon className="w-6 h-6 text-orange-400 mb-4" />
                <h3 className="text-lg font-bold mb-2">{b.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Enquiry Form */}
      <section id="partner-form" className="py-16 md:py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-7 sm:p-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] mb-2">
              White-Label Partnership Enquiry
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Tell us about your agency or business and which technology or licensing model you are exploring.
            </p>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                <div className="flex items-center gap-2 font-bold text-base mb-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  Partnership Enquiry Received
                </div>
                <p className="text-sm">
                  Thank you, {formData.name}. Our leadership team will review your partnership request and contact you within 4 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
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
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Agency / Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.agencyName}
                      onChange={(e) => setFormData({ ...formData, agencyName: e.target.value })}
                      placeholder="Company name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@agency.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      WhatsApp / Phone (with Country Code) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      placeholder="+91 98765 43210 or +971..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Country *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Partnership Interest
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-orange-600"
                    >
                      <option value="White-Label WhatsApp Automation">
                        White-Label WhatsApp Automation
                      </option>
                      <option value="White-Label SaaS Platform">White-Label SaaS Platform</option>
                      <option value="Website / Mobile App Development Partnership">
                        Website / Mobile App Development Partnership
                      </option>
                      <option value="Source Code Licensing">Source Code Licensing</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tell Us About Your Client Base &amp; Goals *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your target market, expected monthly volume, or technical requirements..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-orange-600"
                  />
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      Submit Partnership Enquiry <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                  <ShieldCheck size={14} className="text-orange-600" />
                  <span>NDA-friendly commercial discussions for Indian &amp; international partners.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
