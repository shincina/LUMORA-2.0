import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import DevfolioButton from '../components/DevfolioButton.jsx';
import { EVENT } from '../data/eventData.js';

export default function Hero({ ready }) {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], [0, 140]);
  const rise = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-6 pt-20 pb-10 text-center">
      <motion.img
        src="/assets/hero-volunteer.jpg" alt="" style={{ y: bgY }}
        initial={{ scale: 1.15 }} animate={ready ? { scale: 1 } : {}} transition={{ duration: 2.4 }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="stars" /><div className="au" aria-hidden="true"><i /><i /><i /></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#01020E]/40 via-transparent to-[#01020E]" />

      <motion.img {...rise(0.1)} src="/assets/gdg.png" alt="Google Developer Group On Campus, Mar Athanasius College of Engineering" className="relative w-[min(78vw,360px)]" />

      <motion.div className="relative mt-[6vh] w-[min(86vw,700px)]">
        <h1><img src="/assets/logo.png" alt="LUMORA 2.0" className="w-full" /></h1>
        <p className="font-display mt-2 text-[clamp(.6rem,1.6vw,.95rem)] tracking-[0.55em] text-[#E8D9F2]">DESIGN THE UNSEEN</p>
      </motion.div>

      <motion.div {...rise(0.55)} className="relative mt-auto flex flex-col items-center gap-4">
        <p className="font-display text-sm sm:text-lg text-[#E8D9F2]">{EVENT.dateLabel}</p>
        <p className="font-script text-3xl sm:text-4xl text-[#E8D9F2]">{EVENT.format}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <DevfolioButton />
          <a href="#about" className="border border-[#C7A9F1]/60 bg-[#01020E]/60 px-5 py-2.5 text-sm text-[#E8D9F2]">Explore the event</a>
        </div>
      </motion.div>
    </section>
  );
}
