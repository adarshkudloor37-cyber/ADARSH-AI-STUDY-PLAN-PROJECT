import React from 'react';

interface BrandMarkProps {
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ compact = false }) => {
  return (
    <div className="flex items-center gap-2.5 shrink-0 whitespace-nowrap">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_24px_rgba(6,182,212,0.22)]">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 3L3 8L12 13L21 8L12 3Z"
            stroke="#060D1F"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M6 10.5V16.2C6 16.2 8.7 19 12 19C15.3 19 18 16.2 18 16.2V10.5"
            stroke="#060D1F"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19.5" cy="14" r="1.5" fill="#060D1F" />
        </svg>
      </div>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          Study<span className="text-cyan-400">AI</span>
        </span>
      )}
    </div>
  );
};
