import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Merriweather } from 'next/font/google';
import { SITE_CONFIG } from '@/data/site';

import '@/styles/variables.css';
import '@/styles/reset.css';
import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/components.css';
import '@/styles/glassmorphism.css';
import '@/styles/sections.css';
import '@/styles/theme-light.css';
import '@/styles/project-detail.css';
import '@/styles/publication.css';

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-merriweather',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#111111',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: `${SITE_CONFIG.name} - AI Engineer Portfolio`,
  description: SITE_CONFIG.description,
  authors: [{ name: SITE_CONFIG.name }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    title: SITE_CONFIG.ogTitle,
    description: SITE_CONFIG.ogDescription,
    url: '/',
    siteName: SITE_CONFIG.siteName,
    images: [
      {
        url: '/assets/icons/logo.png',
        alt: `${SITE_CONFIG.name} logo`,
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: SITE_CONFIG.ogTitle,
    description: SITE_CONFIG.ogDescription,
    images: ['/assets/icons/logo.png'],
  },
  icons: {
    icon: '/assets/icons/logo.png',
    apple: '/assets/icons/logo.png',
  },
};

const PRE_PAINT_HEAD_SCRIPT = `(function () {
  var STORAGE_KEY = 'portfolio-perf-mode';
  function readStore(store) {
    try {
      var v = window[store] && window[store].getItem(STORAGE_KEY);
      return v === 'lite' || v === 'full' ? v : '';
    } catch (e) { return ''; }
  }
  function writeStore(store, mode) {
    try { if (window[store]) window[store].setItem(STORAGE_KEY, mode); } catch (e) {}
  }
  function forcedProfile() {
    try {
      var value = (new URLSearchParams(window.location.search).get('perf') || '').toLowerCase();
      return value === 'lite' || value === 'full' ? value : '';
    } catch (e) { return ''; }
  }
  function autoLite() {
    var nav = typeof navigator !== 'undefined' ? navigator : {};
    var memory = Number(nav.deviceMemory || 0);
    var cores = Number(nav.hardwareConcurrency || 0);
    var saveData = Boolean(nav.connection && nav.connection.saveData);
    var smallViewport = typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 767px)').matches;
    var coarsePointer = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    var severelyLowMemory = memory > 0 && memory <= 2;
    var confirmedConstrainedMobile = smallViewport && coarsePointer && memory > 0 && memory <= 4 && cores > 0 && cores <= 4;
    return saveData || severelyLowMemory || confirmedConstrainedMobile;
  }
  var mode;
  var forced = forcedProfile();
  if (forced) { mode = forced; writeStore('localStorage', forced); }
  else if (readStore('localStorage')) { mode = readStore('localStorage'); }
  else if (readStore('sessionStorage')) { mode = readStore('sessionStorage'); }
  else { mode = autoLite() ? 'lite' : 'full'; writeStore('sessionStorage', mode); }

  window.__portfolioPerfMode = mode;
  window.__portfolioIsPerfLite = function () {
    return window.__portfolioPerfMode === 'lite' || document.documentElement.classList.contains('perf-lite');
  };
  document.documentElement.classList.toggle('perf-lite', mode === 'lite');

  if (location.pathname === '/' && 'sessionStorage' in window) {
    var KEY = 'portfolio:scrollY';
    var root = document.documentElement;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    function navType() {
      try {
        var entry = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
        if (entry && entry.type) return entry.type;
      } catch (e) {}
      return 'navigate';
    }
    var savedY = parseInt(sessionStorage.getItem(KEY) || '', 10);
    if (!(savedY > 0)) savedY = 0;
    var type = navType();
    var hasHash = !!(location.hash && location.hash.length > 1);
    if ((type === 'back_forward' || type === 'reload' || hasHash) && (savedY > 0 || hasHash)) {
      var restoreLight = false;
      try { restoreLight = localStorage.getItem('portfolio-theme') === 'light'; } catch (e) {}
      root.classList.add('js-scroll-restoring');
      if (restoreLight) root.classList.add('js-scroll-restoring--light');
      var revealed = false;
      function reveal() {
        if (revealed) return;
        revealed = true;
        root.classList.remove('js-scroll-restoring');
        root.classList.remove('js-scroll-restoring--light');
      }
      var cancelled = false;
      ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (evt) {
        window.addEventListener(evt, function () { cancelled = true; reveal(); }, { passive: true, once: true });
      });
      function computeTarget() {
        if (savedY > 0) return savedY;
        if (hasHash) {
          var el = document.getElementById(location.hash.slice(1));
          if (el) return Math.max(0, Math.round(el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0)));
        }
        return 0;
      }
      function pin(durationMs) {
        var start = performance.now();
        (function loop() {
          if (cancelled) return;
          var target = computeTarget();
          if (target <= 0) { reveal(); return; }
          window.scrollTo(0, target);
          if (Math.abs((window.scrollY || window.pageYOffset || 0) - target) <= 1) { reveal(); return; }
          if (performance.now() - start < durationMs) requestAnimationFrame(loop);
          else reveal();
        })();
      }
      function begin() { requestAnimationFrame(function () { pin(1200); }); }
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', begin);
      else begin();
      window.addEventListener('load', function () { pin(600); });
      setTimeout(reveal, 2000);
    }
  }
})();`;

const PRE_PAINT_BODY_THEME_SCRIPT = `(function () {
  try {
    if (localStorage.getItem('portfolio-theme') === 'light') {
      document.body.classList.add('theme-light');
    }
  } catch (e) {}
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    image: `${SITE_CONFIG.url}assets/icons/logo.png`,
    jobTitle: SITE_CONFIG.role,
    description:
      'AI-driven Software Engineer specializing in machine learning, deep learning and intelligent system design.',
    sameAs: SITE_CONFIG.sameAs,
  };

  return (
    <html
      lang="en"
      className={`${merriweather.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_HEAD_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_BODY_THEME_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
