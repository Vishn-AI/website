import React, { type ReactNode } from 'react';

type SectionProps = { n?: string; title?: string; id?: string };
type SectionInfo = { id: string; number: string; title: string };

export function ResearchReadingLayout({ children }: { children: ReactNode }) {
  const sections: SectionInfo[] = React.Children.toArray(children).flatMap(child => {
    if (!React.isValidElement<SectionProps>(child)) return [];
    const { n, title, id } = child.props;
    if (!title) return [];
    return [{ id: id || `section-${n || 'section'}`, number: n || '', title }];
  });

  return <div className="rp-reading-layout">
    {sections.length > 2 && <aside className="rp-toc" aria-label="On this page">
      <p>IN THIS ARTICLE</p>
      {sections.map(section => <a key={section.id} href={`#${section.id}`}>
        <span>{section.number}</span><span>{section.title}</span>
      </a>)}
    </aside>}
    <div className="rp-reading-main">{children}</div>
  </div>;
}
