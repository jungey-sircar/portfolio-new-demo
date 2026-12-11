'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ProjectItem } from '@/data/projects';
import { InfoIcon, LockIcon } from './Icons';
import { PortfolioImage } from './PortfolioImage';
import { ResearchArt } from './ResearchArt';

interface ProjectCardProps {
  project: ProjectItem;
  isMobile: boolean;
  isDesktopLink: boolean;
  hidden?: boolean;
  withArchiveId?: boolean;
}

function saveScrollPosition() {
  try {
    window.sessionStorage.setItem(
      'portfolio:scrollY',
      String(window.scrollY || window.pageYOffset || 0)
    );
  } catch {
    // Ignore storage failures
  }
}

export function ProjectCard({
  project,
  isMobile,
  isDesktopLink,
  hidden = false,
  withArchiveId = false,
}: ProjectCardProps) {
  const router = useRouter();
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const infoRef = useRef<HTMLDivElement | null>(null);
  const infoBtnRef = useRef<HTMLButtonElement | null>(null);
  const popId = useId();

  const detailHref = project.publicationSlug
    ? `/publications/${project.publicationSlug}`
    : `/projects/${encodeURIComponent(project.slug)}`;
  const detailLabel = project.overviewAriaLabel || `View ${project.title} overview`;

  // Close popover on outside click or Escape
  useEffect(() => {
    if (!popoverOpen) return;

    const onClickOutside = (event: MouseEvent) => {
      if (infoRef.current && !infoRef.current.contains(event.target as Node)) {
        setPopoverOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPopoverOpen(false);
      }
    };

    document.addEventListener('click', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [popoverOpen]);

  const showPopover = !project.featured && !isMobile && project.tags.length > 0;
  const showInlineTags = project.featured || isMobile;

  const navigateToDetail = () => {
    saveScrollPosition();
    router.push(detailHref);
  };

  const cardClasses = [
    'project-card',
    project.featured ? 'project-card--featured' : '',
    'card',
    'card--glass',
    'project-card--github-card',
    isDesktopLink ? 'project-card--desktop-link' : '',
    isMobile ? 'project-card--compact' : '',
    isMobile && mobileExpanded ? 'is-expanded' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      className={cardClasses}
      id={withArchiveId ? project.domId : undefined}
      data-project-category={project.category}
      data-project-archive-item={withArchiveId && project.domId ? '' : undefined}
      hidden={hidden}
      role={isDesktopLink ? 'link' : undefined}
      tabIndex={isDesktopLink ? 0 : undefined}
      aria-label={isDesktopLink ? detailLabel : undefined}
      onClick={(e) => {
        if (!isDesktopLink) return;
        const target = e.target as HTMLElement;
        if (target.closest('a, button, input, textarea, select, label, .project-card__info')) {
          return;
        }
        navigateToDetail();
      }}
      onKeyDown={(e) => {
        if (!isDesktopLink) return;
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const target = e.target as HTMLElement;
        if (target.closest('a, button, input, textarea, select, label, .project-card__info')) {
          return;
        }
        e.preventDefault();
        navigateToDetail();
      }}
    >
      {project.image ? (
        <div
          className={`project-card__image${
            project.image.contain ? ' project-card__image--contain' : ''
          }`}
        >
          {project.image.contain && (
            <PortfolioImage
              src={project.image.src}
              alt=""
              width={project.image.width}
              height={project.image.height}
              className="project-card__img-backdrop"
              ariaHidden
            />
          )}
          <PortfolioImage
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            className={project.image.upperCrop ? 'project-card__img--upper' : undefined}
          />
        </div>
      ) : project.researchArt ? (
        <ResearchArt kind={project.researchArt} />
      ) : null}

      <div className="project-card__content">
        <h3 className="project-card__title">
          {project.title}
          {project.isPrivate && (
            <span className="project-card__lock" role="img" aria-label="Private">
              <LockIcon />
            </span>
          )}
        </h3>
        <p className="project-card__description">{project.description}</p>

        <div className="project-card__tags" hidden={!showInlineTags}>
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-card__links">
          {isMobile && (
            <button
              type="button"
              className="btn btn--small btn--glass project-card__toggle"
              aria-expanded={mobileExpanded}
              onClick={() => setMobileExpanded((prev) => !prev)}
            >
              {mobileExpanded ? '- details' : '+ details'}
            </button>
          )}
          <Link
            href={detailHref}
            className="btn btn--small btn--glass"
            aria-label={detailLabel}
            onClick={saveScrollPosition}
          >
            Overview
          </Link>
        </div>
      </div>

      {!project.featured && (
        <div
          ref={infoRef}
          className={`project-card__info${popoverOpen ? ' is-tags-open' : ''}`}
          hidden={!showPopover}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setPopoverOpen(false);
              infoBtnRef.current?.focus();
            }
            e.stopPropagation();
          }}
        >
          <button
            ref={infoBtnRef}
            type="button"
            className="project-card__info-btn"
            aria-label={`Show tech stack for ${project.title}`}
            aria-expanded={popoverOpen}
            aria-controls={popId}
            onClick={(e) => {
              e.stopPropagation();
              setPopoverOpen((prev) => !prev);
            }}
          >
            <InfoIcon />
          </button>
          <div
            className="project-card__info-pop"
            id={popId}
            role="group"
            aria-label={`${project.title} tech stack`}
          >
            <div className="project-card__info-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
