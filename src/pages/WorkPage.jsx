import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { resolveProjectImage } from '../config/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(Flip);

const CATEGORIES = ['All', 'Websites', 'E-Commerce', 'Apps', 'Automation'];

export function WorkPage() {
  const { projects } = useSiteData();
  const [activeCategory, setActiveCategory] = useState('All');
  const gridRef = useRef(null);
  const flipStateRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleFilterChange = (category) => {
    if (category === activeCategory) return;
    if (!reducedMotion && gridRef.current) {
      const items = gridRef.current.querySelectorAll('.work-flip-card');
      flipStateRef.current = Flip.getState(items);
    }
    setActiveCategory(category);
  };

  useEffect(() => {
    if (reducedMotion || !flipStateRef.current || !gridRef.current) return;
    const state = flipStateRef.current;
    flipStateRef.current = null;

    Flip.from(state, {
      duration: 0.55,
      ease: 'power3.inOut',
      stagger: 0.04,
      absolute: false,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.94, y: 16 },
          { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power3.out' }
        ),
      onLeave: (elements) =>
        gsap.to(elements, { opacity: 0, scale: 0.94, duration: 0.25, ease: 'power2.in' }),
    });
  }, [activeCategory, reducedMotion]);

  return (
    <div className="bg-[#F5F5F2] text-[#1A1A1A]">
      {/* Header */}
      <section className="border-b border-[#E6E6E1] bg-[#FFFFFF] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6E6E1] bg-[#F5F5F2] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2A4B33]">
            <span className="h-2 w-2 rounded-full bg-[#F5A623]" />
            Verified Case Studies
          </span>
          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="max-w-3xl font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-6xl">
              Featured{' '}
              <span className="font-accent-italic text-[#F5A623]">Projects</span>
            </h1>
            <p className="max-w-md text-[15px] leading-relaxed text-[#646863]">
              Websites, e-commerce stores, custom web apps, and automated WhatsApp
              pipelines built for measurable business results.
            </p>
          </div>

          {/* GSAP Flip Filter Pills */}
          <div
            className="mt-10 flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(category)}
                  className={`cursor-pointer rounded-full border px-5 py-2.5 font-mono text-[12px] font-medium transition-colors ${
                    isActive
                      ? 'border-[#2A4B33] bg-[#2A4B33] text-[#FFFFFF]'
                      : 'border-[#E6E6E1] bg-[#F5F5F2] text-[#1A1A1A] hover:border-[#F5A623] hover:bg-[#F5A623]'
                  }`}
                >
                  {category}{' '}
                  <span className={isActive ? 'text-[#F5A623]' : 'text-[#646863]'}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div ref={gridRef} className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {projects.map((project) => {
            const visible =
              activeCategory === 'All' || project.category === activeCategory;
            return (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                data-flip-id={project.id}
                className={`work-flip-card group flex flex-col rounded-[28px] border border-[#E6E6E1] bg-[#FFFFFF] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#2A4B33] hover:shadow-md md:p-5 ${
                  visible ? 'block' : 'hidden'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#EAEAE4]">
                  <img
                    src={resolveProjectImage(project)}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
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
                    <h2 className="mt-3 font-heading text-2xl font-bold text-[#1A1A1A] group-hover:text-[#2A4B33]">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#646863]">
                      {project.summary}
                    </p>
                  </div>

                  <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2A4B33] text-[#FFFFFF] transition-colors group-hover:bg-[#F5A623] group-hover:text-[#1A1A1A]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
