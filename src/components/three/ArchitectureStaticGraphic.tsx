import styles from "./ArchitectureStaticGraphic.module.css";

interface Props {
  variant?: "light" | "dark";
  className?: string;
}

export default function ArchitectureStaticGraphic({
  variant = "light",
  className = "",
}: Props) {
  const isDark = variant === "dark";

  return (
    <div
      className={`${styles.shell} ${isDark ? styles.dark : styles.light} ${className}`.trim()}
      aria-label="CoreDigital 4-tier production architecture diagram"
      role="img"
    >
      <div className={styles.topHud}>
        <span className={styles.hudTag}>
          <span className={styles.hudDot} aria-hidden="true" />
          4-TIER ARCHITECTURE
        </span>
        <span className={styles.hudBadge}>LCP &lt;1.2s</span>
      </div>

      <svg
        className={styles.svg}
        viewBox="0 0 460 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`slab1-${variant}`} x1="80" y1="60" x2="380" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#85d8f8" stopOpacity={isDark ? 0.52 : 0.72} />
            <stop offset="100%" stopColor="#49a1bf" stopOpacity={isDark ? 0.28 : 0.42} />
          </linearGradient>
          <linearGradient id={`slab2-${variant}`} x1="80" y1="120" x2="380" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9886f7" stopOpacity={isDark ? 0.46 : 0.6} />
            <stop offset="100%" stopColor="#584eda" stopOpacity={isDark ? 0.28 : 0.42} />
          </linearGradient>
          <linearGradient id={`slab3-${variant}`} x1="80" y1="180" x2="380" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7565f5" stopOpacity={isDark ? 0.42 : 0.54} />
            <stop offset="100%" stopColor="#392888" stopOpacity={isDark ? 0.3 : 0.45} />
          </linearGradient>
          <linearGradient id={`slab4-${variant}`} x1="80" y1="240" x2="380" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#584eda" stopOpacity={isDark ? 0.42 : 0.52} />
            <stop offset="100%" stopColor="#1b124d" stopOpacity={isDark ? 0.4 : 0.58} />
          </linearGradient>
        </defs>

        {/* Subtle orbital ring */}
        <ellipse
          cx="230"
          cy="196"
          rx="188"
          ry="82"
          stroke={isDark ? "#9886f7" : "#584eda"}
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />

        {/* Vertical conduits */}
        <line x1="150" y1="90" x2="150" y2="275" stroke={isDark ? "#9886f7" : "#584eda"} strokeOpacity="0.45" strokeWidth="1.4" />
        <line x1="230" y1="90" x2="230" y2="275" stroke="#85d8f8" strokeOpacity="0.7" strokeWidth="1.6" />
        <line x1="310" y1="90" x2="310" y2="275" stroke={isDark ? "#9886f7" : "#584eda"} strokeOpacity="0.45" strokeWidth="1.4" />

        {/* Layer 4 (Bottom): Cloud & 100% Ownership */}
        <g>
          <path d="M230 226 L360 268 L230 310 L100 268 Z" fill={`url(#slab4-${variant})`} stroke={isDark ? "#9886f7" : "#392888"} strokeWidth="1.6" />
          <path d="M100 268 L230 310 L230 320 L100 278 Z" fill={isDark ? "#120b38" : "#261866"} fillOpacity="0.55" />
          <path d="M360 268 L230 310 L230 320 L360 278 Z" fill={isDark ? "#1b124d" : "#392888"} fillOpacity="0.65" />
        </g>

        {/* Layer 3: Data & Automation */}
        <g>
          <path d="M230 174 L360 216 L230 258 L100 216 Z" fill={`url(#slab3-${variant})`} stroke="#9886f7" strokeWidth="1.5" />
          <path d="M100 216 L230 258 L230 266 L100 224 Z" fill="#2b1d6f" fillOpacity="0.45" />
          <path d="M360 216 L230 258 L230 266 L360 224 Z" fill="#463cc6" fillOpacity="0.45" />
        </g>

        {/* Layer 2: API & AI Workflows */}
        <g>
          <path d="M230 122 L360 164 L230 206 L100 164 Z" fill={`url(#slab2-${variant})`} stroke="#bcabfb" strokeWidth="1.6" />
          <path d="M100 164 L230 206 L230 214 L100 172 Z" fill="#392888" fillOpacity="0.38" />
          <path d="M360 164 L230 206 L230 214 L360 172 Z" fill="#584eda" fillOpacity="0.38" />
        </g>

        {/* Layer 1 (Top): Edge Web Platform */}
        <g>
          <path d="M230 70 L360 112 L230 154 L100 112 Z" fill={`url(#slab1-${variant})`} stroke="#85d8f8" strokeWidth="1.8" />
          <path d="M100 112 L230 154 L230 162 L100 120 Z" fill="#306b80" fillOpacity="0.35" />
          <path d="M360 112 L230 154 L230 162 L360 120 Z" fill="#49a1bf" fillOpacity="0.35" />
          {/* Corner anchor pins */}
          <circle cx="230" cy="70" r="4" fill="#ffffff" />
          <circle cx="360" cy="112" r="4" fill="#85d8f8" />
          <circle cx="230" cy="154" r="4" fill="#ffffff" />
          <circle cx="100" cy="112" r="4" fill="#85d8f8" />
        </g>

        {/* Node pulses on central conduit */}
        <circle cx="230" cy="112" r="5.5" fill="#ffffff" stroke="#49a1bf" strokeWidth="2" />
        <circle cx="230" cy="164" r="4.5" fill="#85d8f8" />
        <circle cx="230" cy="216" r="4.5" fill="#bcabfb" />
        <circle cx="230" cy="268" r="4.5" fill="#ffffff" />

        {/* Clean side labels */}
        <g fontFamily="ui-monospace, Menlo, monospace" fontSize="10" fontWeight="600" letterSpacing="0.06em" fill={isDark ? "#d9cefd" : "#2b1d6f"}>
          <text x="372" y="116">WEB / SEO</text>
          <text x="372" y="168">API / AI</text>
          <text x="372" y="220">DATA</text>
          <text x="372" y="272">OWNERSHIP</text>
        </g>
      </svg>

      <div className={styles.bottomChips}>
        <span>Next.js Edge</span>
        <span>Go · Laravel</span>
        <span>AI OCR &amp; Xendit</span>
        <span>100% Client Repo</span>
      </div>
    </div>
  );
}
