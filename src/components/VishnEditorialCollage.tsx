import type { CSSProperties } from 'react';

type PlateVariant = 'hero' | 'featured' | 'memory' | 'reasoning' | 'verification';

const sources = {
  doric: 'https://upload.wikimedia.org/wikipedia/commons/a/ac/Sketch_of_a_hypotrachelium%2C_abacus%2C_echinus%2C_annulets%2C_and_scamillus.png',
  armillary: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Astronomiska_instrument%2C_armillarsf%C3%A4r%2C_Nordisk_familjebok.png',
  acanthus: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Acanthus_Leaves_Met_DP888683.jpg',
};

const credits = {
  doric: 'Architectural Drawing, 1922 · public domain',
  armillary: 'Nordisk familjebok, 1904 · public domain',
  acanthus: 'The Metropolitan Museum of Art, c. 1514–1600 · CC0',
};

export function VishnEditorialCollage({ variant = 'hero', className = '' }: { variant?: PlateVariant; className?: string }) {
  const compact = variant !== 'hero' && variant !== 'featured';
  const style = { '--plate-variant': variant } as CSSProperties;
  return (
    <figure className={`vishn-editorial-plate vishn-plate--${variant} ${className}`} style={style}>
      <div className="vishn-plate-paper" aria-hidden="true" />
      <div className="vishn-plate-grid" aria-hidden="true" />
      <div className="vishn-plate-kicker"><span>VISHN / VISUAL STUDY</span><span>{variant === 'hero' ? 'FORM & INFERENCE' : variant.toUpperCase()}</span></div>
      <div className="vishn-plate-layer vishn-plate-layer--doric">
        <img src={sources.doric} alt="Archival technical drawing of a Greek Doric column capital, with its architectural components labelled" loading={compact ? 'lazy' : 'eager'} />
      </div>
      <div className="vishn-plate-layer vishn-plate-layer--armillary">
        <img src={sources.armillary} alt="1904 engraving of an armillary sphere, a historical astronomical instrument" loading="lazy" />
      </div>
      <div className="vishn-plate-layer vishn-plate-layer--acanthus">
        <img src={sources.acanthus} alt="Sixteenth-century engraved acanthus leaves from the Metropolitan Museum of Art" loading="lazy" />
      </div>
      <svg className="vishn-plate-geometry" viewBox="0 0 720 460" fill="none" aria-hidden="true">
        <path d="M28 350C158 34 520 30 682 332" />
        <path d="M72 390C214 154 468 118 646 390" />
        <circle cx="360" cy="228" r="154" />
        <circle cx="360" cy="228" r="184" />
        <path d="M360 22V438M28 228H692M126 94L594 362M126 362L594 94" />
        <path d="M360 44L544 228L360 412L176 228Z" />
      </svg>
      <div className="vishn-plate-colour-block" aria-hidden="true" />
      <div className="vishn-plate-stamp" aria-hidden="true"><span>FIG.</span><strong>{variant === 'hero' ? '01' : variant === 'featured' ? '02' : variant === 'memory' ? '03' : variant === 'reasoning' ? '04' : '05'}</strong><i>V·SHN</i></div>
      <figcaption>
        <span>{variant === 'hero' ? 'CLASSICAL FORM / TECHNICAL ORDER' : variant === 'featured' ? 'OBSERVATION / MEMORY / PROVENANCE' : variant === 'memory' ? 'ASTRONOMICAL MODEL / MEMORY' : variant === 'reasoning' ? 'ARCHITECTURAL ORDER / REASONING' : 'NATURAL FORM / VERIFICATION'}</span>
        <span className="vishn-plate-credit">{credits.doric} · {credits.armillary} · {credits.acanthus}</span>
      </figcaption>
    </figure>
  );
}
