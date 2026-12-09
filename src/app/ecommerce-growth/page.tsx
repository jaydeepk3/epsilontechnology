import { Metadata } from 'next';
import { SolutionPageTemplate } from '@/components/solutions/SolutionPageTemplate';
import { SOLUTION_CONFIGS } from '@/config/solutions';

export const metadata: Metadata = {
  title: 'eCommerce Growth System | Storefront, Ads & Retention | Epsilon Technology',
  description:
    'Increase online store conversions, improve Meta Ads efficiency with server-side CAPI, and automate WhatsApp cart recovery and customer retention.',
  alternates: {
    canonical: 'https://epsilon-technology.com/ecommerce-growth/',
  },
};

export default function EcommerceGrowthPage() {
  return <SolutionPageTemplate config={SOLUTION_CONFIGS['ecommerce-growth']} />;
}
