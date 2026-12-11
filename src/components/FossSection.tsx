import React from 'react';
import { FOSS_CONTRIBUTIONS } from '@/data/foss';
import { GithubIcon } from './Icons';

export function FossSection() {
  return (
    <section className="section section--light" id="opensource">
      <div className="section__container">
        <h2 className="section__title">FOSS Contributions</h2>
        <div className="section__content">
          <div className="oss-list">
            {FOSS_CONTRIBUTIONS.map((item) => (
              <article key={item.repo} className="oss-item">
                <a
                  className="oss-item__repo"
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener"
                  aria-label={item.ariaLabel}
                >
                  <GithubIcon className="oss-item__repo-icon" size={20} />
                  <span>{item.repo}</span>
                </a>
                <p className="oss-item__summary">
                  {item.summary.map((seg, idx) =>
                    seg.code ? (
                      <code key={idx}>{seg.text}</code>
                    ) : (
                      <React.Fragment key={idx}>{seg.text}</React.Fragment>
                    )
                  )}
                </p>
                <ul className="oss-item__prs">
                  {item.prs.map((pr) => (
                    <li key={pr.number}>
                      <a
                        className={`oss-pr oss-pr--${pr.state}`}
                        href={pr.href}
                        target="_blank"
                        rel="noopener"
                        aria-label={pr.ariaLabel}
                      >
                        #{pr.number}
                        <span className="oss-pr__state">
                          {pr.state === 'merged' ? 'Merged' : 'Open'}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
