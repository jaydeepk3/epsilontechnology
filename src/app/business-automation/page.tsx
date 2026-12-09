import { Metadata } from 'next';
import { SolutionPageTemplate } from '@/components/solutions/SolutionPageTemplate';
import { SOLUTION_CONFIGS } from '@/config/solutions';

export const metadata: Metadata = {
  title: 'Business Automation & WhatsApp CRM Workflows | Epsilon Technology',
  description:
    'Automate customer communication, lead qualification, CRM updates, and follow-up workflows powered by AutoReplyHub and custom API integrations.',
  alternates: {
    canonical: 'https://epsilon-technology.com/business-automation/',
  },
};

export default function BusinessAutomationPage() {
  return <SolutionPageTemplate config={SOLUTION_CONFIGS['business-automation']} />;
}
