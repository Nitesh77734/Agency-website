import { ArrowUpRight } from 'lucide-react';

/**
 * Circular rotating "Quality Guaranteed" stamp badge for the Hero visual frame.
 */
export function QualityStampBadge({ className = '' }) {
  return (
    <div
      className={`relative flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#FFFFFF] bg-[#2A4B33] shadow-lg md:h-32 md:w-32 ${className}`}
      aria-label="Quality Guaranteed"
    >
      <svg
        viewBox="0 0 120 120"
        className="animate-spin-slow h-full w-full p-1.5"
        aria-hidden="true"
      >
        <defs>
          <path
            id="stampCirclePath"
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          fill="#FFFFFF"
          fontSize="10.2"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2.4"
        >
          <textPath href="#stampCirclePath">
            QUALITY GUARANTEED • TRUSTED •
          </textPath>
        </text>
      </svg>

      <div className="absolute flex h-11 w-11 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A] md:h-12 md:w-12">
        <ArrowUpRight className="h-5 w-5" />
      </div>
    </div>
  );
}
