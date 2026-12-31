type ArtworkVariant = 'observatory' | 'evidence' | 'correlation' | 'instrument' | 'cosmos' | 'study';

const sources = {
  observatory: 'https://wellcomecollection.org/works/ee583p8j',
  instruments: 'https://wellcomecollection.org/works/e6f2w4d7',
  astronomyLecture: 'https://wellcomecollection.org/works/gact9b4h',
  refractingTelescope: 'https://wellcomecollection.org/works/tbvra27u',
  greenwichTelescope: 'https://wellcomecollection.org/works/gbfjw6hg',
  venusTransit: 'https://wellcomecollection.org/works/rv4bjq8r',
  reflectingTelescope: 'https://wellcomecollection.org/works/vfhk9p3h',
  hooke: 'https://commons.wikimedia.org/wiki/File:RobertHookeMicrographia1665.jpg',
  micrographia: 'https://commons.wikimedia.org/wiki/File:Micrographia_Schem_11.jpg',
  nasa: 'https://science.nasa.gov/image-detail/hubble_ultra_deep_field_stsci-prc04-07a/'
};

const images = {
  observatory: {
    primary: 'https://iiif.wellcomecollection.org/image/V0014324/full/full/0/default.jpg',
    primaryAlt: 'An eighteenth-century etching of the Royal Observatory in Paris, with astronomers and measuring instruments in the foreground.',
    primarySource: sources.observatory,
    secondary: 'https://iiif.wellcomecollection.org/image/V0024834/full/full/0/default.jpg',
    secondaryAlt: 'An engraving from 1748 showing an astronomer explaining the sciences of geography and astronomy to a group of scholars.',
    secondarySource: sources.astronomyLecture,
    credit: 'Royal Observatory, Paris · Astronomy lecture, 1748 · Wellcome Collection · Public Domain Mark'
  },
  evidence: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg',
    primaryAlt: 'Robert Hooke’s 1665 engraved study of microscopic structures.',
    primarySource: sources.hooke,
    secondary: 'https://iiif.wellcomecollection.org/image/V0024716/full/full/0/default.jpg',
    secondaryAlt: 'An engraved study of a large refracting telescope.',
    secondarySource: sources.refractingTelescope,
    credit: 'Robert Hooke, Micrographia, 1665 · Refracting telescope engraving · Public domain / Wellcome Collection'
  },
  correlation: {
    primary: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Micrographia_Schem_11.jpg',
    primaryAlt: 'An engraved plate from Robert Hooke’s Micrographia documenting the structure of a natural specimen.',
    primarySource: sources.micrographia,
    secondary: 'https://iiif.wellcomecollection.org/image/V0024764/full/full/0/default.jpg',
    secondaryAlt: 'A coloured wood engraving of the large telescope at Greenwich Observatory.',
    secondarySource: sources.greenwichTelescope,
    credit: 'Robert Hooke, Micrographia, 1665 · Greenwich Observatory engraving · Public domain / Wellcome Collection'
  },
  instrument: {
    primary: 'https://iiif.wellcomecollection.org/image/V0007542/full/full/0/default.jpg',
    primaryAlt: 'An 1835 lithograph assembling astronomical, optical and scientific instruments with books and natural-history objects.',
    primarySource: sources.instruments,
    secondary: 'https://iiif.wellcomecollection.org/image/V0024771/full/full/0/default.jpg',
    secondaryAlt: 'An engraving of an observatory telescope and an astronomer recording the transit of Venus.',
    secondarySource: sources.venusTransit,
    credit: 'J.-B.-J. Jorand, 1835 · James Basire, transit of Venus · Wellcome Collection · Public Domain Mark'
  },
  cosmos: {
    primary: 'https://science.nasa.gov/wp-content/uploads/2023/04/hubble_ultra_deep_field_stsci-prc04-07a-jpg.webp',
    primaryAlt: 'The Hubble Ultra Deep Field, showing galaxies at a range of distances and stages of development.',
    primarySource: sources.nasa,
    secondary: 'https://iiif.wellcomecollection.org/image/V0024709/full/full/0/default.jpg',
    secondaryAlt: 'An engraving of a reflecting telescope and an apparatus for observing the transit of Venus.',
    secondarySource: sources.reflectingTelescope,
    credit: 'NASA / ESA · Hubble Ultra Deep Field · Wellcome Collection · Public Domain Mark'
  },
  study: {
    primary: 'https://iiif.wellcomecollection.org/image/V0024834/full/full/0/default.jpg',
    primaryAlt: 'An engraving from 1748 showing an astronomer explaining geography and astronomy to a group of scholars.',
    primarySource: sources.astronomyLecture,
    secondary: 'https://iiif.wellcomecollection.org/image/V0024709/full/full/0/default.jpg',
    secondaryAlt: 'An engraving of a reflecting telescope and an apparatus for observing the transit of Venus.',
    secondarySource: sources.reflectingTelescope,
    credit: 'Astronomy lecture, 1748 · Transit of Venus instrument engraving · Wellcome Collection · Public Domain Mark'
  }
} as const;

export function ReferenceArtwork({ variant = 'observatory', className = '', showSources = true }: { variant?: ArtworkVariant; className?: string; showSources?: boolean }) {
  const art = images[variant];
  return (
    <figure className={\`vh-reference-artwork vh-reference-artwork--\${variant} \${className}\`}>
      <div className="vh-artwork-primary">
        <img src={art.primary} alt={art.primaryAlt} loading="lazy" decoding="async" />
      </div>
      <div className="vh-artwork-secondary" aria-hidden="true">
        <img src={art.secondary} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="vh-artwork-colour vh-artwork-colour--blue" aria-hidden="true" />
      <div className="vh-artwork-colour vh-artwork-colour--green" aria-hidden="true" />
      <div className="vh-artwork-mark" aria-hidden="true"><span /><span /><span /></div>
      <figcaption>
        <span>{art.credit}</span>
        {showSources ? <span><a href={art.primarySource} target="_blank" rel="noreferrer">Primary source</a> · <a href={art.secondarySource} target="_blank" rel="noreferrer">Secondary source</a></span> : null}
      </figcaption>
    </figure>
  );
}
