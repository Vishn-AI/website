import { useId } from 'react';
type ArtworkVariant = 'observatory' | 'evidence' | 'correlation' | 'instrument' | 'cosmos' | 'study' | 'timeline' | 'fault' | 'intervention' | 'composition' | 'runtime' | 'kernel' | 'formal' | 'memory';
const palettes = {
  observatory: ['#c7d0ca','#b47a5c','#e8d9bd','#5b6f70'],
  evidence: ['#d4c2a9','#a66c50','#e9e4d8','#596b72'],
  correlation: ['#c7d1c9','#9e735c','#e7d6b5','#6a7a70'],
  instrument: ['#d6c4b2','#b26f52','#e8e0d2','#536b7d'],
  cosmos: ['#c9c6d4','#9b705a','#e8d9be','#5d6d85'],
  study: ['#c7d0d1','#a56d4d','#e9dfcb','#617a70'],
  timeline: ['#d4c7b4','#a56d4d','#eee4d1','#687987'],
  fault: ['#c8c8bf','#a45f50','#e9e2d6','#65706b'],
  intervention: ['#d1c6d7','#9b6e56','#e8dfcf','#5e6d81'],
  composition: ['#c7d0c6','#b07555','#e9dfcb','#6b7880'],
  runtime: ['#d1c9b8','#a56d4d','#ece5d8','#5c7270'],
  kernel: ['#c9c8d1','#9b705a','#e9e2d4','#637080'],
  formal: ['#c8d1d2','#a66e4f','#eae1d0','#5c6e7c'],
  memory: ['#d3c9bd','#a16d51','#e9dfd1','#62776f']
} as const;
const captions: Record<ArtworkVariant, string> = {
  observatory: 'REPRESENTATION / STRUCTURE',
  evidence: 'EVIDENCE / PROVENANCE',
  correlation: 'RELATION / DEPENDENCE',
  instrument: 'ACTION / VERIFICATION',
  cosmos: 'GENERALISATION / TRANSFER',
  study: 'INQUIRY / EXPERIMENT',
  timeline: 'TIME / REVISION',
  fault: 'FAULT / RECOVERY',
  intervention: 'CONTROL / OUTCOME',
  composition: 'COMPOSITION / TRANSFER',
  runtime: 'PROTOCOL / EXECUTION',
  kernel: 'TASK / DEPENDENCY',
  formal: 'STATE / INVARIANT',
  memory: 'MEMORY / RETRIEVAL'
};
export function ReferenceArtwork({ variant = 'observatory', className = '', showSources = true }: { variant?: ArtworkVariant; className?: string; showSources?: boolean }) {
  const p = palettes[variant];
  const uid = useId().replace(/:/g, '');
  return <figure className={`vh-reference-artwork vh-reference-artwork--${variant} ${className}`} aria-label={captions[variant]}>
    <svg className="vh-artwork-canvas" viewBox="0 0 620 440" role="img" aria-label={captions[variant]} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${uid}-paper`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f0e7"/><stop offset="1" stopColor="#e2e0d8"/></linearGradient>
        <linearGradient id={`${uid}-stone`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p[0]}/><stop offset=".55" stopColor={p[3]}/><stop offset="1" stopColor={p[0]}/></linearGradient>
        <linearGradient id={`${uid}-copper`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d3a17b"/><stop offset=".52" stopColor={p[1]}/><stop offset="1" stopColor="#754a3a"/></linearGradient>
        <linearGradient id={`${uid}-wash`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p[2]}/><stop offset="1" stopColor="#d5d4cc"/></linearGradient>
        <filter id={`${uid}-shadow`} x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="9"/><feOffset dy="10"/><feComponentTransfer><feFuncA type="linear" slope=".22"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="620" height="440" fill={`url(#${uid}-paper)`}/>
      <path d="M-30 365 C70 285 160 390 248 327 C354 250 422 320 650 254 V470 H-30Z" fill={`url(#${uid}-wash)`} opacity=".78"/>
      <g fill="none" stroke={p[3]} opacity=".35"><path d="M-20 112 C112 12 198 150 318 72 S508 28 648 116" strokeWidth="1.1"/><path d="M-20 132 C112 32 198 170 318 92 S508 48 648 136" strokeWidth=".7"/><path d="M-40 390 C92 302 174 420 310 340 S516 274 650 336" strokeWidth=".8"/></g>
      {variant === 'observatory' && <><path d="M208 294 C190 232 222 161 292 142 C350 126 403 161 414 219 C425 278 376 324 317 331 C267 337 224 324 208 294Z" fill={`url(#${uid}-stone)`}/><path d="M250 286 C232 246 250 194 289 177 C333 158 375 186 380 227 C386 270 350 300 310 305 C281 309 260 300 250 286Z" fill="none" stroke={p[3]} strokeWidth="2"/><path d="M314 169 V310 M241 239 H389 M266 190 L365 290 M365 190 L266 290" stroke={p[3]} opacity=".7"/><circle cx="314" cy="239" r="25" fill={`url(#${uid}-copper)`}/></>}
      {variant === 'evidence' && <><g transform="rotate(-9 310 220)"><rect x="174" y="110" width="280" height="218" fill={`url(#${uid}-wash)`} stroke="#3b3b36"/><rect x="194" y="130" width="240" height="178" fill="none" stroke={p[3]}/><path d="M218 164 H408 M218 190 H386 M218 216 H399 M218 242 H348" stroke="#4a4a43" strokeWidth="3" opacity=".55"/><circle cx="365" cy="270" r="23" fill={`url(#${uid}-copper)`}/><path d="M352 270 L362 280 L380 258" fill="none" stroke="#f6f1e7" strokeWidth="2.5"/></g><path d="M130 326 L230 274 L275 330 L376 274 L494 340" fill="none" stroke={p[3]} strokeWidth="2"/></>}
      {variant === 'correlation' && <><g fill={`url(#${uid}-stone)`} stroke={p[3]} strokeWidth="1.2"><circle cx="310" cy="220" r="62"/><circle cx="215" cy="160" r="39"/><circle cx="412" cy="152" r="39"/><circle cx="205" cy="294" r="42"/><circle cx="410" cy="294" r="42"/></g><g fill="none" stroke={p[1]} strokeWidth="3"><path d="M215 160 L310 220 L412 152 M310 220 L205 294 M310 220 L410 294"/></g><g fill={`url(#${uid}-copper)`}><circle cx="310" cy="220" r="9"/><circle cx="215" cy="160" r="5"/><circle cx="412" cy="152" r="5"/><circle cx="205" cy="294" r="5"/><circle cx="410" cy="294" r="5"/></g></>}
      {variant === 'instrument' && <><path d="M168 298 L286 119 L412 298 Z" fill={`url(#${uid}-stone)`} stroke={p[3]} strokeWidth="1.3"/><path d="M286 119 V298 M168 298 H412 M220 220 H352" fill="none" stroke={p[3]}/><circle cx="286" cy="220" r="44" fill="none" stroke={p[1]} strokeWidth="8"/><circle cx="286" cy="220" r="13" fill={`url(#${uid}-copper)`}/><path d="M286 176 V264 M242 220 H330 M255 189 L317 251 M317 189 L255 251" stroke="#f5f1e8" strokeWidth="1.3"/></>}
      {variant === 'cosmos' && <><g fill="none" stroke={p[3]} strokeWidth="1.1"><ellipse cx="310" cy="220" rx="175" ry="68" transform="rotate(-24 310 220)"/><ellipse cx="310" cy="220" rx="175" ry="68" transform="rotate(36 310 220)"/><ellipse cx="310" cy="220" rx="175" ry="68" transform="rotate(90 310 220)"/></g><circle cx="310" cy="220" r="56" fill={`url(#${uid}-stone)`}/><circle cx="310" cy="220" r="25" fill={`url(#${uid}-copper)`}/><g fill={p[3]}><circle cx="155" cy="139" r="5"/><circle cx="460" cy="112" r="4"/><circle cx="476" cy="302" r="6"/><circle cx="177" cy="324" r="4"/></g></>}
      {variant === 'study' && <><path d="M142 316 C180 250 180 150 255 126 C334 100 429 155 452 232 C472 300 413 348 340 347 C256 346 196 361 142 316Z" fill={`url(#${uid}-stone)`}/><path d="M195 290 C240 270 242 195 293 180 C350 164 399 207 397 253 C394 294 345 316 294 303 C256 294 229 313 195 290Z" fill="none" stroke={p[3]} strokeWidth="2"/><path d="M215 242 C250 220 261 155 310 155 C362 155 381 205 373 245 C362 291 300 320 258 281" fill="none" stroke={p[1]} strokeWidth="7" opacity=".8"/><circle cx="310" cy="236" r="13" fill={`url(#${uid}-copper)`}/></>}
      {variant === 'timeline' && <><path d="M112 220 H508" stroke={p[3]} strokeWidth="7" opacity=".35"/><path d="M112 220 H508" stroke={p[3]} strokeWidth="1.5"/><g fill={`url(#${uid}-stone)`} stroke={p[3]} strokeWidth="2"><circle cx="150" cy="220" r="31"/><circle cx="286" cy="220" r="43"/><circle cx="464" cy="220" r="31"/></g><g fill={`url(#${uid}-copper)`}><circle cx="150" cy="220" r="10"/><circle cx="286" cy="220" r="14"/><circle cx="464" cy="220" r="10"/></g><path d="M150 171 V127 M286 155 V105 M464 171 V127" stroke={p[3]} strokeWidth="1.5"/><path d="M137 127 H163 M273 105 H299 M451 127 H477" stroke={p[1]} strokeWidth="3"/></>}
      {variant === 'fault' && <><path d="M150 145 L270 220 L390 145 M270 220 L390 300 L500 220" fill="none" stroke={p[3]} strokeWidth="3"/><path d="M270 220 L335 260" stroke={p[1]} strokeWidth="4" strokeDasharray="8 8"/><g fill={`url(#${uid}-stone)`} stroke={p[3]} strokeWidth="2"><circle cx="150" cy="145" r="30"/><circle cx="270" cy="220" r="43"/><circle cx="390" cy="145" r="30"/><circle cx="390" cy="300" r="30"/><circle cx="500" cy="220" r="30"/></g><path d="M320 196 L345 244 M345 196 L320 244" stroke={p[1]} strokeWidth="6"/></>}
      {variant === 'intervention' && <><circle cx="310" cy="220" r="112" fill="none" stroke={p[3]} strokeWidth="2"/><circle cx="310" cy="220" r="78" fill={`url(#${uid}-stone)`} stroke={p[3]} strokeWidth="1.5"/><circle cx="310" cy="220" r="38" fill={`url(#${uid}-copper)`}/><path d="M310 108 V142 M422 220 H388 M310 332 V298 M198 220 H232" stroke={p[1]} strokeWidth="9"/><path d="M310 142 C370 142 388 178 388 220 C388 282 352 298 310 298 C248 298 232 262 232 220 C232 178 268 142 310 142Z" fill="none" stroke="#f7f3eb" strokeWidth="2"/></>}
      {variant === 'composition' && <><g stroke={p[3]} strokeWidth="1.5"><rect x="150" y="150" width="105" height="105" fill={`url(#${uid}-stone)`}/><rect x="260" y="150" width="105" height="105" fill={`url(#${uid}-wash)`}/><rect x="370" y="150" width="105" height="105" fill={`url(#${uid}-stone)`}/><rect x="205" y="260" width="105" height="105" fill={`url(#${uid}-wash)`}/><rect x="315" y="260" width="105" height="105" fill={`url(#${uid}-stone)`}/></g><path d="M202 202 H312 V312 H367" fill="none" stroke={p[1]} strokeWidth="8"/><circle cx="202" cy="202" r="8" fill={`url(#${uid}-copper)`}/><circle cx="367" cy="312" r="8" fill={`url(#${uid}-copper)`}/></>}
      {variant === 'runtime' && <><g fill={`url(#${uid}-stone)`} stroke={p[3]} strokeWidth="1.5"><path d="M170 150 H450 V315 H170Z"/><path d="M198 125 H478 V290 H198Z"/><path d="M226 100 H506 V265 H226Z"/></g><path d="M260 145 H468 M260 177 H440 M260 209 H462" stroke={p[3]} strokeWidth="3" opacity=".6"/><circle cx="366" cy="304" r="28" fill={`url(#${uid}-copper)`}/><path d="M352 304 L362 314 L382 291" fill="none" stroke="#f8f5ed" strokeWidth="3"/></>}
      {variant === 'kernel' && <><g fill="none" stroke={p[3]} strokeWidth="2"><path d="M310 118 V322 M208 220 H412 M238 148 L382 292 M382 148 L238 292"/><circle cx="310" cy="220" r="106"/><circle cx="310" cy="220" r="66"/></g><g fill={`url(#${uid}-stone)`} stroke={p[3]} strokeWidth="1.5"><rect x="276" y="93" width="68" height="48"/><rect x="276" y="299" width="68" height="48"/><rect x="183" y="196" width="50" height="48"/><rect x="387" y="196" width="50" height="48"/></g><circle cx="310" cy="220" r="26" fill={`url(#${uid}-copper)`}/></>}
      {variant === 'formal' && <><path d="M310 122 L205 214 H415Z" fill={`url(#${uid}-stone)`} stroke={p[3]} strokeWidth="1.5"/><path d="M205 214 L150 316 H260Z M415 214 L360 316 H470Z" fill={`url(#${uid}-wash)`} stroke={p[3]} strokeWidth="1.5"/><path d="M310 122 V214 M205 214 V316 M415 214 V316" stroke={p[3]} strokeWidth="1.5"/><circle cx="310" cy="122" r="11" fill={`url(#${uid}-copper)`}/><circle cx="205" cy="214" r="9" fill={`url(#${uid}-copper)`}/><circle cx="415" cy="214" r="9" fill={`url(#${uid}-copper)`}/></>}
      {variant === 'memory' && <><g transform="rotate(-12 300 220)"><rect x="150" y="125" width="245" height="190" fill={`url(#${uid}-stone)`} stroke={p[3]} strokeWidth="1.5"/><path d="M180 165 H360 M180 195 H330 M180 225 H350" stroke={p[3]} strokeWidth="3" opacity=".55"/></g><g transform="rotate(9 360 235)"><rect x="250" y="150" width="220" height="175" fill={`url(#${uid}-wash)`} stroke={p[3]} strokeWidth="1.5"/><path d="M280 190 H440 M280 220 H420 M280 250 H435" stroke={p[3]} strokeWidth="3" opacity=".55"/></g><circle cx="360" cy="300" r="24" fill={`url(#${uid}-copper)`}/></>}
      <g fill="none" stroke="#393a35" opacity=".5"><path d="M36 36 H110 M36 36 V110 M584 36 H510 M584 36 V110 M36 404 H110 M36 404 V330 M584 404 H510 M584 404 V330"/></g>
      <text x="38" y="25" fill="#66645d" fontSize="9" letterSpacing="2.4">VISHN / RESEARCH PLATE</text><text x="582" y="423" textAnchor="end" fill="#66645d" fontSize="9" letterSpacing="2">{captions[variant]}</text>
    </svg>
    <figcaption><span>ORIGINAL VISHN RESEARCH ARTWORK</span>{showSources ? <span>{captions[variant]}</span> : null}</figcaption>
  </figure>;
}
