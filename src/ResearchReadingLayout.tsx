import React, { type ReactNode } from 'react';

type SectionProps = { n?: string; title?: string; id?: string; children?: ReactNode };
type SectionInfo = { id: string; number: string; title: string };

function collectSections(nodes: ReactNode): SectionInfo[] {
  return React.Children.toArray(nodes).flatMap(node => {
    if (!React.isValidElement(node)) return [];
    if (node.type === React.Fragment) {
      return collectSections((node.props as { children?: ReactNode }).children);
    }
    const props = node.props as SectionProps;
    if (!props.title) return [];
    return [{
      id: props.id || `section-${props.n || 'section'}`,
      number: props.n || '',
      title: props.title
    }];
  });
}

export function ResearchReadingLayout({ children }: { children: ReactNode }) {
  const sections = collectSections(children);
  return <div className="rp-reading-layout">
    {sections.length > 2 && <aside className="rp-toc" aria-label="On this page">
      <p>IN THIS ARTICLE</p>
      <div className="rp-toc-links">{sections.map(section => <a key={section.id} href={`#${section.id}`}>
        <span>{section.number}</span><span>{section.title}</span>
      </a>)}</div>
    </aside>}
    <div className="rp-reading-main">{children}</div>
  </div>;
}
