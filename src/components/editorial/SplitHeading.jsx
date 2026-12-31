import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Masked Line Reveal using split-type + GSAP inside gsap.context().
 * Always reverts SplitType on cleanup so resize & route transitions remain crisp.
 */
export function SplitHeading({
  as: Tag = 'h2',
  children,
  className = '',
  immediate = false,
  delay = 0,
  duration = 0.85,
  stagger = 0.08,
}) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    let split;
    const ctx = gsap.context(() => {
      split = new SplitType(el, { types: 'lines' });

      // Wrap each generated line in an overflow-hidden mask without breaking inline nodes
      if (split.lines && split.lines.length > 0) {
        split.lines.forEach((line) => {
          line.style.overflow = 'hidden';
          line.style.display = 'block';
          line.style.paddingBottom = '0.08em';
          line.style.marginBottom = '-0.08em';
        });

        const targets = split.lines.map((line) => {
          const inner = document.createElement('span');
          inner.style.display = 'block';
          inner.style.willChange = 'transform, opacity';
          while (line.firstChild) {
            inner.appendChild(line.firstChild);
          }
          line.appendChild(inner);
          return inner;
        });

        gsap.fromTo(
          targets,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration,
            delay,
            stagger,
            ease: 'power3.out',
            clearProps: 'willChange',
            ...(immediate
              ? {}
              : {
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 86%',
                    once: true,
                  },
                }),
          }
        );
      }
    }, ref);

    return () => {
      ctx.revert();
      if (split) {
        split.revert();
      }
    };
  }, [reducedMotion, immediate, delay, duration, stagger]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
