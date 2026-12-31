import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Services', to: '/services' },
  { label: 'Plans', to: '/plans' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { settings } = useSiteData();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? 'border-[#E6E6E1] bg-[#FFFFFF]/95 shadow-sm backdrop-blur-sm'
          : 'border-[#E6E6E1]/70 bg-[#FFFFFF]'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-10">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2.5 text-[#1A1A1A]">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2A4B33] font-heading text-[15px] font-extrabold text-[#F5A623] transition-transform duration-300 group-hover:scale-105">
            N
          </span>
          <span className="font-heading text-[20px] font-extrabold tracking-[-0.03em]">
            {settings.agency_name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `editorial-link text-[14px] font-semibold transition-colors ${
                  isActive
                    ? 'is-active text-[#2A4B33]'
                    : 'text-[#646863] hover:text-[#1A1A1A]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            to="/admin"
            className="text-[13px] font-semibold text-[#646863] transition-colors hover:text-[#2A4B33]"
          >
            Admin
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#2A4B33] px-5 py-2.5 text-[13px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1F3826]"
          >
            Start Project
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E6E1] bg-[#F5F5F2] text-[#1A1A1A] lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E6E6E1] bg-[#FFFFFF] lg:hidden"
          >
            <nav className="flex flex-col px-6 pt-3 pb-7" aria-label="Mobile">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `border-b border-[#E6E6E1] py-3.5 font-heading text-lg font-bold ${
                      isActive ? 'text-[#2A4B33]' : 'text-[#1A1A1A]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/admin"
                className="border-b border-[#E6E6E1] py-3.5 text-[15px] font-semibold text-[#646863]"
              >
                Admin Panel
              </Link>
              <Link
                to="/contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2A4B33] py-3.5 text-[14px] font-semibold text-[#FFFFFF]"
              >
                Start Project
                <ArrowUpRight className="h-4 w-4 text-[#F5A623]" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
