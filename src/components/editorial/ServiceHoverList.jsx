import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { resolveServiceImage, getServiceBreakdown } from '../../config/siteConfig';

/**
 * Interactive 01 / SERVICES hover preview list with floating spring-tracked image card.
 */
export function ServiceHoverList({ services = [] }) {
  const [activeService, setActiveService] = useState(null);
  const listRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 220, damping: 26, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 26, mass: 0.5 });

  const handleMouseMove = (event) => {
    if (!listRef.current || reducedMotion) return;
    const rect = listRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left + 24);
    mouseY.set(event.clientY - rect.top - 115);
  };

  return (
    <div
      ref={listRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActiveService(null)}
      className="relative border-t border-[#1F3D38]"
    >
      {services.map((service) => {
        const isActive = activeService?.id === service.id;
        const breakdown = getServiceBreakdown(service);
        return (
          <Link
            key={service.id}
            to={`/services#${service.id}`}
            onMouseEnter={() => setActiveService(service)}
            onFocus={() => setActiveService(service)}
            onBlur={() => setActiveService(null)}
            className="group relative flex flex-col gap-4 border-b border-[#1F3D38] py-7 transition-colors duration-300 hover:bg-[#0E221F]/40 md:grid md:grid-cols-[72px_1.05fr_1.35fr_auto_auto] md:items-center md:gap-7 md:px-3 md:py-9"
          >
            <span
              className={`font-mono text-[13px] tracking-[0.12em] transition-colors duration-300 ${
                isActive ? 'text-[#D9B66C]' : 'text-[#9CB0AB]'
              }`}
            >
              {service.number_label}
            </span>

            <h3
              className={`font-heading text-2xl font-semibold tracking-[-0.025em] transition-transform duration-300 md:text-3xl ${
                isActive ? 'translate-x-1.5 text-[#D9B66C]' : 'text-[#F4F2EC]'
              }`}
            >
              {service.title}
            </h3>

            <p className="max-w-lg text-[14px] leading-relaxed text-[#9CB0AB] md:text-[15px]">
              {service.short_description}
            </p>

            <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-[#D9B66C] xl:block">
              {breakdown.totalLabel}
            </span>

            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                isActive
                  ? 'border-[#D9B66C] bg-[#D9B66C] text-[#071412]'
                  : 'border-[#1F3D38] text-[#F4F2EC] group-hover:border-[#D9B66C]'
              }`}
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        );
      })}

      {/* Floating spring-tracked preview card (desktop pointer only) */}
      {!reducedMotion && (
        <AnimatePresence>
          {activeService && (
            <motion.div
              key="service-preview"
              style={{ x: springX, y: springY }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute top-0 left-0 z-20 hidden w-[310px] rounded-[4px] border border-[#D9B66C]/50 bg-[#0E221F] p-2 lg:block"
              aria-hidden="true"
            >
              <div className="emerald-media-overlay relative aspect-[16/10] w-full overflow-hidden bg-[#071412]">
                <img
                  src={resolveServiceImage(activeService)}
                  alt=""
                  className="h-full w-full object-cover brightness-[0.9]"
                />
              </div>
              <div className="flex items-center justify-between px-1 pt-2.5 pb-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D9B66C]">
                  {activeService.number_label} / {activeService.title}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CB0AB]">
                  Explore →
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
