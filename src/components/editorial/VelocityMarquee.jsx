import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-Velocity Reactive Marquee
 * Speed & subtle skew respond smoothly to vertical scroll velocity.
 */
export function VelocityMarquee({ items = [] }) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion) return;

    const ctx = gsap.context(() => {
      const marqueeTween = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 28,
        ease: 'none',
      });

      const velocitySetter = gsap.quickTo(marqueeTween, 'timeScale', {
        duration: 0.35,
        ease: 'power2.out',
      });

      const skewSetter = gsap.quickTo(track, 'skewX', {
        duration: 0.3,
        ease: 'power2.out',
      });

      let resetTimer = null;

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const clampedBoost = Math.max(-2.5, Math.min(2.5, velocity / 600));
          const targetScale = 1 + Math.abs(clampedBoost) * 1.4;
          const direction = velocity < -80 ? -1 : 1;

          velocitySetter(targetScale * direction);
          skewSetter(Math.max(-4.5, Math.min(4.5, clampedBoost * 1.6)));

          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            velocitySetter(1);
            skewSetter(0);
          }, 160);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      className="overflow-hidden border-y border-[#1F3D38] bg-[#0E221F] py-5 text-[#F4F2EC] select-none"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10">
            <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-[#D8E2DF]">
              {label}
            </span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D9B66C]" />
          </div>
        ))}
      </div>
    </div>
  );
}
