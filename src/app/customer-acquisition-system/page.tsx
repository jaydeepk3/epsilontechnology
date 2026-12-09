import { Metadata } from 'next';
import { SolutionPageTemplate } from '@/components/solutions/SolutionPageTemplate';
import { SOLUTION_CONFIGS } from '@/config/solutions';

export const metadata: Metadata = {
  title: 'Customer Acquisition System | Flagship Growth Solution | Epsilon Technology',
  description:
    'More leads are not enough. Build a connected customer acquisition system with landing pages, Meta Ads, AutoReplyHub WhatsApp qualification, CRM, and measurable KPI tracking.',
  alternates: {
    canonical: 'https://epsilon-technology.com/customer-acquisition-system/',
  },
};

export default function CustomerAcquisitionSystemPage() {
  return <SolutionPageTemplate config={SOLUTION_CONFIGS['customer-acquisition-system']} />;
}
