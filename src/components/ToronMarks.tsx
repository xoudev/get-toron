interface MarkProps {
  size?: number;
  threadColor?: string;
  className?: string;
}

/* Official Toron "strates" product mark (3 strata stitched over/under/over by thread) */
export function ToronStratesMark({ size = 20, threadColor = '#D8FF3E', className }: MarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4.4" width="16" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="4" y="10.4" width="16" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="4" y="16.4" width="16" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="7.6" y="1.4" width="2.8" height="21.2" rx="1.4" fill={threadColor} />
      <rect x="7.6" y="10.4" width="2.8" height="3.2" fill="currentColor" />
    </svg>
  );
}

/* Official Toron "poinçon" seal: used ONLY on sealed SHA-256 deliverables */
export function ToronPoinconSeal({ size = 28, threadColor = '#D8FF3E', className }: MarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.6 L21 12 L12 21.4 L3 12 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="0.6" y="10.8" width="22.8" height="2.4" rx="1.2" fill={threadColor} />
    </svg>
  );
}
