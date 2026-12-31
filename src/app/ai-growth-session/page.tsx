import { Metadata } from 'next';
import { Noto_Sans_Gujarati } from 'next/font/google';
import { AiGrowthSessionClient } from '@/components/session/AiGrowthSessionClient';
import { getSessionPricingState } from '@/lib/ai-growth-session';

export const dynamic = 'force-dynamic';

const notoGujarati = Noto_Sans_Gujarati({
  subsets: ['gujarati'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-gujarati',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ધંધો તમારો, માર્કેટિંગ અને Growth AIનું! | Live Session Junagadh',
  description:
    'Epsilon Technology Live Session in Junagadh on 23 Jan 2027 (7:30 AM – 9:30 AM, Sarovar Portico Hotel). Learn Meta Ads, Practical AI, WhatsApp AI Chatbot & Automation. Early Bird ₹499.',
  alternates: {
    canonical: 'https://epsilon-technology.com/ai-growth-session/',
  },
  openGraph: {
    title: 'ધંધો તમારો, માર્કેટિંગ અને Growth AIનું! | Epsilon Technology Live Session',
    description:
      '23 જાન્યુઆરી, 2027 | સવારે 7:30 થી 9:30 | Sarovar Portico Hotel, Junagadh. Early Bird Offer ₹499 (માત્ર 30 મર્યાદિત સીટો).',
    url: 'https://epsilon-technology.com/ai-growth-session/',
    siteName: 'Epsilon Technology',
    type: 'website',
  },
};

const eventJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'ધંધો તમારો, માર્કેટિંગ અને Growth AIનું! - Live Session',
  startDate: '2027-01-23T07:30:00+05:30',
  endDate: '2027-01-23T09:30:00+05:30',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  location: {
    '@type': 'Place',
    name: 'Sarovar Portico Hotel',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Junagadh',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
  },
  organizer: {
    '@type': 'Organization',
    name: 'Epsilon Technology',
    url: 'https://epsilon-technology.com/',
  },
  offers: {
    '@type': 'Offer',
    price: '499',
    priceCurrency: 'INR',
    availability: 'https://schema.org/LimitedAvailability',
    url: 'https://epsilon-technology.com/ai-growth-session/',
  },
};

export default async function AiGrowthSessionPage() {
  const { priceInr: activePrice } = await getSessionPricingState();
  const dynamicEventJsonLd = {
    ...eventJsonLd,
    offers: {
      ...eventJsonLd.offers,
      price: String(activePrice),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dynamicEventJsonLd) }}
      />
      <AiGrowthSessionClient
        gujaratiFontClass={`${notoGujarati.className} ${notoGujarati.variable}`}
        initialPriceInr={activePrice}
      />
    </>
  );
}
