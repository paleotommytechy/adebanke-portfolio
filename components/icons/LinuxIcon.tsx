import React from 'react';

export const LinuxIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="16" rx="2" fill="#000" />
    <path d="M6 8h12v1H6z" fill="#fff" opacity="0.9" />
    <path d="M6 11h12v1H6z" fill="#fff" opacity="0.8" />
    <path d="M6 14h8v1H6z" fill="#fff" opacity="0.7" />
  </svg>
);

export default LinuxIcon;
