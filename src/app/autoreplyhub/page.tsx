import { Metadata } from 'next';
import { AutoReplyHubClient } from '@/components/autoreplyhub/AutoReplyHubClient';

export const metadata: Metadata = {
  title: 'AutoReplyHub | WhatsApp Business API & AI Chatbot Platform',
  description:
    'Automate WhatsApp sales, support, and campaigns on the official WhatsApp Business API with AI chatbots, shared inbox, and CRM from ₹999/month. Built by Epsilon Technology.',
  alternates: {
    canonical: 'https://epsilon-technology.com/autoreplyhub/',
  },
};

export default function AutoReplyHubPage() {
  return <AutoReplyHubClient />;
}
