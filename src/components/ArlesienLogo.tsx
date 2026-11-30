import React from 'react';

interface EmblemProps {
  size?: number;
  className?: string;
}

/**
 * Circular brick-red emblem inspired directly by Arlésien's official social profile logo:
 * #B83A2B circle with fine cursive "Arlésien" script and small tracked serif "JIJEL" below.
 */
export const ArlesienEmblem: React.FC<EmblemProps> = ({ size = 88, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Logo Arlésien Jijel"
    >
      <circle cx="60" cy="60" r="57" fill="#B83A2B" />
      <circle
        cx="60"
        cy="60"
        r="53.5"
        stroke="#F3EEE7"
        strokeOpacity="0.22"
        strokeWidth="0.8"
      />
      <text
        x="60"
        y="62"
        textAnchor="middle"
        fill="#F3EEE7"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontStyle="italic"
        fontWeight="500"
        fontSize="26"
        letterSpacing="0.5"
      >
        Arlésien
      </text>
      <path
        d="M36 69.5H84"
        stroke="#F3EEE7"
        strokeOpacity="0.35"
        strokeWidth="0.6"
      />
      <text
        x="60"
        y="80"
        textAnchor="middle"
        fill="#F3EEE7"
        fontFamily="'Manrope', sans-serif"
        fontWeight="500"
        fontSize="7.5"
        letterSpacing="3.4"
      >
        JIJEL
      </text>
    </svg>
  );
};
