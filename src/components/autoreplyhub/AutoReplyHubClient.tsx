'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Loader2, ShieldCheck } from 'lucide-react';
import { AUTOREPLYHUB_FEATURES, BRAND } from '@/config/site';
import { trackConversionEvent } from '@/lib/tracking';
import { trackMetaCapiEvent } from '@/lib/meta-capi';

export function AutoReplyHubClient() {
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
    <div className="min-h-screen bg-white text-slate-900 pt-32 pb-20">
      {/* Hero */}
      <section className="pb-16 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 mb-5">
            BUILT BY EPSILON TECHNOLOGY
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0b1f3a] tracking-tight mb-5">
            Turn WhatsApp Into Your Business Growth Engine.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Manage customer conversations, automate replies, capture leads and run WhatsApp campaigns using one platform—starting at ₹1,499/month.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <a
              href={BRAND.autoreplyhubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('autoreplyhub_outbound_click', {
                  location: 'autoreplyhub_page',
                })
              }
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-600/20"
            >
              Explore AutoReplyHub <ExternalLink size={16} />
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#0b1f3a] border border-slate-300 font-bold text-sm sm:text-base"
            >
              Request a Demo
            </a>
          </div>
        </div>
      </section>

      {/* Verified Capabilities */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2">
              Platform Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a]">
              Everything Needed for Structured WhatsApp Operations
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {AUTOREPLYHUB_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-orange-600 mb-3" />
                <h3 className="text-base font-extrabold text-[#0b1f3a] mb-2">{feat.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Disclosures + Demo Form */}
      <section id="demo" className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 bg-[#0b1f3a] text-white rounded-3xl p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">
                Subscription &amp; Billing Clarity
              </p>
              <h2 className="text-2xl font-extrabold mb-3">Starting at ₹1,499/month</h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                AutoReplyHub is our entry-level SaaS product designed for businesses that want reliable WhatsApp Business API automation without enterprise complexity.
              </p>
              <ul className="space-y-3 text-sm text-slate-200 mb-6">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>Official Meta WhatsApp Business API connectivity</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>Embedded signup &amp; template management</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>Prepaid wallet management for messaging usage</span>
                </li>
              </ul>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 leading-relaxed">
                <strong>Important Disclosure:</strong> Meta&apos;s official WhatsApp conversation/messaging charges, applicable taxes, and plan-specific contact or campaign limits apply separately from the ₹1,499/month platform subscription.
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-7 sm:p-9">
              <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
                Request an AutoReplyHub Demo
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                See how embedded signup, chatbots, Excel campaigns, and Lead CRM work for your business.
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
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-orange-600"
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
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-orange-600"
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
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-orange-600"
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
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-orange-600"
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
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-orange-600"
                    >
                      <option value="Lead Qualification & CRM">Lead Qualification &amp; CRM</option>
                      <option value="WhatsApp Bulk Campaigns">WhatsApp Bulk Campaigns</option>
                      <option value="Automated Follow-ups & Reminders">
                        Automated Follow-ups &amp; Reminders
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
                    className="w-full py-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        Request Live Demo <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck size={14} className="text-orange-600" />
                    <span>Official Meta WhatsApp Business API onboarding assistance included.</span>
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
