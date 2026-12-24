import type { SVGProps } from "react";

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

function StrokeIcon({
  size = "1em",
  color = "currentColor",
  className,
  style,
  children,
  ...rest
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ display: "inline-block", flexShrink: 0, ...style }}
      aria-hidden={rest["aria-hidden"] ?? true}
      {...rest}
    >
      {children}
    </svg>
  );
}

export function FaWhatsapp({ size = "1em", color = "currentColor", className, style, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      style={{ display: "inline-block", flexShrink: 0, ...style }}
      aria-hidden={rest["aria-hidden"] ?? true}
      {...rest}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.82 14.01c-.24.69-1.42 1.32-1.96 1.37-.5.05-.99.23-3.34-.7-2.82-1.12-4.61-4-4.75-4.19-.14-.19-1.14-1.51-1.14-2.89 0-1.37.72-2.05.98-2.33.26-.28.56-.35.75-.35h.54c.17 0 .4-.06.63.48.24.56.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.29.29-.12.57.17.28.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.29 1.41.28.14.44.12.6-.07.17-.19.71-.82.9-1.11.19-.28.38-.23.63-.14.26.09 1.63.77 1.91.91.28.14.46.21.53.33.07.12.07.68-.17 1.37Z" />
    </svg>
  );
}

export function FaLinkedin({ size = "1em", color = "currentColor", className, style, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className} style={{ display: "inline-block", flexShrink: 0, ...style }} aria-hidden={rest["aria-hidden"] ?? true} {...rest}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-10.5 6.5H6V18h2.5V9.5Zm-.25-3.25a1.38 1.38 0 1 0-2.75 0 1.38 1.38 0 0 0 2.75 0ZM18 13.1c0-2.4-1.3-3.6-3-3.6a2.6 2.6 0 0 0-2.3 1.2V9.5H10.3V18h2.5v-4.4c0-1.2.6-1.9 1.6-1.9s1.4.7 1.4 1.9V18H18v-4.9Z" />
    </svg>
  );
}

export function FaGithub({ size = "1em", color = "currentColor", className, style, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className} style={{ display: "inline-block", flexShrink: 0, ...style }} aria-hidden={rest["aria-hidden"] ?? true} {...rest}>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export const FaArrowLeft = (p: IconProps) => <StrokeIcon {...p}><path d="M19 12H5m6-6-6 6 6 6" /></StrokeIcon>;
export const FaArrowRight = (p: IconProps) => <StrokeIcon {...p}><path d="M5 12h14m-6-6 6 6-6 6" /></StrokeIcon>;
export const FaArrowUp = (p: IconProps) => <StrokeIcon {...p}><path d="M12 19V5m-6 6 6-6 6 6" /></StrokeIcon>;
export const FaArrowDown = (p: IconProps) => <StrokeIcon {...p}><path d="M12 5v14m-6-6 6 6 6-6" /></StrokeIcon>;
export const FaCheck = (p: IconProps) => <StrokeIcon {...p}><path d="m5 12 5 5 9-10" /></StrokeIcon>;
export const FaCheckCircle = (p: IconProps) => <StrokeIcon {...p}><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></StrokeIcon>;
export const FaTimes = (p: IconProps) => <StrokeIcon {...p}><path d="M6 6l12 12M18 6 6 18" /></StrokeIcon>;
export const FaTimesCircle = (p: IconProps) => <StrokeIcon {...p}><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6m0-6-6 6" /></StrokeIcon>;
export const FaExclamationTriangle = (p: IconProps) => <StrokeIcon {...p}><path d="M12 4 3 20h18L12 4Z" /><path d="M12 10v4m0 3h.01" /></StrokeIcon>;
export const FaSearch = (p: IconProps) => <StrokeIcon {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></StrokeIcon>;
export const FaSearchDollar = FaSearch;
export const FaLock = (p: IconProps) => <StrokeIcon {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></StrokeIcon>;
export const FaLockOpen = (p: IconProps) => <StrokeIcon {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 7.6-1.7" /></StrokeIcon>;
export const FaKey = (p: IconProps) => <StrokeIcon {...p}><circle cx="8.5" cy="12.5" r="4" /><path d="M12.5 12.5H21m-3 0v3m-3-3v2" /></StrokeIcon>;
export const FaShieldAlt = (p: IconProps) => <StrokeIcon {...p}><path d="M12 3 5 6v6c0 4.4 3 7.8 7 9 4-1.2 7-4.6 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></StrokeIcon>;
export const FaCalendarAlt = (p: IconProps) => <StrokeIcon {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4m8-4v4M4 10h16" /></StrokeIcon>;
export const FaMobileAlt = (p: IconProps) => <StrokeIcon {...p}><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></StrokeIcon>;
export const FaGlobe = (p: IconProps) => <StrokeIcon {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></StrokeIcon>;
export const FaGlobeAsia = FaGlobe;
export const FaFileInvoiceDollar = (p: IconProps) => <StrokeIcon {...p}><path d="M6 3h9l4 4v14H6V3Z" /><path d="M14 3v5h5M9 13h6m-6 4h4" /></StrokeIcon>;
export const FaFileContract = FaFileInvoiceDollar;
export const FaFilePdf = FaFileInvoiceDollar;
export const FaShoppingCart = (p: IconProps) => <StrokeIcon {...p}><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /><path d="M3 4h2l2.2 10.5h10.6L20 7H6.2" /></StrokeIcon>;
export const FaShoppingBag = (p: IconProps) => <StrokeIcon {...p}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></StrokeIcon>;
export const FaLayerGroup = (p: IconProps) => <StrokeIcon {...p}><path d="m12 4 9 4.5-9 4.5-9-4.5L12 4Z" /><path d="m3 12.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5" /></StrokeIcon>;
export const FaChartLine = (p: IconProps) => <StrokeIcon {...p}><path d="M4 19h16M5 15l4.5-4.5 3.5 3L19 7" /></StrokeIcon>;
export const FaChartBar = (p: IconProps) => <StrokeIcon {...p}><path d="M4 19h16M7 19v-7m5 7V6m5 13v-9" /></StrokeIcon>;
export const FaTachometerAlt = (p: IconProps) => <StrokeIcon {...p}><path d="M4.5 17a8.5 8.5 0 1 1 15 0" /><path d="m12 13 4-4" /></StrokeIcon>;
export const FaBullseye = (p: IconProps) => <StrokeIcon {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill={p.color || "currentColor"} /></StrokeIcon>;
export const FaCrosshairs = FaBullseye;
export const FaServer = (p: IconProps) => <StrokeIcon {...p}><rect x="4" y="4" width="16" height="6" rx="1.5" /><rect x="4" y="14" width="16" height="6" rx="1.5" /><path d="M8 7h.01M8 17h.01" /></StrokeIcon>;
export const FaDatabase = (p: IconProps) => <StrokeIcon {...p}><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></StrokeIcon>;
export const FaCloud = (p: IconProps) => <StrokeIcon {...p}><path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.1 8.8 3.8 3.8 0 0 0 7 18Z" /></StrokeIcon>;
export const FaIndustry = (p: IconProps) => <StrokeIcon {...p}><path d="M3 20V10l6 3v-3l6 3V6h6v14H3Z" /></StrokeIcon>;
export const FaTruck = (p: IconProps) => <StrokeIcon {...p}><path d="M3 6h11v10H3V6Zm11 4h4l3 3v3h-7v-6Z" /><circle cx="7.5" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></StrokeIcon>;
export const FaBuilding = (p: IconProps) => <StrokeIcon {...p}><path d="M5 21V4h10v17M15 9h4v12M3 21h18M9 8h2m-2 4h2m-2 4h2" /></StrokeIcon>;
export const FaBriefcase = (p: IconProps) => <StrokeIcon {...p}><rect x="3" y="7" width="18" height="12" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /></StrokeIcon>;
export const FaUserTie = (p: IconProps) => <StrokeIcon {...p}><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></StrokeIcon>;
export const FaComments = (p: IconProps) => <StrokeIcon {...p}><path d="M4 6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H6a2 2 0 0 1-2-2V6Z" /></StrokeIcon>;
export const FaDraftingCompass = (p: IconProps) => <StrokeIcon {...p}><circle cx="12" cy="5.5" r="2" /><path d="m10.8 7.2-5 12.8m7.4-12.8 5 12.8M7 15h10" /></StrokeIcon>;
export const FaCodeBranch = (p: IconProps) => <StrokeIcon {...p}><circle cx="6" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="8" r="2" /><path d="M6 8v8m12-6c0 4-6 3-12 6" /></StrokeIcon>;
export const FaSlidersH = (p: IconProps) => <StrokeIcon {...p}><path d="M4 6h10m4 0h2M4 12h4m4 0h8M4 18h12m4 0h0" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></StrokeIcon>;
export const FaSyncAlt = (p: IconProps) => <StrokeIcon {...p}><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5M20 12a8 8 0 0 1-13.7 5.7L4 15.5" /><path d="M20 4v4.5h-4.5M4 20v-4.5h4.5" /></StrokeIcon>;
export const FaMapMarkerAlt = (p: IconProps) => <StrokeIcon {...p}><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10Z" /><circle cx="12" cy="11" r="2" /></StrokeIcon>;
