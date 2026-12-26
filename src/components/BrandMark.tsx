interface BrandMarkProps { size?: number; withWordmark?: boolean; }

/** Official Vishn mark. On dark surfaces the parent sets `.on-dark`, which inverts the black mark to ivory without altering geometry. */
export function BrandMark({ size = 34, withWordmark = true }: BrandMarkProps) {
  return <span className="brand-lockup">
    <img src="/vishn-logo.png" width={size} height={size} alt={withWordmark ? '' : 'Vishn'} className="brand-image" style={{ width: size, height: size }} />
    {withWordmark && <span className="brand-wordmark" aria-label="Vishn">VISHN</span>}
  </span>;
}
