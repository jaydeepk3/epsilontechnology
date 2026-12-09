import { Metadata } from 'next';
import { GrowthAssessmentFunnel } from '@/components/assessment/GrowthAssessmentFunnel';

export const metadata: Metadata = {
  title: 'Business Growth Assessment | Find Your Growth Solution',
  description:
    'Answer 5 quick questions about your business goals and challenges to get a tailored recommendation across customer acquisition, marketing, AutoReplyHub, or custom software.',
  alternates: {
    canonical: 'https://epsilon-technology.com/growth-assessment/',
  },
};

export default async function GrowthAssessmentPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
            Interactive Qualification
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0b1f3a] tracking-tight mb-4">
            Find Your Growth Solution
          </h1>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Tell us your business model, primary goal, and current bottlenecks. We&apos;ll recommend the right combination of marketing, automation, and software.
          </p>
        </div>

        <GrowthAssessmentFunnel initialPlan={params?.plan} />
      </div>
    </div>
  );
}
