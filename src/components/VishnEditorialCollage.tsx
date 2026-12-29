import type { CSSProperties } from 'react';

type PlateVariant = 'hero' | 'featured' | 'memory' | 'reasoning' | 'verification';

const artwork = {
  clouds: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Study_of_Cirrus_Clouds_-_Constable.jpg',
    alt: 'John Constable, Study of Cirrus Clouds, an expansive oil study of moving cloud formations.',
    title: 'Study of Cirrus Clouds',
    artist: 'John Constable · 1815',
    source: 'Victoria and Albert Museum / Wikimedia Commons · Public domain',
  },
  sea: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/5/54/Joseph_Mallord_William_Turner_%281775-1851%29_-_Seascape_with_Storm_Coming_On_-_N04445_-_National_Gallery.jpg',
    alt: 'J. M. W. Turner, Seascape with Storm Coming On, an atmospheric oil painting of sea and weather.',
    title: 'Seascape with Storm Coming On',
    artist: 'J. M. W. Turner · c. 1840',
    source: 'Tate Britain / Wikimedia Commons · Public domain',
  },
  wave: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/15/The_Great_Wave_off_Kanagawa.png',
    alt: 'Katsushika Hokusai, The Great Wave off Kanagawa, a Japanese woodblock print.',
    title: 'The Great Wave off Kanagawa',
    artist: 'Katsushika Hokusai · c. 1831',
    source: 'Wikimedia Commons · CC0',
  },
};

const variantArtwork = {
  featured: artwork.sea,
  memory: artwork.clouds,
  reasoning: artwork.wave,
  verification: artwork.sea,
};

export function VishnEditorialCollage({ variant = 'hero', className = '' }: { variant?: PlateVariant; className?: string }) {
  const compact = variant !== 'hero' && variant !== 'featured';
  const selected = variant === 'hero' ? artwork.clouds : variantArtwork[variant];
  const style = { '--plate-variant': variant } as CSSProperties;

  return (
    <figure className={`vishn-artwork vishn-artwork--${variant} ${className}`} style={style}>
      <div className="vishn-artwork-main">
        <img
          src={selected.src}
          alt={selected.alt}
          loading={compact ? 'lazy' : 'eager'}
          decoding="async"
        />
      </div>
      {variant === 'hero' && (
        <>
          <div className="vishn-artwork-inset vishn-artwork-inset--sea">
            <img src={artwork.sea.src} alt={artwork.sea.alt} loading="lazy" decoding="async" />
          </div>
          <div className="vishn-artwork-inset vishn-artwork-inset--wave">
            <img src={artwork.wave.src} alt={artwork.wave.alt} loading="lazy" decoding="async" />
          </div>
          <span className="vishn-artwork-note">STUDIES IN SCALE &amp; MOVEMENT</span>
        </>
      )}
      {variant === 'featured' && (
        <span className="vishn-artwork-note">FIELD NOTE / 001</span>
      )}
      <figcaption>
        <span className="vishn-artwork-caption-title">{selected.title}</span>
        <span className="vishn-artwork-caption-credit">{selected.artist} · {selected.source}</span>
      </figcaption>
    </figure>
  );
}
