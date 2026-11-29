import React from 'react';

interface DoodleProps {
  className?: string;
}

export const StarDoodle: React.FC<DoodleProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M20 4C21.2 12.2 25.5 16.5 34 18C25.5 19.5 21.2 23.8 20 34C18.8 23.8 14.5 19.5 6 18C14.5 16.5 18.8 12.2 20 4Z"
      fill="#C8B48A"
      stroke="#1E3B2F"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CloudDoodle: React.FC<DoodleProps> = ({ className = 'w-14 h-9' }) => (
  <svg
    viewBox="0 0 64 40"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M15 32H49C54.5 32 58 28.2 58 23.5C58 19.2 54.8 15.8 50.2 15.3C48.8 9.2 43.3 5 36.8 5C30.8 5 25.8 8.6 24.1 14C22.9 13.5 21.5 13.2 20 13.2C14.2 13.2 9.5 17.8 9.5 23.4C9.5 28.4 12.2 32 15 32Z"
      fill="#FBF8F1"
      stroke="#1E3B2F"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FlowerDoodle: React.FC<DoodleProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 44 44"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M22 14C22 9 27 6 29.5 10C32 14 27 18 22 18C27 18 33 17 34.5 21.5C36 26 30 28 26 25C29 28.5 30 35 25 36.5C20 38 19 31 22 26C19 31 14 36.5 10 33.5C6 30.5 11 25 16 24C11 25 6 22 7.5 17.5C9 13 15 15 19 18C15 14 14 7.5 19 6.5C21.5 6 22 10 22 14Z"
      fill="#C8B48A"
      fillOpacity="0.55"
      stroke="#1E3B2F"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="21.5" cy="21.5" r="4" fill="#7F8C6A" stroke="#1E3B2F" strokeWidth="2" />
  </svg>
);

export const BoltDoodle: React.FC<DoodleProps> = ({ className = 'w-6 h-8' }) => (
  <svg
    viewBox="0 0 32 42"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M19 4L7 22H16L13 38L26 19H17L19 4Z"
      fill="#C8B48A"
      stroke="#1E3B2F"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HandArrow: React.FC<DoodleProps> = ({ className = 'w-14 h-10' }) => (
  <svg
    viewBox="0 0 68 44"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M6 32C18 14 38 10 58 20"
      stroke="#1E3B2F"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeDasharray="4 4"
    />
    <path
      d="M50 11L60 21L47 25"
      stroke="#1E3B2F"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SketchUnderline: React.FC<DoodleProps> = ({ className = 'w-40 h-3' }) => (
  <svg
    viewBox="0 0 180 14"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M3 9C44 3 122 2 177 8"
      stroke="#C8B48A"
      strokeWidth="5.5"
      strokeLinecap="round"
    />
    <path
      d="M6 10.5C55 5.5 118 4.5 173 9.5"
      stroke="#1E3B2F"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const WashiTape: React.FC<{ className?: string; tone?: 'peach' | 'olive' }> = ({
  className = '',
  tone = 'peach',
}) => (
  <div
    aria-hidden="true"
    className={`h-6 w-24 pointer-events-none select-none border border-[#1E3B2F]/35 shadow-xs ${
      tone === 'peach' ? 'bg-[#C8B48A]/75' : 'bg-[#7F8C6A]/55'
    } ${className}`}
    style={{
      clipPath: 'polygon(3% 0%, 97% 2%, 100% 94%, 95% 100%, 4% 98%, 0% 8%)',
    }}
  />
);

export const PaperClip: React.FC<DoodleProps> = ({ className = 'w-6 h-12' }) => (
  <svg
    viewBox="0 0 28 56"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M9 18V40C9 45.5 13.5 50 19 50C24.5 50 26 45 26 39.5V12C26 6.5 21.5 2 16 2C10.5 2 6 6.5 6 12V36C6 39.5 8.8 42.5 12.2 42.5C15.6 42.5 18.5 39.5 18.5 36V15"
      stroke="#1E3B2F"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);
