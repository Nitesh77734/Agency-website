import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const POLICIES = {
  terms: {
    badge: 'Legal Document',
    title: 'Terms & Conditions',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Project Scope & Deliverables',
        body: 'All web development, app, API, and automation engagements are scoped in writing prior to kickoff. Additional features requested outside the agreed milestone list are quoted transparently before work begins.',
      },
      {
        heading: '2. Payment Schedule & Ownership',
        body: 'Standard projects follow milestone-based billing (typically 50% advance to reserve studio capacity and 50% prior to final launch handover). Upon full settlement, clients receive 100% ownership of source code, domain registrations, and connected database accounts.',
      },
      {
        heading: '3. Third-Party Costs (Domains, Hosting & APIs)',
        body: 'Domain renewals (.in / .com), cloud hosting beyond the first included year, payment gateway fees, and WhatsApp/Meta conversation charges are billed directly by their respective providers at actual cost.',
      },
      {
        heading: '4. Client Responsibilities',
        body: 'Timely delivery depends on prompt feedback, brand assets, copy approvals, and access credentials supplied by the client.',
      },
    ],
  },
  privacy: {
    badge: 'Legal Document',
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you submit an inquiry through our contact form, we collect your name, email address, phone/WhatsApp number, business type, budget estimate, and project message solely to respond to your request.',
      },
      {
        heading: '2. How Your Data Is Stored',
        body: 'Inquiry records are securely stored inside our Supabase PostgreSQL database protected by Row Level Security (RLS). Only authenticated studio administrators can read or manage submitted leads.',
      },
      {
        heading: '3. No Selling of Personal Data',
        body: 'We never sell, rent, or trade your contact details with third-party data brokers or spam networks.',
      },
      {
        heading: '4. Data Removal Requests',
        body: 'You may request removal or correction of your submitted contact record anytime by emailing our studio desk directly.',
      },
    ],
  },
  refund: {
    badge: 'Legal Document',
    title: 'Refund Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Deposit & Discovery Phase',
        body: 'Project advances reserve dedicated engineering and design time. If a project is cancelled before design wireframes begin, up to 75% of the initial deposit may be refunded minus any third-party purchases made.',
      },
      {
        heading: '2. Active Milestone Refunds',
        body: 'Once design approval or development sprints have begun, completed milestone payments are non-refundable, though clients retain all work-in-progress deliverables paid for to date.',
      },
      {
        heading: '3. Third-Party Registrations',
        body: 'Domains, SSL certificates, paid themes/fonts, API credits, and cloud server renewals purchased on the client’s behalf are non-refundable once activated.',
      },
      {
        heading: '4. Quality Assurance Support',
        body: 'If any deliverable fails to match the agreed written specification at launch, we fix the issue at zero additional charge within our post-launch support window.',
      },
    ],
  },
};

export function LegalPage({ type = 'terms' }) {
  const { settings } = useSiteData();
  const doc = POLICIES[type] || POLICIES.terms;

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A]">
      <section className="hero-soft-grid border-b border-[#E6E6E1] py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#2A4B33]"
          >
            <ArrowLeft className="h-4 w-4 text-[#F5A623]" />
            Back to Home
          </Link>
          <div>
            <span className="inline-block rounded-full bg-[#F5A623] px-3.5 py-1 font-mono text-[11px] font-medium uppercase text-[#1A1A1A]">
              {doc.badge}
            </span>
          </div>
          <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-2 font-mono text-[12px] text-[#646863]">
            {settings.agency_name} · {doc.updated}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 md:px-10 md:py-20">
        <div className="space-y-8 rounded-[28px] border border-[#E6E6E1] bg-[#F5F5F2] p-8 md:p-10">
          {doc.sections.map((s) => (
            <div key={s.heading} className="border-b border-[#E6E6E1] pb-6 last:border-b-0 last:pb-0">
              <h2 className="font-heading text-xl font-bold text-[#2A4B33]">
                {s.heading}
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#646863]">
                {s.body}
              </p>
            </div>
          ))}
          <p className="pt-2 text-[14px] text-[#646863]">
            Questions about this policy? Reach us at{' '}
            <a
              href={`mailto:${settings.email}`}
              className="font-semibold text-[#2A4B33] underline underline-offset-4"
            >
              {settings.email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
