import React, { type ReactNode } from 'react';

type SectionInfo = { id: string; number: string; title: string };

export function ResearchReadingLayout({ children }: { children: ReactNode }) {
  const sections: SectionInfo[] = React.Children.toArray(children)
    .filter((child): child is React.ReactElement<{ n?: string; title?: string; id?: string }> =>
      React.isValidElement(child) && Boolean(child.props.title))
    .map(child => ({
      id: child.props.id || `section-${child.props.n || 'section'}`,
      number: child.props.n || '',
      title: child.props.title || ''
    }));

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
