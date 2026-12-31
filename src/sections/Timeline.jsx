import React from 'react';
import { motion } from 'framer-motion';
import { TIMELINE } from '../data/eventData.js';

const EASE = [0.22, 1, 0.36, 1];

function MilestoneCard({ item, idx, className = '' }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: idx * 0.11, ease: EASE }}
      className={`group relative ${className}`}
      style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
    >
      <div
        className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl sm:rounded-2xl border bg-[#090827]/85 p-3.5 sm:p-5 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5"
        style={{
          borderColor: item.highlight
            ? `${item.color}77`
            : 'rgba(232, 217, 242, 0.14)',
          boxShadow: item.highlight
            ? `0 16px 38px rgba(1,2,14,0.75), 0 0 24px ${item.color}26`
            : '0 10px 26px rgba(1,2,14,0.6)',
        }}
      >
        {/* Top accent stripe */}
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, delay: idx * 0.11 + 0.15, ease: EASE }}
          className="absolute inset-x-0 top-0 h-[3px] origin-left"
          style={{
            background: item.highlight
              ? 'linear-gradient(90deg, #4285F4 0%, #EA4335 34%, #FBBC04 68%, #34A853 100%)'
              : item.color,
          }}
          aria-hidden="true"
        />

        {/* Soft hover glow */}
        <span
          className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
          style={{ backgroundColor: item.color }}
          aria-hidden="true"
        />

        <div>
          {/* Top row: numbered Google dot + crisp date pill */}
          <div className="relative flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <motion.span
                initial={{ scale: 0.4, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: idx * 0.11 + 0.18, ease: EASE }}
                className="relative grid h-7 w-7 sm:h-8 sm:w-8 shrink-0 place-items-center rounded-full text-[10.5px] sm:text-xs font-extrabold text-[#01020E]"
                style={{
                  backgroundColor: item.color,
                  boxShadow: `0 0 12px ${item.color}66`,
                }}
              >
                {item.highlight && (
                  <span
                    className="absolute inset-0 animate-ping rounded-full opacity-35"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                )}
                {item.step}
              </motion.span>
              {item.highlight && (
                <span className="hidden sm:inline rounded-full bg-[#34A853]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#34A853]">
                  Live Day
                </span>
              )}
            </div>

            <span
              className="shrink-0 whitespace-nowrap rounded-full border px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9.5px] sm:text-[11px] font-semibold tracking-[0.02em]"
              style={{
                borderColor: `${item.color}44`,
                backgroundColor: `${item.color}14`,
                color: '#F8F6FC',
              }}
            >
              {item.date}
            </span>
          </div>

          {/* Title & concise summary */}
          <h3 className="mt-3 sm:mt-4 text-[13.5px] sm:text-lg font-bold leading-snug tracking-[-0.015em] text-[#F8F6FC]">
            {item.title}
          </h3>
          <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-[13.5px] font-medium leading-snug sm:leading-relaxed text-[#C5C3D0]/82">
            {item.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="relative overflow-x-clip !max-w-[1060px] !py-10 sm:!py-20 !px-4 sm:!px-6"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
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
            Mark Your Calendar
          </span>
        </div>

        <h2
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          className="mt-3 sm:mt-4 text-[clamp(1.65rem,4.6vw,3.4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F8F6FC]"
        >
          Hackathon{' '}
          <span className="bg-[linear-gradient(90deg,#4285F4_0%,#EA4335_35%,#FBBC04_68%,#34A853_100%)] bg-clip-text text-transparent">
            Timeline
          </span>
        </h2>

        <p
          style={{ fontFamily: "'Caveat', cursive" }}
          className="mt-1 sm:mt-1.5 text-lg sm:text-3xl font-semibold text-[#E8D9F2]/88"
        >
          only the moments that matter
        </p>

        <div
          className="mx-auto mt-2.5 sm:mt-3.5 flex h-[2.5px] sm:h-[3px] w-16 sm:w-24 overflow-hidden rounded-full"
          aria-hidden="true"
        >
          <span className="flex-1 bg-[#4285F4]" />
          <span className="flex-1 bg-[#EA4335]" />
          <span className="flex-1 bg-[#FBBC04]" />
          <span className="flex-1 bg-[#34A853]" />
        </div>
      </motion.div>

      {/* Clean aligned 6-column desktop grid with flowing Google-gradient SVG line behind it */}
      <div className="relative mt-7 sm:mt-12">
        {/* Desktop flowing curved path */}
        <svg
          viewBox="0 0 1000 320"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="googlePathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" stopOpacity="0.85" />
              <stop offset="32%" stopColor="#EA4335" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#FBBC04" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#34A853" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 140 60 C 260 60, 380 115, 500 98 C 620 82, 740 48, 860 56 C 940 64, 910 190, 680 222 C 520 245, 420 218, 320 242"
            fill="none"
            stroke="url(#googlePathGrad)"
            strokeWidth="3"
            strokeDasharray="6 8"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 1.5, ease: EASE }}
          />
        </svg>

        {/* Mobile flowing serpentine path (connects 01 -> 02 -> 03 -> 04 -> 05) */}
        <svg
          viewBox="0 0 360 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 block h-full w-full md:hidden"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="googlePathGradMobile" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" stopOpacity="0.9" />
              <stop offset="33%" stopColor="#EA4335" stopOpacity="0.9" />
              <stop offset="66%" stopColor="#FBBC04" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#34A853" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 85 55 C 180 40, 220 90, 275 75 C 335 60, 335 170, 275 190 C 195 215, 165 185, 85 210 C 25 228, 35 335, 180 355"
            fill="none"
            stroke="url(#googlePathGradMobile)"
            strokeWidth="3"
            strokeDasharray="6 8"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 1.5, ease: EASE }}
          />
        </svg>

        <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-6 md:gap-5">
          {TIMELINE.map((item, idx) => {
            let layoutClass = 'md:col-span-2';
            if (idx === 3) layoutClass = 'md:col-span-2 md:col-start-2';
            if (idx === 4) layoutClass = 'col-span-2 md:col-span-2 md:col-start-4';

            return (
              <MilestoneCard
                key={item.step}
                item={item}
                idx={idx}
                className={layoutClass}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
