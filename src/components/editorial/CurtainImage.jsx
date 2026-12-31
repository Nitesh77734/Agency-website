import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Crisp Clip-Path Curtain Image Reveal (`inset(100% 0 0 0)` -> `inset(0% 0 0 0)`)
 * paired with gentle inner scale parallax.
 */
export function CurtainImage({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  className = '',
  imgClassName = '',
  immediate = false,
  parallax = true,
}) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrap,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.95,
          ease: 'power4.out',
          ...(immediate
            ? { delay: 0.16 }
            : {
                scrollTrigger: {
                  trigger: wrap,
                  start: 'top 86%',
                  once: true,
                },
              }),
        }
      );

      gsap.fromTo(
        img,
        { scale: 1.1 },
        {
          scale: 1,
          duration: 1.15,
          ease: 'power3.out',
          ...(immediate
            ? { delay: 0.16 }
            : {
                scrollTrigger: {
                  trigger: wrap,
                  start: 'top 86%',
                  once: true,
                },
              }),
        }
      );

      if (parallax && !immediate) {
        gsap.fromTo(
          img,
          { yPercent: -3.5 },
          {
            yPercent: 3.5,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion, immediate, parallax]);

  return (
    <div
      ref={wrapRef}
      className={`relative overflow-hidden bg-[#EAEAE4] ${aspectClass} ${className}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={immediate ? 'eager' : 'lazy'}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}
