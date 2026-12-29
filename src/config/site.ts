export interface PricingPlan {
  id: string;
  name: string;
  priceInr: string;
  period: string;
  description: string;
  recommended?: boolean;
  features: string[];
  ctaText: string;
}

export interface SolutionCardData {
  number: string;
  id: string;
  title: string;
  audience: string;
  summary: string;
  includes: string[];
  pricingModel: string;
  ctaText: string;
  href: string;
  badge?: string;
}

export interface GrowthLoopStage {
  step: string;
  title: string;
  channels: string;
  description: string;
}

export interface CaseStudySummary {
  slug: string;
  client: string;
  industry: string;
  country: string;
  category: string;
  challenge: string;
  solution: string;
  strategy: string;
  outcome: string;
  imageUrl?: string;
  href: string;
}

export const BRAND = {
  name: 'Epsilon Technology',
  category: 'Growth Systems & Digital Products Company',
  tagline: "We don't just run campaigns. We build growth systems.",
  brandMessage:
    'We build customer acquisition systems, automate business operations and develop digital products that help businesses grow.',
  phone: '+91 81608 81461',
  phoneHref: 'tel:+918160881461',
  whatsappDisplay: '+91 73593 15576',
  whatsappNumber: '917359315576',
  whatsappHref: 'https://wa.me/917359315576',
  email: 'contact@epsilon-technology.com',
  emailHref: 'mailto:contact@epsilon-technology.com',
  address: 'Zanzarda Road, Junagadh, Gujarat, India – 362001',
  hours: '10AM–7PM IST · Reply within 4 hrs',
  founder: 'Jaydeep Kataria',
  autoreplyhubUrl: 'https://autoreplyhub.in/',
  socials: {
    instagram: 'https://www.instagram.com/epsilontechnology/',
    linkedin: 'https://www.linkedin.com/company/epsilon-technology8',
    dribbble: 'https://dribbble.com/epsilontech',
  },
};

export const VERIFIED_STATS = [
  { value: '7+ Years', label: 'Engineering & Growth Experience' },
  { value: '100+', label: 'Digital Products & Systems Delivered' },
  { value: '50+', label: 'Active Business & Clinic Clients' },
  { value: '4.9 ★', label: 'Verified Client Rating' },
  { value: '4+ Countries', label: 'India, UAE, UK, USA & Canada' },
];

export const CLIENT_LOGOS = [
  { name: 'Trimurti Hospitals', src: '/clientlogo/trimurti_hospital.webp' },
  { name: 'Gujarat Police', src: '/clientlogo/gujarat_police.webp' },
  { name: 'Enicet Bathware', src: '/clientlogo/enicet.webp' },
  { name: 'Rainbow Pedia', src: '/clientlogo/rainbow_logo_3-02_-_copy-removebg-preview.webp' },
  { name: 'Windson Solar', src: '/clientlogo/windson_solar.webp' },
  { name: 'Medicos Foundation', src: '/clientlogo/medicos_foundation.webp' },
  { name: 'Sangani Hospital', src: '/clientlogo/Sangani-Hospital-Logo-Gujarati 2 copy.webp' },
  { name: 'Dharti Agro', src: '/clientlogo/dhartiagro.webp' },
  { name: 'Lalkrupa Casting', src: '/clientlogo/lalkrupa_casting.webp' },
  { name: 'Motexo', src: '/clientlogo/motexo.webp' },
];

export const GROWTH_LOOP_STAGES: GrowthLoopStage[] = [
  {
    step: '01',
    title: 'Attract',
    channels: 'Meta Ads, SEO, AEO, Social Media & Local Search',
    description:
      'Put your business in front of buyers actively searching on Google, Google Maps, Instagram, and AI answer engines.',
  },
  {
    step: '02',
    title: 'Capture',
    channels: 'Websites, Landing Pages, Forms & WhatsApp',
    description:
      'Direct every visitor to fast, conversion-focused landing pages and instant WhatsApp entry points with zero friction.',
  },
  {
    step: '03',
    title: 'Qualify',
    channels: 'Chatbots, Lead Qualification & CRM',
    description:
      'Automatically ask the right questions, segment intent, and log every enquiry into a structured CRM pipeline.',
  },
  {
    step: '04',
    title: 'Convert',
    channels: 'Follow-Up Automation & Sales Workflows',
    description:
      'Trigger timely WhatsApp and team follow-ups so high-intent leads book calls, appointments, or orders faster.',
  },
  {
    step: '05',
    title: 'Retain',
    channels: 'WhatsApp Campaigns & Remarketing',
    description:
      'Stay top-of-mind with broadcast updates, post-purchase reminders, and targeted remarketing to drive repeat business.',
  },
  {
    step: '06',
    title: 'Optimize',
    channels: 'Analytics, Conversion Tracking & Continuous Improvement',
    description:
      'Measure cost per lead, response speed, and conversion rates using server-side tracking to refine ROI every month.',
  },
];

export const PRODUCTIZED_SOLUTIONS: SolutionCardData[] = [
  {
    number: '01',
    id: 'customer-acquisition',
    title: 'Customer Acquisition System',
    audience: 'For businesses that want more enquiries and conversions.',
    summary:
      'An end-to-end connected pipeline combining landing pages, paid acquisition, automated qualification, and CRM follow-ups.',
    includes: [
      'High-converting landing pages',
      'Meta Ads management',
      'Automated lead qualification',
      'WhatsApp automation & CRM',
      'Follow-ups & conversion optimization',
    ],
    pricingModel: 'Setup fee + monthly retainer',
    ctaText: 'Explore Acquisition Systems',
    href: '/customer-acquisition-system/',
    badge: 'Flagship Solution',
  },
  {
    number: '02',
    id: 'managed-digital-marketing',
    title: 'Managed Digital Marketing',
    audience: 'For businesses that want consistent visibility, engagement and demand generation.',
    summary:
      'Structured monthly execution covering creative production, social channels, Meta Ads, and local visibility.',
    includes: [
      'Social media management',
      'Content & creative production',
      'Meta Ads management',
      'Customer analytics & reporting',
      'Google Business Profile management (plan-based)',
    ],
    pricingModel: 'Starting at ₹15,000/month',
    ctaText: 'View Marketing Plans',
    href: '/digital-marketing-services/',
  },
  {
    number: '03',
    id: 'search-ai-visibility',
    title: 'Search & AI Visibility',
    audience: 'For businesses that want to get discovered across Google, Google Maps and AI-powered search platforms.',
    summary:
      'Technical SEO, structured Answer Engine Optimization (AEO), and local Maps authority built for sustainable discovery.',
    includes: [
      'Technical & on-page SEO',
      'Answer Engine Optimization (AEO)',
      'Local SEO & Maps optimization',
      'Google Business Profile optimization',
      'Search & AI visibility monitoring',
    ],
    pricingModel: 'Monthly retainer',
    ctaText: 'Improve My Visibility',
    href: '/seo-aeo/',
  },
  {
    number: '04',
    id: 'whatsapp-business-automation',
    title: 'WhatsApp Business Automation',
    audience: 'For businesses that want to automate customer communication, manage enquiries and improve follow-ups.',
    summary:
      'Powered by AutoReplyHub — our proprietary WhatsApp Business API platform for chatbots, CRM, and campaigns.',
    includes: [
      'Official WhatsApp Business API',
      'Chatbot builder & auto-replies',
      'Excel contact upload & bulk campaigns',
      'Lead CRM & automated follow-ups',
      'Campaign analytics & API integrations',
    ],
    pricingModel: 'Starting at ₹1,499/month',
    ctaText: 'Explore AutoReplyHub',
    href: '/autoreplyhub/',
    badge: 'Proprietary SaaS',
  },
  {
    number: '05',
    id: 'ecommerce-growth',
    title: 'eCommerce Growth System',
    audience: 'For online businesses that want to increase conversions, improve advertising efficiency and retain customers.',
    summary:
      'Full-stack store engineering paired with performance marketing, CRO, and automated WhatsApp retention workflows.',
    includes: [
      'Shopify / Next.js eCommerce development',
      'Performance marketing & CAPI tracking',
      'Conversion rate optimization (CRO)',
      'Abandoned cart WhatsApp workflows',
      'Customer retention automation',
    ],
    pricingModel: 'Setup fee + monthly retainer',
    ctaText: 'Grow My Online Store',
    href: '/ecommerce-growth/',
  },
  {
    number: '06',
    id: 'custom-product-development',
    title: 'Custom Product Development',
    audience: 'For businesses that want to develop and own their digital products.',
    summary:
      'Full-cycle engineering for custom websites, mobile apps, eCommerce platforms, and proprietary SaaS products.',
    includes: [
      'Custom websites & web applications',
      'iOS & Android mobile applications',
      'eCommerce platforms',
      'Custom software & SaaS architecture',
      'Full source code ownership',
    ],
    pricingModel: 'Project-based',
    ctaText: 'Discuss Your Project',
    href: '/custom-saas-development/',
  },
];

export const MARKETING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter Plan',
    priceInr: '₹15,000',
    period: '/month',
    description: 'Consistent social presence, creative production, and foundational Meta Ads management.',
    features: [
      'Up to 8 creatives',
      'Social media management',
      'Content creation',
      'Customer analytics',
      'Meta Ads management',
      'One monthly strategy call',
      'Monthly performance report',
    ],
    ctaText: 'Choose Starter Plan',
  },
  {
    id: 'growth',
    name: 'Growth Plan',
    priceInr: '₹20,000',
    period: '/month',
    description: 'Our recommended monthly growth package combining social, Meta Ads, and Google Business Profile optimization.',
    recommended: true,
    features: [
      'Up to 12 creatives',
      'Social media management',
      'Content creation',
      'Customer analytics',
      'Meta Ads management',
      'Google Business Profile optimization',
      'Two monthly strategy calls',
      'Performance reporting',
    ],
    ctaText: 'Choose Growth Plan',
  },
  {
    id: 'scale',
    name: 'Scale Plan',
    priceInr: '₹25,000',
    period: '/month',
    description: 'High-velocity execution with WhatsApp integration and weekly strategy alignment for scaling businesses.',
    features: [
      'Up to 16 creatives',
      'Social media management',
      'Content creation',
      'Customer analytics',
      'Meta Ads management',
      'Google Business Profile optimization',
      'WhatsApp integration',
      'Weekly strategy call',
      'Performance reporting',
    ],
    ctaText: 'Choose Scale Plan',
  },
];

export const AUTOREPLYHUB_FEATURES = [
  {
    title: 'WhatsApp Business API Integration',
    description: 'Official Meta Cloud API connectivity for reliable, policy-compliant business messaging.',
  },
  {
    title: 'Embedded Signup',
    description: 'Streamlined onboarding to connect your WhatsApp Business Account directly inside the platform.',
  },
  {
    title: 'Chatbot Builder',
    description: 'Create automated reply flows to greet leads, answer FAQs, and collect qualification details 24/7.',
  },
  {
    title: 'Message Template Management',
    description: 'Create, submit, and manage Meta-approved utility and marketing templates from one workspace.',
  },
  {
    title: 'Bulk Messaging & Excel Uploads',
    description: 'Upload contact lists via Excel/CSV and send structured WhatsApp campaigns to segmented audiences.',
  },
  {
    title: 'Lead CRM & Automated Follow-Ups',
    description: 'Track every incoming conversation, assign lead statuses, and trigger scheduled follow-up messages.',
  },
  {
    title: 'Campaign Analytics & Wallet Management',
    description: 'Monitor delivery and campaign performance alongside transparent prepaid wallet tracking.',
  },
  {
    title: 'API Integrations',
    description: 'Connect your website forms, landing pages, and external CRMs via REST APIs and webhooks.',
  },
];

export const VERIFIED_CASE_STUDIES: CaseStudySummary[] = [
  {
    slug: 'dearpet',
    client: 'DearPet.in',
    industry: 'Pet Care & Services',
    country: 'India',
    category: 'Web App & Booking System',
    challenge: 'Managing growing pet grooming bookings manually created scheduling friction and administrative overhead.',
    solution: 'Engineered a custom booking platform connecting pet parents with professional groomers and automated scheduling workflows.',
    strategy: 'Full-stack web application architecture with streamlined booking and admin operations.',
    outcome: '50+ bookings handled daily with 3+ hours/day saved in administrative time.',
    imageUrl: '/portfolio/dearpet.webp',
    href: '/portfolio/dearpet/',
  },
  {
    slug: 'ontapp',
    client: 'Ontapp.ca',
    industry: 'Retail & On-Demand Delivery',
    country: 'Canada',
    category: 'eCommerce Platform',
    challenge: 'Needed a compliant, high-speed on-demand delivery storefront capable of handling weekend order spikes across Canadian provinces.',
    solution: 'Built a custom eCommerce delivery platform with integrated age-verification compliance and fast checkout.',
    strategy: 'Conversion-focused storefront UX combined with provincial compliance workflows.',
    outcome: '200% increase in weekend orders with compliant age-verification flows.',
    imageUrl: '/portfolio/ontapp.webp',
    href: '/portfolio/ontapp/',
  },
  {
    slug: 'enicet',
    client: 'Enicet Bathware',
    industry: 'Luxury Bathware (D2C & B2B)',
    country: 'India',
    category: 'eCommerce Growth',
    challenge: 'Large product catalog needed fast filtering and a frictionless checkout experience for both retail buyers and trade clients.',
    solution: 'Developed a Next.js + Node.js eCommerce platform with Razorpay checkout and sub-second catalog filtering.',
    strategy: 'High-speed product discovery architecture and streamlined online payment integration.',
    outcome: '₹4,000+ daily online sales and 35% higher checkout conversion.',
    imageUrl: '/portfolio/enicet.webp',
    href: '/portfolio/enicet/',
  },
  {
    slug: 'junagadh-police',
    client: 'Junagadh Police App',
    industry: 'Government & Public Safety',
    country: 'India',
    category: 'Mobile Application',
    challenge: 'Coordinating large-scale police bandobast (deployment) across districts required secure, real-time mobile coordination.',
    solution: 'Engineered a secure Android application for deployment management, duty assignments, and officer coordination.',
    strategy: 'Reliable mobile architecture with strict security and on-schedule delivery.',
    outcome: '1,000+ officers managed on a unified mobile deployment system, delivered on time.',
    imageUrl: '/portfolio/junagadh-police.webp',
    href: '/portfolio/junagadh-police/',
  },
  {
    slug: 'dr-dp-vora',
    client: 'Dr. D.P. Vora & Healthcare Clinics',
    industry: 'Healthcare & Orthopedics',
    country: 'India',
    category: 'Healthcare Acquisition System',
    challenge: 'Specialists and clinics relied heavily on word-of-mouth and third-party portals while missing direct patient enquiries.',
    solution: 'Implemented Google Business Profile optimization, local SEO, educational video reels, and direct WhatsApp enquiry routing.',
    strategy: 'Connected local search visibility, patient education content, and direct WhatsApp appointment workflows.',
    outcome: 'Dr. D.P. Vora scaled from 0 to 45+ monthly enquiries; Dr. Priyank Bagtharia achieved 1.1M+ educational reel views.',
    imageUrl: '/images/doctors/dr-dp-vora.webp',
    href: '/doctor-marketing/',
  },
  {
    slug: 'ira-organic',
    client: 'Ira Organic Shop',
    industry: 'D2C Wellness & Food',
    country: 'India',
    category: 'eCommerce & Retention',
    challenge: 'Needed a direct-to-consumer store that encouraged repeat purchases and automated pan-India shipping.',
    solution: 'Built a Next.js eCommerce store with Razorpay express UPI checkout and automated Shiprocket fulfillment.',
    strategy: 'Frictionless mobile checkout paired with repeat-order customer workflows.',
    outcome: '3x repeat customer rate with automated pan-India shipping integration.',
    imageUrl: '/portfolio/ira-organic.webp',
    href: '/portfolio/ira-organic/',
  },
];

export const HOME_FAQS = [
  {
    q: 'What is a customer acquisition system?',
    a: 'A customer acquisition system connects every step between an ad or search click and a closed sale or booked appointment: targeted traffic (Meta Ads, SEO, AEO), conversion-focused landing pages, instant WhatsApp or form capture, automated qualification, CRM tracking, and structured follow-ups.',
  },
  {
    q: 'How is Epsilon different from a digital marketing agency?',
    a: 'Traditional agencies only run ads or post social media content. Epsilon Technology combines marketing, full-stack software development, proprietary SaaS (AutoReplyHub), and CRM automation under one roof so your marketing tools and sales workflows operate as one connected system.',
  },
  {
    q: 'Can I purchase individual services?',
    a: 'Yes. While many clients choose our connected Customer Acquisition System, you can also engage us specifically for Managed Digital Marketing, SEO & AEO, AutoReplyHub WhatsApp Automation, or project-based Website, Mobile App, and SaaS development.',
  },
  {
    q: 'Do you offer monthly subscriptions?',
    a: 'Yes. Managed Digital Marketing plans start at ₹15,000/month (Starter, Growth at ₹20,000/month, Scale at ₹25,000/month). AutoReplyHub WhatsApp Business Automation starts at ₹1,499/month. Custom software and websites are billed on a project basis.',
  },
  {
    q: 'Is advertising spend included in monthly marketing plans?',
    a: 'No. Monthly retainer fees cover strategy, creative production, campaign management, analytics, and reporting. Advertising budgets (Meta/Google Ads), official WhatsApp messaging conversation charges, applicable taxes, and additional production costs are separate.',
  },
  {
    q: 'Can I own my website or application source code?',
    a: 'Yes. For custom websites, eCommerce platforms, mobile applications, and custom SaaS development projects, clients receive full ownership of their custom-developed source code upon project completion and settlement of commercial terms.',
  },
  {
    q: 'Can you work with my existing website?',
    a: 'Yes. We can audit your existing website, build high-converting landing pages alongside it, integrate AutoReplyHub WhatsApp automation and server-side conversion tracking, or rebuild it when performance or UX limits your conversions.',
  },
  {
    q: 'Do you work with international businesses?',
    a: 'Yes. We serve clients across India, UAE, UK, USA, and Canada. International clients can request custom USD/AED/GBP pricing tailored to their project or retainer scope.',
  },
  {
    q: 'Do you provide white-label solutions?',
    a: 'Yes. Through our White-Label & Agency Partnership program, agencies, consultants, and software businesses can license or resell our WhatsApp automation, SaaS platforms, and web/mobile engineering under their own brand.',
  },
  {
    q: 'How does AutoReplyHub work?',
    a: 'AutoReplyHub connects your WhatsApp Business number via official Meta Embedded Signup and WhatsApp Business API. From one dashboard, you can build chatbots, manage templates, upload Excel contact lists, run campaigns, track leads in the built-in CRM, and automate follow-ups.',
  },
];
