interface BrandMarkProps {
  size?: number;
  className?: string;
  idPrefix?: string;
}

export default function BrandMark({
  size = 30,
  className = "",
  idPrefix = "cd",
}: BrandMarkProps) {
  const bgId = `${idPrefix}-bg`;
  const cId = `${idPrefix}-c`;
  const dId = `${idPrefix}-d`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3f2da0" />
          <stop offset="55%" stopColor="#261866" />
          <stop offset="100%" stopColor="#120b38" />
        </linearGradient>
        <linearGradient id={cId} x1="12" y1="16" x2="34" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#85d8f8" />
          <stop offset="100%" stopColor="#584eda" />
        </linearGradient>
        <linearGradient id={dId} x1="30" y1="16" x2="54" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cfc3fc" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${bgId})`} />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="15"
        stroke="#9886f7"
        strokeOpacity="0.34"
        strokeWidth="2"
      />
      {/* C monogram */}
      <path
        d="M29.5 21.5C27.2 19.3 24.1 18 20.8 18C13.8 18 9 23.8 9 32C9 40.2 13.8 46 20.8 46C24.2 46 27.3 44.6 29.6 42.3"
        stroke={`url(#${cId})`}
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* D monogram */}
      <path
        d="M34.5 18.5H41.8C49.6 18.5 54.5 23.8 54.5 32C54.5 40.2 49.6 45.5 41.8 45.5H34.5V18.5Z"
        stroke={`url(#${dId})`}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
