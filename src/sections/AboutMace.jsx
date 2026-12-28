import React from 'react';
import Reveal from '../components/Reveal.jsx';

export default function AboutMace() {
  return (
    <section id="mace" className="relative overflow-hidden bg-[#01020E] py-36 sm:py-44">
      <img src="/assets/swirl-top.jpg" alt="" className="intro-swirl top-0" />
      <img src="/assets/swirl-bottom.jpg" alt="" className="intro-swirl bottom-0" />
      <Reveal className="relative mx-auto max-w-[860px] px-6">
        <div><p className="label">THE ORIGIN</p><h2><img src="/assets/about-mace.png" alt="About MACE" className="mx-auto w-full max-w-[500px]" /></h2></div>
        <div className="mt-8 space-y-4 text-base sm:text-lg leading-relaxed text-[#E8D9F2]">
          <p>Mar Athanasius College of Engineering (MACE), established in 1961, is one of the most prestigious engineering institutions in Kerala. Nestled amidst the lush greenery of Kothamangalam, MACE is a space where ideas come alive, innovation thrives, and learning goes beyond classrooms.</p>
          <p>With a strong legacy of academic brilliance and social vision, MACE continues to shape changemakers, technologists, and leaders who redefine the boundaries of engineering and creativity. The college’s ecosystem actively supports research, entrepreneurship, and student-led initiatives that transform curiosity into creations.</p>
        </div>
      </Reveal>
    </section>
  );
}
