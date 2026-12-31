/**
 * NiteCraft Studio — Central Configuration, Curated Media, Pricing & Estimator Data
 * -----------------------------------------------------------------------------
 * Edit branding, contact details, WhatsApp number, and image URLs here.
 * Once Supabase is connected, values updated inside `/admin/settings` override
 * these defaults automatically on the live website.
 */

export const SITE_DEFAULTS = {
  id: '00000000-0000-0000-0000-000000000001',
  agency_name: 'NiteCraft Studio',
  location: 'Jaipur, Rajasthan',
  email: 'hello@nitecraftstudio.com',
  phone: '+91 98290 00000',
  whatsapp_number: '919829000000',
  instagram_url: 'https://instagram.com/nitecraftstudio',
  hero_eyebrow: "Hello! We're NiteCraft Studio",
  hero_headline: 'Websites and systems built to convert strangers into inquiries.',
  hero_subheadline:
    'We partner with ambitious founders, local leaders, and D2C brands to design crisp websites, mobile & web apps, custom APIs, and automated WhatsApp pipelines.',
};

/* Centralized high-relevance web/app/dashboard imagery (all HTTP 200 verified) */
export const MEDIA_ASSETS = {
  heroShowcase:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85',
  serviceWebsites:
    'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1400&q=85',
  serviceEcommerce:
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85',
  serviceApps:
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=85',
  serviceAutomation:
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=85',
  serviceAds:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85',
  projectAarambh:
    'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1400&q=85',
  projectSutra:
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85',
  projectVeda:
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=85',
  projectKala:
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85',
  projectMitti:
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=85',
  projectNorthstar:
    'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1400&q=85',
  aboutFounder:
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85',
  studioSpace:
    'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1400&q=85',
  craftDetail:
    'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=85',
};

export const STUDIO_IMAGES = {
  aboutHero: MEDIA_ASSETS.aboutFounder,
  studioSpace: MEDIA_ASSETS.studioSpace,
  craftDetail: MEDIA_ASSETS.craftDetail,
};

const LEGACY_SERVICE_IMAGES = {
  '01': MEDIA_ASSETS.serviceWebsites,
  '02': MEDIA_ASSETS.serviceEcommerce,
  '03': MEDIA_ASSETS.serviceApps,
  '04': MEDIA_ASSETS.serviceAutomation,
  '05': MEDIA_ASSETS.serviceAds,
};

const LEGACY_PROJECT_IMAGES = {
  'aarambh-architects': MEDIA_ASSETS.projectAarambh,
  'sutra-atelier': MEDIA_ASSETS.projectSutra,
  'veda-dental-os': MEDIA_ASSETS.projectVeda,
  'kala-hospitality-automation': MEDIA_ASSETS.projectKala,
  'mitti-ceramics': MEDIA_ASSETS.projectMitti,
  'northstar-logistics-portal': MEDIA_ASSETS.projectNorthstar,
};

const OUTDATED_UNSPLASH_IDS = [
  'photo-1497366216548-37526070297c',
  'photo-1441986300917-64674bd600d8',
  'photo-1551434678-e076c223a692',
  'photo-1516321318423-f06f85e504b3',
  'photo-1600585154340-be6161a56a0c',
  'photo-1558618666-fcd25c85cd64',
  'photo-1576091160550-2173dba999ef',
  'photo-1566073771259-6a8506099945',
  'photo-1610701596007-11502861dcfa',
  'photo-1586528116311-ad8dd3c8310d',
];

function isOutdatedImageUrl(url) {
  if (!url) return true;
  return OUTDATED_UNSPLASH_IDS.some((id) => url.includes(id));
}

export function resolveServiceImage(service) {
  if (service?.image_url && !isOutdatedImageUrl(service.image_url)) {
    return service.image_url;
  }
  return LEGACY_SERVICE_IMAGES[service?.number_label] || MEDIA_ASSETS.serviceWebsites;
}

export function resolveProjectImage(project) {
  if (project?.cover_image && !isOutdatedImageUrl(project.cover_image)) {
    return project.cover_image;
  }
  return LEGACY_PROJECT_IMAGES[project?.slug] || MEDIA_ASSETS.heroShowcase;
}

/* -------------------------------------------------------------------------- */
/* EXACT 3 PRICING PLANS (Zero Supabase Schema Changes Needed)                */
/* -------------------------------------------------------------------------- */
export const EXACT_PRICING_PLANS = [
  {
    id: '30000000-0000-0000-0000-000000000001',
    tier: 'Starter',
    name: 'Starter Website Plan',
    tagline:
      'For small businesses and first-time founders getting a credible presence online.',
    price_label: '₹7,999',
    billing_note: '/ month · incl. 18% GST',
    features: [
      { label: '5-page responsive website', included: true },
      { label: 'Basic on-page SEO setup', included: true },
      { label: 'Free SSL certificate', included: true },
      { label: 'Email support', included: true },
      { label: 'Monthly performance report', included: true },
      { label: 'Payment gateway integration', included: false },
      { label: 'Mobile app', included: false },
    ],
    ctaLabel: 'Get Starter Plan on WhatsApp',
    ctaMode: 'whatsapp',
    is_popular: false,
    sort_order: 1,
    is_active: true,
  },
  {
    id: '30000000-0000-0000-0000-000000000002',
    tier: 'Most Popular',
    name: 'Growth Suite',
    tagline:
      'For businesses that need real lead generation, payments and integrations working together.',
    price_label: '₹14,999',
    billing_note: '/ month · incl. 18% GST',
    features: [
      { label: '15-page site or web app', included: true },
      { label: 'Full SEO + Google Ads setup', included: true },
      { label: '2 payment gateway integrations', included: true },
      { label: '2 custom API integrations', included: true },
      { label: 'Social media management (3 platforms)', included: true },
      { label: 'Free hosting for 1 year', included: true },
      { label: 'Priority email + phone support', included: true },
    ],
    ctaLabel: 'Get Growth Suite on WhatsApp',
    ctaMode: 'whatsapp',
    is_popular: true,
    sort_order: 2,
    is_active: true,
  },
  {
    id: '30000000-0000-0000-0000-000000000003',
    tier: 'Enterprise',
    name: 'Custom Web, App & API',
    tagline:
      'Full digital engineering with custom architecture, mobile apps, APIs, and dedicated support.',
    price_label: 'Custom',
    billing_note: '/ fixed written scope',
    features: [
      { label: '100% source code, Git repo & credentials handover', included: true },
      { label: 'Live staging link from first sprint', included: true },
      { label: 'Post-launch warranty window & SLA support', included: true },
      { label: 'Official GST invoice, written contract & NDA on request', included: true },
      { label: 'Flutter / web / REST API & payment gateway ready', included: true },
    ],
    ctaLabel: 'Inquire Custom Scope',
    ctaMode: 'contact',
    is_popular: false,
    sort_order: 3,
    is_active: true,
  },
];

export const SEED_PRICING_PLANS = EXACT_PRICING_PLANS.map((p) => ({
  ...p,
  features: p.features.map((f) => (f.included ? f.label : `✕ ${f.label}`)),
}));

/* Resolve Supabase plans so legacy starter rows immediately display the exact new pricing
   while any newly added custom plan in /admin/pricing still renders seamlessly. */
const LEGACY_PLAN_IDS = new Set([
  '30000000-0000-0000-0000-000000000001',
  '30000000-0000-0000-0000-000000000002',
  '30000000-0000-0000-0000-000000000003',
]);

export function resolveDisplayPricingPlans(supabasePlans = []) {
  if (!Array.isArray(supabasePlans) || supabasePlans.length === 0) {
    return EXACT_PRICING_PLANS;
  }

  const allLegacySeed =
    supabasePlans.length === 3 &&
    supabasePlans.every((p) => LEGACY_PLAN_IDS.has(p.id));

  if (allLegacySeed) {
    return EXACT_PRICING_PLANS;
  }

  return supabasePlans.map((p, idx) => {
    const fallback = EXACT_PRICING_PLANS[idx];
    const normalizedFeatures = Array.isArray(p.features)
      ? p.features.map((item) => {
          if (typeof item === 'object' && item !== null && 'label' in item) {
            return item;
          }
          const str = String(item || '').trim();
          if (str.startsWith('✕') || str.startsWith('x ') || str.startsWith('X ')) {
            return { label: str.replace(/^[✕xX]\s*/, ''), included: false };
          }
          return { label: str.replace(/^[✓✔]\s*/, ''), included: true };
        })
      : fallback?.features || [];

    return {
      ...p,
      tier:
        p.tier ||
        (p.is_popular ? 'Most Popular' : idx === 0 ? 'Starter' : idx === 2 ? 'Enterprise' : 'Plan'),
      features: normalizedFeatures,
      ctaLabel:
        p.ctaLabel ||
        (p.price_label?.toLowerCase().includes('custom')
          ? 'Inquire Custom Scope'
          : `Get ${p.name} on WhatsApp`),
      ctaMode:
        p.ctaMode ||
        (p.price_label?.toLowerCase().includes('custom') ? 'contact' : 'whatsapp'),
    };
  });
}

/* -------------------------------------------------------------------------- */
/* QUICK BUDGET ESTIMATOR OPTIONS                                             */
/* -------------------------------------------------------------------------- */
export const ESTIMATOR_TIERS = [
  { id: 'starter-pro', label: 'Starter Professional (1-5 Pages)', price: 7999 },
  { id: 'business-cms', label: 'Business Dynamic Suite (with CMS)', price: 16999 },
  { id: 'ecommerce-portal', label: 'E-Commerce Web Portal', price: 29999 },
  { id: 'flutter-app', label: 'Flutter Mobile App (Android/iOS)', price: 34999 },
  { id: 'custom-saas', label: 'Custom SaaS Web Platform', price: 45000 },
];

export const ESTIMATOR_DOMAIN_HOSTING = [
  { id: 'own', label: 'I already have my own Domain & Hosting', price: 0 },
  { id: '1yr-in', label: '1-Yr .in Domain (₹899) + 1-Yr Hosting (₹1,500)', price: 2399 },
  { id: '1yr-com', label: '1-Yr .com Domain (₹1,516.44) + 1-Yr Hosting (₹1,500)', price: 3016.44 },
  { id: '2yr-in-free', label: '2-Yr .in Plan (1-Yr FREE Offer @ ₹899) + 1st Yr Hosting (₹1,500)', price: 2399 },
  { id: '2yr-com-free', label: '2-Yr .com Plan (1-Yr FREE Offer @ ₹1,516.44) + 1st Yr Hosting (₹1,500)', price: 3016.44 },
  { id: '2yr-bundle-in', label: '2-Yr Bundle: 2-Yr .in (1-Yr Free) + 2-Years Hosting (₹3,000)', price: 3899 },
  { id: '2yr-bundle-com', label: '2-Yr Bundle: 2-Yr .com (1-Yr Free) + 2-Years Hosting (₹3,000)', price: 4516.44 },
];

export function formatINR(amount) {
  const hasDecimals = Math.abs(amount - Math.round(amount)) > 0.001;
  return `₹${Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  })}`;
}

/* Contact form dropdown options — 100% synced with Pricing Cards & Estimator */
export const CONTACT_PLAN_OPTIONS = [
  'Starter Website Plan — ₹7,999 / month (incl. 18% GST)',
  'Growth Suite — ₹14,999 / month (incl. 18% GST)',
  'Enterprise — Custom Web, App & API',
  'Starter Professional (1-5 Pages) — ₹7,999',
  'Business Dynamic Suite (with CMS) — ₹16,999',
  'E-Commerce Web Portal — ₹29,999',
  'Flutter Mobile App (Android/iOS) — ₹34,999',
  'Custom SaaS Web Platform — ₹45,000',
];

export const SERVICE_COST_MAP = {
  'app development': {
    developmentCharge: '₹34,999+',
    developmentNote: 'Flutter Android & iOS build',
    domainCost: '.in ₹900/yr · .com ₹1,516.44/yr',
    domainNote: '0% GST · Optional API domain',
    hostingSsl: 'Free Year 1 · ₹2,500/yr renewal',
    hostingNote: 'Play Store deployment support included',
    maintenance: 'SLA & warranty window included',
    totalLabel: 'Starting from ₹34,999',
  },
  'web development': {
    developmentCharge: '₹7,999 – ₹29,999',
    developmentNote: 'Starter (1-5 pgs), CMS or E-Commerce',
    domainCost: '.in ₹900/yr · .com ₹1,516.44/yr',
    domainNote: '0% GST · 2-Yr Free Domain Offer available',
    hostingSsl: 'Free Year 1 · ₹2,500/yr renewal',
    hostingNote: 'NVMe/SSD cloud hosting + SSL included',
    maintenance: 'Email & phone support available',
    totalLabel: 'Starting from ₹7,999',
  },
  'software support': {
    developmentCharge: '₹7,999 / month',
    developmentNote: 'Updates, bug fixes & monitoring',
    domainCost: 'Uses existing domain',
    domainNote: 'Renewal reminders handled for you',
    hostingSsl: 'Uptime & SSL health checks',
    hostingNote: 'Hosting renewals billed at ₹2,500/yr',
    maintenance: 'Priority email + phone support',
    totalLabel: 'Starting from ₹7,999/mo',
  },
  'custom saas': {
    developmentCharge: '₹45,000+',
    developmentNote: 'Custom architecture & admin platform',
    domainCost: '.in ₹900/yr · .com ₹1,516.44/yr',
    domainNote: '0% GST · Registered in your name',
    hostingSsl: 'Free Year 1 · ₹2,500/yr renewal',
    hostingNote: 'Live staging link from Sprint 1',
    maintenance: 'Post-launch SLA & full handover',
    totalLabel: 'Starting from ₹45,000',
  },
};

export function getServiceBreakdown(service) {
  const key = String(service?.title || '').toLowerCase().trim();
  return (
    SERVICE_COST_MAP[key] || {
      developmentCharge: 'Custom Quote',
      developmentNote: 'Fixed written scope',
      domainCost: '.in ₹900/yr · .com ₹1,516.44/yr',
      domainNote: '0% GST · Registered in your name',
      hostingSsl: 'Free Year 1 · ₹2,500/yr renewal',
      hostingNote: 'NVMe/SSD cloud hosting + SSL',
      maintenance: 'Post-launch support included',
      totalLabel: 'Scoped after brief',
    }
  );
}

export const EXACT_SERVICES = [
  {
    id: '10000000-0000-0000-0000-000000000001',
    number_label: '01',
    iconKey: 'smartphone',
    title: 'App Development',
    short_description:
      'Native & Cross-platform apps built for Android and iOS, engineered for smooth performance and Play Store deployment.',
    full_description:
      'From customer-facing mobile apps to field-operations tools, we build responsive Flutter Android & iOS applications backed by clean REST APIs, real-time Supabase syncing, and complete Play Store / App Store release support.',
    image_url: MEDIA_ASSETS.serviceApps,
    deliverables: [
      'Android & iOS Cross-Platform Build (Flutter)',
      'Smooth UI/UX & Offline-Resilient State',
      'REST API & Supabase Auth Integration',
      'Push Notifications & Analytics Setup',
      'Play Store Deployment & Handover',
    ],
    sort_order: 1,
    is_active: true,
  },
  {
    id: '10000000-0000-0000-0000-000000000002',
    number_label: '02',
    iconKey: 'globe',
    title: 'Web Development',
    short_description:
      'Blazing fast websites using modern frameworks. Mobile-first and SEO optimized to rank high on Google.',
    full_description:
      'We engineer crisp, conversion-focused React, Vite, and Next.js websites that load in under 2 seconds on mobile. Built with clean technical SEO, free SSL, responsive layouts, and direct WhatsApp + CRM lead capture.',
    image_url: MEDIA_ASSETS.serviceWebsites,
    deliverables: [
      'Responsive Modern Frontend (React / Next.js)',
      'Mobile-First UI & Fast Core Web Vitals',
      'On-Page Technical SEO & Schema Setup',
      'Free SSL Certificate & Cloud Deployment',
      'Direct Contact Form + WhatsApp Integration',
    ],
    sort_order: 2,
    is_active: true,
  },
  {
    id: '10000000-0000-0000-0000-000000000003',
    number_label: '03',
    iconKey: 'wrench',
    title: 'Software Support',
    short_description:
      'Ongoing technical support, updates, bug fixes, and reliable maintenance to keep your digital systems running smoothly.',
    full_description:
      'Never worry about broken updates, downtime, or security patches. Our maintenance desk keeps your websites, databases, SSL renewals, backups, and third-party APIs healthy and monitored year-round.',
    image_url: MEDIA_ASSETS.serviceAutomation,
    deliverables: [
      'Bug Fixes & Security Patching',
      'Framework & Dependency Upgrades',
      'Uptime, SSL & Performance Monitoring',
      'Routine Backups & Recovery Readiness',
      'Priority Email & Phone Support',
    ],
    sort_order: 3,
    is_active: true,
  },
  {
    id: '10000000-0000-0000-0000-000000000004',
    number_label: '04',
    iconKey: 'layers',
    title: 'Custom SaaS',
    short_description:
      'End-to-end custom software architectures and admin platforms designed to scale your business effortlessly.',
    full_description:
      'When off-the-shelf tools limit your workflow, we architect complete SaaS platforms, multi-role admin dashboards, CRM systems, and PostgreSQL / Supabase backends with live staging links from Sprint 1.',
    image_url: MEDIA_ASSETS.serviceAds,
    deliverables: [
      'Full System & PostgreSQL Architecture',
      'Role-Based Auth & Protected Admin Panels',
      'Custom REST APIs & Webhook Workflows',
      'Live Staging Link from First Sprint',
      '100% Source Code, Git Repo & Handover',
    ],
    sort_order: 4,
    is_active: true,
  },
];

export const SEED_SERVICES = EXACT_SERVICES;

const LEGACY_SERVICE_TITLES = new Set([
  'custom websites',
  'e-commerce stores',
  'mobile & web apps',
  'whatsapp automation',
  'meta & google ads',
]);

export function resolveDisplayServices(supabaseServices = []) {
  if (!Array.isArray(supabaseServices) || supabaseServices.length === 0) {
    return EXACT_SERVICES;
  }

  const isOldSeed =
    supabaseServices.length === 5 &&
    supabaseServices.every((s) =>
      LEGACY_SERVICE_TITLES.has(String(s.title || '').toLowerCase().trim())
    );

  if (isOldSeed) {
    return EXACT_SERVICES;
  }

  return supabaseServices.slice(0, 4).map((s, idx) => {
    const t = String(s.title || '').toLowerCase();
    const iconKey =
      s.iconKey ||
      (t.includes('app')
        ? 'smartphone'
        : t.includes('web')
        ? 'globe'
        : t.includes('support') || t.includes('maint')
        ? 'wrench'
        : t.includes('saas') || t.includes('custom') || t.includes('admin')
        ? 'layers'
        : ['smartphone', 'globe', 'wrench', 'layers'][idx % 4]);

    return {
      ...s,
      iconKey,
    };
  });
}

export const SEED_PROJECTS = [
  {
    id: '20000000-0000-0000-0000-000000000001',
    title: 'Aarambh Architects',
    slug: 'aarambh-architects',
    category: 'Websites',
    client_name: 'Aarambh Design Collective',
    year: '2026',
    summary:
      'A gallery-paced web platform and consultation engine for a Jaipur residential architecture practice.',
    problem:
      'Their previous WordPress site took over 7 seconds to load on mobile and buried project inquiries inside a broken contact form.',
    solution:
      'We designed a refined portfolio website with instant image unmasking, case-study narratives, and a structured consultation flow routed directly to WhatsApp and Supabase CRM.',
    outcome:
      '3.4x increase in qualified villa consultation inquiries within 60 days, with mobile load time reduced from 7.2s to 1.4s.',
    tech_stack: ['React', 'Vite', 'Tailwind CSS', 'GSAP', 'Supabase'],
    cover_image: MEDIA_ASSETS.projectAarambh,
    live_url: 'https://example.com/aarambh',
    is_featured: true,
    sort_order: 1,
  },
  {
    id: '20000000-0000-0000-0000-000000000002',
    title: 'Sutra Atelier',
    slug: 'sutra-atelier',
    category: 'E-Commerce',
    client_name: 'Sutra Handloom House',
    year: '2026',
    summary:
      'A direct-to-consumer linen and block-print storefront built for effortless mobile shopping.',
    problem:
      'Sutra sold exclusively through Instagram DMs, causing missed orders, manual screenshots, and constant sizing confusion during festive drops.',
    solution:
      'We launched a calm, tactile online store with crisp zoomable photography, guided size charts, streamlined checkout, and automated WhatsApp order confirmations.',
    outcome:
      '42% reduction in DM support hours and ₹18.4L in direct web revenue during their first seasonal launch window.',
    tech_stack: ['React', 'Tailwind CSS', 'Supabase', 'REST API', 'WhatsApp API'],
    cover_image: MEDIA_ASSETS.projectSutra,
    live_url: 'https://example.com/sutra',
    is_featured: true,
    sort_order: 2,
  },
  {
    id: '20000000-0000-0000-0000-000000000003',
    title: 'Veda Dental OS',
    slug: 'veda-dental-os',
    category: 'Apps',
    client_name: 'Veda Multispecialty Clinic',
    year: '2025',
    summary:
      'A custom patient booking portal and multi-chair clinic operations dashboard.',
    problem:
      'Front-desk staff juggled paper registers, phone calls, and WhatsApp reminders across three branches — leading to double bookings and a 26% no-show rate.',
    solution:
      'We engineered a clean web application with real-time slot locking, dentist schedule views, digital treatment notes, and automated 24-hour WhatsApp reminders.',
    outcome:
      'No-shows dropped by 58% and reception staff saved over 14 hours every week on manual confirmation calls.',
    tech_stack: ['React', 'PostgreSQL', 'Supabase Auth', 'Framer Motion', 'Node.js'],
    cover_image: MEDIA_ASSETS.projectVeda,
    live_url: 'https://example.com/veda',
    is_featured: true,
    sort_order: 3,
  },
  {
    id: '20000000-0000-0000-0000-000000000004',
    title: 'Kala Hospitality Lead Engine',
    slug: 'kala-hospitality-automation',
    category: 'Automation',
    client_name: 'Kala Heritage Stays',
    year: '2025',
    summary:
      'An automated Meta-to-WhatsApp inquiry pipeline for boutique wedding and retreat bookings.',
    problem:
      'Ad spend generated plenty of inquiries after 9 PM, but sales executives replied the next afternoon when couples had already booked rival properties.',
    solution:
      'We connected Meta Lead Forms and their website calculator straight into a 24/7 WhatsApp qualification flow that shares PDF brochures and notifies sales with scored leads.',
    outcome:
      'Average first-response time fell from 11 hours to 18 seconds, lifting venue tour bookings by 2.8x on the same ad budget.',
    tech_stack: ['Meta Ads API', 'WhatsApp Cloud API', 'Supabase', 'Make.com', 'React'],
    cover_image: MEDIA_ASSETS.projectKala,
    live_url: 'https://example.com/kala',
    is_featured: true,
    sort_order: 4,
  },
  {
    id: '20000000-0000-0000-0000-000000000005',
    title: 'Mitti Ceramics',
    slug: 'mitti-ceramics',
    category: 'E-Commerce',
    client_name: 'Mitti Studio Jaipur',
    year: '2025',
    summary:
      'Small-batch tableware commerce experience with studio storytelling and wholesale inquiry routing.',
    problem:
      'Mitti needed an online home that felt tactile while separating retail buyers from restaurant hospitality orders.',
    solution:
      'We crafted a minimalist catalog with sharp product visuals, fragility-safe packaging notes, and a dual retail + wholesale quote flow.',
    outcome:
      'Wholesale restaurant inquiries tripled in the first quarter and average retail order value climbed 31%.',
    tech_stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Node.js'],
    cover_image: MEDIA_ASSETS.projectMitti,
    live_url: 'https://example.com/mitti',
    is_featured: false,
    sort_order: 5,
  },
  {
    id: '20000000-0000-0000-0000-000000000006',
    title: 'Northstar Logistics Portal',
    slug: 'northstar-logistics-portal',
    category: 'Websites',
    client_name: 'Northstar Freight Co.',
    year: '2024',
    summary:
      'A sharp B2B corporate site and shipment quote estimator built for enterprise trust.',
    problem:
      'Their dated brochure website failed to communicate fleet reliability to procurement managers researching regional freight partners.',
    solution:
      'We rebuilt the brand presence with transparent corridor maps, ISO compliance highlights, and a fast 3-step freight quote request tied to CRM alerts.',
    outcome:
      'Generated 47 new corporate RFQ leads in 90 days with zero paid search spend.',
    tech_stack: ['React', 'Vite', 'GSAP', 'Supabase', 'Tailwind CSS'],
    cover_image: MEDIA_ASSETS.projectNorthstar,
    live_url: 'https://example.com/northstar',
    is_featured: false,
    sort_order: 6,
  },
];

export const SEED_LEADS = [
  {
    id: '40000000-0000-0000-0000-000000000001',
    name: 'Rohan Kulkarni',
    email: 'rohan@kulkarnispaces.in',
    phone: '+91 98201 44512',
    business_type: 'Interior Architecture Firm',
    service_interest: 'Growth Suite — ₹14,999 / month (incl. 18% GST)',
    budget: '₹15,000 – ₹30,000',
    message:
      'We are launching a new residential division in Jaipur and need a lead-focused website with consultation booking.',
    status: 'NEW',
    notes: 'High-intent inquiry. Follow up with Aarambh case study.',
    created_at: '2026-12-28T10:30:00Z',
  },
  {
    id: '40000000-0000-0000-0000-000000000002',
    name: 'Meera Nair',
    email: 'meera@verveskincare.co',
    phone: '+91 97411 88203',
    business_type: 'D2C Skincare Brand',
    service_interest: 'E-Commerce Web Portal — ₹29,999',
    budget: '₹29,999 – ₹45,000',
    message:
      'Looking to move off our slow template store to a bespoke storefront with WhatsApp abandoned-cart recovery.',
    status: 'QUALIFIED',
    notes: 'Discovery call completed. Proposal scheduled for Friday.',
    created_at: '2026-12-25T15:10:00Z',
  },
];

export const MARQUEE_ITEMS = [
  'Website Development',
  'Mobile Apps',
  'Custom APIs',
  'WhatsApp Automation',
  'E-Commerce',
  'Meta & Google Ads',
];

export const TECH_STACK_RINGS = [
  { name: 'React & Next.js', short: 'RCT', percent: 98, note: 'Frontend Architecture' },
  { name: 'Node.js & APIs', short: 'API', percent: 94, note: 'Backend & Integrations' },
  { name: 'Supabase / SQL', short: 'SUP', percent: 96, note: 'Database, Auth & RLS' },
  { name: 'Tailwind CSS', short: 'TWD', percent: 99, note: 'Design Systems & UI' },
  { name: 'Flutter Apps', short: 'FLT', percent: 92, note: 'Android & iOS Builds' },
  { name: 'SEO & Ads', short: 'ADS', percent: 90, note: 'Conversion & Traffic' },
];

export const FLOATING_SKILLS = [
  { label: 'Web Systems', tone: 'amber', pos: 'top-4 -left-4 md:-left-10' },
  { label: 'UI/UX', tone: 'green', pos: 'top-14 -right-3 md:-right-8' },
  { label: 'APIs', tone: 'amber', pos: 'bottom-20 -left-5 md:-left-12' },
  { label: 'Automation', tone: 'white', pos: 'bottom-6 -right-4 md:-right-8' },
  { label: 'Growth', tone: 'amber', pos: '-bottom-3 left-1/2 -translate-x-1/2' },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery & Funnel Audit',
    duration: 'WEEK 01',
    description:
      'We understand your business model, goals, and lead flow to pick the right tier and domain/hosting plan upfront.',
  },
  {
    num: '02',
    title: 'Design & Wireframes',
    duration: 'WEEK 02',
    description:
      'Crisp UI architecture, typography, and conversion-focused page layouts approved with a live staging preview.',
  },
  {
    num: '03',
    title: 'Build & Automate',
    duration: 'WEEKS 03–05',
    description:
      'Clean React/Flutter build, Supabase CRM integration, REST APIs, and instant WhatsApp inquiry handoff.',
  },
  {
    num: '04',
    title: 'Launch & Support',
    duration: 'WEEK 06+',
    description:
      'Full mobile QA, SSL, SEO indexing, source code & credentials handover, plus ongoing monthly reporting.',
  },
];

export const STUDIO_STANDARDS = [
  { title: 'Sub-2s Target Speed', detail: 'Zero bloated page builders — pure React & Vite.' },
  { title: 'Transparent GST Pricing', detail: 'Exact plan, domain (0% GST) & hosting costs upfront.' },
  { title: '100% Ownership Handover', detail: 'Full Git repo, domain & Supabase database in your name.' },
  { title: 'Direct WhatsApp Desk', detail: 'Fast updates without slow ticket queues.' },
];

export const ABOUT_STATS = [
  { value: 15, suffix: '+', label: 'Projects Delivered' },
  { value: 3, suffix: ' Wks', label: 'Avg. Turnaround' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

export const TESTIMONIALS = [
  {
    quote:
      'Every agency sent us dark generic templates. NiteCraft gave our firm unmistakable clarity — and our consultation inquiries tripled in two months.',
    author: 'Siddharth Mehta',
    role: 'Principal Architect, Aarambh Design',
    initials: 'SM',
  },
  {
    quote:
      'Moving from messy Instagram DMs to a fast storefront with automated WhatsApp order updates transformed our festive launch.',
    author: 'Ananya Shekhawat',
    role: 'Founder, Sutra Atelier',
    initials: 'AS',
  },
  {
    quote:
      'Clear GST pricing and exact domain/hosting rates from day one — zero surprise invoices. Best tech partner we have hired in Jaipur.',
    author: 'Karanvir Singh',
    role: 'Director, Kala Heritage Stays',
    initials: 'KS',
  },
  {
    quote:
      'Their team shipped our clinic booking dashboard on time with live staging links from the very first sprint.',
    author: 'Dr. Rohan Joshi',
    role: 'Co-Founder, Veda Dental OS',
    initials: 'RJ',
  },
];

export const FAQS = [
  {
    question: 'What are your exact domain and hosting renewal charges?',
    answer:
      '.in domains are ₹900/year (0% GST) and .com domains are ₹1,516.44/year (incl. ₹17.44 ICANN fee, 0% GST). With our 2-year domain plan, you get 1 year free — pay for 1 year and get 2 years registered in your own name. NVMe/SSD Cloud Hosting is bundled free for Year 1 with every web package; subsequent renewals are fixed at ₹2,500/year.',
  },
  {
    question: 'Do you charge online payments directly on the website?',
    answer:
      'No — we prefer direct conversations first. Submit the contact form or click any WhatsApp CTA to lock your exact plan, scope, and written GST invoice before kickoff.',
  },
  {
    question: 'Can I estimate my website + domain/hosting cost before calling?',
    answer:
      'Yes! Use the interactive Quick Budget Estimator on the Home or Plans page to combine your exact development tier with your preferred domain & hosting bundle, then send the estimate straight to WhatsApp or our Contact form.',
  },
  {
    question: 'Do I get full ownership of my code, domain, and database?',
    answer:
      '100%. Every project comes with Git repository access, credentials handover, domain registered directly in your name, and your own Supabase database for submitted leads.',
  },
  {
    question: 'How fast can you launch our website?',
    answer:
      'Starter Website Plans (5 pages) typically launch in 2–3 weeks. Growth Suite sites/web apps take 3–5 weeks, and Enterprise custom apps/APIs are delivered in clear weekly sprints with a live staging link.',
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Design Approach',
    freelancer: 'Recycled templates with swapped colors',
    agency: 'Custom editorial design built for authority',
  },
  {
    feature: 'Pricing Transparency',
    freelancer: 'Hidden domain & hosting surprises later',
    agency: 'Exact plan, domain (0% GST) & hosting rates upfront',
  },
  {
    feature: 'Performance & Code',
    freelancer: 'Slow page builders (5–8s mobile load)',
    agency: 'Clean React + Vite build (< 2s target load)',
  },
  {
    feature: 'Lead Capture',
    freelancer: 'Generic form lost in spam inbox',
    agency: 'Supabase CRM + instant WhatsApp handoff',
  },
  {
    feature: 'Ownership & Handover',
    freelancer: 'Locks you into their hosting account',
    agency: '100% source code, Git repo & credentials handover',
  },
];

export const TECH_STACK = [
  { group: 'Frontend & Motion', items: ['React 19', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Lenis'] },
  { group: 'Backend & Data', items: ['Supabase', 'PostgreSQL', 'Row Level Security', 'Supabase Auth', 'REST APIs'] },
  { group: 'Apps & Growth', items: ['Flutter', 'Android & iOS', 'WhatsApp API', 'Google Ads', 'Technical SEO'] },
];

export function buildWhatsAppUrl(number, message) {
  const digits = String(number || SITE_DEFAULTS.whatsapp_number).replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}
