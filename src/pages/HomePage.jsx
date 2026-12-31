import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  MARQUEE_ITEMS,
  MEDIA_ASSETS,
  TECH_STACK_RINGS,
  ABOUT_STATS,
  FAQS,
  resolveProjectImage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { CurtainImage } from '../components/editorial/CurtainImage';
import { SplitPillButton } from '../components/studio/SplitPillButton';
import { AmberMarquee } from '../components/studio/AmberMarquee';
import { QualityStampBadge } from '../components/studio/QualityStampBadge';
import { CapabilitiesGrid } from '../components/studio/CapabilitiesGrid';
import { FounderVisual3D } from '../components/studio/FounderVisual3D';
import { TechProgressRing } from '../components/studio/TechProgressRing';
import { PricingCardsGrid } from '../components/pricing/PricingCardsGrid';
import { DomainHostingPolicyBox } from '../components/pricing/DomainHostingPolicyBox';
import { QuickBudgetEstimator } from '../components/pricing/QuickBudgetEstimator';
import { ContactLeadForm } from '../components/studio/ContactLeadForm';
import { TestimonialSlider } from '../components/studio/TestimonialSlider';
import { FaqAccordion } from '../components/studio/FaqAccordion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function AmberCounter({ value, suffix, label }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    const ctx = gsap.context(() => {
      const obj = { v: 0 };
      gsap.to(obj, {
        v: value,
        duration: 1.3,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => {
          if (ref.current) ref.current.textContent = `${Math.round(obj.v)}${suffix}`;
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [value, suffix, reducedMotion]);

  return (
    <div className="rounded-[20px] border border-[#FFFFFF]/12 bg-[#1F3826] p-5">
      <p
        ref={ref}
        className="font-mono text-3xl font-medium tabular-nums text-[#F5A623] md:text-4xl"
      >
        {reducedMotion ? `${value}${suffix}` : `0${suffix}`}
      </p>
      <p className="mt-1.5 text-[13px] font-medium text-[#D8E2D9]">{label}</p>
    </div>
  );
}

function renderDualHeroHeadline(headline) {
  const target = 'convert';
  const idx = headline.toLowerCase().indexOf(target);
  if (idx === -1) return headline;
  return (
    <>
      {headline.slice(0, idx)}
      <span className="font-accent-italic text-[#F5A623]">
        {headline.slice(idx, idx + target.length)}
      </span>
      {headline.slice(idx + target.length)}
    </>
  );
}

export function HomePage() {
  const { settings, projects } = useSiteData();
  const featured = projects.filter((p) => p.is_featured).slice(0, 4);
  const showcaseProjects = featured.length > 0 ? featured : projects.slice(0, 4);

  const quickWaUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hi ${settings.agency_name}, I'd love to discuss a new website or app project.`
  );

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A]">
      {/* 1. HERO (WHITE) */}
      <section className="hero-soft-grid relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pt-12 pb-20 md:px-10 md:pt-18 md:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E6E6E1] bg-[#FFFFFF] px-4 py-2 text-[13px] font-semibold text-[#1A1A1A] shadow-xs">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F5A623]" />
                <span>Hello! We’re {settings.agency_name}</span>
              </div>

              <h1 className="mt-6 font-heading text-[clamp(2.55rem,5.2vw,4.55rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#1A1A1A]">
                {renderDualHeroHeadline(settings.hero_headline)}
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-[#646863] md:text-[17px]">
                {settings.hero_subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <SplitPillButton to="/plans" variant="green">
                  View Pricing &amp; Plans
                </SplitPillButton>
                <SplitPillButton to="/projects" variant="outline">
                  View Our Work
                </SplitPillButton>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="relative overflow-hidden rounded-[32px] border border-[#E6E6E1] bg-[#F5F5F2] p-3 shadow-lg">
                <div className="overflow-hidden rounded-[24px]">
                  <CurtainImage
                    src={MEDIA_ASSETS.heroShowcase}
                    alt="Modern web development studio"
                    aspectClass="aspect-[4/3]"
                    immediate
                    parallax={false}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between rounded-[18px] bg-[#FFFFFF] px-5 py-3.5">
                  <div>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#2A4B33]">
                      Plans Starting At
                    </p>
                    <p className="mt-0.5 font-heading text-[15px] font-bold text-[#1A1A1A]">
                      ₹7,999 / mo · incl. 18% GST
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F5A623] px-3 py-1 font-mono text-[11px] font-medium text-[#1A1A1A]">
                    SSL Free
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-4 hidden sm:block md:-left-8">
                <QualityStampBadge />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AMBER GOLD MARQUEE #1 */}
      <AmberMarquee items={MARQUEE_ITEMS} />

      {/* 3. SERVICES / OUR CAPABILITIES (WHITE) */}
      <section className="bg-[#FFFFFF] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <CapabilitiesGrid showHeader showWhatsAppAction />
        </div>
      </section>

      {/* 4. PRICING PLANS + DOMAIN & HOSTING POLICY + BUDGET ESTIMATOR (DEEP FOREST GREEN #2A4B33) */}
      <section
        id="pricing"
        className="bg-[#2A4B33] py-20 text-[#FFFFFF] md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1F3826] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5A623]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
                Website Pricing Plans
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                Transparent{' '}
                <span className="font-accent-italic text-[#F5A623]">Pricing</span>{' '}
                &amp; Estimator
              </h2>
            </div>
            <SplitPillButton to="/plans" variant="amber">
              Full Plans Page
            </SplitPillButton>
          </div>

          <PricingCardsGrid />
          <DomainHostingPolicyBox dark />
          <QuickBudgetEstimator />
        </div>
      </section>

      {/* 5. VERIFIED CASE STUDIES / PROJECTS (SOFT GRAY #F5F5F2) */}
      <section className="bg-[#F5F5F2] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2A4B33]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
                Verified Case Studies
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#1A1A1A] sm:text-4xl md:text-5xl">
                Our Latest{' '}
                <span className="font-accent-italic text-[#F5A623]">Projects</span>
              </h2>
            </div>
            <SplitPillButton to="/projects" variant="green">
              View All Projects
            </SplitPillButton>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {showcaseProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group flex flex-col overflow-hidden rounded-[28px] border border-[#E6E6E1] bg-[#FFFFFF] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#2A4B33] hover:shadow-md md:p-5"
              >
                <div className="overflow-hidden rounded-[20px]">
                  <CurtainImage
                    src={resolveProjectImage(project)}
                    alt={project.title}
                    aspectClass="aspect-[16/10]"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-5 flex flex-1 items-start justify-between gap-4 px-1 pb-1">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#F5A623] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#1A1A1A]">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-[#F5F5F2] px-3 py-1 font-mono text-[10px] text-[#646863]">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="mt-3 font-heading text-2xl font-bold tracking-[-0.02em] text-[#1A1A1A] transition-colors group-hover:text-[#2A4B33]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-[#646863]">
                      {project.summary}
                    </p>
                  </div>

                  <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2A4B33] text-[#FFFFFF] transition-colors duration-300 group-hover:bg-[#F5A623] group-hover:text-[#1A1A1A]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ABOUT / STUDIO BAND (DEEP FOREST GREEN #2A4B33) */}
      <section className="bg-[#2A4B33] py-20 text-[#FFFFFF] md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <FounderVisual3D />
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1F3826] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5A623]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
                About {settings.agency_name}
              </span>

              <h2 className="mt-5 font-heading text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                Who is{' '}
                <span className="font-accent-italic text-[#F5A623]">Behind</span>{' '}
                the Studio?
              </h2>

              <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#D8E2D9]">
                Rooted in {settings.location}, we combine crisp design taste with
                full-stack React, Flutter, and Supabase engineering — delivering
                written contracts, live staging links, and 100% source code handover.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ABOUT_STATS.map((stat) => (
                  <AmberCounter key={stat.label} {...stat} />
                ))}
              </div>

              <div className="mt-9">
                <SplitPillButton to="/about" variant="amber">
                  More About Us
                </SplitPillButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TECH STACK RINGS (WHITE) */}
      <section className="bg-[#FFFFFF] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2A4B33]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
              Our Core Stack
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#1A1A1A] sm:text-4xl md:text-5xl">
              Tools Behind{' '}
              <span className="font-accent-italic text-[#F5A623]">Every Build</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
            {TECH_STACK_RINGS.map((tech) => (
              <TechProgressRing key={tech.name} {...tech} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS SLIDER (SOFT GRAY #F5F5F2) */}
      <section className="bg-[#F5F5F2] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <TestimonialSlider />
        </div>
      </section>

      {/* 9. CONTACT DESK (WHITE) */}
      <section id="contact" className="bg-[#FFFFFF] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2A4B33]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
                Contact Us
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#1A1A1A] sm:text-4xl md:text-5xl">
                <span className="font-accent-italic text-[#F5A623]">
                  Let’s Talk
                </span>{' '}
                About Your Project
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#646863]">
                Every submission saves directly into our Supabase CRM and gives you a
                one-click pre-filled WhatsApp link for faster replies.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Phone,
                    label: 'Call / Desk',
                    value: settings.phone,
                    href: `tel:${String(settings.phone || '').replace(/\s+/g, '')}`,
                  },
                  {
                    icon: Mail,
                    label: 'Email Studio',
                    value: settings.email,
                    href: `mailto:${settings.email}`,
                  },
                  {
                    icon: MapPin,
                    label: 'Location',
                    value: settings.location,
                    href: null,
                  },
                  {
                    icon: MessageCircle,
                    label: 'WhatsApp Desk',
                    value: 'Instant Chat Available →',
                    href: quickWaUrl,
                    external: true,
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
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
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
            </div>

            <div className="lg:col-span-7">
              <ContactLeadForm showCoupon={false} />
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ ACCORDION (DEEP FOREST GREEN #2A4B33) */}
      <section className="bg-[#2A4B33] py-20 text-[#FFFFFF] md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#1F3826] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5A623]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
              FAQs
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
              Questions?{' '}
              <span className="font-accent-italic text-[#F5A623]">Look Here</span>
            </h2>
          </div>

          <div className="mx-auto max-w-4xl">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
}
