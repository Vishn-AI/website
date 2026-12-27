interface BrandMarkProps { size?: number; withWordmark?: boolean; dark?: boolean; }
export function BrandMark({ size = 40, withWordmark = true, dark = false }: BrandMarkProps) {
  return <span className={`brand-lockup vh-brand-lockup ${dark ? 'brand-lockup-dark' : ''}`}>
    <svg className="vh-symbol" width={size} height={size} viewBox="0 0 250 250" role="img" aria-label={withWordmark ? undefined : 'Vishn mark'} xmlns="http://www.w3.org/2000/svg">
      <path d="M38 39H61V101L125 164L189 101V39H212V117L125 194L38 117V39Z" fill="currentColor"/>
      <path d="M38 140L125 193L212 140V163L125 219L38 163V140Z" fill="currentColor"/>
    </svg>
    {withWordmark && <span className="brand-wordmark" aria-label="Vishn">VISHN</span>}
  </span>;
}
