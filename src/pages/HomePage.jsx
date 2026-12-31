import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ShoppingBag,
  Smartphone,
  MessageCircle,
  TrendingUp,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  MARQUEE_ITEMS,
  MEDIA_ASSETS,
  TECH_STACK_RINGS,
  PROCESS_STEPS,
  STUDIO_STANDARDS,
  ABOUT_STATS,
  FAQS,
  resolveProjectImage,
  getPlanBreakdown,
  buildWhatsAppUrl,
  buildPackageWhatsAppMessage,
} from '../config/siteConfig';
import { SplitHeading } from '../components/editorial/SplitHeading';
import { CurtainImage } from '../components/editorial/CurtainImage';
import { SplitPillButton } from '../components/studio/SplitPillButton';
import { AmberMarquee } from '../components/studio/AmberMarquee';
import { QualityStampBadge } from '../components/studio/QualityStampBadge';
import { FounderVisual3D } from '../components/studio/FounderVisual3D';
import { TechProgressRing } from '../components/studio/TechProgressRing';
import { CostBreakdownBox } from '../components/pricing/CostBreakdownBox';
import { ContactLeadForm } from '../components/studio/ContactLeadForm';
import { TestimonialSlider } from '../components/studio/TestimonialSlider';
import { FaqAccordion } from '../components/studio/FaqAccordion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = [Code2, ShoppingBag, Smartphone, MessageCircle, TrendingUp];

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
  const { settings, services, projects, pricingPlans } = useSiteData();
  const featured = projects.filter((p) => p.is_featured).slice(0, 4);
  const showcaseProjects = featured.length > 0 ? featured : projects.slice(0, 4);

  const quickWaUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hi ${settings.agency_name}, I'd love to discuss a new project.`
  );

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A]">
      {/* ------------------------------------------------------------------- */}
      {/* 1. HERO (CRISP WHITE)                                               */}
      {/* ------------------------------------------------------------------- */}
      <section className="hero-soft-grid relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pt-12 pb-20 md:px-10 md:pt-18 md:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E6E6E1] bg-[#FFFFFF] px-4 py-2 text-[13px] font-semibold text-[#1A1A1A] shadow-xs">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F5A623]" />
                <span>Hello! We’re {settings.agency_name}</span>
              </div>

              <h1 className="mt-6 font-heading text-[clamp(2.6rem,5.2vw,4.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#1A1A1A]">
                {renderDualHeroHeadline(settings.hero_headline)}
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-[#646863] md:text-[17px]">
                {settings.hero_subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <SplitPillButton to="/projects" variant="green">
                  View Our Work
                </SplitPillButton>
                <SplitPillButton to="/contact" variant="outline">
                  Get a Quote
                </SplitPillButton>
              </div>
            </div>

            {/* Right Visual Frame + Quality Stamp */}
            <div className="relative lg:col-span-5">
              <div className="relative overflow-hidden rounded-[32px] border border-[#E6E6E1] bg-[#F5F5F2] p-3 shadow-lg">
                <div className="overflow-hidden rounded-[24px]">
                  <CurtainImage
                    src={MEDIA_ASSETS.heroShowcase}
                    alt="Modern web development and UI engineering studio"
                    aspectClass="aspect-[4/3]"
                    immediate
                    parallax={false}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between rounded-[18px] bg-[#FFFFFF] px-5 py-3.5">
                  <div>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#2A4B33]">
                      Verified Performance
                    </p>
                    <p className="mt-0.5 font-heading text-[15px] font-bold text-[#1A1A1A]">
                      Sub-2s React &amp; Supabase Builds
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F5A623] px-3 py-1 font-mono text-[11px] font-medium text-[#1A1A1A]">
                    99%
                  </span>
                </div>
              </div>

              {/* Rotating circular stamp badge */}
              <div className="absolute -bottom-6 -left-4 hidden sm:block md:-left-8">
                <QualityStampBadge />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 2. AMBER GOLD MARQUEE BAND #1                                       */}
      {/* ------------------------------------------------------------------- */}
      <AmberMarquee items={MARQUEE_ITEMS} />

      {/* ------------------------------------------------------------------- */}
      {/* 3. SERVICES PREVIEW (CRISP WHITE)                                   */}
      {/* ------------------------------------------------------------------- */}
      <section className="bg-[#FFFFFF] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2A4B33]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
                Our Capabilities
              </span>
              <SplitHeading
                as="h2"
                className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#1A1A1A] sm:text-4xl md:text-5xl"
              >
                <span className="font-accent-italic text-[#F5A623]">Services</span>{' '}
                We Provide
              </SplitHeading>
            </div>
            <SplitPillButton to="/services" variant="green">
              All Services
            </SplitPillButton>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <Link
                  key={service.id}
                  to={`/services#${service.id}`}
                  className="group flex flex-col justify-between rounded-[24px] border border-[#E6E6E1] bg-[#F5F5F2] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#2A4B33] hover:bg-[#FFFFFF] hover:shadow-md"
                >
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2A4B33] text-[#F5A623] transition-colors duration-300 group-hover:bg-[#F5A623] group-hover:text-[#1A1A1A]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-heading text-[21px] font-bold tracking-[-0.02em] text-[#1A1A1A]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#646863]">
                      {service.short_description}
                    </p>
                  </div>

                  <span className="mt-7 inline-flex items-center gap-2 text-[13px] font-bold text-[#2A4B33] group-hover:text-[#1A1A1A]">
                    Learn more
                    <ArrowRight className="h-4 w-4 text-[#F5A623] transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 4. ABOUT / FOUNDER BAND (DEEP FOREST GREEN #2A4B33)                 */}
      {/* ------------------------------------------------------------------- */}
      <section className="bg-[#2A4B33] py-20 text-[#FFFFFF] md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            {/* Left 3D Tilt Visual w/ Floating Skill Pills */}
            <div className="lg:col-span-5">
              <FounderVisual3D />
            </div>

            {/* Right Story + Amber Gold Stat Counters */}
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
                Based in {settings.location}, we combine crisp design taste with
                full-stack engineering so ambitious founders get more than a pretty
                homepage — you get a fast, measurable system backed by Supabase and
                WhatsApp automation.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ABOUT_STATS.map((stat) => (
                  <AmberCounter key={stat.label} {...stat} />
                ))}
              </div>

              <div className="mt-9">
                <SplitPillButton to="/about" variant="amber">
                  More About Our Studio
                </SplitPillButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 5. TECH STACK / TOOLS (CRISP WHITE w/ SVG PROGRESS RINGS)           */}
      {/* ------------------------------------------------------------------- */}
      <section className="bg-[#FFFFFF] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2A4B33]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
              Our Core Stack
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#1A1A1A] sm:text-4xl md:text-5xl">
              Exploring the{' '}
              <span className="font-accent-italic text-[#F5A623]">Tools</span>{' '}
              Behind Every Build
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
            {TECH_STACK_RINGS.map((tech) => (
              <TechProgressRing key={tech.name} {...tech} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 6. VERIFIED CASE STUDIES / PROJECTS (SOFT GRAY #F5F5F2)             */}
      {/* ------------------------------------------------------------------- */}
      <section className="bg-[#F5F5F2] py-20 md:py-28">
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

      {/* ------------------------------------------------------------------- */}
      {/* 7. ENGINEERING PROCESS & EXPERIENCE (CRISP WHITE)                   */}
      {/* ------------------------------------------------------------------- */}
      <section className="bg-[#FFFFFF] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2A4B33]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
              How We Work
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#1A1A1A] sm:text-4xl md:text-5xl">
              Engineering{' '}
              <span className="font-accent-italic text-[#F5A623]">Process</span>{' '}
              &amp; Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* Workflow column */}
            <div className="rounded-[28px] border border-[#E6E6E1] bg-[#F5F5F2] p-7 md:p-9">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A]">
                  <Code2 className="h-5 w-5" />
                </span>
                <h3 className="font-heading text-2xl font-bold text-[#1A1A1A]">
                  4-Step Delivery Workflow
                </h3>
              </div>

              <div className="space-y-4">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-[18px] border border-[#E6E6E1] bg-[#FFFFFF] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-[#2A4B33]">
                        STEP {step.num} · {step.duration}
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-heading text-[18px] font-bold text-[#1A1A1A]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#646863]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Agency Standards column */}
            <div className="flex flex-col justify-between rounded-[28px] border border-[#E6E6E1] bg-[#F5F5F2] p-7 md:p-9">
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2A4B33] text-[#F5A623]">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-[#1A1A1A]">
                    Studio Standards
                  </h3>
                </div>

                <div className="space-y-4">
                  {STUDIO_STANDARDS.map((std, idx) => (
                    <div
                      key={std.title}
                      className="flex items-start gap-4 rounded-[18px] border border-[#E6E6E1] bg-[#FFFFFF] p-5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5A623] font-mono text-[12px] font-medium text-[#1A1A1A]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h4 className="font-heading text-[17px] font-bold text-[#1A1A1A]">
                          {std.title}
                        </h4>
                        <p className="mt-1 text-[13px] text-[#646863]">{std.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 rounded-[20px] bg-[#2A4B33] p-6 text-[#FFFFFF]">
                <p className="font-heading text-xl font-bold">
                  Zero Lock-In Guarantee
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#D8E2D9]">
                  Every domain is registered in your own name, every lead lives inside
                  your own Supabase database, and full source code is yours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 8. PRICING PLANS PREVIEW (DEEP FOREST GREEN #2A4B33)                */}
      {/* ------------------------------------------------------------------- */}
      <section className="bg-[#2A4B33] py-20 text-[#FFFFFF] md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1F3826] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5A623]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
                Transparent Pricing
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                Our Website{' '}
                <span className="font-accent-italic text-[#F5A623]">
                  Pricing Model
                </span>
              </h2>
            </div>
            <SplitPillButton to="/plans" variant="amber">
              Compare Full Plans
            </SplitPillButton>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {pricingPlans.slice(0, 3).map((plan, idx) => {
              const isFeatured = Boolean(plan.is_popular) || (idx === 1 && !pricingPlans.some((p) => p.is_popular));
              const breakdown = getPlanBreakdown(plan, idx);
              const features = Array.isArray(plan.features) ? plan.features : [];
              const waUrl = buildWhatsAppUrl(
                settings.whatsapp_number,
                buildPackageWhatsAppMessage(settings.agency_name, plan.name, breakdown)
              );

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
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-2xl font-extrabold">
                        {plan.name}
                      </h3>
                      {isFeatured && (
                        <span className="rounded-full bg-[#2A4B33] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF]">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-2 text-[14px] leading-relaxed ${
                        isFeatured ? 'text-[#1A1A1A]/80' : 'text-[#C6D3C9]'
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    <div className="mt-5">
                      <p className="font-mono text-3xl font-semibold tabular-nums md:text-[36px]">
                        {plan.price_label}
                      </p>
                      <p
                        className={`mt-1 font-mono text-[11px] ${
                          isFeatured ? 'text-[#1A1A1A]/75' : 'text-[#C6D3C9]'
                        }`}
                      >
                        {plan.billing_note}
                      </p>
                    </div>

                    <div className="mt-5">
                      <CostBreakdownBox
                        breakdown={breakdown}
                        tone={isFeatured ? 'amber' : 'green'}
                        compact
                      />
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {features.slice(0, 5).map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-[13px]">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isFeatured ? 'text-[#2A4B33]' : 'text-[#F5A623]'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <SplitPillButton
                      href={waUrl}
                      external
                      fullWidth
                      variant={isFeatured ? 'dark-on-amber' : 'amber'}
                    >
                      Book {plan.name}
                    </SplitPillButton>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 9. CONTACT DESK SECTION (CRISP WHITE)                               */}
      {/* ------------------------------------------------------------------- */}
      <section className="bg-[#FFFFFF] py-20 md:py-28">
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
                Every submission goes straight into our CRM pipeline and opens an
                instant WhatsApp chat option for faster replies.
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

      {/* ------------------------------------------------------------------- */}
      {/* 10. CLIENT TESTIMONIALS SLIDER (SOFT GRAY #F5F5F2)                  */}
      {/* ------------------------------------------------------------------- */}
      <section className="bg-[#F5F5F2] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <TestimonialSlider />
        </div>
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* 11. FAQ ACCORDION (DEEP FOREST GREEN #2A4B33)                       */}
      {/* ------------------------------------------------------------------- */}
      <section className="bg-[#2A4B33] py-20 text-[#FFFFFF] md:py-28">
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
