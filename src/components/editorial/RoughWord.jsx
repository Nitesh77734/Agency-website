import { useEffect, useRef } from 'react';
import { annotate } from 'rough-notation';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Hand-drawn Champagne Gold editorial annotation powered by rough-notation.
 * Types: 'underline' | 'circle' | 'strike-through' | 'box' | 'highlight'
 */
export function RoughWord({
  children,
  type = 'underline',
  color = '#D9B66C',
  strokeWidth = 2,
  delay = 350,
  immediate = false,
  className = '',
  padding = 2,
}) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let annotation = null;
    let timer = null;
    let observer = null;
    let shown = false;

    const showAnnotation = () => {
      if (shown || !ref.current) return;
      shown = true;
      annotation = annotate(el, {
        type,
        color,
        strokeWidth,
        animate: !reducedMotion,
        animationDuration: reducedMotion ? 0 : 750,
        padding,
        iterations: 2,
        multiline: true,
      });
      timer = setTimeout(() => {
        annotation?.show();
      }, reducedMotion ? 0 : delay);
    };

    if (immediate) {
      timer = setTimeout(showAnnotation, Math.max(delay, 120));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              showAnnotation();
              observer?.disconnect();
            }
          });
        },
        { threshold: 0.45 }
      );
      observer.observe(el);
    }

    return () => {
      clearTimeout(timer);
      observer?.disconnect();
      annotation?.remove();
    };
  }, [type, color, strokeWidth, delay, immediate, padding, reducedMotion]);

  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      {children}
    </span>
  );
}
