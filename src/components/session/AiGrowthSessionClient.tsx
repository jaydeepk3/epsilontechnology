'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Loader2,
  ArrowRight,
  CalendarPlus,
  Printer,
  AlertCircle,
  MessageCircle,
  MapPin,
  Coffee,
  ShieldCheck,
  RotateCcw,
  Users,
  Clock,
  Zap,
  Award,
} from 'lucide-react';
import { BRAND } from '@/config/site';
import { trackConversionEvent } from '@/lib/tracking';

const EARLY_BIRD_PRICE = 499;
const REGULAR_PRICE = 999;

const AGENDA_ITEMS = [
  {
    num: '01',
    tag: 'Meta Ads',
    title: 'Meta Ads દ્વારા નવા ગ્રાહકો કેવી રીતે મેળવવા?',
    detail: 'Local businesses માટે right audience, offer framing અને ad budget waste અટકાવવાની practical framework.',
  },
  {
    num: '02',
    tag: 'Practical AI',
    title: 'AIનો તમારા ધંધામાં પ્રેક્ટિકલ ઉપયોગ કેવી રીતે કરવો?',
    detail: 'Content, sales replies, competitor research અને daily decision-making માં ChatGPT / Gemini નો real workflow.',
  },
  {
    num: '03',
    tag: 'WhatsApp AI',
    title: 'WhatsApp AI Chatbot દ્વારા 24 કલાક ગ્રાહકોને જવાબ કેવી રીતે આપવા?',
    detail: 'રાત્રે 11 વાગ્યે આવતી enquiry પણ instant respond, qualify અને CRM માં automatically save થાય તેવું setup.',
  },
  {
    num: '04',
    tag: 'Automation',
    title: 'Automation દ્વારા સમય બચાવી ધંધો કેવી રીતે વધારવો?',
    detail: 'Manual follow-ups, spreadsheet chaos અને missed leads દૂર કરીને repeatable sales pipeline બનાવો.',
  },
  {
    num: '05',
    tag: 'Live Demo',
    title: 'Live Demo અને તમારા સવાલોના જવાબ.',
    detail: 'Real working systems નું live demonstration + તમારા business માટે direct Q&A session.',
  },
];

const IMPACT_STRIP = [
  { icon: Clock, value: '2 Hours', label: 'Hands-On Live Session' },
  { icon: Users, value: '30 Seats', label: 'Business Owners Only' },
  { icon: Zap, value: 'Live Demo', label: 'AI, Ads & WhatsApp Systems' },
  { icon: Coffee, value: 'Included', label: 'Breakfast at Sarovar Portico' },
];

const TRUST_LOGOS = [
  { name: 'Trimurti Hospitals', src: '/clientlogo/trimurti_hospital.webp' },
  { name: 'Gujarat Police', src: '/clientlogo/gujarat_police.webp' },
  { name: 'Enicet Bathware', src: '/clientlogo/enicet.webp' },
  { name: 'Windson Solar', src: '/clientlogo/windson_solar.webp' },
  { name: 'Dharti Agro', src: '/clientlogo/dhartiagro.webp' },
];

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2, 2, 1, 1, 3, 2, 1, 2];

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
  encodeURIComponent("Epsilon Technology's AI & Automation Live Interactive Session") +
  '&dates=20270123T020000Z/20270123T040000Z' +
  '&details=' +
  encodeURIComponent(
    'Executive Morning Session by Epsilon Technology: Meta Ads, Practical AI, WhatsApp AI Chatbot, Automation & Live Demo.'
  ) +
  '&location=' +
  encodeURIComponent('Sarovar Portico Hotel, Junagadh, Gujarat');

interface RegistrationResult {
  registrationId: string;
  fullName: string;
  contactNumber: string;
  businessName: string;
  templateSent: boolean;
}

function getCookie(name: string): string {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : '';
}

function TicketBarcode() {
  return (
    <div className="flex items-stretch h-8 gap-[2.5px] select-none" aria-hidden="true">
      {BARCODE_WIDTHS.map((w, idx) => (
        <span key={idx} className="bg-[#0B1F3A]" style={{ width: `${w}px` }} />
      ))}
    </div>
  );
}

const GUJ_HEADING_STYLE = {
  fontFamily: 'var(--font-gujarati), var(--font-outfit), sans-serif',
};
const GUJ_BODY_STYLE = {
  fontFamily: 'var(--font-gujarati), var(--font-inter), sans-serif',
};

export function AiGrowthSessionClient({
  gujaratiFontClass,
  initialPriceInr = EARLY_BIRD_PRICE,
}: {
  gujaratiFontClass?: string;
  initialPriceInr?: number;
}) {
  const [fullName, setFullName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<RegistrationResult | null>(null);

  const activePrice = initialPriceInr === REGULAR_PRICE ? REGULAR_PRICE : EARLY_BIRD_PRICE;
  const isEarlyBird = activePrice === EARLY_BIRD_PRICE;

  useEffect(() => {
    trackConversionEvent(
      'solution_page_view',
      { page_name: 'AI Growth Session Junagadh' },
      { oncePerSessionKey: 'ai_growth_session_view' }
    );
  }, []);

  const resetForm = () => {
    setFullName('');
    setContactNumber('');
    setBusinessName('');
    setErrorMsg('');
    setResult(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const digitsOnly = contactNumber.replace(/\D/g, '');
    const trimmedBusiness = businessName.trim();

    if (!trimmedName) {
      setErrorMsg('કૃપા કરીને તમારું પૂરું નામ લખો.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('કૃપા કરીને સાચો 10 અંકનો WhatsApp નંબર લખો.');
      return;
    }
    if (!trimmedBusiness) {
      setErrorMsg('કૃપા કરીને તમારા બિઝનેસનું નામ લખો.');
      return;
    }

    setSubmitting(true);

    try {
      const params = new URLSearchParams(window.location.search);
      const eventId = `AGS-${Date.now().toString(36).toUpperCase()}`;

      const res = await fetch('/api/ai-growth-session/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: trimmedName,
          contactNumber: digitsOnly,
          businessName: trimmedBusiness,
          websiteTrap,
          eventId,
          utm_source: params.get('utm_source') || '',
          utm_medium: params.get('utm_medium') || '',
          utm_campaign: params.get('utm_campaign') || '',
          fbclid: params.get('fbclid') || '',
          fbp: getCookie('_fbp'),
          fbc: getCookie('_fbc'),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status !== 'success') {
        throw new Error(data.message || 'Registration failed. Please try again.');
      }

      setResult({
        registrationId: data.registrationId || eventId,
        fullName: trimmedName,
        contactNumber: digitsOnly,
        businessName: trimmedBusiness,
        templateSent: Boolean(data.templateSent),
      });

      trackConversionEvent('contact_form_submit', {
        form_name: 'ai_growth_session_junagadh',
        value: activePrice,
        currency: 'INR',
        event_id: data.registrationId || eventId,
      });

      document
        .getElementById('register-form')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      setErrorMsg((err as Error).message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`${gujaratiFontClass || ''} min-h-screen bg-white text-[#0F172A]`}>
      {/* Single-Page A5 Landscape Print Styles */}
      <style>{`
        @media print {
          @page {
            size: A5 landscape;
            margin: 10mm;
          }
          header,
          footer,
          .no-print {
            display: none !important;
          }
          body {
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          main {
            min-height: 0 !important;
          }
          .print-pass-only {
            position: fixed !important;
            inset: 0 !important;
            width: 100% !important;
            height: 100% !important;
            background: #ffffff !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            z-index: 9999 !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .print-pass-card {
            width: 100% !important;
            max-width: 185mm !important;
            box-shadow: none !important;
            break-inside: avoid !important;
          }
        }
      `}</style>

      {/* Dedicated Hidden Print Container */}
      {result && (
        <div className="hidden print-pass-only">
          <div className="print-pass-card rounded-3xl overflow-hidden border-2 border-[#0B1F3A] bg-white">
            <div className="bg-[#0B1F3A] text-white px-7 py-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-300">
                  Epsilon Technology · Official Entry Pass
                </p>
                <h2 className="text-xl font-bold mt-1" style={GUJ_HEADING_STYLE}>
                  ધંધો તમારો, માર્કેટિંગ અને Growth AIનું!
                </h2>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EA580C] text-white text-[10px] font-extrabold uppercase tracking-wider">
                  Registered
                </span>
                <p className="font-mono text-xs text-slate-300 mt-1.5">{result.registrationId}</p>
              </div>
            </div>

            <div className="px-7 py-6 grid grid-cols-12 gap-6 items-center">
              <div className="col-span-7 space-y-3 border-r border-dashed border-slate-300 pr-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Attendee Name
                  </p>
                  <p className="text-xl font-extrabold text-[#0B1F3A]">{result.fullName}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Business
                    </p>
                    <p className="text-sm font-bold text-[#0B1F3A]">{result.businessName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      WhatsApp
                    </p>
                    <p className="text-sm font-bold text-[#0B1F3A]">+91 {result.contactNumber}</p>
                  </div>
                </div>
              </div>

              <div className="col-span-5 space-y-2.5 text-xs">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Date
                  </p>
                  <p className="text-sm font-extrabold text-[#0B1F3A]">23 January 2027 (Sat)</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Time
                  </p>
                  <p className="text-sm font-extrabold text-[#0B1F3A]">7:30 AM – 9:30 AM</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Venue
                  </p>
                  <p className="text-sm font-extrabold text-[#0B1F3A]">
                    Sarovar Portico Hotel, Junagadh
                  </p>
                </div>
              </div>
            </div>

            <div className="px-7 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
              <p className="text-[11px] font-semibold text-slate-600">
                Please carry this pass (digital or printed) at the registration desk. · Breakfast
                Included
              </p>
              <TicketBarcode />
            </div>
          </div>
        </div>
      )}

      {/* ─── 1. CRISP HIGH-CONTRAST LIGHT HERO (WHITE + DEEP NAVY + ORANGE) ─── */}
      <section
        id="register-form"
        className="no-print relative overflow-hidden bg-white pt-24 pb-12 md:pt-28 md:pb-16 scroll-mt-16"
      >
        {/* Crisp ultra-subtle architectural grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(11,31,58,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,31,58,0.035) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Clean right-edge soft sky tint fade */}
        <div
          className="absolute top-0 right-0 w-[55%] h-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 80% 25%, rgba(234,88,12,0.07) 0%, rgba(255,255,255,0) 60%)',
          }}
        />

        <div className="container relative mx-auto px-4 sm:px-6 max-w-[1260px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* ── LEFT COLUMN: HIGH-CONTRAST HD SPEAKER PORTRAIT CARD ── */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden bg-[#0B1F3A] shadow-[0_24px_60px_rgba(11,31,58,0.22)] border border-slate-200">
                <div className="relative w-full aspect-[4/5]">
                  <Image
                    src="/images/jaydeep-speaker-hd.jpg"
                    alt="Jaydeep Kataria, Founder of Epsilon Technology"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-top"
                    priority
                  />
                  {/* Floating verified badge top-left */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1F3A]/85 backdrop-blur-md border border-white/20 text-[10.5px] font-bold text-white shadow-lg">
                    <Award size={13} className="text-orange-400" />
                    <span>Meta Certified Partner</span>
                  </div>

                  {/* Crisp Dark Navy Name Band */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071426] via-[#071426]/85 to-transparent px-6 pt-16 pb-5 text-white">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-400">
                      Host &amp; Speaker
                    </p>
                    <p className="text-2xl font-extrabold leading-tight mt-0.5">
                      Jaydeep Kataria
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Founder, Epsilon Technology · Junagadh
                    </p>
                  </div>
                </div>

                {/* High-Contrast Dark Footer Stats inside Portrait Card */}
                <div className="grid grid-cols-3 divide-x divide-white/10 bg-[#071426] py-3.5 text-center text-white border-t border-white/10">
                  <div>
                    <p className="text-sm font-extrabold text-orange-400">7+ Yrs</p>
                    <p className="text-[10px] text-slate-300 font-medium mt-0.5">Experience</p>
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-white">100+</p>
                    <p className="text-[10px] text-slate-300 font-medium mt-0.5">Systems Built</p>
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-white">50+</p>
                    <p className="text-[10px] text-slate-300 font-medium mt-0.5">Active Clients</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ── RIGHT COLUMN: BOLD HEADLINE + CRISP HIGH-CONTRAST REGISTRATION CARD ── */}
            <div className="lg:col-span-7">
              {/* Sharp Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1F3A] text-white text-[11px] font-bold tracking-wide mb-4 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                <span>Live Business Session · Junagadh</span>
              </div>

              {/* Single-Line Crisp Gujarati Headline */}
              <h1
                className="text-[1.7rem] sm:text-[2.1rem] lg:text-[1.95rem] xl:text-[2.3rem] font-bold leading-[1.35] text-[#0B1F3A] mb-3 md:whitespace-nowrap"
                style={GUJ_HEADING_STYLE}
              >
                ધંધો તમારો, માર્કેટિંગ અને{' '}
                <span className="text-[#EA580C]">Growth AIનું.</span>
              </h1>

              <p
                className="text-[15px] sm:text-base text-[#334155] leading-[1.75] max-w-xl mb-5"
                style={GUJ_BODY_STYLE}
              >
                Meta Ads, Practical AI, WhatsApp AI Chatbot અને Automation — real-world live demo
                સાથે 2 કલાકનું interactive session.
              </p>

              {/* Luma-Style Date & Venue Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <div className="flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-white border border-slate-200 shadow-[0_6px_20px_rgba(11,31,58,0.06)]">
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shrink-0 text-center bg-white">
                    <div className="bg-[#EA580C] text-white text-[9.5px] font-extrabold uppercase tracking-wider py-0.5 leading-tight">
                      Jan
                    </div>
                    <div className="text-lg font-extrabold text-[#0B1F3A] leading-7 tabular-nums">
                      23
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[15px] font-extrabold text-[#0B1F3A] leading-snug">
                      Saturday, 23 Jan 2027
                    </p>
                    <p className="text-[13px] font-medium text-slate-500 mt-0.5 tabular-nums">
                      7:30 AM – 9:30 AM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-white border border-slate-200 shadow-[0_6px_20px_rgba(11,31,58,0.06)]">
                  <div className="w-12 h-12 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0">
                    <MapPin size={22} className="text-[#EA580C]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[15px] font-extrabold text-[#0B1F3A] leading-snug truncate">
                      Sarovar Portico Hotel
                    </p>
                    <p className="text-[13px] font-medium text-slate-500 mt-0.5 flex items-center gap-1.5">
                      <span>Junagadh</span>
                      <span className="text-slate-300">•</span>
                      <Coffee size={13} className="text-[#EA580C] shrink-0" />
                      <span className="truncate">Breakfast Included</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* HIGH-CONTRAST REGISTRATION CARD: Dark Navy Header + Pure White Form */}
              <div className="rounded-3xl bg-white border border-slate-200 shadow-[0_22px_55px_rgba(11,31,58,0.12)] overflow-hidden">
                {/* Dark Navy Pricing Header Band */}
                <div className="bg-[#0B1F3A] px-6 py-4 text-white flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-orange-400">
                      Limited 30 Business Owners
                    </p>
                    <h2
                      className="text-lg sm:text-xl font-bold text-white mt-0.5 leading-[1.3]"
                      style={GUJ_HEADING_STYLE}
                    >
                      {result ? 'તમારો Entry Pass રેડી છે!' : 'તમારી સીટ બુક કરો'}
                    </h2>
                  </div>

                  {/* Crisp High-Contrast Price Blocks — NO strikethrough on ₹999 */}
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`px-3.5 py-2 rounded-xl text-center border ${
                        isEarlyBird
                          ? 'bg-[#EA580C] border-orange-400 shadow-lg shadow-orange-600/30'
                          : 'bg-white/10 border-white/15'
                      }`}
                    >
                      <p className="text-[9px] font-extrabold uppercase tracking-wider text-orange-100">
                        First 10
                      </p>
                      <p className="text-lg font-extrabold text-white tabular-nums leading-tight">
                        ₹499
                      </p>
                    </div>
                    <div
                      className={`px-3.5 py-2 rounded-xl text-center border ${
                        !isEarlyBird
                          ? 'bg-[#EA580C] border-orange-400 shadow-lg shadow-orange-600/30'
                          : 'bg-white/10 border-white/20'
                      }`}
                    >
                      <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-300">
                        After 10
                      </p>
                      <p className="text-lg font-extrabold text-white tabular-nums leading-tight">
                        ₹999
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pure Crisp White Form Body */}
                <div className="p-6">
                  {result ? (
                    <div>
                      <div className="flex items-center gap-3 text-emerald-700 mb-4">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                          <CheckCircle2 size={22} />
                        </div>
                        <div>
                          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em]">
                            Seat Reserved
                          </p>
                          <h3
                            className="text-xl font-bold text-[#0B1F3A]"
                            style={GUJ_HEADING_STYLE}
                          >
                            રજિસ્ટ્રેશન સફળ!
                          </h3>
                        </div>
                      </div>

                      <div className="rounded-2xl border-2 border-[#0B1F3A] bg-slate-50 p-5 mb-5">
                        <div className="flex flex-wrap items-start justify-between gap-2 pb-3 mb-3 border-b border-dashed border-slate-300">
                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#EA580C]">
                              Entry Pass
                            </p>
                            <p className="text-lg font-extrabold text-[#0B1F3A] mt-0.5">
                              {result.fullName}
                            </p>
                            <p className="text-xs font-medium text-slate-600">
                              {result.businessName}
                            </p>
                          </div>
                          <span className="font-mono text-xs font-bold rounded-lg bg-[#0B1F3A] text-white px-2.5 py-1">
                            {result.registrationId}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                              Date &amp; Time
                            </p>
                            <p className="font-bold text-[#0B1F3A] mt-0.5">
                              23 Jan 2027 · 7:30–9:30 AM
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                              Venue
                            </p>
                            <p className="font-bold text-[#0B1F3A] mt-0.5">
                              Sarovar Portico, Junagadh
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                            <MessageCircle size={14} />
                            {result.templateSent
                              ? `WhatsApp confirmation sent to ${result.contactNumber}`
                              : `Saved! Team will message ${result.contactNumber} shortly.`}
                          </span>
                          <TicketBarcode />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                        >
                          <Printer size={15} />
                          Print / Save Pass
                        </button>
                        <a
                          href={GOOGLE_CALENDAR_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-[#0B1F3A] hover:bg-slate-50 text-xs sm:text-sm font-bold transition-colors"
                        >
                          <CalendarPlus size={15} />
                          Add to Calendar
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <RotateCcw size={14} />
                          New
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                      <input
                        type="text"
                        name="websiteTrap"
                        value={websiteTrap}
                        onChange={(e) => setWebsiteTrap(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        className="hidden"
                        aria-hidden="true"
                      />

                      <div>
                        <label
                          htmlFor="ags-fullName"
                          className="block text-sm font-bold text-[#0B1F3A] mb-1.5"
                        >
                          Full Name <span className="text-[#EA580C]">*</span>
                        </label>
                        <input
                          id="ags-fullName"
                          type="text"
                          required
                          disabled={submitting}
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="તમારું પૂરું નામ"
                          className="w-full h-12 px-4 rounded-xl border border-slate-300 bg-slate-50/60 text-[#0F172A] placeholder:text-slate-400 text-[15px] focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-[#EA580C] focus:bg-white transition-all"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="ags-contactNumber"
                            className="block text-sm font-bold text-[#0B1F3A] mb-1.5"
                          >
                            WhatsApp Number <span className="text-[#EA580C]">*</span>
                          </label>
                          <div className="flex h-12 rounded-xl border border-slate-300 bg-slate-50/60 overflow-hidden focus-within:ring-2 focus-within:ring-orange-500/25 focus-within:border-[#EA580C] focus-within:bg-white transition-all">
                            <span className="inline-flex items-center px-3.5 bg-slate-100 border-r border-slate-300 text-sm font-bold text-[#0B1F3A]">
                              +91
                            </span>
                            <input
                              id="ags-contactNumber"
                              type="tel"
                              inputMode="numeric"
                              required
                              disabled={submitting}
                              maxLength={14}
                              value={contactNumber}
                              onChange={(e) => setContactNumber(e.target.value)}
                              placeholder="98765 43210"
                              className="w-full h-full px-3.5 bg-transparent text-[#0F172A] placeholder:text-slate-400 text-[15px] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="ags-businessName"
                            className="block text-sm font-bold text-[#0B1F3A] mb-1.5"
                          >
                            Business Name <span className="text-[#EA580C]">*</span>
                          </label>
                          <input
                            id="ags-businessName"
                            type="text"
                            required
                            disabled={submitting}
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            placeholder="તમારા બિઝનેસનું નામ"
                            className="w-full h-12 px-4 rounded-xl border border-slate-300 bg-slate-50/60 text-[#0F172A] placeholder:text-slate-400 text-[15px] focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-[#EA580C] focus:bg-white transition-all"
                          />
                        </div>
                      </div>

                      {errorMsg && (
                        <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                          <AlertCircle size={15} className="shrink-0 mt-0.5" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full h-12 px-6 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-70 text-white font-extrabold text-sm sm:text-base shadow-[0_10px_24px_rgba(234,88,12,0.32)] transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                      >
                        {submitting ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Reserve My Seat Now
                            <ArrowRight size={17} />
                          </>
                        )}
                      </button>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                          Instant WhatsApp confirmation
                        </span>
                        <a
                          href={BRAND.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:underline"
                        >
                          <MessageCircle size={13} />
                          Questions? WhatsApp
                        </a>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. BOLD NAVY IMPACT STRIP (STRONG LIGHT ↔ DARK CONTRAST) ─── */}
      <section className="no-print bg-[#0B1F3A] text-white py-8">
        <div className="container mx-auto px-4 sm:px-6 max-w-[1260px]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-x-0 lg:divide-x divide-white/15">
            {IMPACT_STRIP.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3.5 lg:justify-center lg:px-4">
                <div className="w-11 h-11 rounded-xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-lg font-extrabold leading-none text-white">{value}</p>
                  <p className="text-xs text-slate-300 mt-1">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. CRISP WHITE CURRICULUM GRID ─── */}
      <section id="agenda" className="no-print py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-[1260px]">
          <div className="max-w-2xl mb-12">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#EA580C] mb-2">
              What You Will Learn
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold text-[#0B1F3A] leading-[1.35] mb-3"
              style={GUJ_HEADING_STYLE}
            >
              આ સેશનમાં તમે શું શીખશો?
            </h2>
            <p
              className="text-[15px] sm:text-base text-[#334155] leading-[1.75]"
              style={GUJ_BODY_STYLE}
            >
              કોઈ generic theory નહીં — ફક્ત practical systems અને live workflows જે અત્યારે real
              businesses lead generation અને automation માટે વાપરી રહ્યા છે.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AGENDA_ITEMS.map((item) => (
              <div
                key={item.num}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-[#EA580C] hover:shadow-[0_14px_34px_rgba(11,31,58,0.08)] transition-all p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0B1F3A] group-hover:bg-[#EA580C] text-white font-mono text-sm font-bold transition-colors">
                      {item.num}
                    </span>
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
                      {item.tag}
                    </span>
                  </div>
                  <h3
                    className="text-[17px] font-bold text-[#0B1F3A] leading-[1.45] mb-2.5"
                    style={GUJ_HEADING_STYLE}
                  >
                    {item.title}
                  </h3>
                </div>
                <p
                  className="text-[14.5px] text-[#475569] leading-[1.7]"
                  style={GUJ_BODY_STYLE}
                >
                  {item.detail}
                </p>
              </div>
            ))}

            {/* Bold Dark Navy 6th CTA Card */}
            <div className="rounded-2xl bg-[#0B1F3A] text-white p-6 flex flex-col justify-between shadow-lg">
              <div>
                <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-orange-400 mb-3">
                  Limited 30 Business Owners
                </p>
                <h3 className="text-2xl font-extrabold leading-snug mb-2">
                  First 10 Seats: ₹499
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  After 10 seats, regular ticket price is{' '}
                  <strong className="text-white">₹999</strong>. Breakfast &amp; live Q&amp;A
                  included.
                </p>
              </div>
              <a
                href="#register-form"
                className="mt-6 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-extrabold transition-colors"
              >
                Reserve My Seat
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. CLEAN CLIENT TRUST BAR ─── */}
      <section className="no-print py-12 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 max-w-[1260px]">
          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-slate-400 text-center mb-7">
            Trusted by organizations across Junagadh &amp; Gujarat
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {TRUST_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="relative h-9 w-28 sm:w-32 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
