import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PAGES = [
  {
    src: '/assets/prev-crowd.jpg',
    alt: 'Full auditorium at GDSC MACE inauguration',
    label: '01 · Kickoff',
    note: 'Full house from minute one.',
    color: '#4285F4',
  },
  {
    src: '/assets/prev-collab.jpg',
    alt: 'Teams collaborating during design sprints',
    label: '02 · Build',
    note: 'Rough sketches turning sharp.',
    color: '#EA4335',
  },
  {
    src: '/assets/prev-team.jpg',
    alt: 'GDSC MACE organizers, faculty, and guests',
    label: '03 · Crew',
    note: 'The team that pulled it off.',
    color: '#FBBC04',
  },
  {
    src: '/assets/prev-vibes.jpg',
    alt: 'Participants enjoying sessions at MACE',
    label: '04 · Vibes',
    note: 'Good coffee, sharp critiques.',
    color: '#34A853',
  },
];

const EASE = [0.22, 1, 0.36, 1];

export default function AboutMace() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = PAGES.length;

  const next = () => setActive((prev) => (prev + 1) % total);
  const prev = () => setActive((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % total);
    }, 1800);

    return () => clearInterval(timer);
  }, [active, paused, total]);

  return (
    <section
      id="recap"
      className="relative overflow-x-clip !max-w-[1140px] !py-10 sm:!py-16 !px-4 sm:!px-6"
    >
      <div className="grid w-full grid-cols-[0.86fr_1.14fr] items-center gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-12">
        {/* LEFT — Scaled Interactive Book-Pages Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          className="flex flex-col items-center lg:col-span-6 lg:items-start"
        >
          <div
            className="relative h-[185px] w-full max-w-[144px] min-[400px]:h-[210px] min-[400px]:max-w-[164px] sm:h-[340px] sm:max-w-[295px] lg:h-[400px] lg:max-w-[345px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {PAGES.map((page, index) => {
              const offset = (index - active + total) % total;
              const isFront = offset === 0;
              const rotateDeg = offset === 0 ? 0 : offset === 1 ? 4 : offset === 2 ? -3 : 6.5;
              const translateX = offset * 6;
              const translateY = offset * 4;
              const scale = 1 - offset * 0.045;

              return (
                <motion.button
                  key={page.src}
                  type="button"
                  onClick={next}
                  aria-label={`View next photo (${page.label})`}
                  initial={false}
                  animate={{
                    rotate: rotateDeg,
                    x: translateX,
                    y: translateY,
                    scale,
                    opacity: offset === 3 ? 0.55 : 1 - offset * 0.12,
                  }}
                  transition={{ duration: 0.38, ease: EASE }}
                  style={{
                    zIndex: total - offset,
                    transformOrigin: 'bottom left',
                  }}
                  className={`absolute inset-0 cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl border bg-[#0E0B29] text-left shadow-[0_14px_34px_rgba(1,2,14,0.82)] transition-colors duration-300 focus:outline-none ${
                    isFront ? 'border-[#E8D9F2]/28' : 'border-[#E8D9F2]/12'
                  }`}
                >
                  <span
                    className="absolute inset-x-0 top-0 z-10 h-[2.5px] sm:h-[3px]"
                    style={{ backgroundColor: page.color }}
                    aria-hidden="true"
                  />

                  <div className="h-[74%] sm:h-[80%] w-full overflow-hidden">
                    <img
                      src={page.src}
                      alt={page.alt}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="flex h-[26%] sm:h-[20%] items-center justify-between gap-1.5 sm:gap-3 bg-[#100D2A] px-2 sm:px-4 border-t border-[#E8D9F2]/10">
                    <div className="min-w-0">
                      <span
                        className="block truncate text-[7.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em]"
                        style={{
                          color: page.color,
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}
                      >
                        {page.label}
                      </span>
                      <span
                        style={{ fontFamily: "'Caveat', cursive" }}
                        className="block truncate text-xs sm:text-xl font-semibold leading-tight text-[#F3ECFB]"
                      >
                        {page.note}
                      </span>
                    </div>
                    <span className="hidden sm:inline shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] text-[#C5C3D0]/55">
                      {index + 1}/{total}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-4 sm:mt-6 flex w-full max-w-[144px] min-[400px]:max-w-[164px] items-center justify-between sm:max-w-[295px] lg:max-w-[345px]">
            <div className="flex items-center gap-1.5 sm:gap-2">
              {PAGES.map((page, i) => (
                <button
                  key={page.label}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show page ${i + 1}`}
                  className="h-1.5 sm:h-2 rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? 16 : 6,
                    backgroundColor:
                      i === active ? page.color : 'rgba(232,217,242,0.25)',
                  }}
                />
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous page"
                className="grid h-8 w-8 place-items-center rounded-full border border-[#E8D9F2]/18 bg-[#090827]/75 text-[#E8D9F2] transition-colors hover:border-[#C7A9F1]/65 hover:text-white"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next page"
                className="grid h-8 w-8 place-items-center rounded-full border border-[#E8D9F2]/18 bg-[#090827]/75 text-[#E8D9F2] transition-colors hover:border-[#C7A9F1]/65 hover:text-white"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* RIGHT — Clean Writings + Handwriting Accent + Googliness */}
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
            <span className="text-[8.5px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#E8D9F2]/85">
              Community
            </span>
          </div>

          <h2
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            className="mt-2.5 sm:mt-4 text-[1.5rem] min-[400px]:text-[1.75rem] sm:text-[2.9rem] lg:text-[3.9rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#F8F6FC]"
          >
            GDSC{' '}
            <span className="bg-[linear-gradient(90deg,#4285F4_0%,#EA4335_35%,#FBBC04_68%,#34A853_100%)] bg-clip-text text-transparent">
              MACE
            </span>
          </h2>

          <p
            style={{ fontFamily: "'Caveat', cursive" }}
            className="mt-1 sm:mt-1.5 text-base min-[400px]:text-lg sm:text-3xl font-semibold leading-tight text-[#E8D9F2]/90"
          >
            where ideas turned into pixels &amp; stories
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

          <p className="mt-2.5 sm:mt-5 max-w-[460px] text-[11px] min-[400px]:text-[12px] sm:text-[15px] font-medium leading-[1.5] sm:leading-[1.7] text-[#C5C3D0]/90">
            Student-led builders and designers at MACE. In Jan 2026 we ran two
            loud days of Figma frames, cold coffee, and bold prototypes — back
            now for round two.
          </p>

          <div className="mt-3 sm:mt-6 flex flex-wrap items-center gap-1.5 sm:gap-2">
            {[
              { label: 'Learn', color: '#4285F4' },
              { label: 'Design', color: '#EA4335' },
              { label: 'Build', color: '#FBBC04' },
              { label: 'Ship', color: '#34A853' },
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
      </div>
    </section>
  );
}
