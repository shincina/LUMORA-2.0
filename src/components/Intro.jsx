import React, { useEffect, useRef, useState } from 'react';

/**
 * Refined, minimal cosmic loading screen for LUMORA 2.0 with subtle Google 4-color accents.
 */
export default function Intro({ onDone }) {
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);
  const timersRef = useRef({ hold: null, exit: null });

  const finish = (immediate = false) => {
    if (doneRef.current) return;
    doneRef.current = true;
    clearTimeout(timersRef.current.hold);
    clearTimeout(timersRef.current.exit);

    if (immediate) {
      document.body.style.overflow = '';
      onDone();
      return;
    }

    setExiting(true);
    document.body.style.overflow = '';
    timersRef.current.exit = setTimeout(onDone, 700);
  };

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      finish(true);
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    timersRef.current.hold = setTimeout(() => finish(false), 2600);

    return () => {
      clearTimeout(timersRef.current.hold);
      clearTimeout(timersRef.current.exit);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div
      className={`lumora-intro ${exiting ? 'is-exiting' : ''}`}
      onClick={() => finish(false)}
      role="status"
      aria-label="Loading LUMORA 2.0"
    >
      <div className="lumora-intro-bg" aria-hidden="true" />
      <div className="lumora-intro-vignette" aria-hidden="true" />
      <div className="lumora-intro-glow" aria-hidden="true" />

      <div className="lumora-intro-content">
        {/* Precision orbital emblem with Google 4-color accents */}
        <div className="lumora-emblem" aria-hidden="true">
          <svg viewBox="0 0 120 120" className="lumora-emblem-svg">
            <defs>
              <linearGradient id="lumoraRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4285F4" stopOpacity="0.95" />
                <stop offset="34%" stopColor="#EA4335" stopOpacity="0.9" />
                <stop offset="68%" stopColor="#FBBC04" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#34A853" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="lumoraStarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E8D9F2" />
              </linearGradient>
            </defs>

            {/* Outer dashed Google-gradient telemetry ring */}
            <circle
              cx="60"
              cy="60"
              r="52"
              className="lumora-ring-outer"
              stroke="url(#lumoraRingGrad)"
            />

            {/* Inner crisp 4-color segmented arc ring */}
            <g className="lumora-ring-inner-group">
              <circle cx="60" cy="60" r="38" pathLength="1" className="lumora-ring-seg" stroke="#4285F4" strokeDashoffset="0" />
              <circle cx="60" cy="60" r="38" pathLength="1" className="lumora-ring-seg" stroke="#EA4335" strokeDashoffset="-0.25" />
              <circle cx="60" cy="60" r="38" pathLength="1" className="lumora-ring-seg" stroke="#FBBC04" strokeDashoffset="-0.5" />
              <circle cx="60" cy="60" r="38" pathLength="1" className="lumora-ring-seg" stroke="#34A853" strokeDashoffset="-0.75" />
            </g>

            {/* Centered 4-point star — calm scale-in, no bounce */}
            <path
              d="M60 22 C61.8 49 69 57.5 96 60 C69 62.5 61.8 71 60 98 C58.2 71 51 62.5 24 60 C51 57.5 58.2 49 60 22 Z"
              fill="url(#lumoraStarGrad)"
              className="lumora-star"
            />
          </svg>
        </div>

        {/* Official wordmark */}
        <div className="lumora-wordmark">
          <img src="/assets/logo.png" alt="LUMORA 2.0" />
        </div>

        {/* Tagline */}
        <p className="lumora-tagline">DESIGN THE UNSEEN</p>

        {/* Minimal 4-color Google progress bar */}
        <div className="lumora-progress" aria-hidden="true">
          <span className="lumora-progress-fill" />
        </div>
      </div>

      <span className="lumora-skip">Click anywhere to skip</span>
    </div>
  );
}
