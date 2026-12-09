import { Metadata } from 'next';
import { SolutionPageTemplate } from '@/components/solutions/SolutionPageTemplate';
import { SOLUTION_CONFIGS } from '@/config/solutions';

export const metadata: Metadata = {
  title: 'Managed Digital Marketing Services | Starting ₹15,000/mo | Epsilon Technology',
  description:
    'Transparent monthly digital marketing plans starting at ₹15,000/month. Social media management, creatives, Meta Ads, analytics, and Google Business Profile optimization.',
  alternates: {
    canonical: 'https://epsilon-technology.com/digital-marketing-services/',
  },
};

export default function DigitalMarketingServicesPage() {
  return <SolutionPageTemplate config={SOLUTION_CONFIGS['digital-marketing-services']} />;
}
