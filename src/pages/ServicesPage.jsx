import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  buildWhatsAppUrl,
  resolveServiceImage,
  resolveDisplayServices,
  getServiceBreakdown,
} from '../config/siteConfig';
import { CurtainImage } from '../components/editorial/CurtainImage';
import { CostBreakdownBox } from '../components/pricing/CostBreakdownBox';
import { SplitPillButton } from '../components/studio/SplitPillButton';
import { CapabilitiesGrid } from '../components/studio/CapabilitiesGrid';

export function ServicesPage() {
  const { settings, services } = useSiteData();
  const displayServices = resolveDisplayServices(services);
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150);
      }
    }
  }, [hash]);

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A]">
      {/* Exact Header + 4-Card Capabilities Overview */}
      <section className="hero-soft-grid border-b border-[#E6E6E1] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E6E1] bg-[#FFFFFF] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2A4B33]">
              <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
              Our Capabilities
            </span>
            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-6xl">
              Web, Mobile &amp; Software{' '}
              <span className="font-accent-italic text-[#F5A623]">
                Development Services
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#646863]">
              From modern frontend interfaces to high-performance database
              architectures and cloud setups, we craft scalable business solutions.
            </p>
          </div>

          <CapabilitiesGrid showHeader={false} showWhatsAppAction />
        </div>
      </section>

      {/* Detailed Service Breakdowns */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="space-y-20 md:space-y-24">
          {displayServices.map((service, idx) => {
            const reversed = idx % 2 === 1;
            const deliverables = Array.isArray(service.deliverables)
              ? service.deliverables
              : [];
            const breakdown = getServiceBreakdown(service);
            const waUrl = buildWhatsAppUrl(
              settings.whatsapp_number,
              `Hi ${settings.agency_name}, I'd like a quote for *${service.title}* (${breakdown.totalLabel}).\n• Development: ${breakdown.developmentCharge}\n• Domain: ${breakdown.domainCost}\n• Hosting & SSL: ${breakdown.hostingSsl}\nPlease share timeline and next steps.`
            );

            return (
              <article
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 gap-10 rounded-[32px] border border-[#E6E6E1] bg-[#F5F5F2] p-6 md:p-10 lg:grid-cols-12 lg:items-start lg:gap-12"
              >
                <div
                  className={`space-y-5 lg:col-span-6 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="overflow-hidden rounded-[22px] border border-[#E6E6E1] bg-[#FFFFFF] p-2">
                    <div className="overflow-hidden rounded-[16px]">
                      <CurtainImage
                        src={resolveServiceImage(service)}
                        alt={service.title}
                        aspectClass="aspect-[16/10]"
                      />
                    </div>
                  </div>

                  {deliverables.length > 0 && (
                    <div className="rounded-[20px] border border-[#E6E6E1] bg-[#FFFFFF] p-6">
                      <p className="mb-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#2A4B33]">
                        Included Deliverables
                      </p>
                      <ul className="space-y-2.5">
                        {deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[14px] text-[#1A1A1A]"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A]">
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div
                  className={`lg:col-span-6 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="inline-block rounded-full bg-[#F5A623] px-3.5 py-1 font-mono text-[11px] font-medium text-[#1A1A1A]">
                    {service.number_label || `0${idx + 1}`} / Service
                  </span>
                  <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#1A1A1A] md:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-[16px] leading-relaxed text-[#1A1A1A]">
                    {service.short_description}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#646863]">
                    {service.full_description}
                  </p>

                  <div className="mt-6">
                    <CostBreakdownBox breakdown={breakdown} tone="light" />
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <SplitPillButton href={waUrl} external variant="green">
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-[#F5A623]" />
                        Get Quote on WhatsApp
                      </span>
                    </SplitPillButton>
                    <SplitPillButton
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      variant="outline"
                    >
                      Get Quote
                    </SplitPillButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
