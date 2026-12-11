import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LockIcon } from '@/components/Icons';
import { ProjectTopbar } from '@/components/ProjectTopbar';
import { PUBLICATIONS } from '@/data/publications';
import { SITE_CONFIG } from '@/data/site';

export function generateStaticParams() {
  return Object.keys(PUBLICATIONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pub = PUBLICATIONS[slug.toLowerCase()];
  if (!pub) {
    return { title: 'Publication Not Found' };
  }

  return {
    title: pub.pageTitle,
    description: pub.metaDescription,
    robots: { index: false, follow: true },
  };
}

export default async function PublicationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pub = PUBLICATIONS[slug.toLowerCase()];
  if (!pub) {
    notFound();
  }

  return (
    <div className="project-detail-page">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      <ProjectTopbar />

      <main className="project-detail" id="main-content">
        <div className="pub">
          <Link className="project-detail__back" href="/#projects">
            <span aria-hidden="true">&larr;</span> Back to projects
          </Link>

          <aside className="pub-notice" aria-label="Access restriction">
            <span className="pub-notice__icon">
              <LockIcon />
            </span>
            <div>
              <p className="pub-notice__title">Restricted while in preparation for publication</p>
              <p className="pub-notice__text">
                The source code and full write-up for this project are private until the paper is
                published. This page summarises the work in the meantime.
              </p>
            </div>
          </aside>

          <header className="pub__head">
            <p className="pub__eyebrow">{pub.eyebrow}</p>
            <h1 className="pub__title">
              {pub.title}
              <span className="pub__lock" role="img" aria-label="Private">
                <LockIcon />
              </span>
            </h1>
            <p className="pub__venue">{pub.venue}</p>
            <div className="pub__actions">
              <a
                className="btn btn--primary btn--glass"
                href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                  pub.discussSubject
                )}`}
              >
                Discuss this work
              </a>
            </div>
          </header>

          <section className="pub__section" aria-labelledby="pub-abstract">
            <h2 className="pub__heading" id="pub-abstract">
              Abstract
            </h2>
            {pub.abstract.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </section>

          <section className="pub__section" aria-labelledby={pub.approachId}>
            <h2 className="pub__heading" id={pub.approachId}>
              {pub.approachTitle}
            </h2>
            <ul className="pub__list">
              {pub.approachBullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </section>

          <section className="pub__section" aria-labelledby="pub-results">
            <h2 className="pub__heading" id="pub-results">
              {pub.resultsTitle}
            </h2>

            {pub.resultsType === 'bullets' && pub.resultsBullets && (
              <ul className="pub__list">
                {pub.resultsBullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            )}

            {pub.resultsType === 'table' && pub.resultsTable && (
              <>
                <div className="pub__table-wrap">
                  <table className="pub__table">
                    <tbody>
                      {pub.resultsTable.map((row) => (
                        <tr key={row.label}>
                          <th scope="row">{row.label}</th>
                          <td>{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {pub.resultsNote && <p className="pub__note">{pub.resultsNote}</p>}
              </>
            )}

            {pub.resultsType === 'paragraph' && pub.resultsParagraph && (
              <p>{pub.resultsParagraph}</p>
            )}
          </section>

          <section className="pub__section" aria-labelledby="pub-areas">
            <h2 className="pub__heading" id="pub-areas">
              Research areas
            </h2>
            <ul className="pub__tags">
              {pub.areas.map((area) => (
                <li key={area} className="pub__tag">
                  {area}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
