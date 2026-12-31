import { useState } from 'react';
import { Calculator, MessageCircle } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import {
  ESTIMATOR_TIERS,
  ESTIMATOR_DOMAIN_HOSTING,
  formatINR,
  buildWhatsAppUrl,
} from '../../config/siteConfig';
import { SplitPillButton } from '../studio/SplitPillButton';

/**
 * Interactive "Quick Budget Estimator" — ZERO Razorpay or online payment gateway.
 * Calculates live Total Investment and sends pre-filled estimate to /contact or WhatsApp.
 */
export function QuickBudgetEstimator() {
  const { settings } = useSiteData();
  const [tierId, setTierId] = useState(ESTIMATOR_TIERS[0].id);
  const [addonId, setAddonId] = useState(ESTIMATOR_DOMAIN_HOSTING[1].id);

  const selectedTier =
    ESTIMATOR_TIERS.find((t) => t.id === tierId) || ESTIMATOR_TIERS[0];
  const selectedAddon =
    ESTIMATOR_DOMAIN_HOSTING.find((a) => a.id === addonId) ||
    ESTIMATOR_DOMAIN_HOSTING[0];

  const total = selectedTier.price + selectedAddon.price;
  const formattedTotal = formatINR(total);
  const formattedTierPrice = formatINR(selectedTier.price);
  const formattedAddonPrice = formatINR(selectedAddon.price);

  const contactQuery = new URLSearchParams({
    service: `${selectedTier.label} — ${formattedTierPrice}`,
    estimate: `Estimator Breakdown:\n• Development Tier: ${selectedTier.label} (${formattedTierPrice})\n• Domain & Hosting: ${selectedAddon.label} (${formattedAddonPrice})\n• Base Price / Total Investment: ${formattedTotal}`,
  }).toString();

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    [
      `Hi ${settings.agency_name}, here is my estimate from the Quick Budget Estimator:`,
      `• Development Tier: ${selectedTier.label} (${formattedTierPrice})`,
      `• Domain & Hosting: ${selectedAddon.label} (${formattedAddonPrice})`,
      `• Total Investment (Base Price): ${formattedTotal}`,
      `Please share the timeline and next steps.`,
    ].join('\n')
  );

  return (
    <div className="mt-10 rounded-[32px] border border-[#E6E6E1] bg-[#FFFFFF] p-6 text-[#1A1A1A] shadow-lg md:p-10">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E6E6E1] pb-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2A4B33] text-[#F5A623]">
            <Calculator className="h-5 w-5" />
          </span>
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#2A4B33]">
              Interactive Calculator
            </p>
            <h3 className="font-heading text-2xl font-extrabold tracking-[-0.025em] text-[#1A1A1A] md:text-3xl">
              Quick Budget{' '}
              <span className="font-accent-italic text-[#F5A623]">Estimator</span>
            </h3>
          </div>
        </div>
        <span className="self-start rounded-full bg-[#F5F5F2] px-4 py-1.5 font-mono text-[11px] text-[#646863] md:self-auto">
          Instant estimate · No hidden charges
        </span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Dropdown selectors */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <label
              htmlFor="est-tier"
              className="mb-2 block text-[13px] font-bold text-[#1A1A1A]"
            >
              1. Website Development Tier
            </label>
            <select
              id="est-tier"
              value={tierId}
              onChange={(e) => setTierId(e.target.value)}
              className="studio-input bg-[#F5F5F2] font-medium"
            >
              {ESTIMATOR_TIERS.map((tier) => (
                <option key={tier.id} value={tier.id}>
                  {tier.label} — {formatINR(tier.price)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="est-addon"
              className="mb-2 block text-[13px] font-bold text-[#1A1A1A]"
            >
              2. Domain &amp; Hosting Selection
            </label>
            <select
              id="est-addon"
              value={addonId}
              onChange={(e) => setAddonId(e.target.value)}
              className="studio-input bg-[#F5F5F2] font-medium"
            >
              {ESTIMATOR_DOMAIN_HOSTING.map((addon) => (
                <option key={addon.id} value={addon.id}>
                  {addon.label} — {formatINR(addon.price)}
                </option>
              ))}
            </select>
          </div>

          {/* Selected line items recap */}
          <div className="space-y-2 rounded-[18px] border border-[#E6E6E1] bg-[#F5F5F2] p-4 text-[13px]">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#646863]">{selectedTier.label}</span>
              <span className="shrink-0 font-mono font-medium text-[#1A1A1A]">
                {formattedTierPrice}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#646863]">{selectedAddon.label}</span>
              <span className="shrink-0 font-mono font-medium text-[#1A1A1A]">
                {formattedAddonPrice}
              </span>
            </div>
          </div>
        </div>

        {/* Live Total Investment Readout */}
        <div className="flex flex-col justify-between rounded-[24px] bg-[#2A4B33] p-7 text-[#FFFFFF] lg:col-span-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5A623]">
              Total Investment
            </p>
            <p className="mt-2 font-mono text-4xl font-medium tracking-tight tabular-nums text-[#FFFFFF] sm:text-[42px]">
              {formattedTotal}
            </p>
            <p className="mt-1.5 font-mono text-[12px] text-[#D8E2D9]">
              Base Price: {formattedTotal}
            </p>
            <p className="mt-3 text-[12px] leading-relaxed text-[#C6D3C9]">
              Zero online payment required here — lock scope, written timeline &amp;
              GST invoice directly with our team.
            </p>
          </div>

          <div className="mt-7 space-y-3">
            <SplitPillButton href={waUrl} external fullWidth variant="amber">
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Send Estimate on WhatsApp
              </span>
            </SplitPillButton>

            <SplitPillButton
              to={`/contact?${contactQuery}`}
              fullWidth
              variant="white-on-green"
            >
              Contact Us
            </SplitPillButton>
          </div>
        </div>
      </div>
    </div>
  );
}
