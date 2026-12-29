type PlateVariant = 'hero' | 'featured' | 'memory' | 'reasoning' | 'verification';

const plates: Record<PlateVariant, { label: string; botanical: boolean; nautilus: boolean; chart: boolean }> = {
  hero: { label: 'A collage of historical botanical, natural-history and astronomical illustrations.', botanical: true, nautilus: true, chart: true },
  featured: { label: 'A natural-history illustration layered with botanical and astronomical studies.', botanical: true, nautilus: true, chart: true },
  memory: { label: 'A botanical engraving arranged as an archival paper collage.', botanical: true, nautilus: false, chart: true },
  reasoning: { label: 'An antique astronomical chart layered with a nautilus illustration.', botanical: false, nautilus: true, chart: true },
  verification: { label: 'Botanical and natural-history engravings arranged in a paper collage.', botanical: true, nautilus: true, chart: false },
};

const sources = {
  botanical: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Botanical_illustration_MET_DP875309.jpg',
  nautilus: 'https://upload.wikimedia.org/wikipedia/commons/3/36/Natural_History_-_Mollusca_-_Paper_Nautilus.png',
  chart: 'https://upload.wikimedia.org/wikipedia/commons/3/32/1852_Vuillemin_Astronomical_and_Cosmographical_Chart_-_Geographicus_-_Cosmographique-vuillemin-1852.jpg',
};

export function VishnEditorialCollage({ variant = 'hero', className = '' }: { variant?: PlateVariant; className?: string }) {
  const plate = plates[variant];
  return (
    <figure className={`vishn-collage vishn-collage--${variant} ${className}`} role="img" aria-label={plate.label}>
      <div className="vishn-collage-paper vishn-collage-paper--one" />
      <div className="vishn-collage-paper vishn-collage-paper--two" />
      {plate.chart && <img className="vishn-collage-image vishn-collage-chart" src={sources.chart} alt="" aria-hidden="true" loading={variant === 'hero' ? 'eager' : 'lazy'} />}
      {plate.botanical && <img className="vishn-collage-image vishn-collage-botanical" src={sources.botanical} alt="" aria-hidden="true" loading={variant === 'hero' ? 'eager' : 'lazy'} />}
      {plate.nautilus && <img className="vishn-collage-image vishn-collage-nautilus" src={sources.nautilus} alt="" aria-hidden="true" loading={variant === 'hero' ? 'eager' : 'lazy'} />}
      <div className="vishn-collage-grid" aria-hidden="true" />
    </figure>
  );
}
