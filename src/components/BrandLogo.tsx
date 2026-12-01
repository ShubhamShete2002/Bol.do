interface BrandLogoProps {
  className?: string;
  animateDot?: boolean;
}

export function BrandLogo({ className = 'text-xl', animateDot = false }: BrandLogoProps) {
  return (
    <span
      className={`font-display font-extrabold tracking-[-0.04em] text-white inline-flex items-baseline select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <span>Bol</span>
      <span
        aria-hidden="true"
        className={`inline-block text-[#FFD600] mx-[0.01em] ${
          animateDot ? 'animate-dot-breathe' : ''
        }`}
      >
        .
      </span>
      <span>Do</span>
    </span>
  );
}
