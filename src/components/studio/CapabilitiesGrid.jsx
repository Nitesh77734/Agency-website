import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Smartphone,
  Globe,
  Wrench,
  Layers,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { resolveDisplayServices, buildWhatsAppUrl } from '../../config/siteConfig';

const ICON_MAP = {
  smartphone: Smartphone,
  globe: Globe,
  wrench: Wrench,
  layers: Layers,
};

/**
 * Shared 4-card "Our Capabilities" section for both Home (/) and /services.
 */
export function CapabilitiesGrid({ showHeader = true, showWhatsAppAction = false }) {
  const { settings, services } = useSiteData();
  const displayServices = resolveDisplayServices(services);

  return (
    <div>
      {showHeader && (
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2A4B33]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
              Our Capabilities
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#1A1A1A] sm:text-4xl md:text-5xl">
              Web, Mobile &amp; Software{' '}
              <span className="font-accent-italic text-[#F5A623]">
                Development Services
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#646863] md:text-[16px]">
              From modern frontend interfaces to high-performance database
              architectures and cloud setups, we craft scalable business solutions.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {displayServices.map((service, idx) => {
          const Icon = ICON_MAP[service.iconKey] || Globe;
          const waHref = buildWhatsAppUrl(
            settings.whatsapp_number,
            `Hi ${settings.agency_name}, I'd like to get a quote for *${service.title}*.`
          );

          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-[24px] border border-[#E6E6E1] bg-[#FFFFFF] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2A4B33] hover:shadow-md"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A] transition-colors duration-300 group-hover:bg-[#2A4B33] group-hover:text-[#F5A623]">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 font-heading text-[21px] font-bold tracking-[-0.02em] text-[#1A1A1A]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-[14px] leading-relaxed text-[#646863]">
                  {service.short_description}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E6E1] pt-4">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#2A4B33] transition-colors group-hover:text-[#1A1A1A]"
                >
                  Get Quote
                  <ArrowRight className="h-4 w-4 text-[#F5A623] transition-transform group-hover:translate-x-1" />
                </Link>

                {showWhatsAppAction && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp quote for ${service.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F2] text-[#2A4B33] transition-colors hover:bg-[#F5A623] hover:text-[#1A1A1A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
