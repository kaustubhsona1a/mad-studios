import React, { useState } from 'react';

interface MadLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'gold' | 'dark' | 'cream' | 'maroon' | 'maroon-badge';
}

const OFFICIAL_LOGO_URL =
  'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/branding/mad-studio-official-logo.png';

export const MadLogo: React.FC<MadLogoProps> = ({
  className = '',
  size = 'md'
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const sizeClasses = {
    sm: 'h-9 w-9 sm:h-10 sm:w-10 rounded-lg',
    md: 'h-11 w-11 sm:h-12 sm:w-12 rounded-xl',
    lg: 'h-14 w-14 sm:h-16 sm:w-16 rounded-xl',
    xl: 'h-20 w-20 sm:h-24 sm:w-24 rounded-2xl'
  }[size];

  if (!imgFailed) {
    return (
      <div
        className={`inline-flex items-center justify-center select-none shrink-0 overflow-hidden border border-[#C5A06B]/45 bg-[#330C12] shadow-[0_2px_12px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-[1.03] hover:border-[#C5A06B] ${sizeClasses} ${className}`}
      >
        <img
          src={OFFICIAL_LOGO_URL}
          alt="M.A.D Studio"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center scale-[1.06]"
        />
      </div>
    );
  }

  // Vector fallback matching the official bracketed M.A.D STUDIO logo mark
  return (
    <div
      className={`inline-flex items-center justify-center select-none shrink-0 overflow-hidden border border-[#C5A06B]/45 bg-[#330C12] shadow-sm ${sizeClasses} ${className}`}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full p-1.5" fill="none">
        {/* Top Bracket */}
        <path
          d="M 18 34 L 18 24 Q 18 14 28 14 L 92 14 Q 102 14 102 24 L 102 34"
          stroke="#D4A66A"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* M.A.D */}
        <text
          x="60"
          y="62"
          textAnchor="middle"
          fill="#D4A66A"
          fontFamily="sans-serif"
          fontWeight="700"
          fontSize="28"
          letterSpacing="2"
        >
          M.A.D
        </text>
        {/* STUDIO */}
        <text
          x="60"
          y="83"
          textAnchor="middle"
          fill="#D4A66A"
          fontFamily="sans-serif"
          fontWeight="600"
          fontSize="16"
          letterSpacing="3.5"
        >
          STUDIO
        </text>
        {/* Bottom Bracket */}
        <path
          d="M 18 86 L 18 96 Q 18 106 28 106 L 92 106 Q 102 106 102 96 L 102 86"
          stroke="#D4A66A"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
