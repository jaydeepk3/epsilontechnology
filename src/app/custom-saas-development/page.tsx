import { Metadata } from 'next';
import { SolutionPageTemplate } from '@/components/solutions/SolutionPageTemplate';
import { SOLUTION_CONFIGS } from '@/config/solutions';

export const metadata: Metadata = {
  title: 'Custom Software & SaaS Development | Epsilon Technology',
  description:
    'Project-based custom software, web applications, mobile apps, and SaaS product development with clean architecture and full source code ownership.',
  alternates: {
    canonical: 'https://epsilon-technology.com/custom-saas-development/',
  },
};

export default function CustomSaasDevelopmentPage() {
  return <SolutionPageTemplate config={SOLUTION_CONFIGS['custom-saas-development']} />;
}
