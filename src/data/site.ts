export interface NavItem {
  href: string;
  label: string;
}

export interface GithubStat {
  key: 'repos' | 'contributions' | 'prs' | 'stars';
  value: string;
  srLabel: string;
}

export interface SocialLink {
  id: 'linkedin' | 'scholar' | 'researchgate' | 'github' | 'discord';
  href: string;
  ariaLabel: string;
  glyphClass: string;
}

export const SITE_CONFIG = {
  name: 'Atikul Islam Munna',
  role: 'AI/ML Engineer',
  greeting: "Hi, I'm",
  tagline: 'Computer Vision ✦ LLM Systems ✦ Edge AI',
  url: 'https://aimunna.me/',
  description:
    'Atikul Islam Munna - AI-driven Software Engineer specializing in machine learning, deep learning and intelligent system design',
  ogTitle: 'Atikul Islam Munna - AI Engineer Portfolio',
  ogDescription:
    'AI Engineer portfolio featuring projects in computer vision, LLM systems, AI agents and applied ML engineering.',
  siteName: 'Atikul Islam Munna Portfolio',
  email: 'atikulxmunna@gmail.com',
  emailMeta: 'Best for opportunities, collaborations and direct conversations.',
  contactIntro:
    'Open to AI engineering roles, research collaborations and product-focused conversations. Reach out through any of the channels below.',
  githubUsername: 'atikulmunna',
  githubProfileUrl: 'https://github.com/atikulmunna',
  copyright: '© 2026 Atikul Islam Munna. All rights reserved.',
  sameAs: [
    'https://github.com/atikulmunna',
    'https://www.linkedin.com/in/aimunna',
    'https://scholar.google.com/citations?hl=en&user=SRi5CiEAAAAJ',
    'https://www.researchgate.net/profile/Atikul-Munna',
  ],
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Tools' },
  { href: '#projects', label: 'Projects' },
  { href: '#opensource', label: 'FOSS' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
];

export const GITHUB_STATS: readonly GithubStat[] = [
  { key: 'repos', value: '64', srLabel: 'public repositories' },
  { key: 'contributions', value: '3.7k', srLabel: 'contributions in the last year' },
  { key: 'prs', value: '250', srLabel: 'pull requests' },
  { key: 'stars', value: '167', srLabel: 'stars earned' },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/aimunna',
    ariaLabel: 'Open LinkedIn profile',
    glyphClass: 'contact-icon-link__glyph--linkedin',
  },
  {
    id: 'scholar',
    href: 'https://scholar.google.com/citations?hl=en&user=SRi5CiEAAAAJ',
    ariaLabel: 'Open Google Scholar profile',
    glyphClass: 'contact-icon-link__glyph--scholar',
  },
  {
    id: 'researchgate',
    href: 'https://www.researchgate.net/profile/Atikul-Munna?ev=hdr_xprf',
    ariaLabel: 'Open ResearchGate profile',
    glyphClass: 'contact-icon-link__glyph--researchgate',
  },
  {
    id: 'github',
    href: 'https://github.com/atikulmunna',
    ariaLabel: 'Open GitHub profile',
    glyphClass: 'contact-icon-link__glyph--github',
  },
  {
    id: 'discord',
    href: 'https://discord.gg/WhGUME8YGd',
    ariaLabel: 'Join Discord server',
    glyphClass: 'contact-icon-link__glyph--discord',
  },
];
