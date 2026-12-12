'use client';

import { useEffect } from 'react';

const ANIMATABLE_SELECTORS = [
  '.section__title',
  '.hero__content',
  '.about__text p',
  '.education-item',
  '.skill-category',
  '.project-card',
  '.projects-subgroup',
  '.timeline-item',
  '.cert-item',
  '.contact-card',
  '.social-links .btn',
];

function supportsBackdropFilter(): boolean {
  if (typeof CSS === 'undefined' || typeof CSS.supports !== 'function') return false;
  try {
    return (
      CSS.supports('backdrop-filter', 'blur(10px)') ||
      CSS.supports('-webkit-backdrop-filter', 'blur(10px)')
    );
  } catch {
    return false;
  }
}

export function PortfolioRuntime() {
  useEffect(() => {
    const root = document.documentElement;

    // 1. Feature detection: backdrop-filter & Edge
    if (!supportsBackdropFilter()) {
      root.classList.add('no-backdrop-filter');
    } else {
      root.classList.remove('no-backdrop-filter');
    }

    const isEdge =
      typeof navigator !== 'undefined' && /Edg\//.test(navigator.userAgent || '');
    if (isEdge) {
      root.classList.add('is-edge');
    }

    // 2. Save scroll position for back navigation
    const SCROLL_KEY = 'portfolio:scrollY';
    const saveScroll = () => {
      try {
        window.sessionStorage.setItem(
          SCROLL_KEY,
          String(window.scrollY || window.pageYOffset || 0)
        );
      } catch {
        // Ignore storage errors
      }
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') saveScroll();
    };
    window.addEventListener('pagehide', saveScroll);
    document.addEventListener('visibilitychange', onVisibilityChange);

    // 3. Edge scroll relief
    let edgeScrollTimer = 0;
    let edgeRafPending = false;
    const isPerfLite = () => root.classList.contains('perf-lite');

    const onEdgeScroll = () => {
      if (!isEdge || isPerfLite() || edgeRafPending) return;
      edgeRafPending = true;
      window.requestAnimationFrame(() => {
        edgeRafPending = false;
        root.classList.add('edge-scroll-active');
        if (edgeScrollTimer) window.clearTimeout(edgeScrollTimer);
        edgeScrollTimer = window.setTimeout(() => {
          root.classList.remove('edge-scroll-active');
          edgeScrollTimer = 0;
        }, 180);
      });
    };

    if (isEdge && !isPerfLite()) {
      window.addEventListener('scroll', onEdgeScroll, { passive: true });
    }

    // 4. Scroll-reveal IntersectionObserver
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsFinePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: fine)').matches;
    const isDesktopViewport =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(min-width: 1024px)').matches;

    const elements: Element[] = [];
    const seen = new Set<Element>();
    ANIMATABLE_SELECTORS.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          elements.push(el);
        }
      });
    });

    elements.forEach((el, index) => {
      el.classList.add('animate-on-scroll');
      (el as HTMLElement).style.setProperty('--stagger-index', String(index % 8));
    });

    let scrollObserver: IntersectionObserver | null = null;
    if (prefersReducedMotion || isPerfLite() || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
    } else {
      scrollObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          root: null,
          rootMargin: '0px 0px -10% 0px',
          threshold: 0.15,
        }
      );

      elements.forEach((el) => scrollObserver?.observe(el));
    }

    // Also observe DOM mutations for elements inside newly revealed project panels/tabs
    const mutationObserver = new MutationObserver(() => {
      if (prefersReducedMotion || isPerfLite()) return;
      ANIMATABLE_SELECTORS.forEach((selector) => {
        document.querySelectorAll(selector).forEach((el) => {
          if (!seen.has(el)) {
            seen.add(el);
            el.classList.add('animate-on-scroll');
            (el as HTMLElement).style.setProperty(
              '--stagger-index',
              String(seen.size % 8)
            );
            scrollObserver?.observe(el);
          }
        });
      });
    });
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mutationObserver.observe(mainEl, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['hidden'],
      });
    }

    // 5. Liquid pointer reactivity
    const liquidCleanup: (() => void)[] = [];
    if (!prefersReducedMotion && supportsFinePointer && !isPerfLite()) {
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>('.card--glass, .btn--glass, .nav')
      );

      targets.forEach((target) => {
        const isNav = target.classList.contains('nav');
        let navRect: DOMRect | null = null;
        let pointerRafId: number | null = null;
        let lastPointerEvent: PointerEvent | null = null;

        const updatePointer = () => {
          pointerRafId = null;
          if (!lastPointerEvent) return;
          const rect = target.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = ((lastPointerEvent.clientX - rect.left) / rect.width) * 100;
          const y = ((lastPointerEvent.clientY - rect.top) / rect.height) * 100;
          target.style.setProperty(
            '--liquid-pointer-x',
            `${Math.max(0, Math.min(100, x)).toFixed(2)}%`
          );
          target.style.setProperty(
            '--liquid-pointer-y',
            `${Math.max(0, Math.min(100, y)).toFixed(2)}%`
          );
          target.style.setProperty('--liquid-pointer-o', '0.22');
        };

        const onPointerMove = (event: PointerEvent) => {
          if (isNav) {
            if (!navRect) navRect = target.getBoundingClientRect();
            if (!navRect.width || !navRect.height) return;
            const x = ((event.clientX - navRect.left) / navRect.width) * 100;
            const y = ((event.clientY - navRect.top) / navRect.height) * 100;
            target.style.setProperty(
              '--liquid-pointer-x',
              `${Math.max(0, Math.min(100, x)).toFixed(2)}%`
            );
            target.style.setProperty(
              '--liquid-pointer-y',
              `${Math.max(0, Math.min(100, y)).toFixed(2)}%`
            );
            target.style.setProperty('--liquid-pointer-o', '0.22');
            return;
          }
          lastPointerEvent = event;
          if (pointerRafId !== null) return;
          pointerRafId = window.requestAnimationFrame(updatePointer);
        };

        const onPointerLeave = () => {
          if (pointerRafId !== null) {
            window.cancelAnimationFrame(pointerRafId);
            pointerRafId = null;
          }
          lastPointerEvent = null;
          target.style.setProperty('--liquid-pointer-o', '0');
        };

        const refreshNavRect = () => {
          navRect = target.getBoundingClientRect();
        };

        target.addEventListener('pointermove', onPointerMove, { passive: true });
        target.addEventListener('pointerleave', onPointerLeave);
        if (isNav) {
          target.addEventListener('pointerenter', refreshNavRect, { passive: true });
          window.addEventListener('resize', refreshNavRect, { passive: true });
          window.addEventListener('scroll', refreshNavRect, { passive: true });
        }

        liquidCleanup.push(() => {
          if (pointerRafId !== null) window.cancelAnimationFrame(pointerRafId);
          target.removeEventListener('pointermove', onPointerMove);
          target.removeEventListener('pointerleave', onPointerLeave);
          if (isNav) {
            target.removeEventListener('pointerenter', refreshNavRect);
            window.removeEventListener('resize', refreshNavRect);
            window.removeEventListener('scroll', refreshNavRect);
          }
        });
      });
    }

    // 6. Hero liquid drift
    let heroObserver: IntersectionObserver | null = null;
    let heroDriftRaf: number | null = null;
    let onHeroScroll: (() => void) | null = null;

    if (!prefersReducedMotion && supportsFinePointer && isDesktopViewport && !isPerfLite()) {
      const hero = document.querySelector<HTMLElement>('.hero');
      if (hero) {
        let heroInView = true;

        const updateDrift = () => {
          if (!heroInView) {
            heroDriftRaf = null;
            return;
          }
          const scrollY = window.scrollY || 0;
          const driftA = Math.max(-18, Math.min(18, scrollY * 0.025));
          const driftB = Math.max(-24, Math.min(24, scrollY * 0.035));
          hero.style.setProperty('--hero-liquid-drift-a', `${driftA.toFixed(2)}px`);
          hero.style.setProperty('--hero-liquid-drift-b', `${driftB.toFixed(2)}px`);
          heroDriftRaf = null;
        };

        if ('IntersectionObserver' in window) {
          heroObserver = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                heroInView = entry.isIntersecting;
                if (heroInView) updateDrift();
              });
            },
            { threshold: 0.08 }
          );
          heroObserver.observe(hero);
        }

        onHeroScroll = () => {
          if (!heroInView || heroDriftRaf !== null) return;
          heroDriftRaf = window.requestAnimationFrame(updateDrift);
        };
        window.addEventListener('scroll', onHeroScroll, { passive: true });
        updateDrift();
      }
    }

    return () => {
      window.removeEventListener('pagehide', saveScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (isEdge && !isPerfLite()) {
        window.removeEventListener('scroll', onEdgeScroll);
      }
      if (edgeScrollTimer) window.clearTimeout(edgeScrollTimer);
      scrollObserver?.disconnect();
      mutationObserver.disconnect();
      liquidCleanup.forEach((fn) => fn());
      heroObserver?.disconnect();
      if (onHeroScroll) window.removeEventListener('scroll', onHeroScroll);
      if (heroDriftRaf !== null) window.cancelAnimationFrame(heroDriftRaf);
    };
  }, []);

  return null;
}
