import { SITE_CONFIG } from '@/data/site';

export interface ReadmeSubSection {
  id: string;
  title: string;
}

export interface ReadmeSection {
  id: string;
  title: string;
  html: string;
  isHome?: boolean;
  subsections: ReadmeSubSection[];
}

export interface ParsedReadme {
  sections: ReadmeSection[];
  defaultBranch: string;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/gi, "'");
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-') || 'section';
}

function rewriteRelativeUrls(html: string, repo: string, branch: string): string {
  const rawBase = `https://raw.githubusercontent.com/${SITE_CONFIG.githubUsername}/${repo}/${branch}/`;
  const blobBase = `https://github.com/${SITE_CONFIG.githubUsername}/${repo}/blob/${branch}/`;

  return html
    .replace(
      /(<img\b[^>]*\bsrc=)(["'])(?!https?:|data:|#|\/)([^"']+)\2/gi,
      (_, prefix: string, quote: string, rel: string) => {
        const clean = rel.replace(/^\.\//, '');
        return `${prefix}${quote}${rawBase}${clean}${quote}`;
      }
    )
    .replace(
      /(<a\b[^>]*\bhref=)(["'])(?!https?:|mailto:|tel:|#|\/)([^"']+)\2/gi,
      (_, prefix: string, quote: string, rel: string) => {
        const clean = rel.replace(/^\.\//, '');
        return `${prefix}${quote}${blobBase}${clean}${quote}`;
      }
    );
}

function transformMermaidBlocks(html: string): string {
  // Pattern 1: GitHub HTML API renders <div class="highlight highlight-source-mermaid"><pre>...</pre></div>
  let out = html.replace(
    /<div class="highlight highlight-source-mermaid[^"]*">\s*<pre[^>]*>([\s\S]*?)<\/pre>\s*<\/div>/gi,
    (_, inner: string) => {
      const code = decodeHtmlEntities(inner.replace(/<[^>]+>/g, '')).trim();
      return `<div class="readme-mermaid"><div class="mermaid">${code}</div></div>`;
    }
  );

  // Pattern 2: <pre lang="mermaid"><code>...</code></pre>
  out = out.replace(
    /<pre\b[^>]*lang=["']mermaid["'][^>]*>\s*(?:<code[^>]*>)?([\s\S]*?)(?:<\/code>)?\s*<\/pre>/gi,
    (_, inner: string) => {
      const code = decodeHtmlEntities(inner.replace(/<[^>]+>/g, '')).trim();
      return `<div class="readme-mermaid"><div class="mermaid">${code}</div></div>`;
    }
  );

  return out;
}

function extractSubsections(sectionHtml: string): ReadmeSubSection[] {
  const subs: ReadmeSubSection[] = [];
  const h3Regex = /<h3\b([^>]*)>([\s\S]*?)<\/h3>/gi;
  let match: RegExpExecArray | null;
  while ((match = h3Regex.exec(sectionHtml)) !== null) {
    const attrs = match[1];
    const idMatch = /\bid=(["'])([^"']+)\1/i.exec(attrs);
    const title = stripTags(match[2]);
    if (!title) continue;
    subs.push({
      id: idMatch ? idMatch[2] : slugify(title),
      title,
    });
  }
  return subs;
}

export function splitReadmeIntoSections(rawHtml: string, repo: string, branch: string): ReadmeSection[] {
  // Strip outer GitHub wrapper div if present
  let html = rawHtml.trim();
  html = html.replace(/^<div id="readme"[^>]*>\s*<article[^>]*>/i, '');
  html = html.replace(/<\/article>\s*<\/div>$/i, '');
  html = transformMermaidBlocks(rewriteRelativeUrls(html, repo, branch));

  // GitHub wraps headings in <div class="markdown-heading"><h2 ...>...</h2>...</div>
  // Normalize heading boundary markers so we can split cleanly by h2.
  const headingBoundaryRegex =
    /(?=(?:<div class="markdown-heading">\s*)?<h2\b[^>]*>[\s\S]*?<\/h2>(?:\s*<\/div>)?)/gi;

  const chunks = html.split(headingBoundaryRegex).filter((c) => c.trim().length > 0);
  const sections: ReadmeSection[] = [];
  const usedIds = new Set<string>();

  chunks.forEach((chunk, index) => {
    const h2Match = /<h2\b([^>]*)>([\s\S]*?)<\/h2>/i.exec(chunk);
    if (!h2Match || index === 0 && !chunk.trimStart().match(/^(?:<div class="markdown-heading">\s*)?<h2\b/i)) {
      sections.push({
        id: 'overview',
        title: 'Overview',
        html: chunk,
        isHome: true,
        subsections: extractSubsections(chunk),
      });
      usedIds.add('overview');
      return;
    }

    const title = stripTags(h2Match[2]) || `Section ${index + 1}`;
    const idMatch = /\bid=(["'])([^"']+)\1/i.exec(h2Match[1]);
    let id = idMatch ? idMatch[2].replace(/^user-content-/, '') : slugify(title);
    if (usedIds.has(id)) {
      id = `${id}-${index}`;
    }
    usedIds.add(id);

    sections.push({
      id,
      title,
      html: chunk,
      subsections: extractSubsections(chunk),
    });
  });

  if (sections.length === 0) {
    sections.push({
      id: 'overview',
      title: 'Overview',
      html,
      isHome: true,
      subsections: [],
    });
  }

  return sections;
}

export async function fetchRepoReadme(slug: string): Promise<ParsedReadme | null> {
  const owner = SITE_CONFIG.githubUsername;
  const headers: HeadersInit = {
    Accept: 'application/vnd.github.html+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'aimunna-portfolio-nextjs',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${encodeURIComponent(slug)}/readme`, {
      headers,
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    const html = await res.text();
    if (!html.trim()) {
      return null;
    }

    const sections = splitReadmeIntoSections(html, slug, 'HEAD');
    return { sections, defaultBranch: 'HEAD' };
  } catch {
    return null;
  }
}
