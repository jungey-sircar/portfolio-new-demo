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
  id: 'linkedin' | 'github' | 'discord' | 'whatsapp';
  href: string;
  ariaLabel: string;
  glyphClass: string;
}

export const SITE_CONFIG = {
  name: 'Erize Rai',
  role: 'IT Professional/Teacher',
  greeting: "Hi, I'm",
  tagline: 'Web/Mobile App Developer  ✦  AI/ML/DL',
  url: 'https://aimunna.me/',
  description:
    'Erize Rai - AI-driven Software Engineer specializing in machine learning, deep learning and intelligent system design',
  ogTitle: 'Erize Rai - AI Engineer Portfolio',
  ogDescription:
    'AI Engineer portfolio featuring projects in computer vision, LLM systems, AI agents and applied ML engineering.',
  siteName: 'Erize Rai Portfolio',
  email: 'voidmaneric@gmail.com',
  emailMeta: 'Best for opportunities, collaborations and direct conversations.',
  contactIntro:
    'Open to AI engineering roles, website and mobile app development, research collaborations, and product-focused conversations. Reach out through any of the channels below.',
  githubUsername: 'jungey-sircar',
  githubProfileUrl: 'https://github.com/jungey-sircar',
  cvUrl: '/assets/Erize_Rai_CV.pdf',
  cvFilename: 'Erize_Rai_CV.pdf',
  portraitUrl: '/assets/images/eric-portrait.jpg',
  copyright: '© 2026 Erize Rai. All rights reserved.',
  sameAs: [
    'https://www.linkedin.com/in/eric-rai-1ab90313b/',
    'https://github.com/jungey-sircar',
    'https://discord.com/users/1026411045440458843',
  ],
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Tools' },
  { href: '#research', label: 'Research' },
  { href: '#certifications', label: 'Certifications' },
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
    href: 'https://www.linkedin.com/in/eric-rai-1ab90313b/',
    ariaLabel: 'Open LinkedIn profile',
    glyphClass: 'contact-icon-link__glyph--linkedin',
  },
  {
    id: 'github',
    href: 'https://github.com/jungey-sircar',
    ariaLabel: 'Open GitHub profile',
    glyphClass: 'contact-icon-link__glyph--github',
  },
  {
    id: 'discord',
    href: 'https://discord.com/users/1026411045440458843',
    ariaLabel: 'Open Discord profile',
    glyphClass: 'contact-icon-link__glyph--discord',
  },
  {
    id: 'whatsapp',
    href: 'https://wa.me/9779804313364',
    ariaLabel: 'Chat on WhatsApp',
    glyphClass: 'contact-icon-link__glyph--whatsapp',
  },
];
