import { useId } from 'react';

export interface NexusRedStampProps {
  ringTopText: string;
  ringBottomText: string;
  centerStatus: string;
  centerYear: string;
  docCode: string;
  className?: string;
}

/**
 * Official crimson SVG governance seal rendered on promulgated NEXUS legal documents.
 */
export default function NexusRedStamp({
  ringTopText,
  ringBottomText,
  centerStatus,
  centerYear,
  docCode,
  className = '',
}: NexusRedStampProps) {
  const uid = useId().replace(/:/g, '');
  const topArcId = `nexus-stamp-top-${uid}`;
  const bottomArcId = `nexus-stamp-bottom-${uid}`;

  return (
    <div
      className={`pointer-events-none select-none -rotate-12 opacity-90 ${className}`.trim()}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 180 180"
        className="h-32 w-32 sm:h-36 sm:w-36 drop-shadow-[0_1px_1px_rgba(185,28,28,0.18)]"
      >
        <defs>
          <path id={topArcId} d="M 28,90 A 62,62 0 1,1 152,90" />
          <path id={bottomArcId} d="M 24,96 A 66,66 0 0,0 156,96" />
        </defs>

        {/* Outer bold border and inner security rings */}
        <circle
          cx="90"
          cy="90"
          r="84"
          fill="rgba(220, 38, 38, 0.035)"
          stroke="#b91c1c"
          strokeWidth="3.2"
        />
        <circle
          cx="90"
          cy="90"
          r="78"
          fill="none"
          stroke="#b91c1c"
          strokeWidth="1"
          strokeDasharray="3 2.5"
        />
        <circle cx="90" cy="90" r="50" fill="none" stroke="#b91c1c" strokeWidth="1.5" />

        {/* Circular governance labels */}
        <text
          fill="#b91c1c"
          fontSize="8.6"
          fontWeight="800"
          letterSpacing="1.35"
          textAnchor="middle"
        >
          <textPath href={`#${topArcId}`} startOffset="50%">
            {ringTopText}
          </textPath>
        </text>
        <text
          fill="#b91c1c"
          fontSize="7.4"
          fontWeight="700"
          letterSpacing="1.05"
          textAnchor="middle"
        >
          <textPath href={`#${bottomArcId}`} startOffset="50%">
            {ringBottomText}
          </textPath>
        </text>

        {/* Left & right decorative stars on ring */}
        <circle cx="24" cy="90" r="2.4" fill="#b91c1c" />
        <circle cx="156" cy="90" r="2.4" fill="#b91c1c" />

        {/* Center star emblem */}
        <polygon
          points="90,54 92.8,61.6 100.8,61.8 94.5,66.6 96.7,74.2 90,69.8 83.3,74.2 85.5,66.6 79.2,61.8 87.2,61.6"
          fill="#b91c1c"
        />

        {/* Center status banner */}
        <rect
          x="45"
          y="78"
          width="90"
          height="22"
          rx="3"
          fill="none"
          stroke="#b91c1c"
          strokeWidth="1.4"
        />
        <text
          x="90"
          y="92.5"
          fill="#b91c1c"
          fontSize="10.2"
          fontWeight="900"
          letterSpacing="0.8"
          textAnchor="middle"
        >
          {centerStatus}
        </text>

        {/* Document reference & year */}
        <text
          x="90"
          y="112"
          fill="#b91c1c"
          fontSize="7.2"
          fontWeight="700"
          letterSpacing="0.4"
          textAnchor="middle"
        >
          {docCode}
        </text>
        <text
          x="90"
          y="124"
          fill="#b91c1c"
          fontSize="8.5"
          fontWeight="800"
          letterSpacing="1.6"
          textAnchor="middle"
        >
          • {centerYear} •
        </text>
      </svg>
    </div>
  );
}
