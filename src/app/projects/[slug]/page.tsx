import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { GithubIcon } from '@/components/Icons';
import { ProjectTopbar } from '@/components/ProjectTopbar';
import { ReadmeViewer } from '@/components/ReadmeViewer';
import { findProjectBySlug } from '@/data/projects';
import { SITE_CONFIG } from '@/data/site';
import { fetchRepoReadme } from '@/lib/github-readme';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const project = findProjectBySlug(decoded);
  if (!project) {
    return { title: `Project | ${SITE_CONFIG.name}` };
  }
  return {
    title: `${project.title} | ${SITE_CONFIG.name}`,
    description: project.description,
    robots: { index: false, follow: true },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const project = findProjectBySlug(decoded);

  if (!project) {
    notFound();
  }

  if (project.publicationSlug) {
    redirect(`/publications/${project.publicationSlug}`);
  }

  const parsedReadme = await fetchRepoReadme(project.slug);
  const githubUrl =
    project.githubUrl ||
    `https://github.com/${SITE_CONFIG.githubUsername}/${encodeURIComponent(project.slug)}`;

  return (
    <div className="project-detail-page">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      <ProjectTopbar />

      <main className="project-detail" id="main-content">
        <div className="project-detail__container">
          <Link className="project-detail__back" href="/#projects">
            <span aria-hidden="true">&larr;</span> Back to projects
          </Link>

          <div className="project-detail__head">
            <h1 className="project-detail__title">{project.title}</h1>
            <a
              href={githubUrl}
              className="btn btn--primary btn--glass project-detail__github"
              target="_blank"
              rel="noopener"
            >
              <GithubIcon size={18} />
              <span>View Code on GitHub</span>
            </a>
          </div>

          <ReadmeViewer project={project} sections={parsedReadme?.sections ?? null} />
        </div>
      </main>
    </div>
  );
}
