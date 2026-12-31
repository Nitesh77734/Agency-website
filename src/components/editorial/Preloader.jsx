import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useSiteData } from '../../context/SiteDataContext';

const SESSION_KEY = 'nitecraft_forest_preloader_seen';

export function Preloader({ onComplete }) {
  const { settings } = useSiteData();
  const reducedMotion = usePrefersReducedMotion();
  const overlayRef = useRef(null);
  const counterRef = useRef(null);
  const brandRef = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.location.pathname.startsWith('/admin')) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !window.sessionStorage.getItem(SESSION_KEY);
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    if (reducedMotion) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const state = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          window.sessionStorage.setItem(SESSION_KEY, '1');
          setVisible(false);
          onComplete?.();
        },
      });

      tl.to(state, {
        val: 100,
        duration: 0.95,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(Math.round(state.val)).padStart(2, '0');
          }
        },
      })
        .to(
          brandRef.current,
          { y: -18, opacity: 0, duration: 0.3, ease: 'power2.in' },
          '-=0.1'
        )
        .to(
          overlayRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.68,
            ease: 'power4.inOut',
          },
          '-=0.12'
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [visible, reducedMotion, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#2A4B33] px-6 py-8 text-[#FFFFFF] md:px-12 md:py-10"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#FFFFFF]/70">
        <span>{settings.agency_name}</span>
        <span>EST. JAIPUR</span>
      </div>

      <div ref={brandRef} className="flex flex-col items-start gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#1F3826] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5A623]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
          Loading Studio Experience
        </span>
        <p className="mt-2 font-heading text-5xl font-extrabold tracking-[-0.03em] text-[#FFFFFF] md:text-7xl">
          Built to <span className="font-accent-italic text-[#F5A623]">convert.</span>
        </p>
      </div>

      <div className="flex items-end justify-between border-t border-[#FFFFFF]/15 pt-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFFFFF]/70">
          Websites · Apps · APIs · Automation
        </span>
        <span
          ref={counterRef}
          className="font-mono text-4xl font-medium tabular-nums text-[#F5A623] md:text-6xl"
        >
          00
        </span>
      </div>
    </div>
  );
}
