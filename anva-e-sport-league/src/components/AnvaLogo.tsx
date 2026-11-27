import React from 'react';

interface AnvaLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function AnvaLogo({ className = '', size = 'md' }: AnvaLogoProps) {
  const sizeMap = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-48 h-48',
  };

  const currentSize = sizeMap[size];

  return (
    <svg
      viewBox="0 0 500 500"
      className={`${currentSize} ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Metallic chrome gradient definitions */}
        <linearGradient id="silver-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="25%" stopColor="#DFE5EB" />
          <stop offset="50%" stopColor="#96A5B5" />
          <stop offset="75%" stopColor="#E2E7ED" />
          <stop offset="100%" stopColor="#4F5D73" />
        </linearGradient>

        <linearGradient id="silver-grad-dark" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1E232E" />
          <stop offset="50%" stopColor="#5E6C84" />
          <stop offset="100%" stopColor="#BDC6D4" />
        </linearGradient>
        
        <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        
        <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2A3" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8A640F" />
        </linearGradient>
      </defs>

      {/* Background radial soft ambient glow */}
      <circle cx="250" cy="250" r="180" fill="url(#silver-grad)" opacity="0.03" />

      {/* THE ROYAL COMBAT CROWN */}
      <g>
        {/* Crown base base plate */}
        <path
          d="M170 178 L330 178 L310 188 L190 188 Z"
          fill="url(#silver-grad)"
          stroke="#000"
          strokeWidth="2"
        />
        {/* Outer points, majestic pillars */}
        <path
          d="M250 60 L273 130 L285 91 L315 152 L345 106 L372 166 L128 166 L155 106 L185 152 L215 91 L227 130 Z"
          fill="url(#silver-grad)"
          stroke="#0F131D"
          strokeWidth="3.5"
          strokeLinejoin="bevel"
        />
        {/* Diamond crown centers & jewel details */}
        <path d="M250 115 L259 135 L250 155 L241 135 Z" fill="url(#silver-grad-dark)" />
        <circle cx="185" cy="125" r="4" fill="url(#silver-grad)" />
        <circle cx="315" cy="125" r="4" fill="url(#silver-grad)" />
      </g>

      {/* ANVA MAJESTIC LOGOTYPE */}
      <g>
        {/* Letter A (Left) */}
        <path
          d="M90 280 L145 180 L168 180 L203 285 L175 285 L164 250 L115 250 L103 280 Z M121 230 L158 230 L151 200 Z"
          fill="url(#silver-grad)"
          stroke="#0F131D"
          strokeWidth="4"
          strokeLinejoin="miter"
        />
        {/* Letter N */}
        <path
          d="M208 285 L208 185 L231 185 L272 250 L272 185 L296 185 L296 285 L275 285 L231 216 L231 285 Z"
          fill="url(#silver-grad)"
          stroke="#0F131D"
          strokeWidth="4"
          strokeLinejoin="miter"
        />
        {/* Letter V */}
        <path
          d="M302 185 L328 185 L358 252 L388 185 L412 185 L372 285 L342 285 Z"
          fill="url(#silver-grad)"
          stroke="#0F131D"
          strokeWidth="4"
          strokeLinejoin="miter"
        />
        {/* Letter A (Right) */}
        <path
          d="M407 280 L445 180 L468 180 L483 226 L465 240 L445 200 L431 250 L452 250 L440 280 Z"
          fill="url(#silver-grad)"
          stroke="#0F131D"
          strokeWidth="4"
          strokeLinejoin="miter"
        />
      </g>

      {/* LOWER WINGED SHIELD CREST / SHARP "V" CONTOUR */}
      <path
        d="M175 300 L250 420 L325 300 L300 292 L250 365 L200 292 Z"
        fill="url(#silver-grad)"
        stroke="#060913"
        strokeWidth="3.5"
        strokeLinejoin="bevel"
      />

      {/* THE E-SPORTS BANNER BANNERING SANS TEXT */}
      <g>
        <rect x="175" y="302" width="150" height="24" fill="#040612" rx="4" stroke="url(#silver-grad)" strokeWidth="1.5" />
        <text
          x="250"
          y="318"
          fill="#ECEFF4"
          fontFamily="'Inter', sans-serif"
          fontSize="10"
          fontWeight="bold"
          letterSpacing="4.5"
          textAnchor="middle"
        >
          E-SPORTS
        </text>
      </g>
    </svg>
  );
}
