import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/eventData.js';

const GOOGLE_COLORS = ['#4285F4', '#EA4335', '#FBBC04', '#34A853'];
const EASE = [0.22, 1, 0.36, 1];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="relative !max-w-[860px] !py-10 sm:!py-20 !px-4 sm:!px-6"
    >
      {/* Header with Google 4-color essence */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: EASE }}
        style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
        className="text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E8D9F2]/14 bg-[#090827]/75 px-3 py-1 sm:gap-2.5 sm:px-3.5 sm:py-1.5">
          <span className="flex items-center gap-1 sm:gap-1.5" aria-hidden="true">
            <i className="h-1.5 w-1.5 rounded-full bg-[#4285F4] sm:h-2 sm:w-2" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#EA4335] sm:h-2 sm:w-2" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#FBBC04] sm:h-2 sm:w-2" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#34A853] sm:h-2 sm:w-2" />
          </span>
          <span className="text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#E8D9F2]/85">
            Got Questions?
          </span>
        </div>

        <h2
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          className="mt-3 sm:mt-4 text-[clamp(1.5rem,4.4vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#F8F6FC]"
        >
          Frequently Asked{' '}
          <span className="bg-[linear-gradient(90deg,#4285F4_0%,#EA4335_35%,#FBBC04_68%,#34A853_100%)] bg-clip-text text-transparent">
            Questions
          </span>
        </h2>

        <div
          className="mx-auto mt-2.5 sm:mt-4 flex h-[2.5px] sm:h-[3px] w-16 sm:w-24 overflow-hidden rounded-full"
          aria-hidden="true"
        >
          <span className="flex-1 bg-[#4285F4]" />
          <span className="flex-1 bg-[#EA4335]" />
          <span className="flex-1 bg-[#FBBC04]" />
          <span className="flex-1 bg-[#34A853]" />
        </div>
      </motion.div>

      {/* Clean Interactive Accordion */}
      <div
        className="mt-6 sm:mt-10 space-y-2 sm:space-y-3 text-left"
        style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
      >
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const color = GOOGLE_COLORS[idx % GOOGLE_COLORS.length];

          return (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
              className="overflow-hidden rounded-xl border bg-[#090827]/70 backdrop-blur-sm transition-colors duration-300"
              style={{
                borderColor: isOpen
                  ? `${color}66`
                  : 'rgba(232, 217, 242, 0.12)',
              }}
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-3 sm:px-5 sm:py-4 text-left focus:outline-none"
              >
                <span className="flex items-center gap-2.5 sm:gap-3.5">
                  <span
                    className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full transition-transform duration-300"
                    style={{
                      backgroundColor: color,
                      transform: isOpen ? 'scale(1.15)' : 'scale(1)',
                      boxShadow: isOpen ? `0 0 10px ${color}99` : 'none',
                    }}
                    aria-hidden="true"
                  />
                  <span className="text-[12.5px] sm:text-[15px] font-semibold leading-snug text-[#F8F6FC]">
                    {item.question}
                  </span>
                </span>

                <span
                  className="grid h-6 w-6 sm:h-7 sm:w-7 shrink-0 place-items-center rounded-full border transition-all duration-300"
                  style={{
                    borderColor: isOpen
                      ? `${color}88`
                      : 'rgba(232, 217, 242, 0.18)',
                    color: isOpen ? color : '#E8D9F2',
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  }}
                  aria-hidden="true"
                >
                  <Plus className="h-3.5 w-3.5 sm:h-[15px] sm:w-[15px]" strokeWidth={2.2} />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="px-3.5 pb-3 pl-[34px] sm:px-5 sm:pb-4 sm:pl-[44px] text-xs sm:text-sm leading-relaxed text-[#C5C3D0]/88">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
