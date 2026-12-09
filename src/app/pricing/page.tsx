import { Metadata } from 'next';
import { PricingClient } from '@/components/pricing/PricingClient';

export const metadata: Metadata = {
  title: 'Pricing | Managed Digital Marketing, AutoReplyHub & Growth Systems',
  description:
    'Transparent monthly pricing for Epsilon Technology digital marketing plans (Starter ₹15,000/mo, Growth ₹20,000/mo, Scale ₹25,000/mo), AutoReplyHub (₹1,499/mo), and international enquiries.',
  alternates: {
    canonical: 'https://epsilon-technology.com/pricing/',
  },
};

export default function PricingPage() {
  return <PricingClient />;
}
