import { Globe, Server, Sparkles, CheckCircle2 } from 'lucide-react';

/**
 * Dedicated 2-column "Domain & Hosting Policy" box rendered directly below Pricing Cards.
 */
export function DomainHostingPolicyBox({ dark = false }) {
  return (
    <div
      className={`mt-10 grid grid-cols-1 gap-6 rounded-[28px] border p-6 md:grid-cols-2 md:p-8 ${
        dark
          ? 'border-[#FFFFFF]/15 bg-[#1F3826] text-[#FFFFFF]'
          : 'border-[#E6E6E1] bg-[#F5F5F2] text-[#1A1A1A]'
      }`}
    >
      {/* Column 1 — Domain Registration Rates */}
      <div
        className={`rounded-[20px] border p-6 ${
          dark
            ? 'border-[#FFFFFF]/12 bg-[#16281B]'
            : 'border-[#E6E6E1] bg-[#FFFFFF]'
        }`}
      >
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A]">
            <Globe className="h-5 w-5" />
          </span>
          <h3 className="font-heading text-xl font-bold">
            Domain Registration Rates
          </h3>
        </div>

        <ul className="space-y-3 text-[14px]">
          <li className="flex flex-wrap items-center justify-between gap-2 border-b border-current/10 pb-2.5">
            <span className="font-semibold">.in Domain</span>
            <span className="font-mono text-[13px] font-medium text-[#F5A623]">
              ₹900/year (0% GST)
            </span>
          </li>
          <li className="flex flex-wrap items-center justify-between gap-2 border-b border-current/10 pb-2.5">
            <span className="font-semibold">.com Domain</span>
            <span className="font-mono text-[12px] font-medium text-[#F5A623] sm:text-[13px]">
              ₹1,516.44/year (incl. ₹17.44 ICANN fee, 0% GST)
            </span>
          </li>
        </ul>

        <div
          className={`mt-4 flex items-start gap-2.5 rounded-[14px] p-3.5 text-[13px] leading-relaxed ${
            dark
              ? 'bg-[#F5A623]/15 text-[#FDE6B8]'
              : 'bg-[#F5A623]/15 text-[#1A1A1A]'
          }`}
        >
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" />
          <p>
            <strong className="font-bold">Free Domain Offer:</strong> Receive 1 Year
            Free Domain when purchasing a 2-year domain registration plan (pay for 1
            year, get 2 years registered directly in your name).
          </p>
        </div>
      </div>

      {/* Column 2 — SSD Cloud Hosting */}
      <div
        className={`flex flex-col justify-between rounded-[20px] border p-6 ${
          dark
            ? 'border-[#FFFFFF]/12 bg-[#16281B]'
            : 'border-[#E6E6E1] bg-[#FFFFFF]'
        }`}
      >
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A]">
              <Server className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-heading text-xl font-bold leading-tight">
                SSD Cloud Hosting
              </h3>
              <p className="font-mono text-[12px] font-medium text-[#F5A623]">
                ₹2,500/Year
              </p>
            </div>
          </div>

          <p
            className={`text-[14px] leading-relaxed ${
              dark ? 'text-[#D8E2D9]' : 'text-[#646863]'
            }`}
          >
            High-speed NVMe/SSD cloud hosting with 99.9% uptime bundled{' '}
            <strong className={dark ? 'text-[#FFFFFF]' : 'text-[#1A1A1A]'}>
              free for Year 1
            </strong>{' '}
            with every web package. Subsequent annual hosting renewals fixed at{' '}
            <span className="font-mono font-semibold text-[#F5A623]">
              ₹2,500/year
            </span>
            .
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-current/10 pt-4 text-[13px] sm:grid-cols-2">
          {[
            'Free SSL Certificate',
            '99.9% Uptime SLA',
            'NVMe / SSD Speed',
            'Daily Backups Ready',
          ].map((perk) => (
            <div key={perk} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5A623]" />
              <span>{perk}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
