// Real platform brand glyphs as inline SVG (brand colors + shapes),
// so every contact link is instantly recognizable and links directly.
export type Platform =
  | "facebook"
  | "telegram"
  | "linkedin"
  | "whatsapp"
  | "email";

export const BRAND_COLORS: Record<Platform, string> = {
  facebook: "#1877F2",
  telegram: "#229ED9",
  linkedin: "#0A66C2",
  whatsapp: "#25D366",
  email: "#EA4335",
};

export function BrandIcon({
  platform,
  size = 40,
  className = "",
}: {
  platform: Platform;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": true as const,
    focusable: false as const,
  };

  switch (platform) {
    case "facebook":
      return (
        <svg {...common}>
          <rect x="1.5" y="1.5" width="21" height="21" rx="5.5" fill="#1877F2" />
          <path
            fill="#fff"
            d="M13.4 21.5v-6.9h2.3l.35-2.7h-2.65V10.2c0-.78.22-1.31 1.34-1.31h1.43V6.48c-.25-.03-1.1-.11-2.08-.11-2.06 0-3.47 1.26-3.47 3.56v1.97H8.3v2.7h2.32v6.9h2.78Z"
          />
        </svg>
      );
    case "telegram":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10.5" fill="#229ED9" />
          <path
            fill="#fff"
            d="M17.65 6.1 5.9 10.75c-.8.32-.78 1.44.04 1.7l2.98.93 1.15 3.56c.22.68 1.1.93 1.7.48l1.66-1.55 3.1 2.3c.66.49 1.62.11 1.79-.69l1.78-10.05c.17-.95-.76-1.7-1.45-1.33Z"
          />
          <path fill="#bfe6f7" d="m9.2 13.35 7.55-4.75-5.85 5.3-.24 2.35-1.46-2.9Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#0A66C2" />
          <circle cx="7.4" cy="7.2" r="1.55" fill="#fff" />
          <rect x="6" y="9.9" width="2.8" height="7.8" fill="#fff" />
          <path
            fill="#fff"
            d="M10.9 17.7V9.9h2.7v1.06c.45-.76 1.32-1.26 2.48-1.26 1.97 0 3.07 1.29 3.07 3.68v4.32h-2.82v-3.93c0-1.17-.42-1.93-1.47-1.93-1.12 0-1.68.74-1.68 1.93v3.93h-2.28Z"
          />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10.5" fill="#25D366" />
          <path
            fill="#fff"
            d="M12 4.4a7.6 7.6 0 0 0-6.5 11.55L4.4 20.1l4.25-1.1A7.6 7.6 0 1 0 12 4.4Z"
          />
          <circle cx="12" cy="12" r="5.7" fill="#25D366" />
          <path
            fill="#fff"
            d="M9.15 8.05c.26-.58 1.1-.64 1.47-.1l.78 1.15c.19.28.16.65-.07.9l-.52.58a6.4 6.4 0 0 0 2.8 2.8l.58-.52c.25-.23.62-.26.9-.07l1.15.78c.54.37.48 1.21-.1 1.47-3.02 1.41-8.4-3.97-6.99-6.99Z"
          />
        </svg>
      );
    case "email":
      return (
        <svg {...common}>
          <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#fff" />
          <rect x="4.6" y="6.6" width="2.9" height="10.8" fill="#4285F4" />
          <rect x="16.5" y="6.6" width="2.9" height="10.8" fill="#34A853" />
          <path fill="#EA4335" d="M7.5 6.6 12 10.3l4.5-3.7v3.9L12 14 7.5 10.5V6.6Z" />
        </svg>
      );
  }
}

// Editing app logo marks (brand colors + letterforms) for the
// Editing & Color Grading tools chips.
export type EditingTool = "lightroom" | "photoshop" | "snapseed" | "picsart";

export function ToolIcon({
  tool,
  size = 24,
  className = "",
}: {
  tool: EditingTool;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": true as const,
    focusable: false as const,
  };
  if (tool === "picsart") {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id="picsart-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00C4CC" />
            <stop offset="45%" stopColor="#7D2AE8" />
            <stop offset="100%" stopColor="#FF6EC7" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="22" height="22" rx="5.5" fill="url(#picsart-grad)" />
        <path
          fill="#fff"
          d="M8.2 19.2V4.8h4.9c3.1 0 5.4 2 5.4 4.9 0 2.9-2.3 4.9-5.4 4.9h-2.1v4.6H8.2Zm2.8-7.1h1.9c1.5 0 2.6-1 2.6-2.4s-1.1-2.4-2.6-2.4H11v4.8Z"
        />
      </svg>
    );
  }
  if (tool === "snapseed") {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id="snapseed-leaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8BC34A" />
            <stop offset="100%" stopColor="#33691E" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="22" height="22" rx="5.5" fill="#F4F8EE" />
        <path
          fill="url(#snapseed-leaf)"
          d="M18.6 3.9c-6.9.3-12.1 4.9-13 11.6-.12.9-.05 1.9.18 2.8 1.7-5.4 5.4-9.6 10.2-11.9-4.4 3.2-7.7 7.6-9.2 12.7.6.35 1.3.55 2.1.55 6.2 0 10.9-5 11.2-11.6.06-1.35-.13-2.75-.57-4.1Z"
        />
        <path
          fill="#558B2F"
          d="M5.2 20.6c.5-4.9 3.4-9.9 8-13.4-3.9 3.9-6.2 8.5-6.7 13.4H5.2Z"
        />
      </svg>
    );
  }
  const letters = tool === "lightroom" ? "Lr" : "Ps";
  return (
    <svg {...common}>
      <rect x="1" y="1" width="22" height="22" rx="5.5" fill="#001E36" />
      <rect
        x="1"
        y="1"
        width="22"
        height="22"
        rx="5.5"
        fill="none"
        stroke="#31A8FF"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <text
        x="12"
        y="16.4"
        textAnchor="middle"
        fontFamily="Archivo, system-ui, sans-serif"
        fontSize="11.5"
        fontWeight="700"
        fill="#31A8FF"
      >
        {letters}
      </text>
    </svg>
  );
}
