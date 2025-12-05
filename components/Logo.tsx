import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "h-10 w-10" }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    aria-label="True Match Logo"
  >
    <defs>
      <linearGradient id="logo_pink_gradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F04A8A" />
        <stop offset="100%" stopColor="#D63376" />
      </linearGradient>
      <linearGradient id="logo_orange_gradient" x1="100" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF8A3C" />
        <stop offset="100%" stopColor="#FF6B6B" />
      </linearGradient>
      <filter id="logo_shadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.15"/>
      </filter>
    </defs>
    <g filter="url(#logo_shadow)">
      {/* Left Pink Lobe */}
      <path 
        d="M50 88 C 50 88, 15 60, 15 35 C 15 15, 32 10, 48 22 C 50 24, 50 30, 50 30" 
        fill="url(#logo_pink_gradient)" 
        stroke="none"
      />
      {/* Right Orange Lobe (Overlapping) */}
      <path 
        d="M50 88 C 50 88, 85 60, 85 35 C 85 15, 68 10, 52 22 C 50 24, 50 30, 50 30" 
        fill="url(#logo_orange_gradient)" 
        stroke="none"
      />
    </g>
  </svg>
);
