import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

/**
 * Interactive FAQ Accordion inside Deep Forest Green band.
 * Active open item morphs cleanly into solid Amber Gold (#F5A623) with dark ink.
 */
export function FaqAccordion({ items = [] }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-[20px] border transition-colors duration-300 ${
              isOpen
                ? 'border-[#F5A623] bg-[#F5A623] text-[#1A1A1A]'
                : 'border-[#FFFFFF]/12 bg-[#1F3826] text-[#FFFFFF] hover:border-[#F5A623]/50'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-5 px-6 py-5 text-left md:px-7 md:py-6"
            >
              <span className="font-heading text-[17px] font-bold leading-snug md:text-[19px]">
                {item.question}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isOpen
                    ? 'bg-[#2A4B33] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF]/10 text-[#F5A623]'
                }`}
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-6 pb-6 text-[15px] leading-relaxed text-[#1A1A1A]/85 md:px-7">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
