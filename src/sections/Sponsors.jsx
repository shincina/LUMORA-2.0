import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const ROW_ONE = [
  { label: 'Title Sponsor', sub: 'Revealing Soon', color: '#4285F4' },
  { label: 'Platinum Partner', sub: 'Revealing Soon', color: '#EA4335' },
  { label: 'Gold Partner', sub: 'Revealing Soon', color: '#FBBC04' },
  { label: 'Ecosystem Partner', sub: 'Revealing Soon', color: '#34A853' },
];

const ROW_TWO = [
  { label: 'Silver Partner', sub: 'Revealing Soon', color: '#34A853' },
  { label: 'Bronze Partner', sub: 'Revealing Soon', color: '#FBBC04' },
  { label: 'Community Partner', sub: 'Revealing Soon', color: '#EA4335' },
  { label: 'Outreach Partner', sub: 'Revealing Soon', color: '#4285F4' },
];

const EASE = [0.22, 1, 0.36, 1];

function SponsorTile({ slot }) {
  return (
    <div
      className="sponsor-tile relative flex h-[56px] w-[178px] sm:h-[76px] sm:w-[270px] shrink-0 items-center justify-between gap-2.5 sm:gap-4 overflow-hidden rounded-xl sm:rounded-2xl border bg-[#0C0A24]/80 px-3 sm:px-5 backdrop-blur-md"
      style={{
        borderColor: `${slot.color}4A`,
        boxShadow: `0 10px 28px rgba(1, 2, 14, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 0 22px ${slot.color}14`,
      }}
    >
      <span
        className="absolute inset-x-0 top-0 h-[2px] sm:h-[2.5px]"
        style={{ backgroundColor: slot.color }}
        aria-hidden="true"
      />

      <span
        className="pointer-events-none absolute -right-6 -bottom-6 h-20 w-20 rounded-full opacity-20 blur-xl"
        style={{ backgroundColor: slot.color }}
        aria-hidden="true"
      />

      <div className="relative flex items-center gap-2.5 sm:gap-3.5 text-left">
        <span
          className="grid h-7 w-7 sm:h-9 sm:w-9 shrink-0 place-items-center rounded-lg sm:rounded-xl border"
          style={{
            borderColor: `${slot.color}44`,
            backgroundColor: `${slot.color}1A`,
            color: slot.color,
          }}
        >
          <Sparkles className="h-3.5 w-3.5 sm:h-[15px] sm:w-[15px]" strokeWidth={2.2} />
        </span>

        <div className="leading-tight">
          <span className="block text-[10.5px] sm:text-[13px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#F8F6FC]">
            {slot.label}
          </span>
          <span
            className="mt-0.5 block text-[8.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em]"
            style={{ color: `${slot.color}DD` }}
          >
            {slot.sub}
          </span>
        </div>
      </div>

      <span
        className="relative hidden sm:block h-2 w-2 shrink-0 rounded-full"
        style={{
          backgroundColor: slot.color,
          boxShadow: `0 0 10px ${slot.color}`,
        }}
        aria-hidden="true"
      />
    </div>
  );
}

export default function Sponsors() {
  const rowOneLoop = [...ROW_ONE, ...ROW_ONE, ...ROW_ONE];
  const rowTwoLoop = [...ROW_TWO, ...ROW_TWO, ...ROW_TWO];

  return (
    <section
      id="sponsors"
      className="relative !max-w-none !px-0 !py-8 sm:!py-14 overflow-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto max-w-[760px] px-4 sm:px-6 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E8D9F2]/14 bg-[#090827]/75 px-3 py-1">
          <span className="flex items-center gap-1" aria-hidden="true">
            <i className="h-1.5 w-1.5 rounded-full bg-[#4285F4]" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#FBBC04]" />
            <i className="h-1.5 w-1.5 rounded-full bg-[#34A853]" />
          </span>
          <span className="text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E8D9F2]/80">
            Sponsors &amp; Partners
          </span>
        </div>

        <h2
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          className="mt-2.5 sm:mt-3 text-[clamp(1.5rem,3.8vw,2.6rem)] font-extrabold leading-tight tracking-[-0.025em] text-[#F8F6FC]"
        >
          Revealing{' '}
          <span className="bg-[linear-gradient(90deg,#4285F4_0%,#EA4335_34%,#FBBC04_68%,#34A853_100%)] bg-clip-text text-transparent">
            Soon
          </span>
        </h2>

        <p
          style={{ fontFamily: "'Caveat', cursive" }}
          className="mt-0.5 sm:mt-1 text-lg sm:text-2xl font-semibold text-[#E8D9F2]/80"
        >
          the brands backing bold design
        </p>
      </motion.div>

      <div className="relative mt-5 sm:mt-7 w-full space-y-2.5 sm:space-y-4 overflow-hidden py-1">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-32 bg-gradient-to-r from-[#01020E] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-32 bg-gradient-to-l from-[#01020E] to-transparent"
          aria-hidden="true"
        />

        <div className="sponsors-marquee-track flex w-max items-center gap-2.5 sm:gap-5 px-2">
          {rowOneLoop.map((slot, idx) => (
            <SponsorTile key={`r1-${slot.label}-${idx}`} slot={slot} />
          ))}
        </div>

        <div className="sponsors-marquee-track-reverse flex w-max items-center gap-2.5 sm:gap-5 px-2">
          {rowTwoLoop.map((slot, idx) => (
            <SponsorTile key={`r2-${slot.label}-${idx}`} slot={slot} />
          ))}
        </div>
      </div>
    </section>
  );
}
