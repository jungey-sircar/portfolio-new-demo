'use client';

import React, { useState, useSyncExternalStore } from 'react';
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
} from '@/data/projects';
import { ProjectCard } from './ProjectCard';

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (callback) => {
      if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return () => {};
      }
      const mq = window.matchMedia(query);
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', callback);
        return () => mq.removeEventListener('change', callback);
      }
      mq.addListener(callback);
      return () => mq.removeListener(callback);
    },
    () =>
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia(query).matches
        : false,
    () => false
  );
}

export function ProjectsSection() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isDesktopFinePointer = useMediaQuery('(min-width: 768px) and (pointer: fine)');

  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [activeDesktopTab, setActiveDesktopTab] = useState<ProjectCategory>(
    PROJECT_CATEGORIES[0].key
  );
  const [activeMobileCategory, setActiveMobileCategory] = useState<ProjectCategory>(
    PROJECT_CATEGORIES[0].key
  );

  return (
    <section
      className={`section section--light${
        isMobile && mobileExpanded ? ' projects--mobile-expanded' : ''
      }`}
      id="projects"
    >
      <div className="section__container">
        <h2 className="section__title section__title--with-bookmark">
          <a href="#projects" className="section-bookmark" aria-label="Projects section bookmark">
            <span className="section-bookmark__icon" aria-hidden="true" />
          </a>
          <span>Projects</span>
        </h2>

        <div className="section__content">
          {/* Featured Projects */}
          <div className="projects-tier">
            <div className="projects-featured-grid">
              {FEATURED_PROJECTS.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  isMobile={isMobile}
                  isDesktopLink={isDesktopFinePointer}
                />
              ))}
            </div>
          </div>

          {/* Mobile Reveal & Category Filters */}
          <div className="projects-mobile-reveal" data-project-mobile-reveal hidden={!isMobile}>
            <button
              type="button"
              className={`projects-mobile-reveal__button${mobileExpanded ? ' is-open' : ''}`}
              data-project-mobile-reveal-toggle
              aria-expanded={mobileExpanded}
              aria-controls="projects-additional-tier"
              onClick={() => setMobileExpanded((prev) => !prev)}
            >
              <span className="projects-mobile-reveal__arrows" aria-hidden="true">
                <span>&rsaquo;</span>
                <span>&rsaquo;</span>
                <span>&rsaquo;</span>
              </span>
              <span className="projects-mobile-reveal__label">
                {mobileExpanded ? 'Hide projects' : 'More projects'}
              </span>
            </button>

            <div
              className="projects-mobile-filters"
              data-project-mobile-filters
              hidden={!isMobile || !mobileExpanded}
            >
              <div
                className="projects-mobile-filters__list"
                role="group"
                aria-label="Project categories"
              >
                {PROJECT_CATEGORIES.map((category) => (
                  <button
                    key={category.key}
                    type="button"
                    className="projects-mobile-filter"
                    data-project-mobile-filter={category.key}
                    aria-pressed={activeMobileCategory === category.key}
                    onClick={() => setActiveMobileCategory(category.key)}
                  >
                    <span className="projects-mobile-filter__check" aria-hidden="true" />
                    <span className="projects-mobile-filter__label">{category.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Projects Tier */}
          <div
            className="projects-tier"
            id="projects-additional-tier"
            data-project-additional-tier
            hidden={isMobile && !mobileExpanded}
          >
            <p className="projects-tier__eyebrow projects-tier__eyebrow--with-marker">
              <span className="projects-tier__marker" aria-hidden="true" />
              <span>Additional Projects</span>
            </p>

            {/* Desktop Tabbed Layout (>= 1024px) */}
            <div
              className={`projects-tabs${isDesktop ? ' is-enhanced' : ''}`}
              data-project-tabs
              hidden={!isDesktop}
            >
              <div
                className="projects-tabs__rail"
                role="tablist"
                aria-label="Additional project categories"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = activeDesktopTab === category.key;
                  return (
                    <button
                      key={category.key}
                      type="button"
                      className="projects-tabs__tab"
                      id={`projects-tab-${category.key}`}
                      role="tab"
                      aria-controls={`projects-panel-${category.key}`}
                      aria-selected={isActive}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveDesktopTab(category.key)}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              <div className="projects-tabs__panels">
                {PROJECT_CATEGORIES.map((category) => {
                  const items = ADDITIONAL_PROJECTS.filter((p) => p.category === category.key);
                  return (
                    <section
                      key={category.key}
                      className="projects-tabs__panel"
                      id={`projects-panel-${category.key}`}
                      role="tabpanel"
                      aria-labelledby={`projects-tab-${category.key}`}
                      hidden={activeDesktopTab !== category.key}
                    >
                      <div className="projects-grid">
                        {items.map((project) => (
                          <React.Fragment key={project.slug}>
                            {project.subgroupBefore && (
                              <div
                                className="projects-subgroup"
                                data-project-category={project.category}
                                data-project-subgroup
                              >
                                <span className="projects-subgroup__marker" aria-hidden="true" />
                                <h3 className="projects-subgroup__title">
                                  {project.subgroupBefore}
                                </h3>
                                <span className="projects-subgroup__rule" aria-hidden="true" />
                              </div>
                            )}
                            <ProjectCard
                              project={project}
                              isMobile={false}
                              isDesktopLink={isDesktopFinePointer}
                              withArchiveId={isDesktop}
                            />
                          </React.Fragment>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>

            {/* Tablet & Mobile Flat Grid (< 1024px) */}
            <div
              className="projects-grid"
              data-project-additional-grid
              hidden={isDesktop}
            >
              {ADDITIONAL_PROJECTS.map((project) => {
                const isCardHidden = isMobile && project.category !== activeMobileCategory;
                return (
                  <React.Fragment key={project.slug}>
                    {project.subgroupBefore && (
                      <div
                        className="projects-subgroup"
                        data-project-category={project.category}
                        data-project-subgroup
                        hidden={isCardHidden}
                      >
                        <span className="projects-subgroup__marker" aria-hidden="true" />
                        <h3 className="projects-subgroup__title">{project.subgroupBefore}</h3>
                        <span className="projects-subgroup__rule" aria-hidden="true" />
                      </div>
                    )}
                    <ProjectCard
                      project={project}
                      isMobile={isMobile}
                      isDesktopLink={isDesktopFinePointer}
                      hidden={isCardHidden}
                      withArchiveId={!isDesktop}
                    />
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
