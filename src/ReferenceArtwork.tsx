import { useId } from 'react';

type ArtworkVariant = 'observatory' | 'evidence' | 'correlation' | 'instrument' | 'cosmos' | 'study' | 'timeline' | 'fault' | 'intervention' | 'composition' | 'runtime' | 'kernel' | 'formal' | 'memory';

const captions: Record<ArtworkVariant, string> = {
  observatory:'REPRESENTATION / STRUCTURE', evidence:'EVIDENCE / PROVENANCE',
  correlation:'RELATION / DEPENDENCE', instrument:'ACTION / VERIFICATION',
  cosmos:'GENERALISATION / TRANSFER', study:'INQUIRY / EXPERIMENT',
  timeline:'TIME / REVISION', fault:'FAULT / RECOVERY',
  intervention:'CONTROL / OUTCOME', composition:'COMPOSITION / TRANSFER',
  runtime:'PROTOCOL / EXECUTION', kernel:'TASK / DEPENDENCY',
  formal:'STATE / INVARIANT', memory:'MEMORY / RETRIEVAL'
};

const palettes: Record<ArtworkVariant, { ground:string; paper:string; ink:string; accent:string; muted:string }> = {
  observatory:{ground:'#C0C29D',paper:'#F6F3E8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  evidence:{ground:'#C0C29D',paper:'#F6F3E8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  correlation:{ground:'#C0C29D',paper:'#F6F3E8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  instrument:{ground:'#C0C29D',paper:'#F6F3E8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  cosmos:{ground:'#C0C29D',paper:'#F6F3E8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  study:{ground:'#C0C29D',paper:'#F6F3E8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  timeline:{ground:'#C0C29D',paper:'#F6F3E8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  fault:{ground:'#C0C29D',paper:'#F6F3E8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  intervention:{ground:'#C0C29D',paper:'#f7f1e8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  composition:{ground:'#C0C29D',paper:'#f6f2e8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  runtime:{ground:'#C0C29D',paper:'#F6F3E8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  kernel:{ground:'#C0C29D',paper:'#f6f1e8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  formal:{ground:'#C0C29D',paper:'#F6F3E8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'},
  memory:{ground:'#e8e0d6',paper:'#f7f1e8',ink:'#2A4343',accent:'#D35E36',muted:'#416B66'}
};

function Scene({variant,ink,accent,muted}:{variant:ArtworkVariant;ink:string;accent:string;muted:string}) {
  const line = {fill:'none' as const,stroke:ink,strokeWidth:1.4};
  switch (variant) {
    case 'observatory': return <g><path d="M170 315 C185 250 208 177 306 116 C397 170 426 247 445 315Z" fill={muted} stroke={ink}/><path d="M205 315 C221 250 249 193 306 157 C363 193 391 250 407 315 M306 116 V315 M190 258 H423 M226 205 H386 M258 164 H354" {...line}/><path d="M176 315 H438 M216 331 H398" stroke={accent} strokeWidth="5"/><circle cx="306" cy="232" r="37" fill={accent}/><circle cx="306" cy="232" r="17" fill="#F1D49A"/><path d="M306 182 V282 M256 232 H356 M271 197 L341 267 M341 197 L271 267" {...line}/></g>;
    case 'evidence': return <g><g transform="rotate(-5 300 220)"><rect x="142" y="92" width="310" height="252" fill="#F6F3E8" stroke={ink}/><rect x="162" y="112" width="270" height="212" fill="none" stroke={muted}/><text x="180" y="142" fill={ink} fontSize="10" letterSpacing="2">SOURCE RECORD / 04</text>{[0,1,2,3,4,5].map(i=><g key={i}><path d={'M180 '+(171+i*23)+' H'+(390-(i%2)*32)} stroke={ink} strokeWidth="2" opacity=".55"/><path d={'M180 '+(178+i*23)+' H'+(300+(i%3)*18)} stroke={muted}/></g>)}<circle cx="372" cy="280" r="25" fill={accent}/><path d="M360 280 l9 9 17 -21" stroke="#F6F3E8" strokeWidth="3" fill="none"/></g><path d="M110 365 L238 300 L284 352 L404 286 L516 348" stroke={ink} fill="none" strokeWidth="1.5"/></g>;
    case 'correlation': return <g><path d="M306 220 L175 125 M306 220 L440 125 M306 220 L168 322 M306 220 L446 322" stroke={ink} strokeWidth="2" fill="none"/><g fill={muted} stroke={ink} strokeWidth="1.5"><circle cx="306" cy="220" r="69"/><circle cx="175" cy="125" r="43"/><circle cx="440" cy="125" r="43"/><circle cx="168" cy="322" r="43"/><circle cx="446" cy="322" r="43"/></g><g fill={accent}><circle cx="306" cy="220" r="18"/><circle cx="175" cy="125" r="8"/><circle cx="440" cy="125" r="8"/><circle cx="168" cy="322" r="8"/><circle cx="446" cy="322" r="8"/></g><path d="M241 220 H371 M306 155 V285" stroke="#f6f1e8"/></g>;
    case 'instrument': return <g><path d="M185 312 L306 94 L427 312Z" fill={muted} stroke={ink}/><path d="M185 312 H427 M306 94 V312 M238 218 H374" {...line}/><circle cx="306" cy="218" r="64" fill="#F6F3E8" stroke={ink}/><circle cx="306" cy="218" r="43" fill="none" stroke={accent} strokeWidth="8"/><circle cx="306" cy="218" r="12" fill={accent}/><path d="M306 154 V282 M242 218 H370 M261 173 L351 263 M351 173 L261 263" {...line}/></g>;
    case 'cosmos': return <g><g fill="none" stroke={ink} opacity=".75"><ellipse cx="306" cy="220" rx="190" ry="77" transform="rotate(-28 306 220)"/><ellipse cx="306" cy="220" rx="190" ry="77" transform="rotate(31 306 220)"/><ellipse cx="306" cy="220" rx="190" ry="77" transform="rotate(88 306 220)"/><ellipse cx="306" cy="220" rx="124" ry="52" transform="rotate(12 306 220)"/></g><circle cx="306" cy="220" r="59" fill={muted} stroke={ink}/><circle cx="306" cy="220" r="27" fill={accent}/><g fill={ink}><circle cx="133" cy="130" r="5"/><circle cx="484" cy="139" r="4"/><circle cx="465" cy="330" r="6"/><circle cx="146" cy="322" r="4"/></g></g>;
    case 'study': return <g><path d="M154 326 C179 246 210 135 306 112 C403 139 448 226 443 306 C390 353 234 372 154 326Z" fill={muted} stroke={ink}/><path d="M195 292 C242 255 229 194 287 164 C351 131 408 190 395 247 C382 299 320 323 271 289" {...line}/><path d="M218 279 C262 252 263 202 303 185 C346 168 378 207 367 243" stroke={accent} strokeWidth="8" fill="none"/><circle cx="306" cy="235" r="13" fill={accent}/></g>;
    case 'timeline': return <g><path d="M102 222 H510" stroke={ink} strokeWidth="2"/><path d="M102 222 H510" stroke={muted} strokeWidth="12" opacity=".6"/>{[150,306,462].map((x,i)=><g key={x}><circle cx={x} cy="222" r={i===1?52:37} fill={i===1?muted:'#f6f1e8'} stroke={ink} strokeWidth="1.6"/><circle cx={x} cy="222" r={i===1?16:11} fill={accent}/><path d={'M'+x+' '+(i===1?168:185)+' V'+(i===1?115:137)} stroke={ink}/></g>)}</g>;
    case 'fault': return <g><path d="M130 140 L274 220 L405 140 L500 224 L405 318 L274 220 L160 320" stroke={ink} strokeWidth="2" fill="none"/><g fill={muted} stroke={ink} strokeWidth="1.5"><circle cx="130" cy="140" r="34"/><circle cx="274" cy="220" r="48"/><circle cx="405" cy="140" r="34"/><circle cx="500" cy="224" r="34"/><circle cx="405" cy="318" r="34"/><circle cx="160" cy="320" r="34"/></g><path d="M302 190 L346 250 M346 190 L302 250" stroke={accent} strokeWidth="7"/><path d="M276 276 L276 340 L405 340" stroke={accent} strokeWidth="2" strokeDasharray="6 6" fill="none"/></g>;
    case 'intervention': return <g><circle cx="306" cy="220" r="128" fill="none" stroke={ink}/><circle cx="306" cy="220" r="91" fill={muted} stroke={ink}/><circle cx="306" cy="220" r="43" fill={accent}/><path d="M306 92 V145 M434 220 H381 M306 348 V295 M178 220 H231" stroke={accent} strokeWidth="9"/><path d="M306 145 C360 145 381 166 381 220 C381 274 360 295 306 295 C252 295 231 274 231 220 C231 166 252 145 306 145Z" fill="none" stroke="#F6F3E8" strokeWidth="2"/><path d="M306 177 V263 M263 220 H349" {...line}/></g>;
    case 'composition': return <g><g stroke={ink} strokeWidth="1.4"><rect x="146" y="122" width="112" height="112" fill={muted}/><rect x="270" y="122" width="112" height="112" fill="#F6F3E8"/><rect x="394" y="122" width="82" height="112" fill={muted}/><rect x="208" y="258" width="112" height="112" fill="#F6F3E8"/><rect x="332" y="258" width="112" height="112" fill={muted}/></g><path d="M202 178 H326 V314 H388" stroke={accent} strokeWidth="8" fill="none"/><circle cx="202" cy="178" r="9" fill={accent}/><circle cx="388" cy="314" r="9" fill={accent}/></g>;
    case 'runtime': return <g><g fill="#F6F3E8" stroke={ink}><rect x="140" y="160" width="290" height="190"/><rect x="170" y="130" width="290" height="190"/><rect x="200" y="100" width="290" height="190"/></g><text x="224" y="130" fill={ink} fontSize="11" letterSpacing="2">EXPERIMENT / RUN 014</text>{[0,1,2,3].map(i=><path key={i} d={'M224 '+(160+i*27)+' H'+(420-(i%2)*38)} stroke={muted} strokeWidth="5"/>)}<circle cx="374" cy="305" r="28" fill={accent}/><path d="M360 305 l10 10 19 -23" stroke="#F6F3E8" strokeWidth="3" fill="none"/></g>;
    case 'kernel': return <g><circle cx="306" cy="220" r="118" fill="none" stroke={ink}/><circle cx="306" cy="220" r="74" fill={muted} stroke={ink}/><path d="M306 102 V338 M188 220 H424 M223 137 L389 303 M389 137 L223 303" stroke={ink} fill="none"/><g fill="#F6F3E8" stroke={ink}><rect x="277" y="83" width="58" height="40"/><rect x="277" y="317" width="58" height="40"/><rect x="168" y="200" width="40" height="40"/><rect x="404" y="200" width="40" height="40"/></g><circle cx="306" cy="220" r="25" fill={accent}/></g>;
    case 'formal': return <g><path d="M306 96 L178 220 H434Z" fill={muted} stroke={ink}/><path d="M178 220 L118 344 H258Z M434 220 L354 344 H494Z" fill="#F6F3E8" stroke={ink}/><path d="M306 96 V220 M178 220 V344 M434 220 V344" stroke={ink} fill="none"/><circle cx="306" cy="96" r="12" fill={accent}/><circle cx="178" cy="220" r="9" fill={accent}/><circle cx="434" cy="220" r="9" fill={accent}/></g>;
    case 'memory': return <g><g transform="rotate(-8 280 220)"><rect x="135" y="110" width="280" height="220" fill="#F6F3E8" stroke={ink}/><text x="160" y="145" fill={ink} fontSize="10" letterSpacing="2">MEMORY INDEX / 08</text>{[0,1,2,3,4,5].map(i=><path key={i} d={'M160 '+(178+i*22)+' H'+(360-(i%2)*34)} stroke={muted} strokeWidth="4"/>)}</g><g transform="rotate(7 380 245)"><rect x="276" y="160" width="190" height="166" fill={muted} stroke={ink}/><path d="M300 197 H435 M300 224 H420 M300 251 H438 M300 278 H397" stroke={ink} strokeWidth="2" opacity=".6"/></g><circle cx="382" cy="311" r="24" fill={accent}/></g>;
  }
}

export function ReferenceArtwork({variant='observatory',className='',showSources=true}:{variant?:ArtworkVariant;className?:string;showSources?:boolean}) {
  const id = useId().replace(/:/g,'');
  const p = palettes[variant];
  return <figure className={'vh-reference-artwork vh-reference-artwork--'+variant+' '+className} aria-label={captions[variant]}>
    <svg className="vh-artwork-canvas" viewBox="0 0 620 440" role="img" aria-label={captions[variant]} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={id+'-grain'} width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".55" fill={p.ink} opacity=".2"/><circle cx="12" cy="11" r=".45" fill={p.ink} opacity=".16"/></pattern>
        <linearGradient id={id+'-wash'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p.paper}/><stop offset="1" stopColor={p.ground}/></linearGradient>
      </defs>
      <rect width="620" height="440" fill={'url(#'+id+'-wash)'}/><rect width="620" height="440" fill={'url(#'+id+'-grain)'}/>
      <path d="M0 365 C90 315 140 402 250 345 S450 305 620 355 V440 H0Z" fill={p.muted} opacity=".38"/>
      <g fill="none" stroke={p.ink} opacity=".22">{Array.from({length:18},(_,i)=><path key={i} d={'M'+(24+i*10)+' 0 C'+(90+i*8)+' 110 '+(150+i*4)+' 250 '+(220+i*3)+' 440'} strokeWidth=".7"/>)}</g>
      <g transform="translate(14 5)"><Scene variant={variant} ink={p.ink} accent={p.accent} muted={p.muted}/></g>
      <g fill="none" stroke={p.ink} opacity=".6"><path d="M36 36 H110 M36 36 V110 M584 36 H510 M584 36 V110 M36 404 H110 M36 404 V330 M584 404 H510 M584 404 V330"/></g>
      <text x="38" y="25" fill={p.ink} fontSize="9" letterSpacing="2.4">VISHN / FIELD NOTES</text>
      <text x="582" y="423" textAnchor="end" fill={p.ink} fontSize="9" letterSpacing="2">{captions[variant]}</text>
    </svg>
    <figcaption><span>ORIGINAL VISHN RESEARCH ARTWORK</span>{showSources?<span>{captions[variant]}</span>:null}</figcaption>
  </figure>;
}
