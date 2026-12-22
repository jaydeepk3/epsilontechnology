'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  Menu,
  X,
  ChevronDown,
  Globe,
  Smartphone,
  ShoppingCart,
  MessageSquare,
  Stethoscope,
  Layout,
  MapPin,
  Target,
  TrendingUp,
  Search,
  Layers,
  Code2,
  Building2,
  Briefcase,
  Handshake,
  KeyRound,
  ArrowRight,
  Workflow,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Pages whose hero sections have a dark/navy background — header needs light text
const DARK_HERO_PATHS = ['/uae/', '/it-services/', '/portfolio/'];

interface DropdownItem {
  name: string;
  href: string;
  icon: React.ElementType;
  desc: string;
  badge?: string;
}

const growthSolutions: DropdownItem[] = [
  {
    name: 'Customer Acquisition Funnels',
    href: '/customer-acquisition-system/',
    icon: Target,
    desc: 'Flagship end-to-end lead, CRM & conversion system',
    badge: 'Flagship',
  },
  {
    name: 'Digital Marketing',
    href: '/digital-marketing-services/',
    icon: TrendingUp,
    desc: 'Managed monthly growth, Meta Ads & creative production',
  },
  {
    name: 'SEO & AEO',
    href: '/seo-aeo/',
    icon: Search,
    desc: 'Google Search, Maps & AI answer engine visibility',
  },
  {
    name: 'Local Business Growth',
    href: '/local-business-growth/',
    icon: MapPin,
    desc: 'Google Business Profile, local search & WhatsApp capture',
  },
  {
    name: 'eCommerce Growth',
    href: '/ecommerce-growth/',
    icon: ShoppingCart,
    desc: 'Store conversion optimization, ads & retention automation',
  },
  {
    name: 'AI Growth Session (Junagadh)',
    href: '/ai-growth-session/',
    icon: Sparkles,
    desc: 'Live workshop: Meta Ads, AI, WhatsApp Chatbot & Automation',
    badge: '23 Jan',
  },
];

const developmentServices: DropdownItem[] = [
  {
    name: 'Website Development',
    href: '/services/web-development/',
    icon: Layout,
    desc: 'Fast, conversion-focused Next.js & custom websites',
  },
  {
    name: 'eCommerce Development',
    href: '/services/ecommerce-development/',
    icon: ShoppingCart,
    desc: 'Custom & Shopify stores engineered for checkout speed',
  },
  {
    name: 'Mobile Application Development',
    href: '/services/mobile-app-development/',
    icon: Smartphone,
    desc: 'iOS & Android React Native apps with scalable backends',
  },
  {
    name: 'Custom Software & SaaS Development',
    href: '/custom-saas-development/',
    icon: Code2,
    desc: 'Proprietary web platforms, APIs & SaaS product engineering',
  },
];

const productsMenu: DropdownItem[] = [
  {
    name: 'AutoReplyHub',
    href: '/autoreplyhub/',
    icon: MessageSquare,
    desc: 'WhatsApp Business API, chatbots, CRM & campaigns from ₹1,499/mo',
    badge: 'SaaS',
  },
  {
    name: 'Business Automation',
    href: '/business-automation/',
    icon: Workflow,
    desc: 'Lead routing, CRM workflows & automated follow-ups',
  },
  {
    name: 'WhatsApp Business API',
    href: '/product/whatsapp-business-api/',
    icon: Globe,
    desc: 'Official Meta Cloud API integration & template workflows',
  },
];

const whiteLabelMenu: DropdownItem[] = [
  {
    name: 'White-Label Software',
    href: '/white-label/',
    icon: Layers,
    desc: 'Launch WhatsApp automation & SaaS under your brand',
  },
  {
    name: 'Agency Partnerships',
    href: '/white-label/#partnerships',
    icon: Handshake,
    desc: 'Dedicated web, mobile & automation delivery for agencies',
  },
  {
    name: 'Software Licensing',
    href: '/white-label/#licensing',
    icon: KeyRound,
    desc: 'Source code licensing & multi-tenant SaaS deployments',
  },
];

const industriesMenu: DropdownItem[] = [
  {
    name: 'Doctors & Hospitals',
    href: '/doctor-marketing/',
    icon: Stethoscope,
    desc: 'Patient acquisition, healthcare SEO & OPD automation',
  },
  {
    name: 'eCommerce Brands',
    href: '/ecommerce-growth/',
    icon: ShoppingCart,
    desc: 'D2C storefronts, ROAS tracking & cart recovery',
  },
  {
    name: 'Local & Service Businesses',
    href: '/local-business-growth/',
    icon: Building2,
    desc: 'Maps visibility, lead generation & WhatsApp follow-ups',
  },
  {
    name: 'Startups & Enterprises',
    href: '/custom-saas-development/',
    icon: Briefcase,
    desc: 'Custom SaaS, mobile apps & workflow automation',
  },
];

function NavDropdown({
  label,
  items,
  textColor,
  wide = false,
}: {
  label: string;
  items: DropdownItem[];
  textColor: string;
  wide?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative group/dropdown"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className={`flex items-center gap-1 font-semibold text-[13px] tracking-wide transition-colors duration-200 whitespace-nowrap py-2 ${textColor}`}
        aria-expanded={isOpen}
      >
        {label}
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : 'group-hover/dropdown:rotate-180'}`}
        />
      </button>

      {/* Hover bridge */}
      <div className="absolute top-full left-0 h-3 w-full" />

      {/* Mega / Dropdown Panel (always in DOM for SEO crawlability) */}
      <div
        className={`absolute top-[calc(100%+0.5rem)] -left-4 ${
          wide ? 'w-[440px]' : 'w-[340px]'
        } bg-white rounded-2xl shadow-[0_20px_50px_rgba(11,31,58,0.14)] border border-slate-200/90 overflow-hidden z-50 p-2.5 transition-all duration-200 ${
          isOpen
            ? 'opacity-100 visible translate-y-0 pointer-events-auto'
            : 'opacity-0 invisible -translate-y-1.5 pointer-events-none group-hover/dropdown:opacity-100 group-hover/dropdown:visible group-hover/dropdown:translate-y-0 group-hover/dropdown:pointer-events-auto'
        }`}
      >
        <div className="flex flex-col gap-0.5">
          {items.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex items-start gap-3.5 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
            >
              <div className="w-9 h-9 rounded-lg bg-[#0b1f3a]/5 flex items-center justify-center shrink-0 group-hover/item:bg-orange-600 transition-colors mt-0.5">
                <item.icon
                  size={17}
                  className="text-[#0b1f3a] group-hover/item:text-white transition-colors"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-900 text-[13.5px] leading-snug group-hover/item:text-orange-600 transition-colors">
                    {item.name}
                  </span>
                  {item.badge && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-orange-50 text-orange-700 border border-orange-200">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-slate-500 text-[11.5px] mt-0.5 leading-snug">
                  {item.desc}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileAccordion({
  title,
  items,
  isOpen,
  onToggle,
  onNavigate,
}: {
  title: string;
  items: DropdownItem[];
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/70">
      <button
        type="button"
        className="flex items-center justify-between w-full text-left text-[15px] font-bold text-slate-900 py-3.5 px-4"
        onClick={onToggle}
      >
        {title}
        <ChevronDown
          size={17}
          className={`transition-transform duration-200 text-slate-500 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-2.5 pb-2.5"
          >
            <div className="flex flex-col gap-1">
              {items.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onNavigate}
                  className="flex items-center gap-3 py-2.5 px-3 rounded-xl text-slate-700 hover:bg-orange-600 hover:text-white transition-colors group"
                >
                  <item.icon size={16} className="text-orange-600 group-hover:text-white shrink-0" />
                  <span className="font-semibold text-sm">{item.name}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>('growth');
  const pathname = usePathname();

  const isDarkHero = DARK_HERO_PATHS.some(
    (p) => p === pathname || (p !== '/' && pathname?.startsWith(p))
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const textColor =
    !isScrolled && isDarkHero
      ? 'text-white/90 hover:text-white'
      : 'text-slate-700 hover:text-orange-600';
  const logoFilter = !isScrolled && isDarkHero ? 'brightness-0 invert' : '';

  const toggleMobileSection = (key: string) => {
    setOpenMobileSection((prev) => (prev === key ? null : key));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(11,31,58,0.06)] py-2.5 border-b border-slate-200/70'
          : isDarkHero
          ? 'bg-transparent py-4'
          : 'bg-white/90 backdrop-blur-md py-3.5 border-b border-slate-100'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0 group">
          <div className="relative h-9 w-36 md:h-10 md:w-44 transition-transform duration-300 group-hover:scale-[1.02]">
            <Image
              src="/logo.webp"
              alt="Epsilon Technology"
              fill
              className={`object-contain object-left transition-all duration-300 ${logoFilter}`}
              priority
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5">
          <NavDropdown label="Growth Solutions" items={growthSolutions} textColor={textColor} wide />
          <NavDropdown label="Development" items={developmentServices} textColor={textColor} wide />
          <NavDropdown label="Products" items={productsMenu} textColor={textColor} />
          <NavDropdown label="White Label" items={whiteLabelMenu} textColor={textColor} />
          <NavDropdown label="Industries" items={industriesMenu} textColor={textColor} />

          <Link
            href="/ai-growth-session/"
            className={`inline-flex items-center gap-1.5 font-bold text-[12.5px] tracking-wide whitespace-nowrap transition-colors px-2.5 py-1 rounded-full border ${
              pathname?.startsWith('/ai-growth-session')
                ? 'bg-orange-600 text-white border-orange-600'
                : !isScrolled && isDarkHero
                ? 'bg-orange-500/20 text-orange-200 border-orange-400/40 hover:bg-orange-500 hover:text-white'
                : 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-600 hover:text-white hover:border-orange-600'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
            AI Session
          </Link>
          <Link
            href="/portfolio/"
            className={`font-semibold text-[13px] tracking-wide whitespace-nowrap transition-colors ${
              pathname?.startsWith('/portfolio') ? 'text-orange-600' : textColor
            }`}
          >
            Case Studies
          </Link>
          <Link
            href="/pricing/"
            className={`font-semibold text-[13px] tracking-wide whitespace-nowrap transition-colors ${
              pathname?.startsWith('/pricing') ? 'text-orange-600' : textColor
            }`}
          >
            Pricing
          </Link>
          <Link
            href="/about-us/"
            className={`font-semibold text-[13px] tracking-wide whitespace-nowrap transition-colors ${
              pathname?.startsWith('/about-us') ? 'text-orange-600' : textColor
            }`}
          >
            About Us
          </Link>
          <Link
            href="/blog/"
            className={`font-semibold text-[13px] tracking-wide whitespace-nowrap transition-colors ${
              pathname?.startsWith('/blog') ? 'text-orange-600' : textColor
            }`}
          >
            Resources
          </Link>
          <Link
            href="/contacts/"
            className={`font-semibold text-[13px] tracking-wide whitespace-nowrap transition-colors ${
              pathname?.startsWith('/contacts') ? 'text-orange-600' : textColor
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Primary Header CTA */}
        <div className="hidden xl:flex items-center shrink-0">
          <Link
            href="/growth-assessment/"
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs tracking-wide transition-all shadow-sm ${
              !isScrolled && isDarkHero
                ? 'bg-orange-500 hover:bg-orange-600 text-white'
                : 'bg-[#0b1f3a] hover:bg-orange-600 text-white'
            }`}
          >
            Find Your Growth Solution
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Mobile / Tablet Toggle */}
        <div className="flex xl:hidden items-center gap-2">
          <Link
            href="/growth-assessment/"
            className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 rounded-xl font-bold text-xs bg-orange-600 hover:bg-orange-700 text-white transition-colors"
          >
            Growth Assessment
          </Link>
          <button
            type="button"
            className={`p-2 rounded-xl transition-colors ${
              !isScrolled && isDarkHero
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
            }`}
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden absolute top-[calc(100%+0.5rem)] left-4 right-4 bg-white rounded-3xl shadow-[0_25px_60px_rgba(11,31,58,0.2)] border border-slate-200 overflow-hidden z-50 max-h-[82vh] overflow-y-auto"
          >
            <div className="p-4 flex flex-col gap-2.5">
              <MobileAccordion
                title="Growth Solutions"
                items={growthSolutions}
                isOpen={openMobileSection === 'growth'}
                onToggle={() => toggleMobileSection('growth')}
                onNavigate={() => setMobileMenuOpen(false)}
              />
              <MobileAccordion
                title="Development"
                items={developmentServices}
                isOpen={openMobileSection === 'dev'}
                onToggle={() => toggleMobileSection('dev')}
                onNavigate={() => setMobileMenuOpen(false)}
              />
              <MobileAccordion
                title="Products"
                items={productsMenu}
                isOpen={openMobileSection === 'products'}
                onToggle={() => toggleMobileSection('products')}
                onNavigate={() => setMobileMenuOpen(false)}
              />
              <MobileAccordion
                title="White Label"
                items={whiteLabelMenu}
                isOpen={openMobileSection === 'whitelabel'}
                onToggle={() => toggleMobileSection('whitelabel')}
                onNavigate={() => setMobileMenuOpen(false)}
              />
              <MobileAccordion
                title="Industries"
                items={industriesMenu}
                isOpen={openMobileSection === 'industries'}
                onToggle={() => toggleMobileSection('industries')}
                onNavigate={() => setMobileMenuOpen(false)}
              />

              <Link
                href="/ai-growth-session/"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#0b1f3a] to-[#13325b] text-white font-bold text-sm flex items-center justify-between gap-2 shadow-sm"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles size={16} className="text-orange-400 shrink-0" />
                  AI Growth Session (Junagadh)
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-500 text-white shrink-0">
                  23 Jan
                </span>
              </Link>

              <div className="grid grid-cols-2 gap-2 pt-1">
                {[
                  { name: 'Case Studies', href: '/portfolio/' },
                  { name: 'Pricing', href: '/pricing/' },
                  { name: 'About Us', href: '/about-us/' },
                  { name: 'Resources', href: '/blog/' },
                  { name: 'Contact', href: '/contacts/' },
                ].map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-bold text-slate-800 py-3 px-4 rounded-xl bg-slate-50 border border-slate-200/70 hover:bg-orange-600 hover:text-white transition-colors text-center"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <Link
                href="/growth-assessment/"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full mt-2 py-3.5 px-5 rounded-2xl font-bold text-sm text-center bg-orange-600 hover:bg-orange-700 text-white shadow-md flex items-center justify-center gap-2"
              >
                Find Your Growth Solution
                <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
