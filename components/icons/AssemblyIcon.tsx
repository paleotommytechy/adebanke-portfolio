import React from 'react';

export const AssemblyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="3" width="20" height="18" rx="1" fill="#none" stroke="#666" strokeWidth="1.5" />
    <path d="M4 6h16M4 9h16" stroke="#666" strokeWidth="1" />
    <text x="6" y="8" fontSize="3" fill="#666" fontFamily="monospace">asm</text>
    <path d="M5 12l2 2 4-4M13 12l2 2 4-4" stroke="#666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default AssemblyIcon;
