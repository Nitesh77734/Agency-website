import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-drawn SVG vertical timeline scrubbed via strokeDashoffset + ScrollTrigger.
 */
export function ProcessTimeline({ steps = [] }) {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const path = pathRef.current;
    const container = containerRef.current;
    if (!path || !container || reducedMotion) return;

    const ctx = gsap.context(() => {
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top 72%',
          end: 'bottom 78%',
          scrub: 0.6,
        },
      });

      const items = container.querySelectorAll('.process-step-card');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, steps]);

  return (
    <div ref={containerRef} className="relative">
      <div className="pointer-events-none absolute top-2 bottom-2 left-[19px] w-[2px] md:left-[27px]">
        <svg
          className="h-full w-full overflow-visible"
          viewBox="0 0 2 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="1"
            y1="0"
            x2="1"
            y2="100"
            stroke="#1F3D38"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <line
            ref={pathRef}
            x1="1"
            y1="0"
            x2="1"
            y2="100"
            stroke="#D9B66C"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="space-y-12 md:space-y-16">
        {steps.map((step) => (
          <div
            key={step.num}
            className="process-step-card relative grid grid-cols-[44px_1fr] gap-6 md:grid-cols-[64px_1fr] md:gap-10"
          >
            <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B66C]/50 bg-[#0E221F] font-mono text-[12px] font-medium text-[#D9B66C] md:h-14 md:w-14 md:text-[13px]">
              {step.num}
            </div>

            <div className="border-b border-[#1F3D38] pb-10 md:pb-12">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#F4F2EC] md:text-3xl">
                  {step.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9B66C]">
                  {step.duration}
                </span>
              </div>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[#9CB0AB] md:text-[16px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
