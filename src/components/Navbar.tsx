'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, SITE_CONFIG } from '@/data/site';
import { DownloadIcon } from './Icons';
import { ThemeToggle } from './ThemeProvider';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLUListElement | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const settleCleanupRef = useRef<(() => void) | null>(null);

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.href === `#${activeSection}`)
  );
  const progressSteps = Math.max(NAV_ITEMS.length - 1, 1);
  const progressScale = (0.14 + (activeIndex / progressSteps) * 0.86).toFixed(3);

  const closeMobileMenu = useCallback(() => {
    setIsMenuOpen(false);
    document.body.style.overflow = '';
  }, []);

  const openMobileMenu = useCallback(() => {
    setIsMenuOpen(true);
    document.body.style.overflow = 'hidden';
    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>('.nav__link');
    if (firstLink) {
      window.setTimeout(() => firstLink.focus(), 100);
    }
  }, []);

  const cancelManagedScroll = useCallback(() => {
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (settleCleanupRef.current) {
      settleCleanupRef.current();
      settleCleanupRef.current = null;
    }
  }, []);

  const settleScroll = useCallback((getTarget: () => number) => {
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (settleCleanupRef.current) {
      settleCleanupRef.current();
      settleCleanupRef.current = null;
    }

    let cancelled = false;
    const cleanup = () => {
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('keydown', stop);
    };
    const stop = () => {
      cancelled = true;
      cleanup();
    };

    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('keydown', stop);
    settleCleanupRef.current = cleanup;

    const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const maxDuration = 1500;
    let stableStreak = 0;
    let lastTarget: number | null = null;

    const correct = () => {
      if (cancelled) {
        settleTimerRef.current = null;
        return;
      }

      const target = getTarget();
      const current = window.scrollY || window.pageYOffset || 0;
      if (Math.abs(current - target) > 2) {
        window.scrollTo({ top: target, behavior: 'auto' });
      }

      stableStreak =
        lastTarget !== null && Math.abs(target - lastTarget) <= 1 ? stableStreak + 1 : 0;
      lastTarget = target;

      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (stableStreak < 2 && now - startTime < maxDuration) {
        settleTimerRef.current = window.setTimeout(correct, 100);
      } else {
        settleTimerRef.current = null;
        cleanup();
        settleCleanupRef.current = null;
      }
    };

    settleTimerRef.current = window.setTimeout(correct, 60);
  }, []);

  const scrollToSection = useCallback(
    (section: HTMLElement) => {
      const getTarget = () => {
        const navHeight = navRef.current?.offsetHeight || 72;
        return Math.max(0, section.offsetTop - navHeight);
      };

      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        cancelManagedScroll();
        window.scrollTo(0, getTarget());
        settleScroll(getTarget);
        return;
      }

      if (
        'scrollBehavior' in document.documentElement.style &&
        typeof window.requestAnimationFrame === 'function'
      ) {
        cancelManagedScroll();
        const startY = window.scrollY || window.pageYOffset || 0;

        if (Math.abs(getTarget() - startY) < 4) {
          window.scrollTo({ top: getTarget(), behavior: 'auto' });
          settleScroll(getTarget);
          return;
        }

        const duration = Math.max(
          90,
          Math.min(220, 95 + Math.abs(getTarget() - startY) * 0.05)
        );
        const startTime = performance.now();
        const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / duration);
          const eased = easeOutCubic(progress);
          const nextY = startY + (getTarget() - startY) * eased;
          window.scrollTo({ top: Math.round(nextY), behavior: 'auto' });

          if (progress < 1) {
            scrollRafRef.current = window.requestAnimationFrame(step);
          } else {
            scrollRafRef.current = null;
            settleScroll(getTarget);
          }
        };

        scrollRafRef.current = window.requestAnimationFrame(step);
      } else {
        window.scrollTo(0, getTarget());
        settleScroll(getTarget);
      }
    },
    [cancelManagedScroll, settleScroll]
  );

  // Scroll threshold detection
  useEffect(() => {
    let ticking = false;
    const updateScrollState = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollState();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section IntersectionObserver
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const intersectingSections = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            intersectingSections.set(id, entry.intersectionRatio);
          } else {
            intersectingSections.delete(id);
          }
        });

        if (intersectingSections.size > 0) {
          let maxRatio = 0;
          let activeId = '';
          intersectingSections.forEach((ratio, id) => {
            if (ratio > maxRatio) {
              maxRatio = ratio;
              activeId = id;
            }
          });
          if (activeId) {
            setActiveSection(activeId);
          }
        }
      },
      {
        root: null,
        rootMargin: '-20% 0px -20% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Mobile menu close handlers (outside click, escape, resize)
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (
        isMenuOpen &&
        target &&
        menuRef.current &&
        toggleRef.current &&
        !menuRef.current.contains(target) &&
        !toggleRef.current.contains(target)
      ) {
        closeMobileMenu();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        closeMobileMenu();
        toggleRef.current?.focus();
      }
    };

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth >= 768 && isMenuOpen) {
          closeMobileMenu();
        }
      }, 250);
    };

    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.removeEventListener('click', onDocumentClick);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(resizeTimer);
    };
  }, [isMenuOpen, closeMobileMenu]);

  useEffect(() => {
    return () => {
      cancelManagedScroll();
      document.body.style.overflow = '';
    };
  }, [cancelManagedScroll]);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const targetId = href.slice(1);
    const targetSection = document.getElementById(targetId);
    if (!targetSection) return;

    if (isMenuOpen) {
      closeMobileMenu();
    }
    scrollToSection(targetSection);
    if (window.history.pushState) {
      window.history.pushState(null, '', href);
    }
  };

  return (
    <nav
      ref={navRef}
      className={`nav${isScrolled ? ' nav--scrolled' : ''}`}
      id="main-nav"
      aria-label="Primary navigation"
      style={{ '--nav-progress-scale': progressScale } as React.CSSProperties}
    >
      <div className="nav__container">
        <a
          href="#"
          className="nav__logo"
          aria-label="Erize Rai home"
          onClick={(e) => {
            e.preventDefault();
            if (isMenuOpen) closeMobileMenu();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (window.history.pushState) {
              window.history.pushState(null, '', '/');
            }
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="nav__logo-icon"
            src="/assets/icons/logo.svg"
            alt="Erize Rai logo"
            loading="lazy"
            decoding="async"
            width={44}
            height={44}
          />
          <span className="nav__logo-orbit" aria-hidden="true">
            <span className="nav__logo-orbit-star">✦</span>
          </span>
        </a>

        <ThemeToggle variant="mobile" />

        <button
          ref={toggleRef}
          type="button"
          className="nav__toggle"
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          aria-controls="nav-menu"
          onClick={() => (isMenuOpen ? closeMobileMenu() : openMobileMenu())}
        >
          <span className="nav__toggle-icon" />
        </button>

        <ul
          ref={menuRef}
          className={`nav__menu${isMenuOpen ? ' nav__menu--open' : ''}`}
          id="nav-menu"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = `#${activeSection}` === item.href;
            return (
              <li key={item.href} className="nav__item">
                <a
                  href={item.href}
                  className={`nav__link${isActive ? ' nav__link--active' : ''}`}
                  onClick={(e) => handleNavLinkClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
          <li className="nav__item nav__item--cv">
            <a
              href={SITE_CONFIG.cvUrl}
              download={SITE_CONFIG.cvFilename}
              className="nav__link nav__link--cv"
              aria-label="Download Erize Rai CV (PDF)"
              onClick={() => {
                if (isMenuOpen) closeMobileMenu();
              }}
            >
              <DownloadIcon />
              <span>Download CV</span>
            </a>
          </li>
          <li className="nav__item nav__item--theme">
            <ThemeToggle variant="desktop" />
          </li>
        </ul>
      </div>
      <span className="nav__progress" aria-hidden="true" />
    </nav>
  );
}
