interface BrandMarkProps { size?: number; withWordmark?: boolean; dark?: boolean; }
export function BrandMark({ size = 34, withWordmark = true, dark = false }: BrandMarkProps) {
  return <span className={`brand-lockup ${dark ? 'brand-lockup-dark' : ''}`}>
    <img src="/vishn-logo.webp" width={size} height={size} alt={withWordmark ? '' : 'Vishn AI'} className="brand-image" style={{ width: size, height: size }} />
    {withWordmark && <span className="brand-wordmark">VISHN</span>}
  </span>;
}
