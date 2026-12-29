import React from 'react';

type PlateVariant = 'hero' | 'featured' | 'memory' | 'reasoning' | 'verification';
const plates: Record<PlateVariant, { src: string; label: string }> = {
  hero: { src: '/artwork/plate-celestial.svg', label: 'A celestial instrument study with intersecting orbital paths and measured geometry.' },
  featured: { src: '/artwork/plate-intervention.svg', label: 'A branching intervention diagram showing a system response and independent check.' },
  memory: { src: '/artwork/plate-memory.svg', label: 'A botanical and temporal study arranged as an archival scientific plate.' },
  reasoning: { src: '/artwork/plate-geometry.svg', label: 'A geometric construction with circles, projections and measured intersections.' },
  verification: { src: '/artwork/plate-verification.svg', label: 'A mechanical verification study built from balanced lines and geometric constraints.' },
};
export function VishnEditorialCollage({ variant = 'hero', className = '' }: { variant?: PlateVariant; className?: string }) {
  const plate = plates[variant];
  return <figure className={`vishn-collage vishn-collage--${variant} ${className}`} role="img" aria-label={plate.label}>
    <div className="vishn-collage-paper vishn-collage-paper--one" />
    <div className="vishn-collage-paper vishn-collage-paper--two" />
    <img className="vishn-collage-image" src={plate.src} alt="" aria-hidden="true" loading={variant === 'hero' ? 'eager' : 'lazy'} />
    <div className="vishn-collage-grid" aria-hidden="true" />
  </figure>;
}
