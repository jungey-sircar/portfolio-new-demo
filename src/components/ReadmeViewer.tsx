'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { ProjectItem } from '@/data/projects';
import type { ReadmeSection } from '@/lib/github-readme';
import { PortfolioImage } from './PortfolioImage';
import { ResearchArt } from './ResearchArt';

interface ReadmeViewerProps {
  project: ProjectItem;
  sections: ReadmeSection[] | null;
}

export function ReadmeViewer({ project, sections }: ReadmeViewerProps) {
  const hasReadme = Boolean(sections && sections.length > 0);
  const initialId = hasReadme ? sections![0].id : 'overview';
  const [activeId, setActiveId] = useState(initialId);
  const [navOpen, setNavOpen] = useState(false);
  const readmeRef = useRef<HTMLDivElement | null>(null);

  // Render any Mermaid blocks inside the active README section
  useEffect(() => {
    if (!hasReadme || !readmeRef.current) return;

    const mermaidNodes = Array.from(
      readmeRef.current.querySelectorAll<HTMLElement>(
        '.readme-section:not([hidden]) .mermaid:not([data-processed="true"])'
      )
    );
    if (!mermaidNodes.length) return;

    let cancelled = false;

    const renderMermaid = async () => {
      try {
        const mermaidModule = await import('mermaid');
        if (cancelled) return;
        const mermaid = mermaidModule.default;
        const isLight = document.body.classList.contains('theme-light');
        mermaid.initialize({
          startOnLoad: false,
          theme: isLight ? 'default' : 'dark',
          securityLevel: 'loose',
        });
        await mermaid.run({ nodes: mermaidNodes });
      } catch {
        // Fallback: project-detail.css renders unprocessed .mermaid blocks as clean code blocks
      }
    };

    void renderMermaid();

    return () => {
      cancelled = true;
    };
  }, [activeId, hasReadme]);

  if (!hasReadme) {
    return (
      <div className="readme">
        <div className="readme-section">
          {project.image ? (
            <p>
              <PortfolioImage
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                loading="eager"
              />
            </p>
          ) : project.researchArt ? (
            <div style={{ maxWidth: 420, marginBottom: '1.5rem' }}>
              <ResearchArt kind={project.researchArt} />
            </div>
          ) : null}

          <h2>Overview</h2>
          <p>{project.description}</p>

          {project.tags.length > 0 && (
            <>
              <h3>Technologies</h3>
              <div className="project-card__tags" style={{ paddingTop: 0, marginBottom: '1.5rem' }}>
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </>
          )}

          <p className="readme__empty">
            Full repository README documentation is hosted on GitHub. Use the button above to
            view the complete repository, source code, and setup instructions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="project-detail__layout">
      <aside className={`project-nav${navOpen ? ' is-open' : ''}`} aria-label="README sections">
        <div className="project-nav__sticky">
          <button
            type="button"
            className="project-nav__toggle"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span>Contents</span>
            <span className="project-nav__toggle-icon" aria-hidden="true" />
          </button>

          <nav className="project-nav__list">
            {sections!.map((section) => {
              const isActive = activeId === section.id;
              return (
                <React.Fragment key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={`project-nav__link${
                      section.isHome ? ' project-nav__link--home' : ''
                    }${isActive ? ' is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveId(section.id);
                      setNavOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {section.title}
                  </a>
                  {section.subsections.map((sub) => (
                    <a
                      key={`${section.id}-${sub.id}`}
                      href={`#${sub.id}`}
                      className="project-nav__link project-nav__link--sub"
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveId(section.id);
                        setNavOpen(false);
                        requestAnimationFrame(() => {
                          const target =
                            document.getElementById(sub.id) ||
                            document.getElementById(`user-content-${sub.id}`);
                          target?.scrollIntoView({ behavior: 'smooth' });
                        });
                      }}
                    >
                      {sub.title}
                    </a>
                  ))}
                </React.Fragment>
              );
            })}
          </nav>
        </div>
      </aside>

      <div ref={readmeRef} className="readme">
        {sections!.map((section) => (
          <div
            key={section.id}
            id={section.id}
            className="readme-section"
            hidden={activeId !== section.id}
            dangerouslySetInnerHTML={{ __html: section.html }}
          />
        ))}
      </div>
    </div>
  );
}
