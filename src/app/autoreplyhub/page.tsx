import { Metadata } from 'next';
import { AutoReplyHubClient } from '@/components/autoreplyhub/AutoReplyHubClient';

export const metadata: Metadata = {
  title: 'AutoReplyHub | WhatsApp Business API & Automation Platform',
  description:
    'Turn WhatsApp into your business growth engine with AutoReplyHub by Epsilon Technology. Official WhatsApp Business API, chatbots, Lead CRM, bulk campaigns & API integrations starting at ₹1,499/month.',
  alternates: {
    canonical: 'https://epsilon-technology.com/autoreplyhub/',
  },
};

export default function AutoReplyHubPage() {
  return <AutoReplyHubClient />;
}
