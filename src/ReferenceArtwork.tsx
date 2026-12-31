type ArtworkVariant = 'observatory' | 'evidence' | 'correlation' | 'instrument';

const images = {
  observatory: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg',
    primaryAlt: 'A 1577 Ottoman miniature depicting astronomers working with observational instruments at an observatory.',
    secondary: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg',
    secondaryAlt: 'Robert Hooke’s 1665 Micrographia drawing of cork cells and a plant specimen.',
    credit: 'Ottoman observatory, 1577 · Robert Hooke, 1665'
  },
  evidence: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg',
    primaryAlt: 'Robert Hooke’s 1665 drawing of cork cells, made through a microscope.',
    secondary: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg',
    secondaryAlt: 'A 1577 Ottoman observatory miniature showing instruments and written observations.',
    credit: 'Hooke, Micrographia, 1665 · Ottoman observatory, 1577'
  },
  correlation: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Micrographia_Schem_11.jpg',
    primaryAlt: 'A plate from Robert Hooke’s Micrographia showing the texture and cellular structure of cork.',
    secondary: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg',
    secondaryAlt: 'A second historical microscopic drawing from Micrographia.',
    credit: 'Robert Hooke, Micrographia, 1665'
  },
  instrument: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg',
    primaryAlt: 'Astronomers using instruments in a historical Ottoman observatory illustration.',
    secondary: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Micrographia_Schem_11.jpg',
    secondaryAlt: 'A historical scientific plate from Micrographia.',
    credit: 'Historical scientific illustrations · public domain'
  }
} as const;

const sources = {
  observatory: 'https://commons.wikimedia.org/wiki/File:Istambul_observatory_in_1577.jpg',
  hooke: 'https://commons.wikimedia.org/wiki/File:RobertHookeMicrographia1665.jpg',
  micrographia: 'https://commons.wikimedia.org/wiki/File:Micrographia_Schem_11.jpg'
};

export function ReferenceArtwork({ variant = 'observatory', className = '', showSources = true }: { variant?: ArtworkVariant; className?: string; showSources?: boolean }) {
  const art = images[variant];
  const primarySource = variant === 'correlation' ? sources.micrographia : variant === 'evidence' ? sources.hooke : sources.observatory;
  const secondarySource = variant === 'evidence' ? sources.observatory : sources.hooke;
  return (
    <figure className={`vh-reference-artwork vh-reference-artwork--${variant} ${className}`}>
      <div className="vh-artwork-primary">
        <img src={art.primary} alt={art.primaryAlt} loading="lazy" decoding="async" />
      </div>
      <div className="vh-artwork-colour vh-artwork-colour--blue" aria-hidden="true" />
      <div className="vh-artwork-secondary">
        <img src={art.secondary} alt={art.secondaryAlt} loading="lazy" decoding="async" />
      </div>
      <div className="vh-artwork-colour vh-artwork-colour--green" aria-hidden="true" />
      <div className="vh-artwork-mark" aria-hidden="true"><span /><span /><span /></div>
      <figcaption>
        <span>{art.credit}</span>
        {showSources ? <span><a href={primarySource} target="_blank" rel="noreferrer">Source</a> · <a href={secondarySource} target="_blank" rel="noreferrer">Archive</a></span> : null}
      </figcaption>
    </figure>
  );
}
