import React from 'react';
import { DocumentIcon, DownloadIcon } from '@/components/Icons';
import { RESEARCH_ITEMS } from '@/data/research';

export function ResearchSection() {
  return (
    <section className="section section--light" id="research">
      <div className="section__container">
        <h2 className="section__title">Research Works</h2>
        <div className="section__content">
          <div className="research-list">
            {RESEARCH_ITEMS.map((item) => (
              <article key={item.title} className="research-item card card--glass">
                <span className={`research-item__status research-item__status--${item.status}`}>
                  {item.statusLabel}
                </span>
                <h3 className="research-item__title">
                  {item.link && item.downloadFilename ? (
                    <a
                      className="research-item__title-link"
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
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
                {item.link && item.downloadFilename && (
                  <div className="research-item__actions">
                    <a
                      className="research-item__pdf-btn"
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <DocumentIcon />
                      <span>View PDF</span>
                    </a>
                    <a
                      className="research-item__pdf-btn research-item__pdf-btn--secondary"
                      href={item.link}
                      download={item.downloadFilename}
                    >
                      <DownloadIcon className="research-item__btn-icon" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                )}
                {item.link && (
                  <a
                    className="research-item__link"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.linkAriaLabel}
                  >
                    Link
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
