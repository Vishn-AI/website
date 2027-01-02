import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
type Entry={id:string;title:string};
export function ResearchReadingLayout({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);const [entries,setEntries]=useState<Entry[]>([]);
 useEffect(()=>{const sections=Array.from(root.current?.querySelectorAll<HTMLElement>('.rp-section')??[]);setEntries(sections.map((section,index)=>{const id=section.id||'paper-section-'+String(index+1).padStart(2,'0');section.id=id;return{id,title:section.querySelector('h2')?.textContent?.trim()||'Section '+(index+1)}}));},[]);
 return <div className="rp-reading-layout" ref={root}>{entries.length>0&&<nav className="rp-toc" aria-label="Contents"><p>CONTENTS</p>{entries.map((entry,index)=><a key={entry.id} href={'#'+entry.id}><span>{String(index+1).padStart(2,'0')}</span>{entry.title}</a>)}</nav>}<div className="rp-reading-main">{children}</div></div>;
}