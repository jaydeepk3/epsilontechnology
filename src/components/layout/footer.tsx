'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  Dribbble,
  ArrowRight,
  Cpu,
  TrendingUp,
  Building2,
  BookOpen,
  ChevronRight,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { BRAND } from '@/config/site';
import { trackConversionEvent } from '@/lib/tracking';

const footerLinks = [
  {
    icon: TrendingUp,
    title: 'Growth Solutions',
    links: [
      { label: 'Customer Acquisition System', href: '/customer-acquisition-system/' },
      { label: 'Managed Digital Marketing', href: '/digital-marketing-services/' },
      { label: 'SEO & AEO Visibility', href: '/seo-aeo/' },
      { label: 'Local Business Growth', href: '/local-business-growth/' },
      { label: 'eCommerce Growth System', href: '/ecommerce-growth/' },
      { label: 'AutoReplyHub (WhatsApp)', href: '/autoreplyhub/' },
      { label: 'Transparent Pricing', href: '/pricing/' },
    ],
  },
  {
    icon: Cpu,
    title: 'Development & White Label',
    links: [
      { label: 'Website Development', href: '/services/web-development/' },
      { label: 'eCommerce Development', href: '/services/ecommerce-development/' },
      { label: 'Mobile App Development', href: '/services/mobile-app-development/' },
      { label: 'Custom Software & SaaS', href: '/custom-saas-development/' },
      { label: 'Business Automation', href: '/business-automation/' },
      { label: 'White-Label Solutions', href: '/white-label/' },
      { label: 'Doctors & Hospitals', href: '/doctor-marketing/' },
    ],
  },
  {
    icon: Building2,
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about-us/' },
      { label: 'AI Growth Session (Junagadh)', href: '/ai-growth-session/' },
      { label: 'Case Studies', href: '/portfolio/' },
      { label: 'Growth Assessment', href: '/growth-assessment/' },
      { label: 'UAE & Global Services', href: '/uae/' },
      { label: 'Meta Certified Partner', href: '/meta-certified-partner/' },
      { label: 'FAQs', href: '/faqs/' },
      { label: 'Contact Us', href: '/contacts/' },
    ],
    extra: {
      icon: BookOpen,
      title: 'Resources',
      links: [
        { label: 'All Articles & Guides', href: '/blog/' },
        { label: 'Digital Marketing in Junagadh', href: '/digital-marketing-in-junagadh/' },
        { label: 'Doctor Marketing India', href: '/blog/digital-marketing-for-doctors-india/' },
        { label: 'WhatsApp Automation Guide', href: '/blog/whatsapp-automation-for-clinics/' },
      ],
    },
  },
];

const socials = [
  {
    href: BRAND.socials.instagram,
    label: 'Instagram',
    icon: Instagram,
  },
  {
    href: BRAND.socials.linkedin,
    label: 'LinkedIn',
    icon: Linkedin,
  },
  {
    href: BRAND.socials.dribbble,
    label: 'Dribbble',
    icon: Dribbble,
  },
];

export function Footer() {
  const pathname = usePathname();
  const isUAE = pathname?.startsWith('/uae');

  return (
    <footer className="relative bg-[#071426] text-white overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[2px] bg-gradient-to-r from-transparent via-orange-500/80 to-transparent" />

      {/* CTA Strip */}
      <div className="relative border-b border-slate-800/80">
        <div className="container mx-auto px-4 md:px-6 py-10">
          <div className="relative rounded-2xl bg-[#0b1f3a] border border-slate-700/60 px-6 md:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-1">
                Growth Systems &amp; Digital Products
              </p>
              <h3 className="text-xl md:text-2xl font-bold text-white leading-snug">
                Ready to connect your marketing, technology and automation?
              </h3>
              <p className="text-slate-300 text-sm mt-1">
                Get a tailored recommendation based on your business goals and stage.
              </p>
            </div>
            <Link
              href="/growth-assessment/"
              className="flex-shrink-0 inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-orange-600/20 group"
            >
              Find Your Growth Solution
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="relative h-11 w-48 mb-5">
              <Image
                src="/logo.webp"
                alt="Epsilon Technology"
                fill
                className="object-contain object-left brightness-0 invert"
              />
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-sm">
              Epsilon Technology is a growth systems and digital products company. We build customer acquisition systems, automate business operations with AutoReplyHub, and engineer custom websites, mobile apps, and SaaS platforms for Indian and international businesses.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mb-7">
              {socials.map(({ href, label, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-10 h-10 rounded-xl bg-[#0b1f3a] border border-slate-700/70 flex items-center justify-center text-slate-300 hover:text-white hover:bg-orange-600 hover:border-orange-500 transition-all"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>

            {/* Meta Partner Badge */}
            <div className="mb-7">
              <Link
                href="/meta-certified-partner/"
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#0b1f3a] border border-slate-700/70 hover:border-orange-500/50 transition-all group"
              >
                <svg className="w-5 h-5 text-orange-400 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.92 5c-1.4 0-2.67.6-3.6 1.6C12.38 5.6 11.11 5 9.7 5c-3.13 0-5.69 2.5-5.69 5.6 0 3.1 2.56 5.6 5.69 5.6 1.4 0 2.67-.6 3.6-1.6.93 1 2.2 1.6 3.61 1.6 3.14 0 5.7-2.5 5.7-5.6 0-3.1-2.56-5.6-5.7-5.6zm.01 9.2c-1.99 0-3.6-1.6-3.6-3.6 0-2 1.61-3.6 3.6-3.6 1.98 0 3.59 1.6 3.59 3.6 0 2-1.61 3.6-3.59 3.6zM9.7 14.2c-1.99 0-3.6-1.6-3.6-3.6 0-2 1.61-3.6 3.6-3.6 1.98 0 3.6 1.6 3.6 3.6 0 2-1.61 3.6-3.6 3.6z" />
                </svg>
                <div className="flex flex-col text-left">
                  <span className="text-[11px] font-extrabold text-white tracking-wider uppercase leading-none">
                    Meta Ads Partner
                  </span>
                  <span className="text-[10px] text-slate-400 leading-none mt-1 font-medium">
                    Excellence Impact Leader
                  </span>
                </div>
              </Link>
            </div>

            {/* Contact Info */}
            <div className="space-y-2.5 text-sm">
              <a
                href="https://maps.google.com/?q=Junagadh,Gujarat,India"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-slate-300 hover:text-white transition-colors"
              >
                <MapPin size={15} className="text-orange-400 shrink-0 mt-0.5" />
                <span>{BRAND.address}</span>
              </a>
              <a
                href={BRAND.emailHref}
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
              >
                <Mail size={15} className="text-orange-400 shrink-0" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
              >
                <Phone size={15} className="text-orange-400 shrink-0" />
                <span>{BRAND.phone}</span>
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('whatsapp_click', { location: 'footer' })}
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
              >
                <MessageCircle size={15} className="text-orange-400 shrink-0" />
                <span>{BRAND.whatsappDisplay} (WhatsApp)</span>
              </a>
              <div className="flex items-center gap-3 text-slate-400 pt-1">
                <Clock size={15} className="text-orange-400 shrink-0" />
                <span>{BRAND.hours}</span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map(({ icon: ColIcon, title, links, extra }) => (
            <div key={title}>
              <div className="flex items-center gap-2 mb-5">
                <ColIcon size={14} className="text-orange-400 flex-shrink-0" />
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200">{title}</h4>
              </div>
              <ul className="space-y-2.5">
                {links
                  .filter((l) => !(isUAE && l.href === '/doctor-marketing/'))
                  .map(({ label, href }) => (
                    <li key={href + label}>
                      <Link
                        href={href}
                        className="flex items-center gap-1.5 text-slate-400 text-sm hover:text-orange-400 transition-colors group"
                      >
                        <ChevronRight
                          size={12}
                          className="text-slate-600 group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all flex-shrink-0"
                        />
                        {label}
                      </Link>
                    </li>
                  ))}
              </ul>

              {extra && (
                <div className="mt-8">
                  <div className="flex items-center gap-2 mb-4">
                    <extra.icon size={14} className="text-orange-400 flex-shrink-0" />
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200">
                      {extra.title}
                    </h4>
                  </div>
                  <ul className="space-y-2.5">
                    {extra.links.map(({ label, href }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="flex items-center gap-1.5 text-slate-400 text-sm hover:text-orange-400 transition-colors group"
                        >
                          <ChevronRight
                            size={12}
                            className="text-slate-600 group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all flex-shrink-0"
                          />
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Regional Relevance Bar */}
        <div className="border-t border-slate-800/80 pt-6 pb-4 mb-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Regional &amp; Industry Hubs:
            </span>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
              <Link href="/digital-marketing-in-junagadh/" className="hover:text-orange-400 transition-colors">
                Digital Marketing Junagadh
              </Link>
              <span className="text-slate-700">•</span>
              <Link href="/website-development-company-in-junagadh/" className="hover:text-orange-400 transition-colors">
                Web Development Junagadh
              </Link>
              <span className="text-slate-700">•</span>
              <Link href="/mobile-app-development-company-in-junagadh/" className="hover:text-orange-400 transition-colors">
                Mobile App Development Junagadh
              </Link>
              <span className="text-slate-700">•</span>
              <Link href="/performance-marketing-company-in-junagadh/" className="hover:text-orange-400 transition-colors">
                Performance Marketing Junagadh
              </Link>
              <span className="text-slate-700">•</span>
              <Link href="/digital-marketing/gujarat/" className="hover:text-orange-400 transition-colors">
                Healthcare Growth Gujarat
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Epsilon Technology. All rights reserved.</p>
          <p>Serving India, UAE, UK, USA &amp; Canada</p>
        </div>
      </div>
    </footer>
  );
}
