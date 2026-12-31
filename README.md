# NiteCraft Studio — Agency Website & Admin Studio

A Warm Editorial Studio digital agency website with custom GSAP/SplitType/Lenis/RoughNotation/Framer Motion choreography, a protected Admin Panel (`/admin`), and a complete Supabase PostgreSQL + Auth + Storage backend.

## Tech Stack
- React (Vite) + JavaScript + Tailwind CSS v4
- `react-router-dom`, `gsap` (`ScrollTrigger`, `Flip`), `framer-motion`, `lenis`, `split-type`, `rough-notation`, `lucide-react`, `@supabase/supabase-js`, `react-hot-toast`

## Quick Start (Local Preview)
```bash
npm install
npm run dev
```
Without Supabase keys, the public site gracefully displays realistic seed data from `src/config/siteConfig.js`.

## Supabase Setup (Full Dynamic CMS + Admin Auth + Storage)
1. **Create a Supabase Project** at [supabase.com](https://supabase.com).
2. **Run the Database Schema**:
   - Open **SQL Editor** in your Supabase Dashboard.
   - Paste and execute the entire contents of `supabase/schema.sql`.
   - This creates `site_settings`, `services`, `projects`, `pricing_plans`, and `leads`, configures strict Row Level Security (RLS), attempts to create the public `project-media` Storage bucket with policies, and seeds realistic starter data.
3. **Verify the Storage Bucket**:
   - Go to **Storage** → confirm `project-media` exists and has **Public bucket** toggled **ON** (if not created automatically, create a public bucket named exactly `project-media` and re-run the storage policy block in `schema.sql`).
4. **Create Your First Admin User**:
   - Go to **Authentication → Users → Add user → Create new user**.
   - Enter your admin email and password (enable **Auto Confirm User**).
5. **Configure Environment Variables**:
   - Copy `.env.example` to `.env` in the project root.
   - Paste your **Project URL** and **anon public key** (from **Project Settings → API**):
     ```env
     VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
     VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
     ```
   - Restart `npm run dev`.
6. **Sign In to Admin Panel**:
   - Visit `/admin/login` and log in with the user created in step 4.
   - Manage Leads, Projects (with live `project-media` image uploads), Services, Pricing, and Site Settings.

## Branding & Contact Quick-Edit
- Default branding, phone, email, and WhatsApp number live in `src/config/siteConfig.js`.
- Once Supabase is connected, edits made in `/admin/settings` immediately override the defaults across the live website.
