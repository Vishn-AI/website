import React, { type ReactNode, useEffect, useState } from 'react';
type SectionProps = { n?: string; title?: string; id?: string; children?: ReactNode };
type SectionInfo = { id: string; number: string; title: string };
function collectSections(nodes: ReactNode): SectionInfo[] {
  return React.Children.toArray(nodes).flatMap(node => {
    if (!React.isValidElement(node)) return [];
    if (node.type === React.Fragment) return collectSections((node.props as { children?: ReactNode }).children);
    const props = node.props as SectionProps;
    if (!props.title) return [];
    return [{ id: props.id || `section-${props.n || 'section'}`, number: props.n || '', title: props.title }];
  });
}
export function ResearchReadingLayout({ children }: { children: ReactNode }) {
  const sections = collectSections(children);
  const [active,setActive] = useState(sections[0]?.id || '');
  useEffect(() => {
    if (!sections.length) return;
    const nodes = sections.map(section => document.getElementById(section.id)).filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
      if (visible[0]?.target instanceof HTMLElement) setActive(visible[0].target.id);
    }, { rootMargin: '-12% 0px -72% 0px', threshold: 0 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [sections.map(section=>section.id).join('|')]);
  return <div className="rp-reading-layout">
    {sections.length > 2 && <aside className="rp-toc" aria-label="In this article">
      <p>IN THIS ARTICLE</p>
      <nav className="rp-toc-links">{sections.map(section => <a key={section.id} href={`#${section.id}`} className={active===section.id?'is-active':''} aria-current={active===section.id?'location':undefined}>
        <span>{section.number}</span><span>{section.title}</span>
      </a>)}</nav>
    </aside>}
    <div className="rp-reading-main">{children}</div>
  </div>;
}
