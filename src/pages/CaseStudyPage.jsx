import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { resolveProjectImage } from '../config/siteConfig';
import { CurtainImage } from '../components/editorial/CurtainImage';
import { SplitPillButton } from '../components/studio/SplitPillButton';

export function CaseStudyPage() {
  const { slug } = useParams();
  const { projects } = useSiteData();

  const currentIdx = projects.findIndex((p) => p.slug === slug);
  const project = projects[currentIdx];
  const nextProject =
    projects.length > 1 ? projects[(currentIdx + 1) % projects.length] : null;

  if (!project) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-start justify-center px-6 py-24">
        <span className="rounded-full bg-[#F5A623] px-3.5 py-1 font-mono text-[11px] font-medium text-[#1A1A1A]">
          404 / Not Found
        </span>
        <h1 className="mt-4 font-heading text-4xl font-extrabold text-[#1A1A1A]">
          Case study not found.
        </h1>
        <div className="mt-8">
          <SplitPillButton to="/projects" variant="green">
            Back to Projects
          </SplitPillButton>
        </div>
      </div>
    );
  }

  const stack = Array.isArray(project.tech_stack) ? project.tech_stack : [];

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A]">
      <section className="hero-soft-grid border-b border-[#E6E6E1] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Link
            to="/projects"
            className="mb-8 inline-flex items-center gap-2 text-[13px] font-semibold text-[#2A4B33] hover:text-[#1A1A1A]"
          >
            <ArrowLeft className="h-4 w-4 text-[#F5A623]" />
            Back to All Projects
          </Link>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#F5A623] px-3.5 py-1 font-mono text-[11px] font-medium uppercase text-[#1A1A1A]">
                  {project.category}
                </span>
                <span className="rounded-full border border-[#E6E6E1] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] text-[#646863]">
                  {project.year}
                </span>
              </div>
              <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-[#646863]">
                {project.summary}
              </p>
            </div>

            <div className="rounded-[24px] border border-[#E6E6E1] bg-[#F5F5F2] p-6 lg:col-span-4">
              <dl className="space-y-3 text-[14px]">
                <div className="flex justify-between border-b border-[#E6E6E1] pb-2.5">
                  <dt className="font-mono text-[11px] uppercase text-[#646863]">Client</dt>
                  <dd className="font-semibold text-[#1A1A1A]">{project.client_name}</dd>
                </div>
                <div className="flex justify-between border-b border-[#E6E6E1] pb-2.5">
                  <dt className="font-mono text-[11px] uppercase text-[#646863]">Category</dt>
                  <dd className="font-semibold text-[#2A4B33]">{project.category}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="font-mono text-[11px] uppercase text-[#646863]">Year</dt>
                  <dd className="font-mono text-[12px] text-[#1A1A1A]">{project.year}</dd>
                </div>
              </dl>

              {project.live_url && (
                <div className="mt-5">
                  <SplitPillButton href={project.live_url} external fullWidth variant="green">
                    Visit Live Site
                  </SplitPillButton>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <div className="overflow-hidden rounded-[28px] border border-[#E6E6E1] bg-[#F5F5F2] p-3">
          <div className="overflow-hidden rounded-[20px]">
            <CurtainImage
              src={resolveProjectImage(project)}
              alt={project.title}
              aspectClass="aspect-[16/10]"
              immediate
              parallax={false}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 md:pb-24">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="rounded-[24px] border border-[#E6E6E1] bg-[#F5F5F2] p-8">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#2A4B33]">
                01 / Problem
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#1A1A1A]">
                What was holding growth back.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#646863]">
                {project.problem}
              </p>
            </div>

            <div className="rounded-[24px] border border-[#E6E6E1] bg-[#F5F5F2] p-8">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#2A4B33]">
                02 / Solution
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#1A1A1A]">
                The system we engineered.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#646863]">
                {project.solution}
              </p>
            </div>

            <div className="rounded-[24px] bg-[#2A4B33] p-8 text-[#FFFFFF]">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5A623]">
                03 / Outcome
              </span>
              <p className="mt-3 font-heading text-2xl font-bold leading-snug md:text-3xl">
                {project.outcome}
              </p>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[24px] border border-[#E6E6E1] bg-[#F5F5F2] p-7">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2A4B33]">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#E6E6E1] bg-[#FFFFFF] px-3.5 py-1.5 font-mono text-[12px] text-[#1A1A1A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] bg-[#F5A623] p-7 text-[#1A1A1A]">
              <h3 className="font-heading text-2xl font-extrabold">
                Want similar results?
              </h3>
              <p className="mt-2 text-[14px] text-[#1A1A1A]/80">
                Tell us about your project and get an itemized quote within 24 hours.
              </p>
              <div className="mt-6">
                <SplitPillButton to="/contact" fullWidth variant="dark-on-amber">
                  Start a Project
                </SplitPillButton>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {nextProject && (
        <section className="border-t border-[#E6E6E1] bg-[#F5F5F2]">
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-14 md:flex-row md:items-center md:px-10"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2A4B33]">
                Next Case Study
              </p>
              <h2 className="mt-1 font-heading text-3xl font-extrabold text-[#1A1A1A] group-hover:text-[#2A4B33] md:text-5xl">
                {nextProject.title}
              </h2>
            </div>
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2A4B33] text-[#F5A623] transition-colors group-hover:bg-[#F5A623] group-hover:text-[#1A1A1A]">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </section>
      )}
    </div>
  );
}
