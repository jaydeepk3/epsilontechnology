import { Metadata } from 'next';
import HomeLandingClient from './HomeLandingClient';
import { HOME_FAQS } from '@/config/site';

export const metadata: Metadata = {
  title: 'Epsilon Technology | Growth Systems, Automation & Software Development',
  description:
    "Grow your business with customer acquisition systems, digital marketing, SEO, WhatsApp automation and custom software development. Explore Epsilon Technology's managed growth solutions.",
  keywords: [
    'customer acquisition systems',
    'growth systems company',
    'digital marketing agency India',
    'WhatsApp Business automation',
    'AutoReplyHub',
    'SEO and AEO services',
    'custom software development',
    'mobile app development',
    'white-label SaaS solutions',
    'Epsilon Technology',
  ],
  openGraph: {
    title: 'Epsilon Technology | Growth Systems, Automation & Software Development',
    description:
      'We build customer acquisition systems, automate business operations and develop digital products that help businesses grow, convert and scale.',
    url: 'https://epsilon-technology.com/',
    type: 'website',
    images: ['/logo.webp'],
  },
  alternates: {
    canonical: 'https://epsilon-technology.com/',
  },
};

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://epsilon-technology.com/#organization',
        name: 'Epsilon Technology',
        url: 'https://epsilon-technology.com/',
        logo: 'https://epsilon-technology.com/logo.webp',
        description:
          'Growth systems and digital products company combining customer acquisition, digital marketing, WhatsApp automation, and custom software development.',
      },
      {
        '@type': 'Service',
        '@id': 'https://epsilon-technology.com/#growth-systems',
        name: 'Customer Acquisition & Growth Systems',
        provider: { '@id': 'https://epsilon-technology.com/#organization' },
        serviceType: 'Customer Acquisition, Digital Marketing, SEO & AEO, Custom Software Development',
        areaServed: ['India', 'UAE', 'UK', 'USA', 'Canada'],
        description:
          'Connected customer acquisition systems integrating Meta Ads, SEO & AEO, conversion landing pages, AutoReplyHub WhatsApp automation, and CRM workflows.',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://epsilon-technology.com/#autoreplyhub',
        name: 'AutoReplyHub',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: 'https://autoreplyhub.in/',
        creator: { '@id': 'https://epsilon-technology.com/#organization' },
        offers: {
          '@type': 'Offer',
          price: '1499',
          priceCurrency: 'INR',
          description: 'Starting monthly subscription; official WhatsApp messaging charges apply separately.',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeLandingClient />
    </>
  );
}
