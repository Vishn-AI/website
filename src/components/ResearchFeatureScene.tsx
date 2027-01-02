import { useEffect, useRef, useState, type PointerEvent } from 'react';

type SceneVariant = 'validity' | 'evidence' | 'provenance' | 'composition';
const descriptions: Record<SceneVariant, string> = {
  validity: 'A threshold between validation and effect: the proposal must pass through the same boundary at which the world changes.',
  evidence: 'An archival field of dated records, where later corrections alter which document can support a decision.',
  provenance: 'One upstream observation branching into many records: repetition does not create independent evidence.',
  composition: 'A sequence of simple transformations folded into a larger structure, with the hidden construction made visible.'
};

export function ResearchFeatureScene({ variant = 'validity' }: { variant?: SceneVariant }) {
  const [open, setOpen] = useState(false);
  const sceneRef = useRef<HTMLElement>(null);
  const move = (event: PointerEvent<HTMLElement>) => {
    if (!sceneRef.current || event.pointerType === 'touch') return;
    const bounds = sceneRef.current.getBoundingClientRect();
    sceneRef.current.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
    sceneRef.current.style.setProperty('--pointer-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
  };
  return <figure ref={sceneRef} className={`ar-article-image research-feature-scene scene-${variant}`} onPointerMove={move}>
    <div className="rfs-grain" aria-hidden="true"/>
    <div className="rfs-scene-art" aria-hidden="true">
      {variant === 'validity' && <svg viewBox="0 0 1100 540" role="presentation">
        <defs>
          <linearGradient id="vaultLight" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f8f0df"/><stop offset="1" stopColor="#c7ad8d"/></linearGradient>
          <linearGradient id="vaultShade" x1="0" x2="1"><stop stopColor="#8f7964"/><stop offset=".48" stopColor="#e4d4bc"/><stop offset="1" stopColor="#8c755e"/></linearGradient>
          <filter id="vaultBlur"><feGaussianBlur stdDeviation="22"/></filter>
        </defs>
        <ellipse cx="560" cy="255" rx="310" ry="190" fill="#fff4df" opacity=".65" filter="url(#vaultBlur)"/>
        <path d="M95 470V238C95 90 240 30 550 30s455 60 455 208v232" fill="none" stroke="#927d66" strokeWidth="2"/>
        <path d="M210 470V245C210 132 325 82 550 82s340 50 340 163v225" fill="none" stroke="#c1a98a" strokeWidth="18" opacity=".65"/>
        <path d="M330 470V254C330 180 402 139 550 139s220 41 220 115v216" fill="url(#vaultLight)" stroke="#8f7964" strokeWidth="2"/>
        <path d="M420 470V270C420 220 465 190 550 190s130 30 130 80v200" fill="#f8f1e5" stroke="#b79d7d" strokeWidth="2"/>
        <path d="M95 470H1005M210 420H890M330 370H770M420 320H680" stroke="#8d7965" strokeWidth="1" opacity=".48"/>
        <path d="M95 470L420 320M1005 470L680 320M210 470L420 370M890 470L680 370" stroke="#9b866f" strokeWidth="1" opacity=".45"/>
        {[160,250,850,940].map((x,i)=><g key={x} opacity=".88"><path d={`M${x} 470V${i<2?175:175}Q${x+34} 135 ${x+68} 175V470`} fill="url(#vaultShade)" stroke="#8e7963" strokeWidth="1.4"/><path d={`M${x-8} 175H${x+76}M${x-13} 470H${x+81}`} stroke="#76634f" strokeWidth="5"/><path d={`M${x+10} 194V454M${x+58} 194V454`} stroke="#f4e8d5" strokeWidth="2" opacity=".45"/></g>)}
        <path d="M550 206V465" stroke="#9c684d" strokeWidth="2" strokeDasharray="4 8"/>
        <circle cx="550" cy="211" r="7" fill="#9c684d"/><circle cx="550" cy="465" r="5" fill="#9c684d"/>
        <path d="M535 455L550 470L565 455" fill="none" stroke="#9c684d" strokeWidth="2"/>
        <text x="550" y="505" textAnchor="middle" fill="#705b48" fontSize="11" letterSpacing="4">THE EFFECT BOUNDARY</text>
      </svg>}
      {variant === 'evidence' && <svg viewBox="0 0 1100 540" role="presentation">
        <defs><linearGradient id="paperA" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fffaf0"/><stop offset="1" stopColor="#d8c5a8"/></linearGradient><linearGradient id="paperB" x1="0" x2="1"><stop stopColor="#bba88f"/><stop offset="1" stopColor="#f4e8d5"/></linearGradient></defs>
        <path d="M125 405Q280 280 435 340T740 290T1000 170" fill="none" stroke="#9c7658" strokeWidth="2" opacity=".55"/>
        {[0,1,2,3].map((n)=><g key={n} transform={`translate(${145+n*215} ${100+(n%2)*80}) rotate(${-7+n*4} 100 130)`} className={`rfs-sheet rfs-sheet-${n}`}><path d="M0 0H190L228 38V270H0Z" fill={n===3?'url(#paperB)':'url(#paperA)'} stroke="#a58e72" strokeWidth="1.4"/><path d="M190 0V38H228" fill="none" stroke="#a58e72"/><text x="18" y="34" fill="#9b674d" fontSize="9" letterSpacing="2">RECORD / 0{n+1}</text>{Array.from({length:7},(_,i)=><path key={i} d={`M18 ${70+i*23}H${i%3===0?176:198}`} stroke="#8e806d" strokeWidth="1" opacity=".5"/>)}<path d="M18 238H95" stroke="#9b674d" strokeWidth="2"/></g>)}
        <path d="M170 420C280 360 330 430 450 388S650 405 760 335 910 300 1000 215" fill="none" stroke="#a05e43" strokeWidth="2.5" strokeDasharray="5 8"/>
        <circle cx="170" cy="420" r="7" fill="#a05e43"/><circle cx="1000" cy="215" r="7" fill="#a05e43"/>
        <text x="130" y="475" fill="#6d5c49" fontSize="11" letterSpacing="3">FIRST RECEIVED</text><text x="1000" y="260" textAnchor="end" fill="#6d5c49" fontSize="11" letterSpacing="3">CORRECTED RECORD</text>
      </svg>}
      {variant === 'provenance' && <svg viewBox="0 0 1100 540" role="presentation">
        <defs><linearGradient id="cloudInk" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#eee4d2"/><stop offset="1" stopColor="#bba78d"/></linearGradient><filter id="cloudSoft"><feGaussianBlur stdDeviation="16"/></filter></defs>
        <path d="M130 210C130 155 175 126 225 140C248 78 341 70 377 132C437 122 480 170 467 222C451 267 395 280 342 266H207C160 268 130 247 130 210Z" fill="#e7d9c4" opacity=".65" filter="url(#cloudSoft)"/>
        <path d="M105 210C105 155 150 126 200 140C223 78 316 70 352 132C412 122 455 170 442 222C426 267 370 280 317 266H182C135 268 105 247 105 210Z" fill="url(#cloudInk)" stroke="#9a866d" strokeWidth="1.5"/>
        <path d="M275 268C275 320 275 350 275 390M275 315C410 315 475 340 550 390M275 315C140 315 105 340 65 390M275 315C600 300 740 340 860 390" fill="none" stroke="#a07858" strokeWidth="2" opacity=".8"/>
        {[65,275,550,860].map((x,i)=><g key={x} transform={`translate(${x-58} 380)`}><path d="M0 0H116V116H0Z" fill="#f6efe3" stroke="#9d896f"/><path d="M14 24H100M14 42H86M14 60H94M14 78H72" stroke="#b7a58e" strokeWidth="2"/><path d="M14 98H52" stroke="#9c674b" strokeWidth="2"/><text x="58" y="138" textAnchor="middle" fill="#75634e" fontSize="9" letterSpacing="1">{['SOURCE A','COPY A','COPY B','COPY C'][i]}</text></g>)}
        <path d="M490 175C590 110 685 110 770 155S925 205 1010 130" fill="none" stroke="#a05e43" strokeWidth="1.5" strokeDasharray="4 7" opacity=".8"/>
        <text x="550" y="78" fill="#6e5b47" fontSize="11" letterSpacing="3">ONE ORIGIN · MANY SURFACES</text>
      </svg>}
      {variant === 'composition' && <svg viewBox="0 0 1100 540" role="presentation">
        <defs><linearGradient id="fold" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f9f2e5"/><stop offset="1" stopColor="#c7b397"/></linearGradient></defs>
        <path d="M120 405L330 115L550 405L770 115L980 405" fill="none" stroke="#9d8265" strokeWidth="1.5"/>
        <path d="M120 405L550 405L770 115L980 405H120Z" fill="url(#fold)" opacity=".45"/>
        <path d="M330 115L550 405L770 115M330 115L120 405M770 115L980 405" fill="none" stroke="#8d745b" strokeWidth="2"/>
        <path d="M220 405L390 225L550 405L710 225L880 405" fill="none" stroke="#a66046" strokeWidth="2.2"/>
        <path d="M330 115Q550 5 770 115Q880 250 770 405Q550 510 330 405Q220 250 330 115Z" fill="none" stroke="#b39b7c" strokeWidth="1.2" strokeDasharray="5 8"/>
        <path d="M550 80V450M180 270H920" stroke="#8d7963" strokeWidth="1" opacity=".4"/>
        <circle cx="550" cy="270" r="13" fill="#a66046"/><circle cx="550" cy="270" r="34" fill="none" stroke="#a66046" strokeWidth="1.4"/>
        <text x="550" y="505" textAnchor="middle" fill="#705b48" fontSize="11" letterSpacing="4">PRIMITIVES → COMPOSITION</text>
      </svg>}
    </div>
    <div className="rfs-caption"><span>VISHN / RESEARCH FIGURE</span><span>{variant === 'validity' ? '01 — EFFECT BOUNDARY' : variant === 'evidence' ? '02 — TEMPORAL RECORD' : variant === 'provenance' ? '03 — SOURCE LINEAGE' : '04 — COMPOSITION'}</span></div>
    <button className="rfs-note-toggle" type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? 'Close figure note' : 'Read the figure'} <span aria-hidden="true">↗</span></button>
    {open && <figcaption className="rfs-note">{descriptions[variant]}</figcaption>}
  </figure>;
}

export function ResearchPageDynamics() {
  return <ResearchDynamicsObserver/>;
}

function ResearchDynamicsObserver() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('.research-paper-page');
    if (!page) return;
    const sections = Array.from(page.querySelectorAll<HTMLElement>('.rp-section'));
    const figures = Array.from(page.querySelectorAll<HTMLElement>('.research-feature-scene'));
    page.dataset.dynamicsReady = 'true';
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-in-view');
    }), { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
    sections.forEach(section => observer.observe(section));
    figures.forEach(figure => observer.observe(figure));
    return () => {
      window.removeEventListener('scroll', update);
      observer.disconnect();
      delete page.dataset.dynamicsReady;
    };
  }, []);
  return <div className="research-reading-progress" aria-hidden="true"><span style={{ width: `${progress}%` }}/></div>;
}
