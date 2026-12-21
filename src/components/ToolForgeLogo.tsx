interface ToolForgeLogoProps {
  variant?: 'horizontal' | 'icon';
  theme?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

export function ToolForgeMark({
  theme = 'dark',
  className = 'w-9 h-9',
}: {
  theme?: 'dark' | 'light';
  className?: string;
}) {
  const isLight = theme === 'light';
  const gearFill = isLight ? '#0B0B0B' : '#FF6A00';
  const coreFill = isLight ? '#F5F5F5' : '#0B0B0B';
  const tFill = isLight ? '#0B0B0B' : '#F5F5F5';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M27.5 3h9l1.9 6.6a23.5 23.5 0 0 1 5.1 2.1l6-3.3 6.4 6.4-3.3 6a23.5 23.5 0 0 1 2.1 5.1L61 27.5v9l-6.6 1.9a23.5 23.5 0 0 1-2.1 5.1l3.3 6-6.4 6.4-6-3.3a23.5 23.5 0 0 1-5.1 2.1L36.5 61h-9l-1.9-6.6a23.5 23.5 0 0 1-5.1-2.1l-6 3.3-6.4-6.4 3.3-6a23.5 23.5 0 0 1-2.1-5.1L3 36.5v-9l6.6-1.9a23.5 23.5 0 0 1 2.1-5.1l-3.3-6 6.4-6.4 6 3.3a23.5 23.5 0 0 1 5.1-2.1L27.5 3Z"
        fill={gearFill}
      />
      <circle cx="32" cy="32" r="20.5" fill={coreFill} />
      <circle
        cx="32"
        cy="32"
        r="18.2"
        fill="none"
        stroke="#222222"
        strokeWidth="1.2"
      />
      <path
        d="M16.5 22h16v5.2h-5.3V42h-5.4V27.2h-5.3V22Z"
        fill={tFill}
      />
      <path
        d="M34.5 22h14v5.2h-8.6v3.3h6.8v4.8h-6.8V42h-5.4V22Z"
        fill="#FF6A00"
      />
    </svg>
  );
}

export function ToolForgeLogo({
  variant = 'horizontal',
  theme = 'dark',
  showTagline = false,
  className = '',
}: ToolForgeLogoProps) {
  const isLight = theme === 'light';

  if (variant === 'icon') {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        <ToolForgeMark theme={theme} className="w-10 h-10" />
        <span className="sr-only">ToolForge</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 min-w-0 ${className}`}>
      <ToolForgeMark theme={theme} className="w-10 h-10" />
      <span className="flex flex-col min-w-0">
        <span
          className={`font-headline text-[21px] font-extrabold tracking-tight leading-none whitespace-nowrap ${
            isLight ? 'text-brand-black' : 'text-brand-white'
          }`}
        >
          TOOL<span className="text-brand-orange">FORGE</span>
        </span>
        {showTagline && (
          <span
            className={`font-label text-[10px] tracking-[0.14em] uppercase leading-none mt-1 whitespace-nowrap ${
              isLight ? 'text-light-on-surface-variant' : 'text-neutral-70'
            }`}
          >
            Power. Precision. Performance.
          </span>
        )}
      </span>
    </span>
  );
}
