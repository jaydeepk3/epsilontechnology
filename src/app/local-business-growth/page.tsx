import { Metadata } from 'next';
import { SolutionPageTemplate } from '@/components/solutions/SolutionPageTemplate';
import { SOLUTION_CONFIGS } from '@/config/solutions';

export const metadata: Metadata = {
  title: 'Local Business Growth & Google Business Profile | Epsilon Technology',
  description:
    'Turn local Google Maps searches and social media views into daily customer enquiries with local SEO, targeted ads, and WhatsApp automation.',
  alternates: {
    canonical: 'https://epsilon-technology.com/local-business-growth/',
  },
};

export default function LocalBusinessGrowthPage() {
  return <SolutionPageTemplate config={SOLUTION_CONFIGS['local-business-growth']} />;
}
