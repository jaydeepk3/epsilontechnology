import { Metadata } from 'next';
import { WhiteLabelClient } from '@/components/whitelabel/WhiteLabelClient';

export const metadata: Metadata = {
  title: 'White-Label Solutions & Agency Partnerships | Epsilon Technology',
  description:
    'Your brand, our technology. White-label WhatsApp automation, SaaS platforms, web and mobile app development partnerships, and source code licensing.',
  alternates: {
    canonical: 'https://epsilon-technology.com/white-label/',
  },
};

export default function WhiteLabelPage() {
  return <WhiteLabelClient />;
}
