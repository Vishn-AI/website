type ArtworkVariant = 'observatory' | 'evidence' | 'correlation' | 'instrument' | 'cosmos';

const sources = {
  observatory: 'https://commons.wikimedia.org/wiki/File:Istambul_observatory_in_1577.jpg',
  hooke: 'https://commons.wikimedia.org/wiki/File:RobertHookeMicrographia1665.jpg',
  micrographia: 'https://commons.wikimedia.org/wiki/File:Micrographia_Schem_11.jpg',
  microscope: 'https://commons.wikimedia.org/wiki/File:Microscope_by_John_Marshall_circa_1700_Wellcome_M0010946.jpg',
  nasa: 'https://science.nasa.gov/image-detail/hubble_ultra_deep_field_stsci-prc04-07a/'
};

const images = {
  observatory: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg',
    primaryAlt: 'A 1577 Ottoman miniature depicting astronomers working with observational instruments.',
    primarySource: sources.observatory,
    secondary: 'https://science.nasa.gov/wp-content/uploads/2023/04/hubble_ultra_deep_field_stsci-prc04-07a-jpg.webp',
    secondaryAlt: 'The Hubble Ultra Deep Field: a dense field of distant galaxies in different shapes and colours.',
    secondarySource: sources.nasa,
    credit: 'Ottoman observatory, 1577 · NASA/ESA Hubble Ultra Deep Field'
  },
  evidence: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg',
    primaryAlt: 'Robert Hooke’s 1665 microscopic drawing of cork cells.',
    primarySource: sources.hooke,
    secondary: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Microscope_by_John_Marshall_circa_1700_Wellcome_M0010946.jpg',
    secondaryAlt: 'An early compound microscope made by John Marshall around 1700.',
    secondarySource: sources.microscope,
    credit: 'Robert Hooke, Micrographia, 1665 · John Marshall microscope, c.1700'
  },
  correlation: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Micrographia_Schem_11.jpg',
    primaryAlt: 'A plate from Robert Hooke’s Micrographia showing the structure and texture of cork.',
    primarySource: sources.micrographia,
    secondary: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Microscope_by_John_Marshall_circa_1700_Wellcome_M0010946.jpg',
    secondaryAlt: 'An early compound microscope made by John Marshall around 1700.',
    secondarySource: sources.microscope,
    credit: 'Robert Hooke, Micrographia, 1665 · John Marshall microscope, c.1700'
  },
  instrument: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Microscope_by_John_Marshall_circa_1700_Wellcome_M0010946.jpg',
    primaryAlt: 'An early compound microscope made by John Marshall around 1700.',
    primarySource: sources.microscope,
    secondary: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg',
    secondaryAlt: 'A 1577 Ottoman miniature showing astronomers using scientific instruments.',
    secondarySource: sources.observatory,
    credit: 'John Marshall microscope, c.1700 · Ottoman observatory, 1577'
  },
  cosmos: {
    primary: 'https://science.nasa.gov/wp-content/uploads/2023/04/hubble_ultra_deep_field_stsci-prc04-07a-jpg.webp',
    primaryAlt: 'The Hubble Ultra Deep Field: a dense field of distant galaxies in different shapes and colours.',
    primarySource: sources.nasa,
    secondary: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg',
    secondaryAlt: 'A 1577 Ottoman miniature depicting astronomers working with observational instruments.',
    secondarySource: sources.observatory,
    credit: 'NASA/ESA Hubble Ultra Deep Field · Ottoman observatory, 1577'
  }
} as const;

export function ReferenceArtwork({ variant = 'observatory', className = '', showSources = true }: { variant?: ArtworkVariant; className?: string; showSources?: boolean }) {
  const art = images[variant];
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
        {showSources ? <span><a href={art.primarySource} target="_blank" rel="noreferrer">Source</a> · <a href={art.secondarySource} target="_blank" rel="noreferrer">Archive</a></span> : null}
      </figcaption>
    </figure>
  );
}
