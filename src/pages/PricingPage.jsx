import { Check, MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  buildWhatsAppUrl,
  buildPackageWhatsAppMessage,
  getPlanBreakdown,
  FAQS,
} from '../config/siteConfig';
import { CostBreakdownBox } from '../components/pricing/CostBreakdownBox';
import { SplitPillButton } from '../components/studio/SplitPillButton';
import { FaqAccordion } from '../components/studio/FaqAccordion';

export function PricingPage() {
  const { settings, pricingPlans } = useSiteData();
  const customWaUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hi ${settings.agency_name}, I need a custom website/app plan with itemized cost breakdown.`
  );

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A]">
      {/* Header */}
      <section className="hero-soft-grid border-b border-[#E6E6E1] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E6E1] bg-[#FFFFFF] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2A4B33]">
            <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
            Transparent Plans
          </span>
          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="max-w-3xl font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-6xl">
              Clear Scope,{' '}
              <span className="font-accent-italic text-[#F5A623]">Honest</span>{' '}
              Pricing
            </h1>
            <p className="max-w-md text-[15px] leading-relaxed text-[#646863]">
              Every tier clearly separates one-time development fees, yearly domain
              renewals, hosting &amp; SSL, and optional support.
            </p>
          </div>
        </div>
      </section>

      {/* Deep Forest Green Pricing Band */}
      <section className="bg-[#2A4B33] py-20 text-[#FFFFFF] md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan, idx) => {
              const features = Array.isArray(plan.features) ? plan.features : [];
              const isFeatured =
                Boolean(plan.is_popular) ||
                (idx === 1 && !pricingPlans.some((p) => p.is_popular));
              const breakdown = getPlanBreakdown(plan, idx);
              const waUrl = buildWhatsAppUrl(
                settings.whatsapp_number,
                buildPackageWhatsAppMessage(settings.agency_name, plan.name, breakdown)
              );

              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-[28px] border p-7 transition-all duration-300 hover:-translate-y-1.5 md:p-8 ${
                    isFeatured
                      ? 'border-[#F5A623] bg-[#F5A623] text-[#1A1A1A] shadow-xl'
                      : 'border-[#FFFFFF]/12 bg-[#1F3826] text-[#FFFFFF] hover:border-[#F5A623]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-heading text-2xl font-extrabold md:text-3xl">
                        {plan.name}
                      </h2>
                      {isFeatured && (
                        <span className="rounded-full bg-[#2A4B33] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF]">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-2.5 text-[14px] leading-relaxed ${
                        isFeatured ? 'text-[#1A1A1A]/80' : 'text-[#C6D3C9]'
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    <div className="mt-6">
                      <p className="font-mono text-3xl font-semibold tabular-nums md:text-[38px]">
                        {plan.price_label}
                      </p>
                      <p
                        className={`mt-1 font-mono text-[11px] ${
                          isFeatured ? 'text-[#1A1A1A]/75' : 'text-[#C6D3C9]'
                        }`}
                      >
                        {plan.billing_note}
                      </p>
                    </div>

                    <div className="mt-6">
                      <CostBreakdownBox
                        breakdown={breakdown}
                        tone={isFeatured ? 'amber' : 'green'}
                      />
                    </div>

                    <p
                      className={`mt-6 mb-3 font-mono text-[10px] uppercase tracking-[0.16em] ${
                        isFeatured ? 'text-[#2A4B33]' : 'text-[#F5A623]'
                      }`}
                    >
                      Included Scope
                    </p>
                    <ul className="space-y-2.5">
                      {features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-[14px]">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isFeatured ? 'text-[#2A4B33]' : 'text-[#F5A623]'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 space-y-3">
                    <SplitPillButton
                      href={waUrl}
                      external
                      fullWidth
                      variant={isFeatured ? 'dark-on-amber' : 'amber'}
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-4 w-4" />
                        Book on WhatsApp
                      </span>
                    </SplitPillButton>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-7 text-center font-mono text-[11px] text-[#C6D3C9]">
            * Domain renewals (.in ~₹899/yr, .com ~₹1,499/yr) are excl. GST and registered in your own name.
          </p>
        </div>
      </section>

      {/* Custom Plan Callout */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[32px] border border-[#E6E6E1] bg-[#F5F5F2] p-8 md:flex-row md:items-center md:p-12">
          <div>
            <span className="rounded-full bg-[#F5A623] px-3.5 py-1 font-mono text-[11px] font-medium text-[#1A1A1A]">
              Custom Architecture
            </span>
            <h3 className="mt-4 font-heading text-3xl font-extrabold text-[#1A1A1A]">
              Need a Custom Web App or API Plan?
            </h3>
            <p className="mt-2 max-w-xl text-[15px] text-[#646863]">
              Share your scope for multi-vendor stores, booking portals, custom
              dashboards, or ongoing Meta Ads — we’ll send a tailored milestone quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SplitPillButton to="/contact" variant="green">
              Request Proposal
            </SplitPillButton>
            <SplitPillButton href={customWaUrl} external variant="outline">
              WhatsApp Us
            </SplitPillButton>
          </div>
        </div>
      </section>

      {/* Billing FAQs */}
      <section className="bg-[#2A4B33] py-20 text-[#FFFFFF]">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <h2 className="mb-10 text-center font-heading text-3xl font-extrabold sm:text-4xl">
            Pricing <span className="font-accent-italic text-[#F5A623]">Questions</span>
          </h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </div>
  );
}
