import { Check, X, MessageCircle } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import {
  resolveDisplayPricingPlans,
  buildWhatsAppUrl,
} from '../../config/siteConfig';
import { SplitPillButton } from '../studio/SplitPillButton';

/**
 * Exact 3 Pricing Cards used identically on both Home (/) and /plans.
 * Middle card highlighted in solid Warm Amber Gold (#F5A623).
 */
export function PricingCardsGrid() {
  const { settings, pricingPlans } = useSiteData();
  const displayPlans = resolveDisplayPricingPlans(pricingPlans).slice(0, 3);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {displayPlans.map((plan, idx) => {
        const isFeatured =
          Boolean(plan.is_popular) ||
          (idx === 1 && !displayPlans.some((p) => p.is_popular));
        const features = Array.isArray(plan.features) ? plan.features : [];

        const waUrl = buildWhatsAppUrl(
          settings.whatsapp_number,
          `Hi ${settings.agency_name}, I'm interested in the *${plan.name}* (${plan.price_label} ${plan.billing_note || ''}). Please share details and next steps.`
        );

        const isCustomContact = plan.ctaMode === 'contact';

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
              {/* Tier eyebrow badge */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-block rounded-full px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                    isFeatured
                      ? 'bg-[#2A4B33] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF]/10 text-[#F5A623]'
                  }`}
                >
                  {plan.tier || (isFeatured ? 'Most Popular' : idx === 0 ? 'Starter' : 'Enterprise')}
                </span>
              </div>

              <h3 className="mt-4 font-heading text-2xl font-extrabold tracking-[-0.02em] md:text-[26px]">
                {plan.name}
              </h3>

              <p
                className={`mt-2 text-[14px] leading-relaxed ${
                  isFeatured ? 'text-[#1A1A1A]/80' : 'text-[#C6D3C9]'
                }`}
              >
                {plan.tagline}
              </p>

              {/* Price display */}
              <div
                className={`mt-6 border-y py-5 ${
                  isFeatured ? 'border-[#1A1A1A]/15' : 'border-[#FFFFFF]/12'
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <span className="font-mono text-3xl font-semibold tracking-tight tabular-nums md:text-[34px]">
                    {plan.price_label}
                  </span>
                  {plan.billing_note && (
                    <span
                      className={`font-mono text-[12px] ${
                        isFeatured ? 'text-[#1A1A1A]/80' : 'text-[#C6D3C9]'
                      }`}
                    >
                      {plan.billing_note}
                    </span>
                  )}
                </div>
              </div>

              {/* Feature list with ✓ and ✕ */}
              <ul className="mt-6 space-y-3">
                {features.map((feat, fIdx) => {
                  const included =
                    typeof feat === 'object' ? feat.included !== false : true;
                  const label = typeof feat === 'object' ? feat.label : feat;
                  return (
                    <li
                      key={`${label}-${fIdx}`}
                      className={`flex items-start gap-2.5 text-[14px] ${
                        !included
                          ? isFeatured
                            ? 'text-[#1A1A1A]/50 line-through'
                            : 'text-[#C6D3C9]/50 line-through'
                          : ''
                      }`}
                    >
                      {included ? (
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? 'text-[#2A4B33]' : 'text-[#F5A623]'
                          }`}
                        />
                      ) : (
                        <X
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? 'text-[#1A1A1A]/40' : 'text-[#C6D3C9]/45'
                          }`}
                        />
                      )}
                      <span>{label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8">
              {isCustomContact ? (
                <SplitPillButton
                  to={`/contact?service=${encodeURIComponent(
                    'Enterprise — Custom Web, App & API'
                  )}`}
                  fullWidth
                  variant="amber"
                >
                  {plan.ctaLabel || 'Inquire Custom Scope'}
                </SplitPillButton>
              ) : (
                <SplitPillButton
                  href={waUrl}
                  external
                  fullWidth
                  variant={isFeatured ? 'dark-on-amber' : 'amber'}
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    {plan.ctaLabel || `Get ${plan.name} on WhatsApp`}
                  </span>
                </SplitPillButton>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
