import { useId } from 'react';

type PlateVariant = 'hero' | 'featured' | 'memory' | 'reasoning' | 'verification';

const studies: Record<PlateVariant, { title: string; note: string }> = {
  hero: { title: 'A study of atmosphere', note: 'FORM / MOTION / POSSIBILITY' },
  featured: { title: 'The changing horizon', note: 'FIELD STUDY / 002' },
  memory: { title: 'Layers of time', note: 'FIELD STUDY / 003' },
  reasoning: { title: 'Patterns in motion', note: 'FIELD STUDY / 004' },
  verification: { title: 'The shape of evidence', note: 'FIELD STUDY / 005' },
};

export function VishnEditorialCollage({ variant = 'hero', className = '' }: { variant?: PlateVariant; className?: string }) {
  const id = useId().replace(/:/g, '');
  const study = studies[variant];
  return (
    <figure className={`vishn-artwork vishn-artwork--${variant} ${className}`}>
      <svg className="vishn-artwork-canvas" viewBox="0 0 1200 650" role="img" aria-labelledby={`${id}-title`} preserveAspectRatio="xMidYMid slice">
        <title id={`${id}-title`}>{study.title}</title>
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9c8ae"/><stop offset=".5" stopColor="#b9b7a9"/><stop offset="1" stopColor="#778c8b"/></linearGradient>
          <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#718b8c"/><stop offset=".55" stopColor="#536f70"/><stop offset="1" stopColor="#283f43"/></linearGradient>
          <radialGradient id={`${id}-glow`}><stop stopColor="#f5e6cb" stopOpacity=".9"/><stop offset="1" stopColor="#f5e6cb" stopOpacity="0"/></radialGradient>
          <filter id={`${id}-grain`}><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .13"/></feComponentTransfer></filter>
        </defs>
        <rect width="1200" height="650" fill={`url(#${id}-sky)`}/>
        <ellipse cx="780" cy="210" rx="430" ry="300" fill={`url(#${id}-glow)`}/>
        <path d="M-80 305C120 185 205 235 335 175S555 165 650 104 900 95 1000 52 1200 42 1300-10V430H-80Z" fill="#e7ddca" opacity=".58"/>
        <path d="M-80 355C90 245 205 295 340 224S560 220 690 150 900 160 1030 103 1210 100 1300 65" fill="none" stroke="#fff2dc" strokeWidth="5" opacity=".55"/>
        <path d="M-80 390C110 310 220 345 355 292S590 270 725 220 1005 230 1300 135" fill="none" stroke="#758b86" strokeWidth="2" opacity=".62"/>
        <path d="M-60 420C155 350 270 390 420 345S710 340 850 292 1115 275 1280 220V700H-60Z" fill={`url(#${id}-sea)`}/>
        <path d="M-40 460C180 405 300 455 475 405S760 410 920 360 1150 350 1260 305" fill="none" stroke="#d7c6a9" strokeWidth="3" opacity=".72"/>
        <path d="M-40 505C160 450 290 500 455 460S760 458 930 420 1120 410 1260 385M-20 550C180 500 300 550 500 510S820 510 1010 460 1160 460 1260 440M-20 600C180 555 350 600 530 565S830 565 1010 520 1160 515 1260 500" fill="none" stroke="#e6d8c2" strokeWidth="2" opacity=".4"/>
        <path d="M130 330C250 260 320 270 390 235S525 205 600 170M610 650C670 555 730 530 780 455S890 380 960 320M710 650C770 560 820 540 865 485S970 405 1045 370" fill="none" stroke="#fff0d7" strokeWidth="1.5" opacity=".42"/>
        <g className="vishn-artwork-orbit" fill="none" stroke="#f2e4ca" opacity=".55">
          <circle cx="830" cy="270" r="178" strokeWidth="1.2"/><circle cx="830" cy="270" r="210" strokeWidth=".7" strokeDasharray="2 10"/><path d="M830 35V505M595 270H1065" strokeWidth=".7"/>
        </g>
        <rect width="1200" height="650" filter={`url(#${id}-grain)`} opacity=".26"/>
        <rect width="1200" height="650" fill="none" stroke="#f6efdf" strokeWidth="22" opacity=".3"/>
      </svg>
      <div className="vishn-artwork-index" aria-hidden="true">{study.note}</div>
      <figcaption><span className="vishn-artwork-caption-title">{study.title}</span><span className="vishn-artwork-caption-credit">ORIGINAL VISUAL STUDY · VISHN</span></figcaption>
    </figure>
  );
}
