-- =============================================================================
-- NiteCraft Studio — Complete Supabase PostgreSQL Schema, RLS, Storage & Seeds
-- Run this entire script inside your Supabase Dashboard -> SQL Editor
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. SITE SETTINGS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_name TEXT NOT NULL DEFAULT 'NiteCraft Studio',
  location TEXT NOT NULL DEFAULT 'Jaipur, Rajasthan',
  email TEXT NOT NULL DEFAULT 'hello@nitecraftstudio.com',
  phone TEXT NOT NULL DEFAULT '+91 98290 00000',
  whatsapp_number TEXT NOT NULL DEFAULT '919829000000',
  instagram_url TEXT NOT NULL DEFAULT 'https://instagram.com/nitecraftstudio',
  hero_eyebrow TEXT NOT NULL DEFAULT 'JAIPUR • WEBSITES, APPS & GROWTH SYSTEMS',
  hero_headline TEXT NOT NULL DEFAULT 'Websites and systems built to convert strangers into inquiries.',
  hero_subheadline TEXT NOT NULL DEFAULT 'We partner with ambitious founders, local leaders, and D2C brands to design crisp websites, custom web apps, and automated lead pipelines that work around the clock.',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 2. SERVICES
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  number_label TEXT NOT NULL DEFAULT '01',
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  image_url TEXT,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_services_active_sort ON public.services (is_active, sort_order);

-- -----------------------------------------------------------------------------
-- 3. PROJECTS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL CHECK (category IN ('Websites', 'E-Commerce', 'Apps', 'Automation')),
  client_name TEXT NOT NULL,
  year TEXT NOT NULL DEFAULT '2026',
  summary TEXT NOT NULL,
  problem TEXT NOT NULL,
  solution TEXT NOT NULL,
  outcome TEXT NOT NULL,
  tech_stack JSONB NOT NULL DEFAULT '[]'::jsonb,
  cover_image TEXT,
  live_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects (slug);
CREATE INDEX IF NOT EXISTS idx_projects_category ON public.projects (category);
CREATE INDEX IF NOT EXISTS idx_projects_featured_sort ON public.projects (is_featured, sort_order);

-- -----------------------------------------------------------------------------
-- 4. PRICING PLANS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.pricing_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  price_label TEXT NOT NULL,
  billing_note TEXT NOT NULL DEFAULT 'One-time project fee',
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_popular BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_pricing_active_sort ON public.pricing_plans (is_active, sort_order);

-- -----------------------------------------------------------------------------
-- 5. LEADS (CONTACT FORM SUBMISSIONS)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  business_type TEXT,
  service_interest TEXT,
  budget TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'CONTACTED', 'QUALIFIED', 'CLOSED')),
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_leads_status_created ON public.leads (status, created_at DESC);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================================
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- SITE SETTINGS
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings"
  ON public.site_settings FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Authenticated manage site_settings" ON public.site_settings;
CREATE POLICY "Authenticated manage site_settings"
  ON public.site_settings FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- SERVICES
DROP POLICY IF EXISTS "Public read active services" ON public.services;
CREATE POLICY "Public read active services"
  ON public.services FOR SELECT
  USING (is_active = true);

DROP POLICY IF EXISTS "Authenticated manage services" ON public.services;
CREATE POLICY "Authenticated manage services"
  ON public.services FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- PROJECTS
DROP POLICY IF EXISTS "Public read projects" ON public.projects;
CREATE POLICY "Public read projects"
  ON public.projects FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Authenticated manage projects" ON public.projects;
  CREATE POLICY "Authenticated manage projects"
  ON public.projects FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- PRICING PLANS
DROP POLICY IF EXISTS "Public read active pricing_plans" ON public.pricing_plans;
CREATE POLICY "Public read active pricing_plans"
  ON public.pricing_plans FOR SELECT
  USING (is_active = true);

DROP POLICY IF EXISTS "Authenticated manage pricing_plans" ON public.pricing_plans;
CREATE POLICY "Authenticated manage pricing_plans"
  ON public.pricing_plans FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- LEADS
DROP POLICY IF EXISTS "Public insert leads" ON public.leads;
CREATE POLICY "Public insert leads"
  ON public.leads FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated manage leads" ON public.leads;
CREATE POLICY "Authenticated manage leads"
  ON public.leads FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- =============================================================================
-- SUPABASE STORAGE BUCKET: `project-media`
-- =============================================================================
-- Step 1: In Supabase Dashboard -> Storage -> Create a new bucket named:
--         project-media  (toggle "Public bucket" ON)
-- Step 2: The policies below allow public viewing and authenticated uploads/deletes.

INSERT INTO storage.buckets (id, name, public)
VALUES ('project-media', 'project-media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public view project-media" ON storage.objects;
CREATE POLICY "Public view project-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'project-media');

DROP POLICY IF EXISTS "Authenticated upload project-media" ON storage.objects;
CREATE POLICY "Authenticated upload project-media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'project-media' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated update project-media" ON storage.objects;
CREATE POLICY "Authenticated update project-media"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'project-media' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated delete project-media" ON storage.objects;
CREATE POLICY "Authenticated delete project-media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'project-media' AND auth.role() = 'authenticated');

-- =============================================================================
-- SEED DATA (IDEMPOTENT)
-- =============================================================================

INSERT INTO public.site_settings (
  id, agency_name, location, email, phone, whatsapp_number, instagram_url,
  hero_eyebrow, hero_headline, hero_subheadline
)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'NiteCraft Studio',
  'Jaipur, Rajasthan',
  'hello@nitecraftstudio.com',
  '+91 98290 00000',
  '919829000000',
  'https://instagram.com/nitecraftstudio',
  'JAIPUR • WEBSITES, APPS & GROWTH SYSTEMS',
  'Websites and systems built to convert strangers into inquiries.',
  'We partner with ambitious founders, local leaders, and D2C brands to design crisp websites, custom web apps, and automated lead pipelines that work around the clock.'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.services (
  id, number_label, title, short_description, full_description, image_url, deliverables, sort_order, is_active
)
VALUES
  (
    '10000000-0000-0000-0000-000000000001',
    '01',
    'Custom Websites',
    'Editorial, sub-2-second marketing sites engineered to earn trust and capture high-intent inquiries.',
    'We replace bloated page-builder templates with bespoke React and Next.js websites shaped around your sales process. Every scroll beat, typographic choice, and CTA placement is crafted to turn hesitant visitors into WhatsApp conversations and booked calls.',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    '["Bespoke Editorial UI & Copy Structure", "Responsive React / Vite / Next.js Build", "Core Web Vitals Optimization (< 2s Load)", "On-Page Technical SEO & Schema Markup", "Direct WhatsApp & CRM Lead Wiring"]'::jsonb,
    1, true
  ),
  (
    '10000000-0000-0000-0000-000000000002',
    '02',
    'E-Commerce Stores',
    'High-converting online storefronts built for fast mobile checkout, COD trust, and repeat orders.',
    'From boutique Jaipur jewelers and textile labels to scaling D2C brands, we craft uncluttered storefronts that put your product photography first. Integrated with Razorpay, Shiprocket, abandoned-cart WhatsApp nudges, and inventory dashboards.',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85',
    '["Custom Storefront & Collection UX", "Razorpay / UPI / COD Checkout Flow", "Shipping & Order Tracking Integration", "WhatsApp Abandoned Cart Recovery", "Admin Inventory & Coupon Controls"]'::jsonb,
    2, true
  ),
  (
    '10000000-0000-0000-0000-000000000003',
    '03',
    'Mobile & Web Apps',
    'Focused SaaS MVPs, booking portals, and internal dashboards engineered on Supabase and modern React.',
    'When off-the-shelf software slows your team down, we build clean operational tools tailored to how you actually work — client portals, clinic booking engines, inventory systems, and cross-platform apps backed by rock-solid PostgreSQL databases.',
    'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85',
    '["Product Architecture & Database Schema", "Role-Based Auth & Secure Admin Panels", "Real-Time Dashboards & Reporting", "API & Payment Gateway Integrations", "Cloud Deployment & Ongoing Handover"]'::jsonb,
    3, true
  ),
  (
    '10000000-0000-0000-0000-000000000004',
    '04',
    'WhatsApp Automation',
    'Instant auto-replies, lead qualification flows, and follow-up sequences that never let a warm inquiry cool off.',
    'Most businesses lose half their leads simply by replying four hours too late. We wire your website forms, Meta lead ads, and Google inquiries straight into automated WhatsApp welcome messages, booking links, and organized CRM pipelines.',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
    '["Instant WhatsApp Inquiry Acknowledgement", "Smart Lead Qualification Question Flows", "Google Sheets / CRM / Supabase Sync", "Automated Follow-Up & Reminder Sequences", "Conversion Tracking & Team Alerts"]'::jsonb,
    4, true
  ),
  (
    '10000000-0000-0000-0000-000000000005',
    '05',
    'Meta & Google Ads',
    'Direct-response campaigns paired with dedicated landing pages focused on qualified cost-per-inquiry.',
    'Traffic means nothing without conversion. We build dedicated editorial landing pages, install clean server-side conversion tracking, and run tight Meta & Google Search campaigns optimized for real revenue conversations rather than vanity clicks.',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    '["High-Intent Search & Meta Ad Campaigns", "Dedicated Conversion Landing Pages", "Pixel, GA4 & Conversion API Setup", "Weekly Creative & Copy Testing", "Plain-English Monthly ROI Reports"]'::jsonb,
    5, true
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.projects (
  id, title, slug, category, client_name, year, summary, problem, solution, outcome, tech_stack, cover_image, live_url, is_featured, sort_order
)
VALUES
  (
    '20000000-0000-0000-0000-000000000001',
    'Aarambh Architects',
    'aarambh-architects',
    'Websites',
    'Aarambh Design Collective',
    '2026',
    'An editorial portfolio and consultation engine for a Jaipur residential architecture practice.',
    'Their previous WordPress site took over 7 seconds to load on mobile and buried project inquiries inside a broken contact form. High-net-worth homeowners were leaving before seeing a single completed villa.',
    'We designed a warm, gallery-paced editorial website with instant image unmasking, case-study narratives, and a structured consultation flow routed directly to their principal architect on WhatsApp and Supabase CRM.',
    '3.4x increase in qualified villa consultation inquiries within 60 days, with mobile load time reduced from 7.2s to 1.4s.',
    '["React", "Vite", "Tailwind CSS", "GSAP", "Supabase"]'::jsonb,
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    'https://example.com/aarambh',
    true, 1
  ),
  (
    '20000000-0000-0000-0000-000000000002',
    'Sutra Atelier',
    'sutra-atelier',
    'E-Commerce',
    'Sutra Handloom House',
    '2026',
    'A direct-to-consumer linen and block-print storefront built for effortless mobile shopping.',
    'Sutra sold exclusively through Instagram DMs, causing missed orders, manual UPI screenshots, and constant sizing confusion during festive drops.',
    'We launched a calm, tactile online store with crisp zoomable textile photography, guided size charts, one-tap Razorpay/UPI checkout, and automated WhatsApp order confirmations.',
    '42% reduction in DM support hours and ₹18.4L in direct web revenue during their first seasonal launch window.',
    '["React", "Tailwind CSS", "Supabase", "Razorpay", "WhatsApp API"]'::jsonb,
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=85',
    'https://example.com/sutra',
    true, 2
  ),
  (
    '20000000-0000-0000-0000-000000000003',
    'Veda Dental OS',
    'veda-dental-os',
    'Apps',
    'Veda Multispecialty Clinic',
    '2025',
    'A custom patient booking portal and multi-chair clinic operations dashboard.',
    'Front-desk staff juggled paper registers, phone calls, and WhatsApp reminders across three branches — leading to double bookings and a 26% no-show rate.',
    'We engineered a clean web application with real-time slot locking, dentist schedule views, digital treatment notes, and automated 24-hour WhatsApp appointment reminders.',
    'No-shows dropped by 58% and reception staff saved over 14 hours every week on manual confirmation calls.',
    '["React", "PostgreSQL", "Supabase Auth", "Framer Motion", "Node.js"]'::jsonb,
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85',
    'https://example.com/veda',
    true, 3
  ),
  (
    '20000000-0000-0000-0000-000000000004',
    'Kala Hospitality Lead Engine',
    'kala-hospitality-automation',
    'Automation',
    'Kala Heritage Stays',
    '2025',
    'An automated Meta-to-WhatsApp inquiry pipeline for boutique wedding and retreat bookings.',
    'Ad spend generated plenty of inquiries after 9 PM, but sales executives replied the next afternoon when couples had already booked rival properties.',
    'We connected Meta Lead Forms and their website calculator straight into a 24/7 WhatsApp qualification flow that shares curated PDF brochures, captures guest counts, and notifies the sales desk with scored leads.',
    'Average first-response time fell from 11 hours to 18 seconds, lifting venue tour bookings by 2.8x on the same ad budget.',
    '["Meta Ads API", "WhatsApp Cloud API", "Supabase", "Make.com", "React"]'::jsonb,
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
    'https://example.com/kala',
    true, 4
  ),
  (
    '20000000-0000-0000-0000-000000000005',
    'Mitti Ceramics',
    'mitti-ceramics',
    'E-Commerce',
    'Mitti Studio Jaipur',
    '2025',
    'Small-batch tableware commerce experience with studio storytelling and wholesale inquiry routing.',
    'Mitti needed an online home that felt as tactile as their wheel-thrown stoneware while separating retail buyers from restaurant hospitality orders.',
    'We crafted a minimalist catalog with warm photography, fragility-safe packaging notes, and a dual checkout flow combining retail carts with a wholesale quote builder.',
    'Wholesale restaurant inquiries tripled in the first quarter and average retail order value climbed 31%.',
    '["React", "Tailwind CSS", "Framer Motion", "Supabase", "Stripe"]'::jsonb,
    'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1200&q=85',
    'https://example.com/mitti',
    false, 5
  ),
  (
    '20000000-0000-0000-0000-000000000006',
    'Northstar Logistics Portal',
    'northstar-logistics-portal',
    'Websites',
    'Northstar Freight Co.',
    '2024',
    'A sharp B2B corporate site and shipment quote estimator built for enterprise trust.',
    'Their dated brochure website failed to communicate fleet reliability to procurement managers researching regional freight partners.',
    'We rebuilt the brand presence with transparent corridor maps, ISO compliance highlights, and a fast 3-step freight quote request tied to internal email & CRM alerts.',
    'Generated 47 new corporate RFQ leads in 90 days with zero paid search spend.',
    '["React", "Vite", "GSAP", "Supabase", "Tailwind CSS"]'::jsonb,
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85',
    'https://example.com/northstar',
    false, 6
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.pricing_plans (
  id, name, tagline, price_label, billing_note, features, is_popular, sort_order, is_active
)
VALUES
  (
    '30000000-0000-0000-0000-000000000001',
    'Launchpad',
    'For local leaders and new ventures needing a crisp, high-trust web presence fast.',
    '₹35,000',
    'One-time · 2–3 weeks delivery',
    '["Up to 5 custom editorial pages", "Mobile-first responsive design", "Core speed & technical SEO setup", "Contact form + direct WhatsApp CTA", "Basic analytics & search indexing", "30 days post-launch support"]'::jsonb,
    false, 1, true
  ),
  (
    '30000000-0000-0000-0000-000000000002',
    'Growth Studio',
    'Our signature system combining bespoke design, CMS/Admin control, and lead automation.',
    '₹75,000',
    'One-time · 4–6 weeks delivery',
    '["Unlimited pages with custom motion system", "Supabase CMS + protected Admin Panel", "Smart lead capture & CRM dashboard", "Automated WhatsApp welcome & alerts", "Case studies, pricing & service manager", "Priority 60 days support & training"]'::jsonb,
    true, 2, true
  ),
  (
    '30000000-0000-0000-0000-000000000003',
    'Commerce & Apps',
    'Full-stack storefronts, booking engines, and custom web apps engineered to scale.',
    '₹1,45,000+',
    'Scoped milestone billing · 6–10 weeks',
    '["Custom E-Commerce or SaaS MVP architecture", "Razorpay / UPI / Stripe payment integration", "Role-based auth & multi-user dashboards", "Advanced WhatsApp & Meta API automation", "Dedicated staging & QA testing pipeline", "90 days optimization & growth advisory"]'::jsonb,
    false, 3, true
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.leads (
  id, name, email, phone, business_type, service_interest, budget, message, status, notes
)
VALUES
  (
    '40000000-0000-0000-0000-000000000001',
    'Rohan Kulkarni',
    'rohan@kulkarnispaces.in',
    '+91 98201 44512',
    'Interior Architecture Firm',
    'Custom Websites',
    '₹60,000 – ₹1,00,000',
    'We are launching a new luxury apartment division in Jaipur and need a calm, editorial site with a consultation booking flow.',
    'NEW',
    'High-intent inquiry. Follow up with Aarambh case study.'
  ),
  (
    '40000000-0000-0000-0000-000000000002',
    'Meera Nair',
    'meera@verveskincare.co',
    '+91 97411 88203',
    'D2C Skincare Brand',
    'E-Commerce Stores',
    '₹1,00,000+',
    'Looking to move off our slow template store to a bespoke storefront with WhatsApp abandoned-cart recovery.',
    'QUALIFIED',
    'Discovery call completed. Proposal scheduled for Friday.'
  ),
  (
    '40000000-0000-0000-0000-000000000003',
    'Vikram Rathore',
    'vikram@rathoremotors.in',
    '+91 94140 61209',
    'Auto Detailing Studio',
    'WhatsApp Automation',
    '₹30,000 – ₹60,000',
    'Running Instagram ads every week but losing leads when we cannot reply on time. Need automated qualification.',
    'CONTACTED',
    'Sent introductory WhatsApp message and demo video.'
  )
ON CONFLICT (id) DO NOTHING;
