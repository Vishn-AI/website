interface BrandMarkProps { size?: number; withWordmark?: boolean; dark?: boolean; }
export function BrandMark({ size = 30, withWordmark = true, dark = false }: BrandMarkProps) {
  return <span className={`brand-lockup ${dark ? 'brand-lockup-dark' : ''}`}>
    <img src="/vishn-logo.webp" width={size} height={size} alt="" aria-hidden="true" className="brand-image" style={{ width: size, height: size }} />
    {withWordmark && <span className="brand-wordmark" aria-label="Vishn">V/SHN</span>}
  </span>;
}
