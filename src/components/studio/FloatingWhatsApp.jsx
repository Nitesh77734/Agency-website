import { MessageCircle } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { buildWhatsAppUrl } from '../../config/siteConfig';

/**
 * Clean, subtle floating WhatsApp Quick-Chat button rendered bottom-right on public pages.
 */
export function FloatingWhatsApp() {
  const { settings } = useSiteData();
  const waHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hi ${settings.agency_name}, I'd like to discuss a website or app project.`
  );

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#1F3826] bg-[#2A4B33] px-4 py-3 text-[#FFFFFF] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1F3826] hover:shadow-xl sm:right-6 sm:bottom-6"
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A]">
        <MessageCircle className="h-4.5 w-4.5" />
      </span>
      <span className="hidden pr-1 font-heading text-[13px] font-bold tracking-[-0.01em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
