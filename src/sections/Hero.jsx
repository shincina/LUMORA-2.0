import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import DevfolioButton from '../components/DevfolioButton.jsx';
import FlipCountdown from '../components/FlipCountdown.jsx';
import { EVENT } from '../data/eventData.js';

const EASE = [0.22, 1, 0.36, 1];

// Subtle floating stardust coordinates (pure CSS GPU-animated motes)
const MOTES = [
  { left: '14%', top: '72%', size: 2.5, dur: 11, delay: 0, color: '#4285F4' },
  { left: '26%', top: '58%', size: 2, dur: 14, delay: 1.8, color: '#EA4335' },
  { left: '38%', top: '80%', size: 3, dur: 12, delay: 0.9, color: '#FBBC04' },
  { left: '52%', top: '66%', size: 2, dur: 15, delay: 2.4, color: '#34A853' },
  { left: '64%', top: '76%', size: 2.5, dur: 13, delay: 0.4, color: '#E8D9F2' },
  { left: '76%', top: '62%', size: 2, dur: 16, delay: 1.5, color: '#4285F4' },
  { left: '84%', top: '74%', size: 3, dur: 11.5, delay: 2.9, color: '#FBBC04' },
  { left: '20%', top: '34%', size: 1.8, dur: 14.5, delay: 3.2, color: '#34A853' },
  { left: '79%', top: '30%', size: 2, dur: 13.5, delay: 1.1, color: '#EA4335' },
];

// Delicate 4-point star glints positioned around the centerpiece wordmark
const GLINTS = [
  { left: '8%', top: '12%', size: 14, delay: 0.65, color: '#4285F4' },
  { left: '92%', top: '26%', size: 12, delay: 0.95, color: '#FBBC04' },
  { left: '54%', top: '-4%', size: 16, delay: 0.45, color: '#EA4335' },
  { left: '22%', top: '86%', size: 11, delay: 1.15, color: '#34A853' },
];

export default function Hero({ ready }) {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], [0, 140]);

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden px-4 sm:px-6 pt-20 pb-8 sm:pt-24 sm:pb-10 text-center">
      {/* Parallax background */}
      <motion.img
        src="/assets/hero-volunteer.jpg"
        alt=""
        style={{ y: bgY }}
        initial={{ scale: 1.14, opacity: 0.65 }}
        animate={ready ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 2.2, ease: EASE }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="stars" />
      <div className="au" aria-hidden="true"><i /><i /><i /></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#01020E]/55 via-[#01020E]/25 to-[#01020E]" />

      {/* Floating ambient Google-tinted stardust motes */}
      {ready && (
        <div className="hero-motes" aria-hidden="true">
          {MOTES.map((m, idx) => (
            <span
              key={idx}
              className="hero-mote"
              style={{
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                animationDuration: `${m.dur}s`,
                animationDelay: `${m.delay}s`,
                background: `radial-gradient(circle, ${m.color} 0%, ${m.color}55 60%, transparent 100%)`,
              }}
            />
          ))}
        </div>
      )}

      {/* Subtle top organizer mark */}
      <motion.img
        src="/assets/gdg.png"
        alt="Google Developer Group On Campus, Mar Athanasius College of Engineering"
        initial={{ opacity: 0, y: -14 }}
        animate={ready ? { opacity: 0.9, y: 0 } : {}}
        transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
        className="relative w-[min(56vw,260px)]"
      />

      {/* Centerpiece identity — LUMORA 2.0 logo kept completely untouched */}
      <div className="relative my-auto py-5 sm:py-8 w-[min(86vw,620px)]">
        {/* Expanding luminous Google 4-color boom ring */}
        {ready && <span className="hero-eclipse-ring" aria-hidden="true" />}

        {/* Gentle living aura behind logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
          className="hero-logo-aura"
          aria-hidden="true"
        />

        {/* Original LUMORA 2.0 logo — clean focus-pull reveal, no alteration to logo */}
        <motion.div
          initial={{ opacity: 0, scale: 1.07, filter: 'blur(10px)' }}
          animate={ready ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.25, delay: 0.14, ease: EASE }}
          className="relative"
        >
          <h1>
            <img src="/assets/logo.png" alt="LUMORA 2.0" className="relative w-full" />
          </h1>

          {/* Staggered twinkling Google-colored star glints */}
          {ready &&
            GLINTS.map((g, idx) => (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                className="hero-star-glint"
                style={{
                  left: g.left,
                  top: g.top,
                  width: `${g.size}px`,
                  height: `${g.size}px`,
                  animationDelay: `${g.delay}s`,
                  filter: `drop-shadow(0 0 8px ${g.color}CC)`,
                }}
                aria-hidden="true"
              >
                <path
                  d="M12 0 C12.7 8.5 15.5 11.3 24 12 C15.5 12.7 12.7 15.5 12 24 C11.3 15.5 8.5 12.7 0 12 C8.5 11.3 11.3 8.5 12 0 Z"
                  fill={g.color}
                />
              </svg>
            ))}
        </motion.div>

        {/* Clean classic tagline — no Google gradient */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.82em', y: 10 }}
          animate={ready ? { opacity: 0.92, letterSpacing: '0.52em', y: 0 } : {}}
          transition={{ duration: 1.05, delay: 0.48, ease: EASE }}
          style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
          className="mt-4 text-[clamp(.62rem,1.45vw,.88rem)] font-semibold uppercase text-[#E8D9F2]"
        >
          {EVENT.motto}
        </motion.p>

        {/* Single calm metadata line with Google-colored hairlines & dot */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.88, ease: EASE }}
          style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
          className="mt-3 sm:mt-4 flex items-center justify-center gap-2 sm:gap-3 text-[10px] sm:text-sm font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#E8D9F2]/85"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.92, ease: EASE }}
            className="hidden sm:block h-[2px] w-10 origin-right rounded-full bg-gradient-to-l from-[#4285F4] via-[#EA4335] to-transparent"
            aria-hidden="true"
          />
          <span className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <span>{EVENT.dateLabel}</span>
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              <i className="h-1.5 w-1.5 rounded-full bg-[#4285F4]" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#FBBC04]" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#34A853]" />
            </span>
            <span>{EVENT.format}</span>
          </span>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.92, ease: EASE }}
            className="hidden sm:block h-[2px] w-10 origin-left rounded-full bg-gradient-to-r from-[#FBBC04] via-[#34A853] to-transparent"
            aria-hidden="true"
          />
        </motion.div>
      </div>

      {/* Bottom sleek Google-accented timer + actions */}
      <div className="relative flex flex-col items-center gap-4 sm:gap-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.85, delay: 1.0, ease: EASE }}
        >
          <FlipCountdown targetDate={EVENT.startDate} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.16, ease: EASE }}
          className="flex flex-wrap items-center justify-center gap-3.5"
        >
          <DevfolioButton />
          <a
            href="#about"
            className="inline-flex items-center justify-center rounded-md border border-[#E8D9F2]/28 bg-[#01020E]/50 px-5 py-2.5 text-[13px] font-medium tracking-[0.06em] text-[#E8D9F2] backdrop-blur-sm transition-colors duration-200 hover:border-[#4285F4]/80 hover:bg-[#13133b]/65"
          >
            Explore
          </a>
        </motion.div>
      </div>
    </section>
  );
}
