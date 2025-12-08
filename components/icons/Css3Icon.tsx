import React from 'react';

export const Css3Icon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M4 3h16l-1.4 16.1L12 21l-6.6-1.9L4 3z" fill="#1572B6" />
    <path d="M12 18.6l4-1.1.8-9.1H12v10.2z" fill="#33A0DB" />
    <path d="M8.7 9.1H12v1.9H9.7l.2 2.2H12V14l-2.9.8-.2-1.8H7.6L8 9.1z" fill="#fff" />
  </svg>
);

export default Css3Icon;
