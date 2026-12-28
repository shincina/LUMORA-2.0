import React from 'react';

/** Official LUMORA 2.0 wordmark, extracted from the event cover artwork. */
export default function LumoraLogo({ className = '' }) {
  return <img src="/assets/logo.png" alt="LUMORA 2.0" className={`block w-full h-auto ${className}`} />;
}
