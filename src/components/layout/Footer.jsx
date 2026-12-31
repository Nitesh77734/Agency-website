import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { buildWhatsAppUrl } from '../../config/siteConfig';
import { AmberMarquee } from '../studio/AmberMarquee';
import { MARQUEE_ITEMS } from '../../config/siteConfig';

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const { settings } = useSiteData();
  const waHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hi ${settings.agency_name}, I'd love to discuss a new website or app project.`
  );

  return (
    <footer className="bg-[#FFFFFF] text-[#1A1A1A]">
      {/* Amber Gold Marquee Band #2 */}
      <AmberMarquee items={MARQUEE_ITEMS} />

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-[#1A1A1A]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2A4B33] font-heading text-[16px] font-extrabold text-[#F5A623]">
                N
              </span>
              <span className="font-heading text-2xl font-extrabold tracking-[-0.03em]">
                {settings.agency_name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[#646863]">
              Custom websites, mobile &amp; web apps, APIs, and automated WhatsApp
              lead systems crafted in {settings.location}.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A] transition-colors hover:bg-[#2A4B33] hover:text-[#FFFFFF]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A] transition-colors hover:bg-[#2A4B33] hover:text-[#FFFFFF]"
              >
                <InstagramIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={`mailto:${settings.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A] transition-colors hover:bg-[#2A4B33] hover:text-[#FFFFFF]"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="mb-4 font-heading text-[15px] font-bold text-[#2A4B33]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#646863]">
              {[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/services' },
                { label: 'Pricing Plans', to: '/plans' },
                { label: 'Projects', to: '/projects' },
                { label: 'About', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="transition-colors hover:text-[#2A4B33]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <h3 className="mb-4 font-heading text-[15px] font-bold text-[#2A4B33]">
              Policies
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#646863]">
              <li>
                <Link to="/terms" className="hover:text-[#2A4B33]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#2A4B33]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/refund" className="hover:text-[#2A4B33]">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/admin" className="font-semibold text-[#2A4B33] hover:underline">
                  Admin Studio →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact + Quick WhatsApp */}
          <div className="md:col-span-4">
            <h3 className="mb-4 font-heading text-[15px] font-bold text-[#2A4B33]">
              Contact Desk
            </h3>
            <ul className="space-y-3 text-[14px] text-[#646863]">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#F5A623]" />
                <a
                  href={`tel:${String(settings.phone || '').replace(/\s+/g, '')}`}
                  className="font-mono text-[13px] text-[#1A1A1A] hover:text-[#2A4B33]"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#F5A623]" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#2A4B33]">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#F5A623]" />
                <span>{settings.location}</span>
              </li>
            </ul>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#2A4B33] px-5 py-3 text-[13px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1F3826]"
            >
              <MessageCircle className="h-4 w-4 text-[#F5A623]" />
              Quick WhatsApp Chat
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Deep Forest Green Copyright Bar */}
      <div className="bg-[#2A4B33] text-[#FFFFFF]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 text-[13px] sm:flex-row md:px-10">
          <p>
            © {new Date().getFullYear()}{' '}
            <span className="font-semibold text-[#F5A623]">
              {settings.agency_name}
            </span>
            . All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-[#FFFFFF]/80">
            <Link to="/terms" className="hover:text-[#F5A623]">
              Terms
            </Link>
            <Link to="/privacy" className="hover:text-[#F5A623]">
              Privacy
            </Link>
            <Link to="/refund" className="hover:text-[#F5A623]">
              Refund
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
