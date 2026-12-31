import { Check, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  COMPARISON_ROWS,
  TECH_STACK_RINGS,
  ABOUT_STATS,
  PROCESS_STEPS,
} from '../config/siteConfig';
import { FounderVisual3D } from '../components/studio/FounderVisual3D';
import { TechProgressRing } from '../components/studio/TechProgressRing';
import { SplitPillButton } from '../components/studio/SplitPillButton';

export function AboutPage() {
  const { settings } = useSiteData();

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A]">
      {/* Forest Green Studio Hero */}
      <section className="bg-[#2A4B33] py-20 text-[#FFFFFF] md:py-28">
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
              <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-6xl">
                Small Studio,{' '}
                <span className="font-accent-italic text-[#F5A623]">Principal-Level</span>{' '}
                Craft
              </h1>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#D8E2D9]">
                Rooted in {settings.location}, we partner directly with founders to
                build fast React websites, custom web apps, and automated lead systems
                without bloated agency overhead or hidden renewals.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ABOUT_STATS.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-[20px] border border-[#FFFFFF]/12 bg-[#1F3826] p-5"
                  >
                    <p className="font-mono text-3xl font-medium text-[#F5A623]">
                      {s.value}
                      {s.suffix}
                    </p>
                    <p className="mt-1 text-[13px] text-[#D8E2D9]">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Cards */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="mb-12 max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2A4B33]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
            Our Rhythm
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold sm:text-4xl md:text-5xl">
            How Every Project{' '}
            <span className="font-accent-italic text-[#F5A623]">Ships</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-[24px] border border-[#E6E6E1] bg-[#F5F5F2] p-7"
            >
              <span className="inline-block rounded-full bg-[#F5A623] px-3 py-1 font-mono text-[11px] font-medium text-[#1A1A1A]">
                {step.num} · {step.duration}
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-[#1A1A1A]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#646863]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-[#F5F5F2] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <h2 className="mb-10 font-heading text-3xl font-extrabold sm:text-4xl">
            Typical Freelancers vs.{' '}
            <span className="font-accent-italic text-[#F5A623]">
              {settings.agency_name}
            </span>
          </h2>

          <div className="overflow-x-auto rounded-[24px] border border-[#E6E6E1] bg-[#FFFFFF]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E6E6E1]">
                  <th className="px-6 py-4 font-mono text-[11px] uppercase text-[#646863]">
                    Criteria
                  </th>
                  <th className="px-6 py-4 font-mono text-[11px] uppercase text-[#646863]">
                    Typical Freelancers
                  </th>
                  <th className="bg-[#2A4B33] px-6 py-4 font-mono text-[11px] uppercase text-[#F5A623]">
                    {settings.agency_name}
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="border-b border-[#E6E6E1] last:border-b-0">
                    <td className="px-6 py-4 font-semibold text-[#1A1A1A]">{row.feature}</td>
                    <td className="px-6 py-4 text-[14px] text-[#646863]">
                      <span className="inline-flex items-start gap-2">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-[#9FA59E]" />
                        {row.freelancer}
                      </span>
                    </td>
                    <td className="bg-[#2A4B33]/[0.05] px-6 py-4 text-[14px] font-semibold text-[#1A1A1A]">
                      <span className="inline-flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" />
                        {row.agency}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Tech Stack Rings */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Our Core <span className="font-accent-italic text-[#F5A623]">Stack</span>
          </h2>
          <SplitPillButton to="/projects" variant="green">
            See It In Action
          </SplitPillButton>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {TECH_STACK_RINGS.map((tech) => (
            <TechProgressRing key={tech.name} {...tech} />
          ))}
        </div>
      </section>
    </div>
  );
}
