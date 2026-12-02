interface NourishNetLogoProps {
  variant?: "horizontal" | "icon";
  theme?: "light" | "dark";
  size?: number;
}

export function NourishNetLogo({ variant = "horizontal", theme = "light", size = 36 }: NourishNetLogoProps) {
  const isDark = theme === "dark";
  const bgFill = isDark ? "#16865A" : "#123B2A";
  const ringStroke = isDark ? "#F7F8F3" : "#B8E6C8";
  const leafFill = isDark ? "#B8E6C8" : "#16865A";
  const nodeFill = "#D6B36A";
  const wordmarkMain = isDark ? "text-[#F7F8F3]" : "text-[#123B2A]";
  const wordmarkAccent = isDark ? "text-[#B8E6C8]" : "text-[#16865A]";

  const iconMark = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="40" height="40" rx="11" fill={bgFill} />
      {/* Circular plate-inspired ring */}
      <circle cx="20" cy="20" r="12.5" stroke={ringStroke} strokeWidth="1.75" strokeDasharray="58 14" strokeLinecap="round" />
      {/* Geometric leaf */}
      <path
        d="M20 11C15.2 13.4 13.5 18.2 15.2 22.8C16.7 26.8 21.3 28.1 24.7 25.5C27.9 23.1 28.1 17.5 24.4 13.8C23.1 12.5 21.6 11.6 20 11Z"
        fill={leafFill}
      />
      <path d="M19.8 14.5V25.2" stroke="#F7F8F3" strokeWidth="1.4" strokeLinecap="round" />
      {/* Connected network nodes */}
      <path d="M12.5 14.5L16.5 17.5M27.5 14.5L23.5 17.5" stroke="#D6B36A" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="12.5" cy="14.5" r="2" fill={nodeFill} />
      <circle cx="27.5" cy="14.5" r="2" fill={nodeFill} />
      <circle cx="20" cy="9.5" r="1.6" fill={nodeFill} />
    </svg>
  );

  if (variant === "icon") return iconMark;

  return (
    <span className="inline-flex items-center gap-2.5 font-['Manrope'] font-extrabold text-xl tracking-tight select-none">
      {iconMark}
      <span className={wordmarkMain}>
        Nourish<span className={wordmarkAccent}>Net</span>
      </span>
    </span>
  );
}
