import React from 'react';

export const CowHead = ({ size = 24, color = "currentColor", strokeWidth = 2, className = "" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Top head */}
      <path d="M8 8c2.5-1 5.5-1 8 0" />
      
      {/* Face outline left */}
      <path d="M7 10c0 3 1 4 1.5 5.5" />
      {/* Face outline right */}
      <path d="M17 10c0 3-1 4-1.5 5.5" />

      {/* Snout */}
      <rect x="7" y="15.5" width="10" height="4.5" rx="2" />
      
      {/* Nostrils */}
      <path d="M9.5 17.5c0 1 1 1.5 1 1.5" />
      <path d="M14.5 17.5c0 1-1 1.5-1 1.5" />
      
      {/* Chin */}
      <path d="M10 20c.5 1.5 3.5 1.5 4 0" />

      {/* Left Horn */}
      <path d="M8 8 C 5 7 3.5 5 2.5 2.5 C 5 3 6.5 4.5 7.5 6.5" />
      
      {/* Right Horn */}
      <path d="M16 8 C 19 7 20.5 5 21.5 2.5 C 19 3 17.5 4.5 16.5 6.5" />

      {/* Left Ear */}
      <path d="M6 10.5 C 3.5 10 1.5 11 1.5 12.5 C 4 12 5.5 11.5 6.5 11" />
      {/* Right Ear */}
      <path d="M18 10.5 C 20.5 10 22.5 11 22.5 12.5 C 20 12 18.5 11.5 17.5 11" />
      
      {/* Left inner Ear line */}
      <path d="M6 11.5 C 4 11.5 3 12 3 12.5" />
      {/* Right inner Ear line */}
      <path d="M18 11.5 C 20 11.5 21 12 21 12.5" />

      {/* Left brow */}
      <path d="M10.5 10 c -.5 1 -1 2 -2.5 2.5" />
      {/* Right brow */}
      <path d="M13.5 10 c .5 1 1 2 2.5 2.5" />
      
      {/* Eyes */}
      <circle cx="8" cy="12.5" r="1.5" fill={color} stroke="none" />
      <circle cx="16" cy="12.5" r="1.5" fill={color} stroke="none" />
    </svg>
  );
};

