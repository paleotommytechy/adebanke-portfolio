import React from 'react';

export const VsCodeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M4 3l8 6-8 6V3z" fill="#0078D7" />
    <path d="M12 9l8-6v18l-8-6-3-2 3-4z" fill="#00A4EF" />
  </svg>
);

export default VsCodeIcon;
