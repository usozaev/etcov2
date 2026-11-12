/** Знак: буква «Э», собранная из двух штрихов — как линия на чертеже */
export function LogoMark({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg className={`logo-mark ${className}`} width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <rect className="logo-mark__frame" x="1" y="1" width="30" height="30" rx="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path className="logo-mark__e" d="M9 9.5h8.5a6.5 6.5 0 0 1 0 13H9" fill="none" stroke="var(--ochre)" strokeWidth="2.2" strokeLinecap="round" />
      <path className="logo-mark__bar" d="M12.5 16H24" fill="none" stroke="var(--ochre)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo__text" translate="no">Эталонные концессии</span>
    </span>
  );
}
