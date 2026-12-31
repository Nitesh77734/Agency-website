import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function CounterStat({ prefix = '', value, suffix = '', label, detail }) {
  const wrapRef = useRef(null);
  const numRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = numRef.current;
    const wrap = wrapRef.current;
    if (!el || !wrap) return;

    if (reducedMotion) {
      el.textContent = String(value);
      return;
    }

    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: value,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 86%',
          once: true,
        },
        onUpdate: () => {
          if (numRef.current) {
            numRef.current.textContent = String(Math.round(obj.val));
          }
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [value, reducedMotion]);

  return (
    <div
      ref={wrapRef}
      className="flex flex-col justify-between rounded-[4px] border border-[#1F3D38] bg-[#0E221F] p-7 md:p-8"
    >
      <div className="font-mono text-4xl font-medium tracking-tight tabular-nums text-[#F4F2EC] md:text-5xl">
        {prefix && <span className="text-[#D9B66C]">{prefix}</span>}
        <span ref={numRef}>{reducedMotion ? value : 0}</span>
        {suffix && <span className="text-[#D9B66C]">{suffix}</span>}
      </div>
      <div className="mt-8 border-t border-[#1F3D38] pt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F4F2EC]">
          {label}
        </p>
        {detail && (
          <p className="mt-1.5 text-[13px] text-[#9CB0AB]">{detail}</p>
        )}
      </div>
    </div>
  );
}
