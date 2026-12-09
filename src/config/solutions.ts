import { SolutionPageConfig } from '@/components/solutions/SolutionPageTemplate';

export const SOLUTION_CONFIGS: Record<string, SolutionPageConfig> = {
  'customer-acquisition-system': {
    slug: 'customer-acquisition-system',
    eyebrow: 'Flagship Growth Solution',
    headline: 'More Leads Are Not Enough. You Need a System That Converts Them.',
    subheadline:
      'We design, build, and manage connected customer acquisition pipelines—combining Meta Ads, conversion landing pages, AutoReplyHub WhatsApp qualification, CRM workflows, and server-side analytics.',
    audience: 'Built for growth-focused businesses, clinics, D2C brands, and B2B service providers.',
    painPoints: [
      'Paid ads bring clicks or unverified leads that rarely convert into booked calls or sales.',
      'Enquiries arrive across forms and WhatsApp without fast, consistent follow-up.',
      'Marketing agencies and web developers work in silos with no shared accountability.',
      'Slow landing pages waste ad spend before visitors ever read your offer.',
      'No visibility into cost per qualified lead, response time, or customer acquisition cost.',
      'Cold leads are never nurtured or remarketed systematically.',
    ],
    solutionTitle: 'One Connected Pipeline From First Click to Closed Deal',
    solutionDescription:
      'Instead of running isolated ad campaigns, Epsilon engineers the full acquisition journey: Advertisement or Organic Search → Landing Page → WhatsApp or Lead Form → Automated Qualification → CRM → Follow-up → Sales or Appointments → Remarketing.',
    howItWorks: [
      {
        step: '01',
        title: 'Traffic & Intent Capture',
        description: 'Launch targeted Meta Ads and search/local entry points with server-side CAPI tracking.',
      },
      {
        step: '02',
        title: 'Conversion Landing Pages',
        description: 'Direct visitors to fast, focused pages engineered for form and WhatsApp enquiries.',
      },
      {
        step: '03',
        title: 'WhatsApp & CRM Qualification',
        description: 'AutoReplyHub responds in seconds, qualifies intent, and logs leads into your CRM.',
      },
      {
        step: '04',
        title: 'Follow-Up & Optimization',
        description: 'Automated reminders, remarketing, and monthly KPI reviews refine acquisition cost.',
      },
    ],
    deliverables: [
      'Dedicated conversion-focused landing page architecture',
      'Meta Ads campaign setup, creative direction, and ongoing management',
      'Server-side Meta Conversions API (CAPI) and GA4 event tracking',
      'AutoReplyHub WhatsApp Business API qualification & instant auto-reply flows',
      'CRM pipeline setup with lead status tracking and follow-up workflows',
      'Monthly KPI reporting: CPL, qualified enquiries, response time, and conversion rate',
    ],
    benefits: [
      {
        title: 'Faster Lead Response Time',
        description: 'Engage every enquiry in seconds via automated WhatsApp workflows rather than hours later.',
      },
      {
        title: 'Higher Lead Quality',
        description: 'Pre-qualify budget, location, or service need before your sales or front-desk team steps in.',
      },
      {
        title: 'Single Point of Accountability',
        description: 'One team owns the ads, landing page, WhatsApp automation, and conversion tracking.',
      },
    ],
    commercialModel: {
      label: 'Setup Fee + Monthly Retainer',
      priceNote: 'Custom scoped based on funnel complexity and ad channels',
      details:
        'Includes initial funnel, landing page, CRM, and AutoReplyHub integration setup, followed by a monthly management retainer. Advertising budgets and official WhatsApp messaging charges are separate.',
    },
    caseStudySlugs: ['dr-dp-vora', 'enicet', 'dearpet'],
    faqs: [
      {
        q: 'Do you guarantee a specific number of sales or ROAS?',
        a: 'No. We never fabricate guarantees. We build measurable acquisition infrastructure and optimize cost per lead, response speed, and conversion rates transparently based on real market data.',
      },
      {
        q: 'What is included in the setup vs monthly retainer?',
        a: 'The setup covers landing page engineering, Meta CAPI tracking, AutoReplyHub integration, and CRM pipeline configuration. The monthly retainer covers ongoing campaign management, creative updates, and conversion optimization.',
      },
      {
        q: 'Can this integrate with my existing website or CRM?',
        a: 'Yes. We can connect to your existing website or deploy dedicated high-speed landing pages alongside it, with webhook and API integrations to your CRM.',
      },
    ],
    ctaTitle: 'Ready to Build Your Customer Acquisition System?',
    ctaDescription:
      'Complete our 2-minute Business Growth Assessment or speak with our team to map your acquisition pipeline.',
    primaryCtaText: 'Build My Customer Acquisition System',
    primaryCtaHref: '/growth-assessment/',
  },

  'digital-marketing-services': {
    slug: 'digital-marketing-services',
    eyebrow: 'Managed Digital Marketing',
    headline: 'Consistent Visibility, Creatives & Demand Generation—Without Agency Guesswork.',
    subheadline:
      'Structured monthly digital marketing retainers covering social media management, creative production, Meta Ads management, analytics, and Google Business Profile optimization.',
    audience: 'Designed for businesses seeking reliable monthly execution starting at ₹15,000/month.',
    painPoints: [
      'Inconsistent posting and ad-hoc campaigns that fail to build brand momentum.',
      'Agencies promising "unlimited" deliverables while delivering generic templates.',
      'No connection between social media content, Meta Ads, and local Google visibility.',
      'Unclear reporting focused on vanity likes rather than enquiries and customer analytics.',
    ],
    solutionTitle: 'Productized Monthly Growth With Defined Deliverables',
    solutionDescription:
      'Choose from three transparent monthly packages—Starter (₹15,000/mo), Growth (₹20,000/mo), or Scale (₹25,000/mo)—backed by Meta Ads Partner expertise and structured strategy calls.',
    howItWorks: [
      {
        step: '01',
        title: 'Plan Alignment',
        description: 'Select Starter, Growth, or Scale based on your creative volume and channel needs.',
      },
      {
        step: '02',
        title: 'Content & Creative Production',
        description: 'Produce 8, 12, or 16 structured creatives monthly aligned with your brand.',
      },
      {
        step: '03',
        title: 'Meta Ads & Local Visibility',
        description: 'Run targeted Meta Ads and optimize Google Business Profile (Growth & Scale).',
      },
      {
        step: '04',
        title: 'Strategy Calls & Reporting',
        description: 'Review customer analytics and performance reports on monthly or weekly calls.',
      },
    ],
    deliverables: [
      '8 to 16 monthly creatives depending on selected plan',
      'Social media management and structured content creation',
      'Meta Ads management by an official Meta Ads Partner',
      'Google Business Profile optimization (Growth & Scale plans)',
      'WhatsApp integration (Scale plan)',
      'Monthly, bi-monthly, or weekly strategy calls and performance reporting',
    ],
    benefits: [
      {
        title: 'Transparent Monthly Pricing',
        description: 'Know your exact retainer investment upfront—₹15,000, ₹20,000, or ₹25,000/month.',
      },
      {
        title: 'Meta Partner Expertise',
        description: 'Work with a recognized Meta Ads Partner Excellence Impact Leader.',
      },
      {
        title: 'Upgrade Path to Full Automation',
        description: 'Seamlessly layer AutoReplyHub or custom landing pages as your lead volume grows.',
      },
    ],
    commercialModel: {
      label: 'Monthly Retainer — Starting at ₹15,000/month',
      priceNote: 'Starter ₹15,000/mo · Growth ₹20,000/mo (Recommended) · Scale ₹25,000/mo',
      details:
        'Advertising budgets, WhatsApp messaging usage, applicable taxes, and additional production costs are separate where applicable. International clients can request custom USD/AED/GBP pricing.',
    },
    caseStudySlugs: ['dr-dp-vora', 'enicet', 'ira-organic'],
    faqs: [
      {
        q: 'Is ad spend included in the ₹15,000–₹25,000/month plans?',
        a: 'No. Your Meta Ads or Google Ads media budget is paid directly to the ad platform and is separate from Epsilon’s monthly management retainer.',
      },
      {
        q: 'Which plan is recommended for most growing businesses?',
        a: 'The Growth Plan (₹20,000/month) is our recommended option because it includes 12 creatives, Meta Ads management, Google Business Profile optimization, and two monthly strategy calls.',
      },
    ],
    ctaTitle: 'Choose Your Monthly Growth Plan',
    ctaDescription: 'Compare Starter, Growth, and Scale plans or request international pricing.',
    primaryCtaText: 'View Marketing Plans',
    primaryCtaHref: '/pricing/',
  },

  'seo-aeo': {
    slug: 'seo-aeo',
    eyebrow: 'Search & AI Visibility',
    headline: 'Get Discovered Across Google Search, Google Maps & AI-Powered Search.',
    subheadline:
      'Technical SEO, Answer Engine Optimization (AEO), local SEO, and Google Business Profile optimization designed to build durable organic authority.',
    audience: 'For clinics, B2B firms, local businesses, and SaaS/eCommerce brands.',
    painPoints: [
      'Competitors consistently outrank you on Google Search and Google Maps 3-Pack.',
      'AI search tools like ChatGPT and Perplexity rarely cite your business or expertise.',
      'Your website lacks structured schema markup, fast Core Web Vitals, and clear topic authority.',
      'Heavy reliance on paid ads because organic search brings negligible enquiries.',
    ],
    solutionTitle: 'Structured SEO + Answer Engine Optimization (AEO)',
    solutionDescription:
      'We combine technical site architecture, schema markup, local Google Business Profile authority, and clear entity-rich content so both search engines and AI platforms can understand and surface your business.',
    howItWorks: [
      {
        step: '01',
        title: 'Technical & Visibility Audit',
        description: 'Evaluate crawlability, Core Web Vitals, schema, and local Maps positioning.',
      },
      {
        step: '02',
        title: 'On-Page & Schema Architecture',
        description: 'Implement clean heading hierarchy, canonical URLs, and structured JSON-LD.',
      },
      {
        step: '03',
        title: 'Local & AEO Content',
        description: 'Publish authoritative, question-answering pages and optimize Google Business Profile.',
      },
      {
        step: '04',
        title: 'Visibility Monitoring',
        description: 'Track search impressions, local calls, and organic enquiry growth monthly.',
      },
    ],
    deliverables: [
      'Technical SEO audit and Core Web Vitals optimization',
      'On-page SEO and structured FAQ / Service / Organization schema markup',
      'Answer Engine Optimization (AEO) content structuring',
      'Google Business Profile optimization and local citation hygiene',
      'Monthly search and AI visibility monitoring reports',
    ],
    benefits: [
      {
        title: 'Compounding Organic Discovery',
        description: 'Build long-term search visibility that reduces sole dependence on paid ads.',
      },
      {
        title: 'AI-Ready Information Architecture',
        description: 'Clear, factual content structured for modern AI-assisted search platforms.',
      },
      {
        title: 'Honest, Policy-Safe Execution',
        description: 'No spammy backlink schemes and no fabricated ranking guarantees.',
      },
    ],
    commercialModel: {
      label: 'Monthly Retainer',
      priceNote: 'Scoped by market competitiveness, city/national reach, and content volume',
      details:
        'Available as a standalone managed growth retainer or integrated into our Customer Acquisition System. Note: No agency can guarantee specific Google rankings or inclusion in AI-generated answers.',
    },
    caseStudySlugs: ['dr-dp-vora', 'dearpet', 'enicet'],
    faqs: [
      {
        q: 'Do you guarantee #1 Google rankings or ChatGPT mentions?',
        a: 'No. Search engines and AI models control their own ranking algorithms. We implement verified technical, local, and content best practices to maximize your eligibility and visibility.',
      },
      {
        q: 'How long does SEO & AEO take to show measurable traction?',
        a: 'Local Google Business Profile improvements often show traction within 4 to 8 weeks, while competitive organic website SEO typically compounds over 3 to 6 months.',
      },
    ],
    ctaTitle: 'Improve Your Search & AI Visibility',
    ctaDescription: 'Start with a Business Growth Assessment to evaluate your current visibility gaps.',
    primaryCtaText: 'Improve My Visibility',
    primaryCtaHref: '/growth-assessment/',
  },

  'local-business-growth': {
    slug: 'local-business-growth',
    eyebrow: 'Local & Service Businesses',
    headline: 'Turn Local Searches and Social Views Into Daily Enquiries.',
    subheadline:
      'A practical growth system for clinics, showrooms, service providers, and regional businesses combining Google Business Profile, local ads, and WhatsApp automation.',
    audience: 'Ideal for Junagadh, Gujarat, pan-India, and international local service businesses.',
    painPoints: [
      'Local customers search "near me" on Google Maps and call competitors instead.',
      'Staff miss incoming calls or forget to follow up with WhatsApp enquiries.',
      'Generic websites fail to build trust or convert mobile visitors.',
    ],
    solutionTitle: 'Local Visibility + Instant WhatsApp Lead Capture',
    solutionDescription:
      'We pair Google Business Profile optimization and hyperlocal Meta/Google Ads with AutoReplyHub so every local enquiry receives an immediate, structured response.',
    howItWorks: [
      {
        step: '01',
        title: 'Google Maps Authority',
        description: 'Optimize categories, services, posts, and local trust signals.',
      },
      {
        step: '02',
        title: 'Targeted Local Ads',
        description: 'Reach high-intent buyers within your exact service radius.',
      },
      {
        step: '03',
        title: 'WhatsApp Auto-Capture',
        description: 'Route calls and clicks into AutoReplyHub for instant booking or quotes.',
      },
      {
        step: '04',
        title: 'Repeat & Review Loops',
        description: 'Automate follow-ups and customer feedback requests.',
      },
    ],
    deliverables: [
      'Google Business Profile optimization & local SEO',
      'Location-targeted Meta Ads & creative production',
      'Mobile-first local landing page or website optimization',
      'AutoReplyHub WhatsApp enquiry & follow-up automation',
    ],
    benefits: [
      {
        title: 'Consistent Local Enquiries',
        description: 'Capture high-intent customers actively searching in your city or region.',
      },
      {
        title: 'Zero Missed Leads',
        description: 'Automated WhatsApp replies ensure prospects are engaged even after hours.',
      },
    ],
    commercialModel: {
      label: 'Monthly Retainer or Setup + Retainer',
      priceNote: 'Digital marketing plans start at ₹15,000/month; AutoReplyHub starts at ₹1,499/month',
      details: 'Flexible combinations depending on whether you need ads, local SEO, WhatsApp automation, or all three.',
    },
    caseStudySlugs: ['dr-dp-vora', 'dearpet', 'enicet'],
    faqs: [
      {
        q: 'Do you work with businesses outside Junagadh and Gujarat?',
        a: 'Yes. While we are headquartered in Junagadh, Gujarat, we serve local and multi-location businesses across India as well as UAE, UK, USA, and Canada.',
      },
    ],
    ctaTitle: 'Grow Your Local Business Predictably',
    ctaDescription: 'Tell us your city and industry to get a tailored local growth plan.',
    primaryCtaText: 'Get My Local Growth Plan',
    primaryCtaHref: '/growth-assessment/',
  },

  'ecommerce-growth': {
    slug: 'ecommerce-growth',
    eyebrow: 'eCommerce Growth System',
    headline: 'Increase Store Conversions, Ad Efficiency & Repeat Orders.',
    subheadline:
      'We combine high-speed Shopify and Next.js eCommerce engineering with Meta Ads performance marketing, CRO, and automated WhatsApp cart recovery.',
    audience: 'For D2C brands, retail stores, and B2B commerce platforms.',
    painPoints: [
      'Storefront loads slowly on mobile, causing high bounce rates before checkout.',
      'Meta Ads drive traffic, but add-to-cart and checkout conversion rates stay low.',
      'Abandoned carts go unrecovered and past buyers rarely return for repeat orders.',
      'Disconnected pixel tracking makes ROAS measurement unreliable.',
    ],
    solutionTitle: 'Full-Stack Storefront + Performance + Retention Automation',
    solutionDescription:
      'From sub-second product filtering and express UPI/card checkout to server-side Meta CAPI and automated WhatsApp cart recovery, we optimize the entire eCommerce revenue loop.',
    howItWorks: [
      {
        step: '01',
        title: 'Storefront & CRO Audit',
        description: 'Eliminate mobile checkout friction and improve product page clarity.',
      },
      {
        step: '02',
        title: 'Server-Side CAPI & Feeds',
        description: 'Configure accurate purchase tracking and dynamic product catalogs.',
      },
      {
        step: '03',
        title: 'Performance Acquisition',
        description: 'Scale Meta Ads and search campaigns focused on profitable unit economics.',
      },
      {
        step: '04',
        title: 'WhatsApp Retention',
        description: 'Automate abandoned cart nudges, order updates, and repeat-order campaigns.',
      },
    ],
    deliverables: [
      'Shopify, WooCommerce, or custom Next.js storefront optimization',
      'Server-side Meta Conversions API (CAPI) & GA4 eCommerce tracking',
      'Performance marketing & dynamic catalog ad management',
      'AutoReplyHub abandoned cart & repeat-purchase WhatsApp workflows',
    ],
    benefits: [
      {
        title: 'Higher Checkout Completion',
        description: 'Faster pages and streamlined payment flows reduce drop-offs.',
      },
      {
        title: 'Automated Cart & Customer Retention',
        description: 'Recover lost checkouts and drive repeat orders via WhatsApp.',
      },
    ],
    commercialModel: {
      label: 'Setup Fee + Monthly Retainer (or Project-Based Store Build)',
      priceNote: 'Custom scoped to store platform, SKU count, and marketing channels',
      details: 'Ad spend and WhatsApp messaging charges are separate.',
    },
    caseStudySlugs: ['enicet', 'ira-organic', 'ontapp'],
    faqs: [
      {
        q: 'Do you build custom Next.js stores as well as Shopify?',
        a: 'Yes. We have delivered both Shopify D2C stores (like Orza Cooktops) and custom Next.js + Node.js eCommerce platforms (like Enicet Bathware and Ira Organic Shop).',
      },
    ],
    ctaTitle: 'Scale Your Online Store',
    ctaDescription: 'Share your store URL and growth targets in our quick assessment.',
    primaryCtaText: 'Grow My Online Store',
    primaryCtaHref: '/growth-assessment/',
  },

  'business-automation': {
    slug: 'business-automation',
    eyebrow: 'Business Automation',
    headline: 'Stop Losing Leads and Staff Hours to Manual Follow-Ups.',
    subheadline:
      'Automate enquiry capture, WhatsApp responses, lead qualification, CRM updates, and follow-up reminders across your sales and operations.',
    audience: 'For businesses, clinics, and teams handling daily customer enquiries.',
    painPoints: [
      'Leads sit unanswered in personal WhatsApp chats or email inboxes for hours.',
      'Sales teams spend hours sending repetitive pricing, location, and FAQ replies.',
      'No centralized CRM record of who followed up and what stage each lead is in.',
    ],
    solutionTitle: 'Connected Workflow & WhatsApp Automation',
    solutionDescription:
      'Powered by AutoReplyHub and custom webhook/API integrations, we connect your website forms, Meta Lead Ads, and WhatsApp into one automated pipeline.',
    howItWorks: [
      {
        step: '01',
        title: 'Map Enquiry Sources',
        description: 'Connect website forms, Meta Lead Ads, and WhatsApp click-to-chat links.',
      },
      {
        step: '02',
        title: 'Automated Qualification',
        description: 'Deploy chatbot flows to collect name, requirement, and budget automatically.',
      },
      {
        step: '03',
        title: 'CRM Sync & Routing',
        description: 'Log qualified leads into your CRM and notify the right team member.',
      },
      {
        step: '04',
        title: 'Scheduled Follow-Ups',
        description: 'Trigger reminders and nurture messages without manual copy-pasting.',
      },
    ],
    deliverables: [
      'AutoReplyHub WhatsApp Business API setup and chatbot flows',
      'Website & Meta Lead Ad webhook integrations',
      'Lead CRM pipeline configuration and status tagging',
      'Automated follow-up templates and campaign workflows',
    ],
    benefits: [
      {
        title: '24/7 Instant Response',
        description: 'Every prospect receives an immediate, helpful response day or night.',
      },
      {
        title: 'Operational Leverage',
        description: 'Free your team from repetitive manual messaging so they focus on closing.',
      },
    ],
    commercialModel: {
      label: 'SaaS Subscription + Optional Custom Integration',
      priceNote: 'AutoReplyHub starts at ₹1,499/month; custom API/CRM integrations scoped by requirement',
      details: 'Official WhatsApp messaging charges apply separately.',
    },
    caseStudySlugs: ['dearpet', 'dr-dp-vora', 'junagadh-police'],
    faqs: [
      {
        q: 'Can you integrate WhatsApp automation with our existing software?',
        a: 'Yes. AutoReplyHub supports REST APIs and webhooks, and our engineering team builds custom integrations with ERPs, CRMs, and booking platforms.',
      },
    ],
    ctaTitle: 'Automate Your Enquiry & Follow-Up Workflows',
    ctaDescription: 'Explore AutoReplyHub or request a tailored automation assessment.',
    primaryCtaText: 'Explore AutoReplyHub',
    primaryCtaHref: '/autoreplyhub/',
  },

  'custom-saas-development': {
    slug: 'custom-saas-development',
    eyebrow: 'Custom Software & SaaS Development',
    headline: 'Build and Own Digital Products Engineered for Scale.',
    subheadline:
      'Full-cycle product engineering for custom web platforms, SaaS applications, mobile apps, and internal business systems—with clean architecture and full source code ownership.',
    audience: 'For startups, enterprises, and growing businesses building proprietary technology.',
    painPoints: [
      'Off-the-shelf tools force your business into rigid workflows and rising per-seat fees.',
      'Freelancers or fragmented dev shops deliver unmaintainable code without product thinking.',
      'Need a technical partner who understands both software architecture and customer acquisition.',
    ],
    solutionTitle: 'Production-Grade Engineering With Full Ownership',
    solutionDescription:
      'We architect and build scalable applications using Next.js, React, Node.js, Python, PostgreSQL, React Native, and AWS/Vercel—backed by 7+ years and 100+ delivered products.',
    howItWorks: [
      {
        step: '01',
        title: 'Product & Architecture Discovery',
        description: 'Define user flows, database schema, API contracts, and milestone scope.',
      },
      {
        step: '02',
        title: 'UI/UX & Iterative Sprints',
        description: 'Design clean interfaces and ship working builds in transparent weekly milestones.',
      },
      {
        step: '03',
        title: 'QA, Security & Performance',
        description: 'Test APIs, authentication, Core Web Vitals, and edge cases rigorously.',
      },
      {
        step: '04',
        title: 'Launch & Code Handover',
        description: 'Deploy to production cloud infrastructure with full source code ownership.',
      },
    ],
    deliverables: [
      'Technical architecture, database modeling, and API specification',
      'Custom frontend (Next.js / React) and backend (Node.js / Python / PostgreSQL)',
      'Role-based access, payment gateways (Razorpay / Stripe), and third-party APIs',
      'Production deployment, documentation, and full source code ownership',
    ],
    benefits: [
      {
        title: '100% Source Code Ownership',
        description: 'You own the custom-built software asset and intellectual property.',
      },
      {
        title: 'Built by SaaS Creators',
        description: 'We build and operate our own SaaS products (like AutoReplyHub), not just client demos.',
      },
    ],
    commercialModel: {
      label: 'Project-Based Engineering',
      priceNote: 'Scoped by milestone deliverables and technical complexity',
      details: 'Clear milestone billing and commercial terms agreed before development begins.',
    },
    caseStudySlugs: ['dearpet', 'junagadh-police', 'ontapp'],
    faqs: [
      {
        q: 'Do we receive full source code ownership?',
        a: 'Yes. For custom website, mobile app, eCommerce, and SaaS development projects, clients receive full ownership of the custom-developed source code upon project completion.',
      },
    ],
    ctaTitle: 'Discuss Your Custom Software or SaaS Product',
    ctaDescription: 'Share your product requirements to receive a technical scope and estimate.',
    primaryCtaText: 'Discuss Your Project',
    primaryCtaHref: '/contacts/',
  },
};
