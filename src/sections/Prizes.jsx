import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy } from 'lucide-react';
import { PRIZES } from '../data/eventData.js';

const EASE = [0.22, 1, 0.36, 1];

export default function Prizes() {
  return (
    <section
      id="prizes"
      className="relative overflow-x-clip !max-w-[1040px] !px-3.5 sm:!px-6 !py-10 sm:!py-20"
    >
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
            Rewards
          </span>
        </div>

        <h2
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          className="mt-3 sm:mt-4 text-[clamp(1.65rem,4.8vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F8F6FC]"
        >
          Prize{' '}
          <span className="bg-[linear-gradient(90deg,#4285F4_0%,#EA4335_34%,#FBBC04_68%,#34A853_100%)] bg-clip-text text-transparent">
            Distribution
          </span>
        </h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
          className="mt-5 sm:mt-8 inline-flex flex-col items-center"
        >
          <span className="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.26em] sm:tracking-[0.3em] text-[#C5C3D0]/70">
            Total Prize Pool
          </span>
          <p className="mt-1 text-[clamp(2.25rem,8vw,5.25rem)] font-extrabold leading-none tracking-[-0.04em] text-[#F8F6FC]">
            {PRIZES.total}
          </p>
          <div
            className="mt-2.5 sm:mt-3 flex h-[3px] sm:h-[4px] w-28 sm:w-40 overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <span className="flex-1 bg-[#4285F4]" />
            <span className="flex-1 bg-[#EA4335]" />
            <span className="flex-1 bg-[#FBBC04]" />
            <span className="flex-1 bg-[#34A853]" />
          </div>
        </motion.div>
      </motion.div>

      {/* Side-by-side 3-column podium on BOTH mobile & desktop */}
      <div
        className="mt-8 sm:mt-14 grid grid-cols-3 items-end gap-2 sm:gap-5 md:gap-6"
        style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
      >
        {PRIZES.main.map((tier, idx) => (
          <motion.div
            key={tier.rank}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
            className={`relative flex flex-col items-center rounded-xl sm:rounded-2xl border bg-[#090827]/80 text-center backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1.5 ${
              tier.winner ? 'px-1.5 py-5 sm:px-6 sm:py-12' : 'px-1.5 py-3.5 sm:px-6 sm:py-8'
            }`}
            style={{
              borderColor: `${tier.color}${tier.winner ? '88' : '44'}`,
              boxShadow: tier.winner
                ? `0 18px 42px rgba(1, 2, 14, 0.8), 0 0 28px ${tier.color}26`
                : '0 12px 28px rgba(1, 2, 14, 0.68)',
            }}
          >
            <span
              className="absolute inset-x-0 top-0 h-[3px] sm:h-[4px] rounded-t-xl sm:rounded-t-2xl"
              style={{ backgroundColor: tier.color }}
              aria-hidden="true"
            />

            <span
              className="grid h-8 w-8 sm:h-12 sm:w-12 place-items-center rounded-full"
              style={{
                backgroundColor: `${tier.color}20`,
                color: tier.color,
              }}
            >
              {tier.winner ? (
                <Trophy className="h-4 w-4 sm:h-[22px] sm:w-[22px]" strokeWidth={2.2} />
              ) : (
                <Award className="h-4 w-4 sm:h-[21px] sm:w-[21px]" strokeWidth={2.1} />
              )}
            </span>

            <span
              className="mt-2 sm:mt-4 text-[8.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] sm:tracking-[0.24em]"
              style={{ color: tier.color }}
            >
              {tier.rank} Place
            </span>

            <h3 className="mt-0.5 hidden sm:block text-base font-bold text-[#E8D9F2]/90">
              {tier.title}
            </h3>

            <p
              className={`mt-1.5 sm:mt-3 font-extrabold tracking-[-0.03em] text-[#F8F6FC] ${
                tier.winner
                  ? 'text-[1.05rem] min-[400px]:text-xl sm:text-[42px]'
                  : 'text-[0.95rem] min-[400px]:text-lg sm:text-[34px]'
              }`}
            >
              {tier.amount}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Special awards 2-col row on both mobile & desktop */}
      <div
        className="mx-auto mt-3 sm:mt-6 grid max-w-[680px] grid-cols-2 gap-2 sm:gap-4"
        style={{ fontFamily: "'Plus Jakarta Sans', 'Exo 2', sans-serif" }}
      >
        {PRIZES.special.map((award, idx) => (
          <motion.div
            key={award.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.16 + idx * 0.08, ease: EASE }}
            className="flex flex-col items-start justify-between gap-1 rounded-xl border bg-[#090827]/70 px-3 py-2.5 sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-4 backdrop-blur-sm transition-colors duration-300"
            style={{ borderColor: `${award.color}38` }}
          >
            <div className="flex items-center gap-2 sm:gap-3 text-left">
              <span
                className="h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0 rounded-full"
                style={{
                  backgroundColor: award.color,
                  boxShadow: `0 0 8px ${award.color}88`,
                }}
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-sm font-bold leading-tight text-[#F8F6FC]">
                {award.title}
              </span>
            </div>
            <span
              className="pl-4 sm:pl-0 shrink-0 text-xs sm:text-base font-extrabold tracking-[-0.02em]"
              style={{ color: award.color }}
            >
              {award.amount}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
