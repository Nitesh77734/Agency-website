import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-width solid Amber Gold (#F5A623) marquee ticker ribbon.
 * Speed and spinning asterisk (✳) rotation react dynamically to scroll velocity.
 */
export function AmberMarquee({ items = [], tilted = false }) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion) return;

    const ctx = gsap.context(() => {
      const stars = track.querySelectorAll('.marquee-star');

      const marqueeTween = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: 'none',
      });

      const spinTween = gsap.to(stars, {
        rotation: 360,
        repeat: -1,
        duration: 9,
        ease: 'none',
      });

      const speedSet = gsap.quickTo(marqueeTween, 'timeScale', {
        duration: 0.35,
        ease: 'power2.out',
      });
      const starSpeedSet = gsap.quickTo(spinTween, 'timeScale', {
        duration: 0.35,
        ease: 'power2.out',
      });

      let timer = null;
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity();
          const boost = Math.max(-2.6, Math.min(2.6, v / 520));
          const mag = 1 + Math.abs(boost) * 1.5;
          const dir = v < -80 ? -1 : 1;
          speedSet(mag * dir);
          starSpeedSet((1 + Math.abs(boost) * 2.2) * dir);

          clearTimeout(timer);
          timer = setTimeout(() => {
            speedSet(1);
            starSpeedSet(1);
          }, 180);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      className={`relative z-10 overflow-hidden bg-[#F5A623] py-4.5 text-[#1A1A1A] select-none ${
        tilted ? '-rotate-[0.7deg] scale-[1.01]' : ''
      }`}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform md:gap-10"
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 md:gap-10">
            <span className="font-heading text-[18px] font-bold tracking-[-0.02em] text-[#1A1A1A] md:text-[21px]">
              {label}
            </span>
            <span
              className="marquee-star inline-block text-[22px] leading-none text-[#2A4B33]"
              aria-hidden="true"
            >
              ✳
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
