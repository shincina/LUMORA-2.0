import React from 'react';
import { motion } from 'framer-motion';
import { TRACKS } from '../data/eventData.js';

const GOOGLE_COLORS = ['#4285F4', '#EA4335', '#FBBC04', '#34A853'];
const THEME_IMAGES = [
  { src: '/assets/prev-collab.jpg', alt: 'Designers collaborating on product interfaces' },
  { src: '/assets/about-present.jpg', alt: 'Team showcasing visual storytelling concept' },
  { src: '/assets/prev-vibes.jpg', alt: 'Inclusive community discussing design ideas' },
  { src: '/assets/about-pitch.jpg', alt: 'Team pitching open concept prototype' },
];
const EASE = [0.22, 1, 0.36, 1];

export default function Tracks() {
  return (
    <section
      id="tracks"
      className="relative overflow-x-clip !max-w-[1120px] !px-4 sm:!px-6 !py-10 sm:!py-20"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: EASE }}
        style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
        className="mx-auto max-w-[680px] text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E8D9F2]/14 bg-[#090827]/75 px-3 py-1 sm:gap-2.5 sm:px-3.5 sm:py-1.5">
          <span className="flex items-center gap-1 sm:gap-1.5" aria-hidden="true">
            <i className="h-1.5 w-1.5 rounded-full bg-[#4285F4] sm:h-2 sm:w-2" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#EA4335] sm:h-2 sm:w-2" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#FBBC04] sm:h-2 sm:w-2" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#34A853] sm:h-2 sm:w-2" />
          </span>
          <span className="text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#E8D9F2]/85">
            Challenge Domains
          </span>
        </div>

        <h2
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          className="mt-3 sm:mt-4 text-[clamp(1.65rem,5vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F8F6FC]"
        >
          The{' '}
          <span className="bg-[linear-gradient(90deg,#4285F4_0%,#EA4335_34%,#FBBC04_68%,#34A853_100%)] bg-clip-text text-transparent">
            Themes
          </span>
        </h2>

        <p
          style={{ fontFamily: "'Caveat', cursive" }}
          className="mt-1 sm:mt-2 text-lg sm:text-3xl font-semibold text-[#E8D9F2]/88"
        >
          proper tracks drop live on event day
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

      {/* Compact 2×2 on mobile, 4-across on desktop */}
      <div
        className="mt-8 sm:mt-14 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4"
        style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
      >
        {TRACKS.map((track, idx) => {
          const color = GOOGLE_COLORS[idx % GOOGLE_COLORS.length];
          const photo = THEME_IMAGES[idx % THEME_IMAGES.length];

          return (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative flex h-[126px] w-[126px] items-center justify-center min-[400px]:h-[144px] min-[400px]:w-[144px] sm:h-[192px] sm:w-[192px] lg:h-[212px] lg:w-[212px]">
                <span
                  className="pointer-events-none absolute inset-3 rounded-full opacity-25 blur-xl transition-opacity duration-500 group-hover:opacity-50"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />

                <span
                  className="pointer-events-none absolute inset-0 rounded-full border border-dashed opacity-45 transition-transform duration-1000 ease-out group-hover:rotate-45 group-hover:opacity-80"
                  style={{ borderColor: color }}
                  aria-hidden="true"
                />

                <span
                  className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out group-hover:rotate-90"
                  aria-hidden="true"
                >
                  <i
                    className="absolute -top-1 left-1/2 h-2 w-2 sm:-top-1.5 sm:h-3 sm:w-3 -translate-x-1/2 rounded-full"
                    style={{
                      backgroundColor: color,
                      boxShadow: `0 0 10px ${color}`,
                    }}
                  />
                </span>

                <div
                  className="relative h-[108px] w-[108px] min-[400px]:h-[124px] min-[400px]:w-[124px] sm:h-[166px] sm:w-[166px] lg:h-[184px] lg:w-[184px] overflow-hidden rounded-full border-2 sm:border-[3px] bg-[#090827] shadow-[0_14px_34px_rgba(1,2,14,0.82)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                  style={{ borderColor: color }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,transparent_55%,rgba(1,2,14,0.45)_100%)]"
                    aria-hidden="true"
                  />
                </div>

                <span
                  className="absolute bottom-1 right-1 sm:bottom-3 sm:right-3 grid h-6 w-6 sm:h-8 sm:w-8 place-items-center rounded-full border-2 border-[#01020E] text-[9px] sm:text-[11px] font-extrabold text-[#01020E] shadow-lg"
                  style={{ backgroundColor: color }}
                >
                  {track.id}
                </span>
              </div>

              <span
                className="mt-2.5 sm:mt-4 text-[8.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em]"
                style={{ color }}
              >
                {track.tag}
              </span>
              <h3 className="mt-0.5 sm:mt-1 text-xs min-[400px]:text-[13px] sm:text-base font-extrabold leading-snug tracking-[-0.015em] text-[#F8F6FC]">
                {track.title}
              </h3>
              <p className="mt-1 hidden sm:block max-w-[235px] text-[13px] font-medium leading-relaxed text-[#C5C3D0]/80">
                {track.summary}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
