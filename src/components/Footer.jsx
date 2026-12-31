import React from 'react';
import { CONTACTS, EVENT } from '../data/eventData.js';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E8D9F2]/10 bg-[linear-gradient(180deg,#01020E_0%,#0B0A24_65%,#140E30_100%)] text-[#C5C3D0]">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 py-5 sm:py-7">
        {/* Compact single-row on desktop, balanced compact stack on mobile */}
        <div className="flex flex-col items-center justify-between gap-4 sm:gap-6 md:flex-row">
          <img
            src="/assets/logo.png"
            alt="LUMORA 2.0"
            className="block w-[165px] sm:w-[260px] h-auto opacity-85"
          />

          <div className="flex w-full flex-col items-center md:w-auto md:items-end">
            <h3 className="mb-2 sm:mb-3 font-display text-xs sm:text-base font-bold uppercase tracking-[0.14em] text-[#E8D9F2]">
              Event Leads
            </h3>
            <div className="grid w-full max-w-[360px] grid-cols-2 gap-2 sm:flex sm:w-auto sm:max-w-none sm:gap-4 md:justify-end">
              {CONTACTS.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center gap-2 sm:gap-3 rounded-xl border border-[#E8D9F2]/12 bg-[#090827]/75 px-2.5 py-2 sm:px-3.5 sm:py-2.5 backdrop-blur-sm transition-colors hover:border-[#C7A9F1]/40"
                >
                  <div className="grid h-9 w-9 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-full bg-[conic-gradient(#4285F4,#EA4335,#FBBC04,#34A853,#4285F4)] p-[1.5px] sm:p-[2px]">
                    <div className="grid h-full w-full overflow-hidden place-items-center rounded-full bg-[#110F30] font-display text-xs sm:text-sm text-[#E8D9F2]">
                      {c.photo ? (
                        <img
                          src={c.photo}
                          alt={c.name}
                          className="h-full w-full rounded-full object-cover object-top"
                        />
                      ) : (
                        c.name[0]
                      )}
                    </div>
                  </div>
                  <div className="min-w-0 text-left leading-snug">
                    <b className="block truncate text-[11px] sm:text-sm font-semibold text-[#E8D9F2]">
                      {c.name}
                    </b>
                    <a
                      href={`tel:${c.phone.replace(/ /g, '')}`}
                      className="block truncate text-[9.5px] sm:text-xs tracking-[0.02em] sm:tracking-[0.04em] text-[#C7A9F1] transition-colors hover:text-[#E8D9F2]"
                    >
                      {c.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 sm:mt-6 flex flex-col items-center justify-between gap-1 border-t border-[#E8D9F2]/10 pt-3 sm:pt-3.5 text-[9.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#C5C3D0]/50 sm:flex-row">
          <p>© {EVENT.year} {EVENT.name} {EVENT.edition} · GDG ON CAMPUS MACE</p>
          <p>REGISTRATIONS ON DEVFOLIO</p>
        </div>

        <p className="mt-2 text-left text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#C5C3D0]/50">
          Website designed by Jesbin Shaju and Shincina Shinto
        </p>
      </div>
    </footer>
  );
}
