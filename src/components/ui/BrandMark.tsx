interface BrandMarkProps {
  size?: number;
  className?: string;
}

export default function BrandMark({
  size = 28,
  className = "",
}: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#0f172a" />
      <path
        d="M29.5 21.5C27.2 19.3 24.1 18 20.8 18C13.8 18 9 23.8 9 32C9 40.2 13.8 46 20.8 46C24.2 46 27.3 44.6 29.6 42.3"
        stroke="#8aa4ff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34.5 18.5H41.8C49.6 18.5 54.5 23.8 54.5 32C54.5 40.2 49.6 45.5 41.8 45.5H34.5V18.5Z"
        stroke="#ffffff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
