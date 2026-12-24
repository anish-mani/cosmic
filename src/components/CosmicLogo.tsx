interface CosmicLogoProps {
  compact?: boolean;
}

export function CosmicLogo({ compact = false }: CosmicLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="18" cy="18" r="11" stroke="#00D9FF" strokeWidth="1.5" strokeOpacity="0.85" />
        <ellipse
          cx="18"
          cy="18"
          rx="16"
          ry="5.2"
          stroke="#176BFF"
          strokeWidth="1.4"
          transform="rotate(-24 18 18)"
        />
        <path
          d="M18 9.5L19.9 16.1L26.5 18L19.9 19.9L18 26.5L16.1 19.9L9.5 18L16.1 16.1L18 9.5Z"
          fill="#F5F7FF"
        />
      </svg>
      <span
        className={`font-display font-bold tracking-[0.22em] text-[#F5F7FF] ${
          compact ? 'text-[15px]' : 'text-[17px]'
        }`}
      >
        COSMIC
      </span>
    </span>
  );
}
