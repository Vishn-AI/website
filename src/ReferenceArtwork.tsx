type ArtworkVariant = 'observatory' | 'evidence' | 'correlation' | 'instrument' | 'cosmos';

const sources = {
  observatory: 'https://wellcomecollection.org/works/ee583p8j',
  instruments: 'https://wellcomecollection.org/works/e6f2w4d7',
  hooke: 'https://commons.wikimedia.org/wiki/File:RobertHookeMicrographia1665.jpg',
  micrographia: 'https://commons.wikimedia.org/wiki/File:Micrographia_Schem_11.jpg',
  nasa: 'https://science.nasa.gov/image-detail/hubble_ultra_deep_field_stsci-prc04-07a/'
};

const images = {
  observatory: {
    primary: 'https://iiif.wellcomecollection.org/image/V0014324/full/full/0/default.jpg',
    primaryAlt: 'An eighteenth-century etching of the Royal Observatory in Paris, with astronomers and measuring instruments in the foreground.',
    primarySource: sources.observatory,
    credit: 'Royal Observatory, Paris · Wellcome Collection · Public Domain Mark'
  },
  evidence: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg',
    primaryAlt: 'Robert Hooke’s 1665 engraved study of microscopic structures.',
    primarySource: sources.hooke,
    credit: 'Robert Hooke, Micrographia, 1665 · Public domain'
  },
  correlation: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Micrographia_Schem_11.jpg',
    primaryAlt: 'An engraved plate from Robert Hooke’s Micrographia documenting the structure of a natural specimen.',
    primarySource: sources.micrographia,
    credit: 'Robert Hooke, Micrographia, 1665 · Public domain'
  },
  instrument: {
    primary: 'https://iiif.wellcomecollection.org/image/V0007542/full/full/0/default.jpg',
    primaryAlt: 'An 1835 lithograph assembling astronomical, optical and scientific instruments with books and natural-history objects.',
    primarySource: sources.instruments,
    credit: 'J.-B.-J. Jorand, Scientific instruments and attributes of philosophy, 1835 · Wellcome Collection · Public Domain Mark'
  },
  cosmos: {
    primary: 'https://science.nasa.gov/wp-content/uploads/2023/04/hubble_ultra_deep_field_stsci-prc04-07a-jpg.webp',
    primaryAlt: 'The Hubble Ultra Deep Field, showing galaxies at a range of distances and stages of development.',
    primarySource: sources.nasa,
    credit: 'NASA / ESA · Hubble Ultra Deep Field'
  }
} as const;

export function ReferenceArtwork({ variant = 'observatory', className = '', showSources = true }: { variant?: ArtworkVariant; className?: string; showSources?: boolean }) {
  const art = images[variant];
  return (
    <figure className={`vh-reference-artwork vh-reference-artwork--${variant} ${className}`}>
      <div className="vh-artwork-primary">
        <img src={art.primary} alt={art.primaryAlt} loading="lazy" decoding="async" />
      </div>
      <figcaption>
        <span>{art.credit}</span>
        {showSources ? <span><a href={art.primarySource} target="_blank" rel="noreferrer">Image source</a></span> : null}
      </figcaption>
    </figure>
  );
}
