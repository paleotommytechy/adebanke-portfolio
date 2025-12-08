import React from 'react';

export const Html5Icon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path d="M4 3l1.5 17L12 21l6.5-1L20 3H4z" fill="#E34F26" />
    <path d="M12 18.6l4.2-1.2L17.6 8H12v10.6z" fill="#EF652A" />
    <path d="M8.5 8H12v1.9H9.4l.2 2.2H12V14L8.9 15l-.4-3.7H6.6L6.9 9.1C7 8.6 7.6 8 8.5 8z" fill="#fff" />
  </svg>
);

export default Html5Icon;
