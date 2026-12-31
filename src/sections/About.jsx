import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const EVENT_SLIDES = [
  {
    src: '/assets/about-pitch.jpg',
    alt: 'Team pitching their UI/UX prototype to judges',
    label: '01 · Pitch',
    note: 'Real ideas, pitched live.',
    color: '#4285F4',
  },
  {
    src: '/assets/about-demo.jpg',
    alt: 'Participants demoing their project on stage',
    label: '02 · Demo',
    note: 'From wireframes to working flows.',
    color: '#EA4335',
  },
  {
    src: '/assets/about-panel.jpg',
    alt: 'Judging panel and faculty guests at LUMORA',
    label: '03 · Judges',
    note: 'Sharp feedback from real mentors.',
    color: '#FBBC04',
  },
  {
    src: '/assets/about-present.jpg',
    alt: 'Team presenting their design solution',
    label: '04 · Showcase',
    note: 'Crafted to stand out.',
    color: '#34A853',
  },
];

const SLIDE_DURATION = 2400;
const EASE = [0.22, 1, 0.36, 1];

const RING_SIZE = 320;
const RADIUS = 152;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 14;
const SEG_LEN = CIRCUMFERENCE / EVENT_SLIDES.length - GAP;

export default function About() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = EVENT_SLIDES.length;
  const current = EVENT_SLIDES[active];

  const next = () => setActive((prev) => (prev + 1) % total);
  const prev = () => setActive((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = setInterval(() => {
      setActive((idx) => (idx + 1) % total);
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [active, paused, total]);

  return (
    <section
      id="about"
      className="relative overflow-x-clip !max-w-[1140px] !py-10 sm:!py-16 !px-4 sm:!px-6"
    >
      <div className="grid w-full grid-cols-[1.15fr_0.85fr] items-center gap-3.5 sm:gap-8 lg:grid-cols-12 lg:gap-12">
        {/* LEFT — Sharp Event Overview + Googliness + Handwritten Accent */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
          className="text-left lg:col-span-6"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E8D9F2]/14 bg-[#090827]/75 px-2.5 py-1 sm:gap-2.5 sm:px-3.5 sm:py-1.5">
            <span className="flex items-center gap-1 sm:gap-1.5" aria-hidden="true">
              <i className="h-1.5 w-1.5 rounded-full bg-[#4285F4] sm:h-2 sm:w-2" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#EA4335] sm:h-2 sm:w-2" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#FBBC04] sm:h-2 sm:w-2" />
              <i className="h-1.5 w-1.5 rounded-full bg-[#34A853] sm:h-2 sm:w-2" />
            </span>
            <span className="text-[8.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#E8D9F2]/85">
              About Event
            </span>
          </div>

          <h2
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            className="mt-2.5 sm:mt-4 text-[1.35rem] min-[400px]:text-[1.55rem] sm:text-[2.6rem] lg:text-[3.5rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F8F6FC]"
          >
            Design. Innovate.{' '}
            <span className="bg-[linear-gradient(90deg,#4285F4_0%,#EA4335_35%,#FBBC04_68%,#34A853_100%)] bg-clip-text text-transparent">
              Illuminate.
            </span>
          </h2>

          <p
            style={{ fontFamily: "'Caveat', cursive" }}
            className="mt-1 sm:mt-2 text-base min-[400px]:text-lg sm:text-3xl font-semibold leading-tight text-[#E8D9F2]/90"
          >
            48 hours of UI/UX craft &amp; creativity
          </p>

          <div
            className="mt-2.5 sm:mt-3.5 flex h-[2.5px] sm:h-[3px] w-16 sm:w-24 overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <span className="flex-1 bg-[#4285F4]" />
            <span className="flex-1 bg-[#EA4335]" />
            <span className="flex-1 bg-[#FBBC04]" />
            <span className="flex-1 bg-[#34A853]" />
          </div>

          <p className="mt-2.5 sm:mt-5 max-w-[450px] text-[11px] min-[400px]:text-[12px] sm:text-[15px] font-medium leading-[1.5] sm:leading-[1.7] text-[#C5C3D0]/90">
            MACE’s design-first UI/UX hackathon — bring Figma, Framer, Penpot,
            or code and turn a real problem into an unforgettable experience.
          </p>

          <div className="mt-3 sm:mt-6 flex flex-wrap items-center gap-1.5 sm:gap-2">
            {[
              { label: '2 Days', color: '#4285F4' },
              { label: '1–3 Team', color: '#EA4335' },
              { label: 'Free Entry', color: '#FBBC04' },
              { label: 'Devfolio', color: '#34A853' },
            ].map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-1 sm:gap-2 rounded-full border border-[#E8D9F2]/12 bg-[#090827]/75 px-2 py-0.5 sm:px-3 sm:py-1 text-[9.5px] sm:text-xs font-semibold tracking-[0.04em] text-[#E8D9F2]"
              >
                <span
                  className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                {item.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Scaled Round Status / Story Ring Viewer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
          className="flex flex-col items-center lg:col-span-6"
        >
          <div
            className="relative flex h-[132px] w-[132px] items-center justify-center min-[400px]:h-[156px] min-[400px]:w-[156px] sm:h-[250px] sm:w-[250px] lg:h-[320px] lg:w-[320px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <svg
              viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              aria-hidden="true"
            >
              {EVENT_SLIDES.map((slide, i) => {
                const startOffset = -(i * (SEG_LEN + GAP));
                const isDone = i < active;
                const isActive = i === active;

                return (
                  <g key={slide.label}>
                    <circle
                      cx={RING_SIZE / 2}
                      cy={RING_SIZE / 2}
                      r={RADIUS}
                      fill="none"
                      stroke="rgba(232,217,242,0.14)"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeDasharray={`${SEG_LEN} ${CIRCUMFERENCE}`}
                      strokeDashoffset={startOffset}
                    />
                    {isDone && (
                      <circle
                        cx={RING_SIZE / 2}
                        cy={RING_SIZE / 2}
                        r={RADIUS}
                        fill="none"
                        stroke={slide.color}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={`${SEG_LEN} ${CIRCUMFERENCE}`}
                        strokeDashoffset={startOffset}
                      />
                    )}
                    {isActive && (
                      <motion.circle
                        key={`${active}-${paused}`}
                        cx={RING_SIZE / 2}
                        cy={RING_SIZE / 2}
                        r={RADIUS}
                        fill="none"
                        stroke={slide.color}
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        initial={{
                          strokeDasharray: `${paused ? SEG_LEN : 0} ${CIRCUMFERENCE}`,
                        }}
                        animate={{
                          strokeDasharray: `${SEG_LEN} ${CIRCUMFERENCE}`,
                        }}
                        transition={{
                          duration: paused ? 0 : SLIDE_DURATION / 1000,
                          ease: 'linear',
                        }}
                        strokeDashoffset={startOffset}
                        style={{
                          filter: `drop-shadow(0 0 6px ${slide.color}88)`,
                        }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            <button
              type="button"
              onClick={next}
              aria-label={`Next status photo (${current.label})`}
              className="relative h-[88%] w-[88%] cursor-pointer overflow-hidden rounded-full border border-[#E8D9F2]/18 bg-[#090827] shadow-[0_14px_34px_rgba(1,2,14,0.82)] focus:outline-none"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </AnimatePresence>
            </button>
          </div>

          <div className="mt-2 sm:mt-4 min-h-[34px] sm:min-h-[52px] text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.label}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <span
                  className="inline-flex items-center gap-1 text-[8.5px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em]"
                  style={{
                    color: current.color,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  <span
                    className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full"
                    style={{ backgroundColor: current.color }}
                    aria-hidden="true"
                  />
                  {current.label}
                </span>
                <p
                  style={{ fontFamily: "'Caveat', cursive" }}
                  className="mt-0.5 text-sm sm:text-2xl font-semibold leading-tight text-[#F8F6FC]"
                >
                  {current.note}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-2 sm:mt-3 flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous status"
              className="hidden sm:grid h-7 w-7 place-items-center rounded-full border border-[#E8D9F2]/18 bg-[#090827]/75 text-[#E8D9F2] transition-colors hover:border-[#E8D9F2]/55 hover:text-white"
            >
              <ChevronLeft size={14} />
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {EVENT_SLIDES.map((slide, i) => (
                <button
                  key={slide.label}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`View ${slide.label}`}
                  className={`relative h-6 w-6 sm:h-9 sm:w-9 overflow-hidden rounded-full transition-all duration-300 ${
                    i === active ? 'scale-110 opacity-100' : 'opacity-50 hover:opacity-85'
                  }`}
                  style={{
                    boxShadow:
                      i === active ? `0 0 0 1.5px #01020E, 0 0 0 3px ${slide.color}` : 'none',
                  }}
                >
                  <img
                    src={slide.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next status"
              className="hidden sm:grid h-7 w-7 place-items-center rounded-full border border-[#E8D9F2]/18 bg-[#090827]/75 text-[#E8D9F2] transition-colors hover:border-[#E8D9F2]/55 hover:text-white"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
