import React from 'react';
import { ExternalLinkIcon } from '@/components/Icons';
import { CERTIFICATIONS, CertificationItem } from '@/data/certifications';

function IssuerEmblem({ issuerKey }: { issuerKey: CertificationItem['issuerKey'] }) {
  if (issuerKey === 'deeplearning') {
    return (
      <svg
        className="cert-item__emblem"
        viewBox="0 0 24 24"
        width={22}
        height={22}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="13.2" r="5" />
        <circle cx="12" cy="14.2" r="2" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (issuerKey === 'udemy') {
    return (
      <svg
        className="cert-item__emblem"
        viewBox="0 0 24 24"
        width={22}
        height={22}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M8.5 7.5 12 4.5l3.5 3" />
        <path d="M7.5 10v4.8a4.5 4.5 0 0 0 9 0V10" />
      </svg>
    );
  }

  return (
    <svg
      className="cert-item__emblem"
      viewBox="0 0 24 24"
      width={22}
      height={22}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M19.2 12.2c0-.55-.05-1.08-.14-1.6H12v3.2h4.05a3.5 3.5 0 0 1-1.5 2.3v1.9h2.42c1.42-1.31 2.23-3.25 2.23-5.8Z" fill="currentColor" stroke="none" />
      <path d="M12 20c2.2 0 4.05-.73 5.4-1.98l-2.42-1.9c-.73.49-1.67.78-2.98.78-2.29 0-4.23-1.55-4.92-3.63H4.58v1.96A8 8 0 0 0 12 20Z" fill="currentColor" stroke="none" opacity={0.85} />
      <path d="M7.08 13.27a4.8 4.8 0 0 1 0-3.04V8.27H4.58a8 8 0 0 0 0 7.46l2.5-1.96Z" fill="currentColor" stroke="none" opacity={0.65} />
      <path d="M12 7.1c1.2 0 2.27.41 3.12 1.22l2.34-2.34A7.96 7.96 0 0 0 12 4a8 8 0 0 0-7.42 4.27l2.5 1.96C7.77 8.65 9.71 7.1 12 7.1Z" fill="currentColor" stroke="none" opacity={0.9} />
    </svg>
  );
}

export function CertificationsSection() {
  return (
    <section className="section section--dark" id="certifications">
      <div className="section__container">
        <h2 className="section__title">Certifications</h2>
        <div className="section__content">
          <div className="cert-list">
            {CERTIFICATIONS.map((item) => (
              <article key={item.id} className="cert-item card card--glass">
                <div className="cert-item__top">
                  <span className="cert-item__badge" aria-hidden="true">
                    <IssuerEmblem issuerKey={item.issuerKey} />
                  </span>
                  <div className="cert-item__issuer-meta">
                    <span className="cert-item__issuer">{item.issuer}</span>
                    {item.issued && <span className="cert-item__date">{item.issued}</span>}
                  </div>
                </div>
                <h3 className="cert-item__title">{item.title}</h3>
                {item.summary && <p className="cert-item__summary">{item.summary}</p>}
                {item.topics && item.topics.length > 0 && (
                  <ul
                    className="cert-item__topics"
                    aria-label={`Topics covered in ${item.title}`}
                  >
                    {item.topics.map((topic) => (
                      <li key={topic} className="cert-item__topic">
                        {topic}
                      </li>
                    ))}
                  </ul>
                )}
                {item.credentialId && (
                  <p className="cert-item__credential">
                    <span>Credential ID</span>
                    <code>{item.credentialId}</code>
                  </p>
                )}
                {item.focusArea && <span className="cert-item__focus">{item.focusArea}</span>}
                {item.credentialUrl && (
                  <div className="cert-item__actions">
                    <a
                      className="cert-item__btn"
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Show credential for ${item.title}`}
                    >
                      <span>Show credential</span>
                      <ExternalLinkIcon />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
