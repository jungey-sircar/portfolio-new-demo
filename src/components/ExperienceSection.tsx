'use client';

import React, { useRef, useState } from 'react';
import { ExperienceItem, PRIMARY_TIMELINE, SECONDARY_TIMELINE } from '@/data/experience';

function ExperienceCard({
  item,
  withMarker,
}: {
  item: ExperienceItem;
  withMarker: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [panelOpenClass, setPanelOpenClass] = useState(false);
  const disclosureRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  const handleToggle = () => {
    if (!expanded) {
      if (disclosureRef.current) {
        disclosureRef.current.style.width = '';
      }
      setExpanded(true);
      requestAnimationFrame(() => {
        setPanelOpenClass(true);
      });
    } else {
      setPanelOpenClass(false);
      if (disclosureRef.current && toggleRef.current && window.innerWidth >= 768) {
        disclosureRef.current.style.width = `${Math.ceil(
          toggleRef.current.getBoundingClientRect().width
        )}px`;
      }
      setExpanded(false);
      if (disclosureRef.current) {
        disclosureRef.current.style.width = '';
      }
    }
  };

  const bullets = item.bullets ?? [];
  const hasDetails = bullets.length > 0;

  return (
    <div className="timeline-item card card--glass">
      {withMarker && <div className="timeline-marker" />}
      <div className={`timeline-content${hasDetails ? '' : ' timeline-content--meta-only'}`}>
        <div className="timeline-meta">
          <span
            className={`timeline-date ${
              item.isCurrent ? 'timeline-date--current' : 'timeline-date--past'
            }`}
          >
            {item.date}
          </span>
          <h3 className="timeline-title">{item.title}</h3>
          {item.company && <h4 className="timeline-company">{item.company}</h4>}
        </div>
        {hasDetails && (
          <div className="timeline-description">
            <div className="experience-disclosure-list">
              <section
                ref={disclosureRef}
                className={`experience-disclosure${expanded ? ' is-expanded' : ''}`}
              >
                <button
                  ref={toggleRef}
                  type="button"
                  className="experience-toggle btn btn--small btn--glass"
                  aria-expanded={expanded}
                  aria-controls={item.panelId}
                  onClick={handleToggle}
                >
                  {item.disclosureLabel ?? 'Responsibilities'}
                </button>
                <div
                  id={item.panelId}
                  className={`experience-panel${panelOpenClass ? ' is-open' : ''}`}
                  hidden={!expanded}
                >
                  <ul>
                    {bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const hasSecondary = SECONDARY_TIMELINE.length > 0;
  const primaryTimeline = (
    <div className="timeline">
      {PRIMARY_TIMELINE.map((item, idx) => (
        <React.Fragment key={item.id}>
          {idx > 0 && <div className="timeline-link" aria-hidden="true" />}
          <ExperienceCard item={item} withMarker />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <section className="section section--dark" id="experience">
      <div className="section__container">
        <h2 className="section__title">Experience</h2>
        <div className="section__content">
          {hasSecondary ? (
            <div className="experience-columns">
              {primaryTimeline}
              <div className="experience-columns__divider" aria-hidden="true" />
              <div className="timeline timeline--single">
                {SECONDARY_TIMELINE.map((item) => (
                  <ExperienceCard key={item.id} item={item} withMarker={false} />
                ))}
              </div>
            </div>
          ) : (
            primaryTimeline
          )}
        </div>
      </div>
    </section>
  );
}
