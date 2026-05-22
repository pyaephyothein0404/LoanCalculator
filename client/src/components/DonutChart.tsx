/**
 * UAB Bank — DonutChart Component
 * Design: Premium Banking Elegance
 * Colors: UAB Navy for Principal, UAB Red for Interest
 * Features: SVG draw-in animation, center text, minimalist legend
 */

import { useEffect, useRef, useState } from 'react';

interface DonutChartProps {
  principalPct: number;
  interestPct: number;
  tenureYears: number;
  size?: number;
}

export function DonutChart({ principalPct, interestPct, tenureYears, size = 200 }: DonutChartProps) {
  const [animated, setAnimated] = useState(false);
  const [prevPrincipal, setPrevPrincipal] = useState(principalPct);
  const animTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const UAB_NAVY = '#003366';
  const UAB_RED = '#E31E24';

  const radius = (size / 2) * 0.72;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeWidth = (size / 2) * 0.22;

  // Convert percentages to dash values
  const principalDash = (principalPct / 100) * circumference;
  const interestDash = (interestPct / 100) * circumference;

  // Start principal at top (rotate -90deg)
  const principalOffset = 0;
  const interestOffset = circumference - principalDash;

  useEffect(() => {
    if (prevPrincipal !== principalPct) {
      setAnimated(false);
      if (animTimeoutRef.current) clearTimeout(animTimeoutRef.current);
      animTimeoutRef.current = setTimeout(() => {
        setAnimated(true);
        setPrevPrincipal(principalPct);
      }, 50);
    } else {
      setAnimated(true);
    }
    return () => {
      if (animTimeoutRef.current) clearTimeout(animTimeoutRef.current);
    };
  }, [principalPct]);

  return (
    <div className="flex flex-col items-center gap-4">
      {/* SVG Donut */}
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          style={{ transform: 'rotate(-90deg)' }}
        >
          {/* Background track */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="rgba(0, 51, 102, 0.08)"
            strokeWidth={strokeWidth}
          />

          {/* Interest segment (UAB Red) — drawn first (behind) */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={UAB_RED}
            strokeWidth={strokeWidth}
            strokeDasharray={`${interestDash} ${circumference - interestDash}`}
            strokeDashoffset={-principalDash}
            strokeLinecap="butt"
            style={{
              transition: animated ? 'stroke-dasharray 1.0s cubic-bezier(0.4, 0, 0.2, 1), stroke-dashoffset 1.0s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
              opacity: animated ? 1 : 0,
            }}
          />

          {/* Principal segment (UAB Navy) — drawn on top */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={UAB_NAVY}
            strokeWidth={strokeWidth}
            strokeDasharray={`${principalDash} ${circumference - principalDash}`}
            strokeDashoffset={principalOffset}
            strokeLinecap="butt"
            style={{
              transition: animated ? 'stroke-dasharray 1.0s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
              opacity: animated ? 1 : 0,
            }}
          />
        </svg>

        {/* Center text overlay */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ transform: 'rotate(0deg)' }}
        >
          <span
            className="font-bold leading-tight"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: size * 0.145,
              color: '#003366',
            }}
          >
            {tenureYears}
          </span>
          <span
            className="font-medium leading-tight"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: size * 0.075,
              color: '#6b7280',
            }}
          >
            {tenureYears === 1 ? 'Year' : 'Years'}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div
            className="rounded-full flex-shrink-0"
            style={{ width: 10, height: 10, backgroundColor: UAB_NAVY }}
          />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.8125rem', color: '#4b5563', fontWeight: 500 }}>
            Principal
          </span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8125rem', color: '#003366', fontWeight: 600 }}>
            {principalPct.toFixed(1)}%
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="rounded-full flex-shrink-0"
            style={{ width: 10, height: 10, backgroundColor: UAB_RED }}
          />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.8125rem', color: '#4b5563', fontWeight: 500 }}>
            Interest
          </span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8125rem', color: '#E31E24', fontWeight: 600 }}>
            {interestPct.toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}
