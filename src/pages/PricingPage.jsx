import { FAQS } from '../config/siteConfig';
import { PricingCardsGrid } from '../components/pricing/PricingCardsGrid';
import { DomainHostingPolicyBox } from '../components/pricing/DomainHostingPolicyBox';
import { QuickBudgetEstimator } from '../components/pricing/QuickBudgetEstimator';
import { FaqAccordion } from '../components/studio/FaqAccordion';

export function PricingPage() {
  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A]">
      {/* Header */}
      <section className="hero-soft-grid border-b border-[#E6E6E1] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E6E1] bg-[#FFFFFF] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2A4B33]">
            <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
            Transparent Plans &amp; Estimator
          </span>
          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="max-w-3xl font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-6xl">
              Clear Scope,{' '}
              <span className="font-accent-italic text-[#F5A623]">Honest</span>{' '}
              Pricing
            </h1>
            <p className="max-w-md text-[15px] leading-relaxed text-[#646863]">
              Compare our 3 clear packages, check exact domain &amp; hosting rates,
              and calculate your project budget instantly below.
            </p>
          </div>
        </div>
      </section>

      {/* Deep Forest Green Pricing Cards + Policy Box + Interactive Budget Estimator */}
      <section className="bg-[#2A4B33] py-20 text-[#FFFFFF] md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <PricingCardsGrid />
          <DomainHostingPolicyBox dark />
          <QuickBudgetEstimator />
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#F5F5F2] py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
              Pricing{' '}
              <span className="font-accent-italic text-[#F5A623]">Questions</span>
            </h2>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </div>
  );
}
