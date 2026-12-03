import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * Logistics Studio geometric corner-bracket (#002ca0 / currentColor) + orange square (#f2652f)
 */
export const RonasSwirlIcon: React.FC<LogoProps> = ({ className = '', size = 36 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Logistics Studio"
  >
    {/* Top & Right L-bracket in Primary Brand Blue */}
    <path
      d="M4 4H36V36H25.5V14.5H4V4Z"
      fill="var(--brand-primary)"
      className="dark:fill-white"
    />
    {/* Bottom-left square in Secondary Brand Orange */}
    <rect x="4" y="21.5" width="14.5" height="14.5" fill="#f2652f" />
  </svg>
);

export const RonasWordmark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
    <RonasSwirlIcon size={28} />
    <span className="flex flex-col leading-[1.02]">
      <span className="text-[15px] font-medium tracking-tight text-[var(--brand-primary)] dark:text-white">
        Logistics
      </span>
      <span className="text-[15px] font-light tracking-tight text-[var(--brand-primary)] dark:text-white">
        Studio
      </span>
    </span>
  </span>
);
