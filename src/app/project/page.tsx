import { redirect } from 'next/navigation';
import { findProjectBySlug } from '@/data/projects';

export default async function LegacyProjectRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ repo?: string }>;
}) {
  const { repo } = await searchParams;
  if (!repo) {
    redirect('/#projects');
  }

  const matched = findProjectBySlug(repo);
  if (matched?.publicationSlug) {
    redirect(`/publications/${matched.publicationSlug}`);
  }

  redirect(`/projects/${encodeURIComponent(matched ? matched.slug : repo)}`);
}
