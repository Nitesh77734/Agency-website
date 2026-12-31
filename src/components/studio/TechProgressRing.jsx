import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Circular SVG progress ring card whose percentage border smoothly draws on scroll.
 */
export function TechProgressRing({ name, short, percent = 95, note }) {
  const wrapRef = useRef(null);
  const circleRef = useRef(null);
  const numRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (percent / 100) * circumference;

  useEffect(() => {
    const circle = circleRef.current;
    const wrap = wrapRef.current;
    if (!circle || !wrap) return;

    if (reducedMotion) {
      circle.style.strokeDashoffset = String(targetOffset);
      if (numRef.current) numRef.current.textContent = `${percent}%`;
      return;
    }

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.fromTo(
        circle,
        { strokeDashoffset: circumference },
        {
          strokeDashoffset: targetOffset,
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 88%',
            once: true,
          },
        }
      );

      gsap.to(obj, {
        val: percent,
        duration: 1.25,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          if (numRef.current) {
            numRef.current.textContent = `${Math.round(obj.val)}%`;
          }
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [circumference, targetOffset, percent, reducedMotion]);

  return (
    <div
      ref={wrapRef}
      className="group flex flex-col items-center rounded-[24px] border border-[#E6E6E1] bg-[#F5F5F2] px-5 py-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#2A4B33] hover:bg-[#FFFFFF]"
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#E6E6E1"
            strokeWidth="6"
          />
          <circle
            ref={circleRef}
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#F5A623"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={reducedMotion ? targetOffset : circumference}
          />
        </svg>

        <div className="absolute flex flex-col items-center">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#2A4B33]">
            {short}
          </span>
          <span
            ref={numRef}
            className="mt-0.5 font-mono text-[18px] font-medium tabular-nums text-[#1A1A1A]"
          >
            {reducedMotion ? `${percent}%` : '0%'}
          </span>
        </div>
      </div>

      <h3 className="mt-4 font-heading text-[16px] font-bold text-[#1A1A1A]">
        {name}
      </h3>
      <p className="mt-1 text-[12px] text-[#646863]">{note}</p>
    </div>
  );
}
