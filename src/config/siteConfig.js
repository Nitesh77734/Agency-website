/**
 * NiteCraft Studio — Central Configuration, Curated Media & Cost Breakdowns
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
/* TRANSPARENT COST BREAKDOWN DEFAULTS (Zero Supabase Schema Changes Needed)  */
/* -------------------------------------------------------------------------- */
export const DEFAULT_PLAN_BREAKDOWNS = {
  launchpad: {
    developmentCharge: '₹35,000',
    developmentNote: 'One-time build & design',
    domainCost: '.in ~₹899/yr · .com ~₹1,499/yr',
    domainNote: 'Yearly renewal (excl. GST)',
    hostingSsl: '₹3,999/yr (or free static tier)',
    hostingNote: 'Billed yearly · SSL included',
    maintenance: '₹2,500/mo (optional)',
    maintenanceNote: 'Updates, backups & uptime',
    totalLabel: '₹35,000 + domain/hosting',
  },
  'growth studio': {
    developmentCharge: '₹75,000',
    developmentNote: 'One-time build + Admin CMS',
    domainCost: '.in ~₹899/yr · .com ~₹1,499/yr',
    domainNote: 'Yearly renewal (excl. GST)',
    hostingSsl: 'Included for 1st year',
    hostingNote: 'Then ~₹5,999/yr · SSL included',
    maintenance: '₹4,500/mo (optional)',
    maintenanceNote: 'Priority edits, CRM & QA checks',
    totalLabel: '₹75,000 (yr 1 hosting incl.)',
  },
  'commerce & apps': {
    developmentCharge: '₹1,45,000+',
    developmentNote: 'Milestone-based custom build',
    domainCost: '.in ~₹899/yr · .com ~₹1,499/yr',
    domainNote: 'Yearly renewal (excl. GST)',
    hostingSsl: 'Included for 1st year',
    hostingNote: 'Cloud + Supabase scaling at actuals',
    maintenance: '₹8,500/mo (optional)',
    maintenanceNote: 'Security, monitoring & sprints',
    totalLabel: '₹1,45,000+ starting',
  },
};

export function getPlanBreakdown(plan, index = 0) {
  const key = String(plan?.name || '').toLowerCase().trim();
  const preset =
    DEFAULT_PLAN_BREAKDOWNS[key] ||
    (index === 0
      ? DEFAULT_PLAN_BREAKDOWNS.launchpad
      : index === 1
      ? DEFAULT_PLAN_BREAKDOWNS['growth studio']
      : DEFAULT_PLAN_BREAKDOWNS['commerce & apps']);

  const devPrice = plan?.price_label || preset.developmentCharge;

  return {
    developmentCharge: devPrice,
    developmentNote: plan?.billing_note || preset.developmentNote,
    domainCost: preset.domainCost,
    domainNote: preset.domainNote,
    hostingSsl: preset.hostingSsl,
    hostingNote: preset.hostingNote,
    maintenance: preset.maintenance,
    maintenanceNote: preset.maintenanceNote,
    totalLabel: preset.hostingSsl.toLowerCase().includes('included for 1st')
      ? `${devPrice} + domain (yr 1 hosting incl.)`
      : `${devPrice} + domain & hosting`,
  };
}

export const SERVICE_COST_MAP = {
  'custom websites': {
    developmentCharge: '₹35,000 – ₹75,000',
    developmentNote: 'One-time build & responsive UI',
    domainCost: '.in ~₹899/yr · .com ~₹1,499/yr',
    domainNote: 'Yearly renewal (excl. GST)',
    hostingSsl: 'Included 1st yr on Growth+',
    hostingNote: 'Otherwise ~₹3,999/yr · SSL included',
    maintenance: '₹2,500/mo (optional)',
    totalLabel: 'Starting from ₹35,000',
  },
  'e-commerce stores': {
    developmentCharge: '₹75,000 – ₹1,45,000',
    developmentNote: 'One-time storefront & checkout build',
    domainCost: '.in ~₹899/yr · .com ~₹1,499/yr',
    domainNote: 'Yearly renewal (excl. GST)',
    hostingSsl: 'Included for 1st year',
    hostingNote: 'Then ~₹5,999/yr + payment gateway fees',
    maintenance: '₹4,999/mo (optional)',
    totalLabel: 'Starting from ₹75,000',
  },
  'mobile & web apps': {
    developmentCharge: '₹1,25,000+',
    developmentNote: 'Scoped milestone engineering',
    domainCost: '.in ~₹899/yr · .com ~₹1,499/yr',
    domainNote: 'Yearly renewal (excl. GST)',
    hostingSsl: 'Included for 1st year',
    hostingNote: 'Cloud DB & storage billed at actuals',
    maintenance: '₹8,500/mo (optional)',
    totalLabel: 'Starting from ₹1,25,000',
  },
  'whatsapp automation': {
    developmentCharge: '₹18,000 – ₹40,000',
    developmentNote: 'One-time flow & CRM integration',
    domainCost: 'Existing domain works',
    domainNote: 'No extra domain needed',
    hostingSsl: 'Webhook & SSL included',
    hostingNote: 'Meta conversation fees billed directly',
    maintenance: '₹2,000/mo (optional)',
    totalLabel: 'Starting from ₹18,000',
  },
  'meta & google ads': {
    developmentCharge: '₹20,000 / mo',
    developmentNote: 'Campaign setup, creatives & tracking',
    domainCost: 'Uses client domain',
    domainNote: 'Subdomain landing page supported',
    hostingSsl: 'Landing page SSL included',
    hostingNote: 'Ad spend billed directly by Meta/Google',
    maintenance: 'Weekly optimization included',
    totalLabel: '₹20,000/mo + ad spend',
  },
};

export function getServiceBreakdown(service) {
  const key = String(service?.title || '').toLowerCase().trim();
  return (
    SERVICE_COST_MAP[key] || {
      developmentCharge: 'Custom Quote',
      developmentNote: 'One-time project fee',
      domainCost: '.in ~₹899/yr · .com ~₹1,499/yr',
      domainNote: 'Yearly renewal (excl. GST)',
      hostingSsl: 'Included 1st year on Growth+',
      hostingNote: 'Or billed yearly · SSL included',
      maintenance: 'Optional monthly retainer',
      totalLabel: 'Scoped after brief',
    }
  );
}

export const SEED_SERVICES = [
  {
    id: '10000000-0000-0000-0000-000000000001',
    number_label: '01',
    title: 'Custom Websites',
    short_description:
      'High-trust, sub-2-second marketing sites engineered to earn authority and capture qualified inquiries.',
    full_description:
      'We replace bloated page-builder templates with bespoke React and Next.js websites shaped around your sales process. Every scroll beat, typographic choice, and CTA placement is crafted to turn hesitant visitors into WhatsApp conversations and booked calls.',
    image_url: MEDIA_ASSETS.serviceWebsites,
    deliverables: [
      'Bespoke UI/UX & Copy Structure',
      'Responsive React / Vite / Next.js Build',
      'Core Web Vitals Optimization (< 2s Load)',
      'On-Page Technical SEO & Schema Markup',
      'Direct WhatsApp & CRM Lead Wiring',
    ],
    sort_order: 1,
    is_active: true,
  },
  {
    id: '10000000-0000-0000-0000-000000000002',
    number_label: '02',
    title: 'E-Commerce Stores',
    short_description:
      'High-converting online storefronts built for fast mobile checkout, COD trust, and repeat orders.',
    full_description:
      'From boutique Jaipur jewelers and textile labels to scaling D2C brands, we craft uncluttered storefronts that put your product photography first. Integrated with Razorpay, Shiprocket, abandoned-cart WhatsApp nudges, and inventory dashboards.',
    image_url: MEDIA_ASSETS.serviceEcommerce,
    deliverables: [
      'Custom Storefront & Collection UX',
      'Razorpay / UPI / COD Checkout Flow',
      'Shipping & Order Tracking Integration',
      'WhatsApp Abandoned Cart Recovery',
      'Admin Inventory & Coupon Controls',
    ],
    sort_order: 2,
    is_active: true,
  },
  {
    id: '10000000-0000-0000-0000-000000000003',
    number_label: '03',
    title: 'Mobile & Web Apps',
    short_description:
      'Focused SaaS MVPs, booking portals, and internal dashboards engineered on Supabase and modern React.',
    full_description:
      'When off-the-shelf software slows your team down, we build clean operational tools tailored to how you actually work — client portals, clinic booking engines, inventory systems, and cross-platform apps backed by rock-solid PostgreSQL databases.',
    image_url: MEDIA_ASSETS.serviceApps,
    deliverables: [
      'Product Architecture & Database Schema',
      'Role-Based Auth & Secure Admin Panels',
      'Real-Time Dashboards & Reporting',
      'API & Payment Gateway Integrations',
      'Cloud Deployment & Ongoing Handover',
    ],
    sort_order: 3,
    is_active: true,
  },
  {
    id: '10000000-0000-0000-0000-000000000004',
    number_label: '04',
    title: 'WhatsApp Automation',
    short_description:
      'Instant auto-replies, lead qualification flows, and follow-up sequences that never let a warm inquiry cool off.',
    full_description:
      'Most businesses lose half their leads simply by replying four hours too late. We wire your website forms, Meta lead ads, and Google inquiries straight into automated WhatsApp welcome messages, booking links, and organized CRM pipelines.',
    image_url: MEDIA_ASSETS.serviceAutomation,
    deliverables: [
      'Instant WhatsApp Inquiry Acknowledgement',
      'Smart Lead Qualification Question Flows',
      'Google Sheets / CRM / Supabase Sync',
      'Automated Follow-Up & Reminder Sequences',
      'Conversion Tracking & Team Alerts',
    ],
    sort_order: 4,
    is_active: true,
  },
  {
    id: '10000000-0000-0000-0000-000000000005',
    number_label: '05',
    title: 'Meta & Google Ads',
    short_description:
      'Direct-response campaigns paired with dedicated landing pages focused on qualified cost-per-inquiry.',
    full_description:
      'Traffic means nothing without conversion. We build dedicated conversion landing pages, install clean server-side tracking, and run tight Meta & Google Search campaigns optimized for real revenue conversations rather than vanity clicks.',
    image_url: MEDIA_ASSETS.serviceAds,
    deliverables: [
      'High-Intent Search & Meta Ad Campaigns',
      'Dedicated Conversion Landing Pages',
      'Pixel, GA4 & Conversion API Setup',
      'Weekly Creative & Copy Testing',
      'Plain-English Monthly ROI Reports',
    ],
    sort_order: 5,
    is_active: true,
  },
];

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
      'Sutra sold exclusively through Instagram DMs, causing missed orders, manual UPI screenshots, and constant sizing confusion during festive drops.',
    solution:
      'We launched a calm, tactile online store with crisp zoomable photography, guided size charts, one-tap Razorpay/UPI checkout, and automated WhatsApp order confirmations.',
    outcome:
      '42% reduction in DM support hours and ₹18.4L in direct web revenue during their first seasonal launch window.',
    tech_stack: ['React', 'Tailwind CSS', 'Supabase', 'Razorpay', 'WhatsApp API'],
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
    tech_stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Stripe'],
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

export const SEED_PRICING_PLANS = [
  {
    id: '30000000-0000-0000-0000-000000000001',
    name: 'Launchpad',
    tagline:
      'For local leaders and new ventures needing a crisp, high-trust web presence fast.',
    price_label: '₹35,000',
    billing_note: 'One-time · 2–3 weeks delivery',
    features: [
      'Up to 5 custom responsive pages',
      'Mobile-first modern UI design',
      'Core speed & technical SEO setup',
      'Contact form + direct WhatsApp CTA',
      'Basic analytics & search indexing',
      '30 days post-launch support',
    ],
    is_popular: false,
    sort_order: 1,
    is_active: true,
  },
  {
    id: '30000000-0000-0000-0000-000000000002',
    name: 'Growth Studio',
    tagline:
      'Our signature system combining bespoke design, Admin CMS, and lead automation.',
    price_label: '₹75,000',
    billing_note: 'One-time · 4–6 weeks delivery',
    features: [
      'Unlimited pages with custom motion system',
      'Supabase CMS + protected Admin Panel',
      'Smart lead capture & CRM dashboard',
      'Automated WhatsApp welcome & alerts',
      'Case studies, pricing & service manager',
      'Priority 60 days support & training',
    ],
    is_popular: true,
    sort_order: 2,
    is_active: true,
  },
  {
    id: '30000000-0000-0000-0000-000000000003',
    name: 'Commerce & Apps',
    tagline:
      'Full-stack storefronts, booking engines, and custom APIs engineered to scale.',
    price_label: '₹1,45,000+',
    billing_note: 'Scoped milestone billing · 6–10 weeks',
    features: [
      'Custom E-Commerce or SaaS MVP architecture',
      'Razorpay / UPI / Stripe payment integration',
      'Role-based auth & multi-user dashboards',
      'Advanced WhatsApp & Meta API automation',
      'Dedicated staging & QA testing pipeline',
      '90 days optimization & growth advisory',
    ],
    is_popular: false,
    sort_order: 3,
    is_active: true,
  },
];

export const SEED_LEADS = [
  {
    id: '40000000-0000-0000-0000-000000000001',
    name: 'Rohan Kulkarni',
    email: 'rohan@kulkarnispaces.in',
    phone: '+91 98201 44512',
    business_type: 'Interior Architecture Firm',
    service_interest: 'Custom Websites',
    budget: '₹60,000 – ₹1,00,000',
    message:
      'We are launching a new luxury apartment division in Jaipur and need a refined site with a consultation booking flow.',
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
    service_interest: 'E-Commerce Stores',
    budget: '₹1,00,000+',
    message:
      'Looking to move off our slow template store to a bespoke storefront with WhatsApp abandoned-cart recovery.',
    status: 'QUALIFIED',
    notes: 'Discovery call completed. Proposal scheduled for Friday.',
    created_at: '2026-12-25T15:10:00Z',
  },
  {
    id: '40000000-0000-0000-0000-000000000003',
    name: 'Vikram Rathore',
    email: 'vikram@rathoremotors.in',
    phone: '+91 94140 61209',
    business_type: 'Auto Detailing Studio',
    service_interest: 'WhatsApp Automation',
    budget: '₹30,000 – ₹60,000',
    message:
      'Running Instagram ads every week but losing leads when we cannot reply on time. Need automated qualification.',
    status: 'CONTACTED',
    notes: 'Sent introductory WhatsApp message and demo video.',
    created_at: '2026-12-21T08:45:00Z',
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
  { name: 'Automation', short: 'BOT', percent: 92, note: 'WhatsApp & CRM Flows' },
  { name: 'Meta & SEO', short: 'ADS', percent: 90, note: 'Conversion & Traffic' },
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
      'We dissect your audience, sales objections, competitors, and current inquiry flow to pinpoint exactly where warm leads leak out.',
  },
  {
    num: '02',
    title: 'Design & Wireframes',
    duration: 'WEEK 02',
    description:
      'Crisp information architecture, editorial typographic hierarchy, and conversion-first page layouts approved before engineering starts.',
  },
  {
    num: '03',
    title: 'Build & Automate',
    duration: 'WEEKS 03–05',
    description:
      'Clean React frontend with 60fps animations, Supabase database + Admin Panel, custom APIs, and instant WhatsApp inquiry handoff.',
  },
  {
    num: '04',
    title: 'Launch & Scale',
    duration: 'WEEK 06+',
    description:
      'Full mobile QA, speed audits, technical SEO, training walkthroughs, and optional growth support so your website compounds over time.',
  },
];

export const STUDIO_STANDARDS = [
  { title: 'Sub-2s Target Speed', detail: 'Zero bloated page builders — pure React & Vite.' },
  { title: 'Itemized Pricing', detail: 'Dev, domain, hosting & support listed upfront.' },
  { title: '100% Ownership', detail: 'Your domain, your Supabase database, your code.' },
  { title: 'Direct Founder Access', detail: 'Weekly milestones & WhatsApp studio desk.' },
];

export const ABOUT_STATS = [
  { value: 15, suffix: '+', label: 'Projects Delivered' },
  { value: 3, suffix: ' Wks', label: 'Avg. Turnaround' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

export const TESTIMONIALS = [
  {
    quote:
      'Every agency sent us dark generic templates. NiteCraft gave our firm unmistakable warmth and clarity — and our villa consultation inquiries tripled in two months.',
    author: 'Siddharth Mehta',
    role: 'Principal Architect, Aarambh Design',
    initials: 'SM',
  },
  {
    quote:
      'Moving from messy Instagram DMs to a fast storefront with automated WhatsApp order updates transformed our festive launch. It finally feels like an established brand.',
    author: 'Ananya Shekhawat',
    role: 'Founder, Sutra Atelier',
    initials: 'AS',
  },
  {
    quote:
      'Their WhatsApp lead pipeline responds in 18 seconds even past midnight. Our team wakes up to qualified wedding inquiries with zero missed calls.',
    author: 'Karanvir Singh',
    role: 'Director, Kala Heritage Stays',
    initials: 'KS',
  },
  {
    quote:
      'Transparent cost breakdown from day one — no surprise hosting invoices or locked-in plugins. Best tech partner we have hired in Jaipur.',
    author: 'Dr. Rohan Joshi',
    role: 'Co-Founder, Veda Dental OS',
    initials: 'RJ',
  },
];

export const FAQS = [
  {
    question: 'Are domain and hosting costs included in the website package?',
    answer:
      'We break down every cost transparently inside every pricing card. Domain renewals (.in ~₹899/yr, .com ~₹1,499/yr excl. GST) are registered directly in your business name. On Growth Studio and Commerce & Apps, first-year hosting & SSL are included; after year one you only pay actual renewal rates.',
  },
  {
    question: 'How long does it take to design and launch our website?',
    answer:
      'Starter marketing websites typically launch in 2–3 weeks. Full Growth Studio sites with Supabase Admin Panel and WhatsApp automation take 4–6 weeks, while custom e-commerce stores and web/mobile apps are scoped across 6–10 weeks with weekly milestone check-ins.',
  },
  {
    question: 'Can I update text, prices, projects, and images myself later?',
    answer:
      'Yes! Growth Studio and custom builds include a protected Admin Panel backed by Supabase. You can update headlines, phone/WhatsApp numbers, pricing tiers, services, and upload new project images anytime without touching code.',
  },
  {
    question: 'How does the contact form and WhatsApp automation work together?',
    answer:
      'Every inquiry submitted on your website is saved straight into your Supabase `leads` table first so no lead is ever lost. Immediately afterward, visitors get a one-click pre-filled WhatsApp button to start chatting with your desk right away.',
  },
  {
    question: 'What about maintenance and support after launch?',
    answer:
      'Every project includes 30–90 days of complimentary post-launch support depending on the tier. After that, you can keep managing everything yourself at zero monthly cost, or choose an optional maintenance retainer starting at ₹2,500/mo.',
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
    agency: 'Itemized dev, domain, hosting & support upfront',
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
    feature: 'Content Control',
    freelancer: 'Pay them for every tiny text edit',
    agency: 'Protected Admin Panel you control 24/7',
  },
];

export const TECH_STACK = [
  { group: 'Frontend & Motion', items: ['React 19', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Lenis'] },
  { group: 'Backend & Data', items: ['Supabase', 'PostgreSQL', 'Row Level Security', 'Supabase Auth', 'Edge Storage'] },
  { group: 'Commerce & Growth', items: ['Razorpay / UPI', 'Stripe', 'WhatsApp Cloud API', 'Meta Ads API', 'GA4 & GTM'] },
];

export function buildWhatsAppUrl(number, message) {
  const digits = String(number || SITE_DEFAULTS.whatsapp_number).replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildPackageWhatsAppMessage(agencyName, name, breakdown) {
  return [
    `Hi ${agencyName}, I'd like to get started with the *${name}* package:`,
    `• Development Charge: ${breakdown.developmentCharge}`,
    `• Domain Cost: ${breakdown.domainCost}`,
    `• Hosting & SSL: ${breakdown.hostingSsl}`,
    `• Maintenance (optional): ${breakdown.maintenance}`,
    `• Summary: ${breakdown.totalLabel}`,
    `Please share next steps and timeline.`,
  ].join('\n');
}
