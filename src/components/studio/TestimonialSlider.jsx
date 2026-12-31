import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../../config/siteConfig';

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((curr) => (curr - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((curr) => (curr + 1) % TESTIMONIALS.length);

  // Show 2 cards on desktop, 1 on mobile
  const first = TESTIMONIALS[index];
  const second = TESTIMONIALS[(index + 1) % TESTIMONIALS.length];

  return (
    <div>
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2A4B33]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
            Client Testimonials
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.025em] text-[#1A1A1A] sm:text-4xl md:text-5xl">
            The Impact of{' '}
            <span className="font-accent-italic text-[#F5A623]">Our Work</span>
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#2A4B33]/20 bg-[#FFFFFF] text-[#2A4B33] transition-colors hover:border-[#2A4B33] hover:bg-[#2A4B33] hover:text-[#FFFFFF]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A] transition-colors hover:bg-[#2A4B33] hover:text-[#FFFFFF]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {[first, second].map((item, idx) => (
            <blockquote
              key={`${item.author}-${idx}`}
              className={`flex flex-col justify-between rounded-[24px] border border-[#E6E6E1] bg-[#FFFFFF] p-8 ${
                idx === 1 ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div>
                <div className="mb-5 flex items-center gap-1 text-[#F5A623]">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-[#F5A623] text-[#F5A623]"
                    />
                  ))}
                  <span className="ml-2 font-mono text-[12px] font-medium text-[#1A1A1A]">
                    5.0
                  </span>
                </div>

                <p className="text-[16px] leading-[1.68] text-[#1A1A1A]">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-8 flex items-center gap-4 border-t border-[#E6E6E1] pt-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2A4B33] font-heading text-[14px] font-bold text-[#F5A623]">
                  {item.initials}
                </div>
                <div>
                  <p className="font-heading text-[16px] font-bold text-[#1A1A1A]">
                    {item.author}
                  </p>
                  <p className="text-[13px] text-[#646863]">{item.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
