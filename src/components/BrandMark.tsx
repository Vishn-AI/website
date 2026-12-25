interface BrandMarkProps { size?: number; withWordmark?: boolean; dark?: boolean; }
export function BrandMark({ size = 40, withWordmark = true, dark = false }: BrandMarkProps) {
  return <span className={`brand-lockup ${dark ? 'brand-lockup-dark' : ''}`}>
    <img src="/vishn-logo.webp" width={size} height={size} alt={withWordmark ? '' : 'Vishn mark'} className="brand-image" style={{ width: size, height: size }} />
    {withWordmark && <span className="brand-wordmark" aria-label="V/SHN"><span>V</span><span className="brand-slash">/</span><span>SHN</span></span>}
  </span>;
}
