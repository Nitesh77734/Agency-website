import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { ContactLeadForm } from '../components/studio/ContactLeadForm';
import { SplitPillButton } from '../components/studio/SplitPillButton';

export function ContactPage() {
  const { settings } = useSiteData();
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const initialEstimate = searchParams.get('estimate') || '';

  const quickWaUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hi ${settings.agency_name}, I'd like to discuss a new website or app project.`
  );

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A]">
      <section className="hero-soft-grid border-b border-[#E6E6E1] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E6E1] bg-[#FFFFFF] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2A4B33]">
            <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
            Contact Studio
          </span>
          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-6xl">
            <span className="font-accent-italic text-[#F5A623]">Let’s Talk</span>{' '}
            About Your Project
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#646863]">
            Fill out the brief below — your inquiry is saved directly to Supabase and
            gives you a one-click WhatsApp link to chat with our team immediately.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactLeadForm
              initialService={initialService}
              initialEstimate={initialEstimate}
              showCoupon
            />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-[28px] bg-[#2A4B33] p-8 text-[#FFFFFF]">
              <span className="inline-block rounded-full bg-[#1F3826] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5A623]">
                Instant Desk
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold">
                Need a quick answer on WhatsApp?
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#D8E2D9]">
                Message us directly for package pricing, domain/hosting advice, or a
                quick 10-minute project call.
              </p>
              <div className="mt-7">
                <SplitPillButton href={quickWaUrl} external fullWidth variant="amber">
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp Now
                  </span>
                </SplitPillButton>
              </div>
            </div>

            <div className="space-y-5 rounded-[28px] border border-[#E6E6E1] bg-[#F5F5F2] p-8">
              {[
                {
                  icon: Phone,
                  label: 'Phone',
                  value: settings.phone,
                  href: `tel:${String(settings.phone || '').replace(/\s+/g, '')}`,
                },
                {
                  icon: Mail,
                  label: 'Email',
                  value: settings.email,
                  href: `mailto:${settings.email}`,
                },
                {
                  icon: MapPin,
                  label: 'Location',
                  value: settings.location,
                  href: null,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#646863]">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-heading text-[16px] font-bold text-[#1A1A1A] hover:text-[#2A4B33]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-heading text-[16px] font-bold text-[#1A1A1A]">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
