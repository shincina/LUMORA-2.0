import React from 'react';
import { EVENT } from '../data/eventData.js';

/**
 * Official Devfolio button styled in classic Devfolio blue (#3770FF)
 * with the official Devfolio geometric "D" mark.
 */
export default function DevfolioButton({ size }) {
  const isSmall = size === 'sm';
  const label = EVENT.registrationsOpen ? 'Apply with Devfolio' : 'Devfolio · Soon';

  return (
    <span
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-[#3770FF] font-semibold text-white shadow-[0_0_22px_rgba(55,112,255,0.38)] ring-1 ring-white/15 transition-all duration-200 hover:bg-[#2A5CE0] hover:shadow-[0_0_28px_rgba(55,112,255,0.58)] ${
        isSmall
          ? 'px-3.5 py-1.5 text-[11px] tracking-[0.06em]'
          : 'px-5 py-2.5 text-[13px] tracking-[0.06em]'
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 115.46 123.46"
        className={isSmall ? 'h-3.5 w-3.5 shrink-0' : 'h-4 w-4 shrink-0'}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M115.46 68a55.43 55.43 0 0 1-50.85 55.11S28.12 124 16 123a12.6 12.6 0 0 1-10.09-7.5 15.85 15.85 0 0 0 5.36 1.5c4 .34 10.72.51 20.13.51 13.82 0 28.84-.38 29-.38h.26a60.14 60.14 0 0 0 54.72-52.47c.05 1.05.08 2.18.08 3.34z" />
        <path d="M110.93 55.87A55.43 55.43 0 0 1 60.08 111s-36.48.92-48.58-.12C5 110.29.15 104.22 0 97.52l.2-83.84C.38 7 5.26.94 11.76.41c12.11-1 48.59.12 48.59.12a55.41 55.41 0 0 1 50.58 55.34z" />
      </svg>
      <span className="uppercase">{label}</span>
    </span>
  );
}
