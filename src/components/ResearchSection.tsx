import React from 'react';
import { RESEARCH_ITEMS, WORKS_IN_PROGRESS } from '@/data/research';

export function ResearchSection() {
  return (
    <section className="section section--light" id="research">
      <div className="section__container">
        <h2 className="section__title">Research &amp; Publications</h2>
        <div className="section__content">
          <div className="research-list">
            {RESEARCH_ITEMS.map((item) => (
              <article key={item.title} className="research-item card card--glass">
                <span className={`research-item__status research-item__status--${item.status}`}>
                  {item.statusLabel}
                </span>
                <h3 className="research-item__title">{item.title}</h3>
                <p className="research-item__authors">
                  {item.authors.map((seg, idx) =>
                    seg.bold ? (
                      <strong key={idx}>{seg.text}</strong>
                    ) : (
                      <React.Fragment key={idx}>{seg.text}</React.Fragment>
                    )
                  )}
                </p>
                <p className="research-item__venue">
                  <em>{item.venueName}</em>
                  {item.venueSuffix}
                </p>
                {item.link && (
                  <a
                    className="research-item__link"
                    href={item.link}
                    target="_blank"
                    rel="noopener"
                    aria-label={item.linkAriaLabel}
                  >
                    Link
                  </a>
                )}
              </article>
            ))}

            <section
              className="research-thread card card--glass"
              aria-labelledby="works-in-progress-title"
            >
              <div className="research-thread__header">
                <h3 className="research-thread__title" id="works-in-progress-title">
                  Works in Progress
                </h3>
              </div>
              <ol className="research-thread__list">
                {WORKS_IN_PROGRESS.map((text) => (
                  <li key={text} className="research-thread__item">
                    <span className="research-thread__node" aria-hidden="true" />
                    <p className="research-thread__text">{text}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
