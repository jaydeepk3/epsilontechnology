import { Metadata } from 'next';
import { SolutionPageTemplate } from '@/components/solutions/SolutionPageTemplate';
import { SOLUTION_CONFIGS } from '@/config/solutions';

export const metadata: Metadata = {
  title: 'SEO & AEO (Answer Engine Optimization) Services | Epsilon Technology',
  description:
    'Get discovered across Google Search, Google Maps, and AI-powered search platforms with technical SEO, AEO, local SEO, and Google Business Profile optimization.',
  alternates: {
    canonical: 'https://epsilon-technology.com/seo-aeo/',
  },
};

export default function SeoAeoPage() {
  return <SolutionPageTemplate config={SOLUTION_CONFIGS['seo-aeo']} />;
}
