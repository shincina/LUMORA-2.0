import Title from '../components/Title';
import React from 'react';
import Reveal from '../components/Reveal.jsx';
import { ABOUT, EVENT, HIGHLIGHTS } from '../data/eventData.js';

export default function About() {
  return (
    <section id="about" className="relative bg-[#01020E]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left bespoke eclipse panel */}
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden border border-[#E8D9F2]/12 bg-[#090827]">
              <img
                src="/assets/eclipse-panel.jpg"
                alt=""
                className="aspect-[4/4.4] w-full object-cover"
              />
            </div>
          </Reveal>

          {/* Right crisp overview + 4 clean format points */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6AD62]">
                About the Event
              </p>
              <Title text="Design. Innovate. Illuminate." />
            </Reveal>

            <div className="mt-5 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-[#C5C3D0]/82">
              <p>Get ready for two days filled with design, creativity, UI/UX magic, and innovation—right here at MACE! The countdown to LUMORA 2027 has officially begun and we honestly can’t keep calm 🤩</p>
              <p>LUMORA is our very own UI/UX hackathon where ideas turn into stunning digital experiences—and you’re invited to be a part of it!</p>
              <p>Stay tuned… because we’re about to Design. Innovate. Illuminate. ✨</p>
            </div>

                      </div>
        </div>
      </div>
    </section>
  );
}
