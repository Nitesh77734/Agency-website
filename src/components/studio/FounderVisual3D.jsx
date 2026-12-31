import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { FLOATING_SKILLS, MEDIA_ASSETS } from '../../config/siteConfig';

/**
 * Interactive 3D perspective tilt circular visual with gently floating Amber/Green skill pills.
 */
export function FounderVisual3D() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 160, damping: 20 });
  const springY = useSpring(y, { stiffness: 160, damping: 20 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const pillOffsetX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const pillOffsetY = useTransform(springY, [-0.5, 0.5], [-8, 8]);

  const handleMove = (e) => {
    if (reducedMotion || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const toneClasses = {
    amber: 'bg-[#F5A623] text-[#1A1A1A] border-[#F5A623]',
    green: 'bg-[#1F3826] text-[#FFFFFF] border-[#FFFFFF]/20',
    white: 'bg-[#FFFFFF] text-[#1A1A1A] border-[#E6E6E1]',
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1000 }}
      className="relative mx-auto flex aspect-square w-full max-w-[400px] items-center justify-center p-4"
    >
      {/* Decorative Amber offset ring */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full border-2 border-dashed border-[#F5A623]/45"
        aria-hidden="true"
      />

      {/* Tilting circular studio photo */}
      <motion.div
        style={reducedMotion ? undefined : { rotateX, rotateY }}
        className="relative h-[86%] w-[86%] overflow-hidden rounded-full border-4 border-[#F5A623] bg-[#1F3826] shadow-2xl will-change-transform"
      >
        <img
          src={MEDIA_ASSETS.aboutFounder}
          alt="NiteCraft Studio team building digital products"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </motion.div>

      {/* Floating skill pill badges */}
      {FLOATING_SKILLS.map((pill, idx) => (
        <motion.span
          key={pill.label}
          style={
            reducedMotion
              ? undefined
              : {
                  x: pillOffsetX,
                  y: pillOffsetY,
                }
          }
          animate={
            reducedMotion
              ? undefined
              : {
                  translateY: [0, idx % 2 === 0 ? -5 : 5, 0],
                }
          }
          transition={{
            duration: 3.4 + idx * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute z-10 rounded-full border px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] shadow-md ${pill.pos} ${
            toneClasses[pill.tone] || toneClasses.amber
          }`}
        >
          {pill.label}
        </motion.span>
      ))}
    </div>
  );
}
