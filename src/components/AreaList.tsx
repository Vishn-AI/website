import { useState } from 'react';
import { areas } from '../data/research';

export function AreaList() {
  const [active, setActive] = useState(0);
  return <div className="areas">
    <ol className="area-list">
      {areas.map((a, i) => <li key={a.key} className={i === active ? 'is-active' : ''}>
        <button type="button" aria-expanded={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
          <span className="meta">{a.title}</span>
          <span className="area-q">{a.question}</span>
        </button>
        <div className="area-body"><p>{a.body}</p></div>
      </li>)}
    </ol>
    <figure className="area-figure">
      {areas.map((a, i) => <img key={a.key} src={a.image} alt="" loading="lazy" className={i === active ? 'is-active' : ''} />)}
      <figcaption className="meta">{areas[active].title} — illustrative plate</figcaption>
    </figure>
  </div>;
}
