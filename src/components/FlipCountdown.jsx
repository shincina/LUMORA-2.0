import React, { useEffect, useState } from 'react';

function getTimeParts(targetIso) {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - Date.now());

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

function FlipDigit({ value, color }) {
  const [current, setCurrent] = useState(value);
  const [previous, setPrevious] = useState(value);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (value === current) return undefined;

    setPrevious(current);
    setCurrent(value);
    setFlipping(true);

    const timer = setTimeout(() => {
      setPrevious(value);
      setFlipping(false);
    }, 520);

    return () => clearTimeout(timer);
  }, [value, current]);

  return (
    <div
      className="flip-digit"
      style={{
        borderColor: `${color}44`,
        boxShadow: `0 6px 18px rgba(1, 2, 14, 0.5), 0 0 14px ${color}1A`,
      }}
    >
      {/* Subtle Google color top hairline */}
      <span
        className="flip-accent-bar"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      <div className="flip-half flip-top">
        <span>{current}</span>
      </div>
      <div className="flip-half flip-bottom">
        <span>{flipping ? previous : current}</span>
      </div>
      {flipping && (
        <>
          <div key={`top-${previous}-${current}`} className="flip-flap flip-flap-top">
            <span>{previous}</span>
          </div>
          <div key={`bot-${previous}-${current}`} className="flip-flap flip-flap-bottom">
            <span>{current}</span>
          </div>
        </>
      )}
      <div className="flip-divider" aria-hidden="true" />
    </div>
  );
}

function FlipGroup({ value, label, color }) {
  return (
    <div className="flip-group" aria-label={`${value} ${label.toLowerCase()}`}>
      <div className="flip-pair">
        {value.split('').map((digit, i) => (
          <FlipDigit key={`${label}-${i}`} value={digit} color={color} />
        ))}
      </div>
      <span className="flip-label" style={{ color }}>
        <span
          className="flip-label-dot"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
        {label}
      </span>
    </div>
  );
}

function Colon({ color }) {
  return (
    <span className="flip-colon" style={{ color: `${color}99` }} aria-hidden="true">
      :
    </span>
  );
}

/**
 * Minimal glass split-flap countdown timer accented with Google's 4 colors.
 */
export default function FlipCountdown({ targetDate }) {
  const [time, setTime] = useState(() => getTimeParts(targetDate));

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getTimeParts(targetDate));
    }, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return (
    <div
      className="flip-countdown"
      role="timer"
      aria-live="off"
      aria-label="Countdown to LUMORA 2.0"
    >
      <FlipGroup value={time.days} label="Days" color="#4285F4" />
      <Colon color="#4285F4" />
      <FlipGroup value={time.hours} label="Hrs" color="#EA4335" />
      <Colon color="#EA4335" />
      <FlipGroup value={time.minutes} label="Min" color="#FBBC04" />
      <Colon color="#FBBC04" />
      <FlipGroup value={time.seconds} label="Sec" color="#34A853" />
    </div>
  );
}
