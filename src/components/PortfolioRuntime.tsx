'use client';

import { useEffect } from 'react';

type RevealVariant =
  | 'title'
  | 'fly-left'
  | 'fly-right'
  | 'fly-up'
  | 'rise'
  | 'pop';

const REVEAL_RULES: readonly { selector: string; variant: RevealVariant | 'alternate' | 'trio' | 'contact' }[] = [
  { selector: '.section__title', variant: 'title' },
  { selector: '.about__text', variant: 'fly-left' },
  { selector: '.about__text p', variant: 'rise' },
  { selector: '.education-item', variant: 'fly-right' },
  { selector: '.timeline-item', variant: 'alternate' },
  { selector: '.skill-category', variant: 'fly-left' },
  { selector: '.research-item', variant: 'alternate' },
  { selector: '.cert-item', variant: 'trio' },
  { selector: '.contact-intro', variant: 'rise' },
  { selector: '.contact-card', variant: 'contact' },
  { selector: '.contact-footer-text', variant: 'rise' },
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

    const elements: HTMLElement[] = [];
    const seen = new Set<HTMLElement>();
    const sectionBuckets = new Map<Element, HTMLElement[]>();
    const settleTimers = new WeakMap<HTMLElement, number>();

    const registerElements = (observeNew: IntersectionObserver | null) => {
      const newlyAdded: HTMLElement[] = [];

      REVEAL_RULES.forEach(({ selector, variant }) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((el, matchIdx) => {
          if (seen.has(el)) return;
          seen.add(el);

          let resolvedVariant: RevealVariant;
          if (variant === 'alternate') {
            resolvedVariant = matchIdx % 2 === 0 ? 'fly-left' : 'fly-right';
          } else if (variant === 'trio') {
            const mod = matchIdx % 3;
            resolvedVariant = mod === 0 ? 'fly-left' : mod === 1 ? 'fly-up' : 'fly-right';
          } else if (variant === 'contact') {
            resolvedVariant = el.classList.contains('contact-icon-link--email') ? 'fly-up' : 'pop';
          } else {
            resolvedVariant = variant;
          }

          el.dataset.reveal = resolvedVariant;
          el.classList.add('animate-on-scroll');
          elements.push(el);
          newlyAdded.push(el);

          const bucketKey = el.closest('section') ?? document.body;
          const bucket = sectionBuckets.get(bucketKey) ?? [];
          const staggerIdx = resolvedVariant === 'title' ? 0 : Math.min(bucket.length, 8);
          el.style.setProperty('--stagger-index', String(staggerIdx));
          if (resolvedVariant !== 'title') {
            bucket.push(el);
            sectionBuckets.set(bucketKey, bucket);
          }

          if (selector === '.skill-category') {
            el.querySelectorAll<HTMLElement>('.skill-item').forEach((chip, chipIdx) => {
              chip.style.setProperty('--chip-index', String(Math.min(chipIdx, 10)));
            });
          }
        });
      });

      if (observeNew) {
        newlyAdded.forEach((el) => observeNew.observe(el));
      }
    };

    registerElements(null);

    const clearSettleTimer = (el: HTMLElement) => {
      const id = settleTimers.get(el);
      if (id !== undefined) {
        window.clearTimeout(id);
        settleTimers.delete(el);
      }
    };

    const revealElement = (el: HTMLElement, animate: boolean) => {
      clearSettleTimer(el);
      if (!animate) {
        el.classList.remove('is-animating');
        el.classList.add('is-visible');
        return;
      }

      if (el.classList.contains('is-visible')) return;
      el.classList.add('is-animating');
      window.requestAnimationFrame(() => {
        if (!el.isConnected) return;
        el.classList.add('is-visible');
      });

      const stagger = Number(el.style.getPropertyValue('--stagger-index') || 0);
      const timerId = window.setTimeout(() => {
        el.classList.remove('is-animating');
        settleTimers.delete(el);
      }, 1050 + stagger * 85);
      settleTimers.set(el, timerId);
    };

    const resetElementBelowFold = (el: HTMLElement) => {
      clearSettleTimer(el);
      el.classList.remove('is-animating', 'is-visible');
    };

    let scrollObserver: IntersectionObserver | null = null;
    if (prefersReducedMotion || isPerfLite() || !('IntersectionObserver' in window)) {
      elements.forEach((el) => revealElement(el, false));
    } else {
      const vh = window.innerHeight || 800;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.94) {
          revealElement(el, rect.bottom > 0);
        }
      });

      scrollObserver = new IntersectionObserver(
        (entries) => {
          const currentVh = window.innerHeight || 800;
          entries.forEach((entry) => {
            const target = entry.target as HTMLElement;
            if (entry.isIntersecting) {
              revealElement(target, true);
            } else if (entry.boundingClientRect.bottom <= 0) {
              // Ensure elements scrolled past from a jump stay visible when scrolling back up.
              revealElement(target, false);
            } else if (entry.boundingClientRect.top > currentVh * 1.12) {
              // Quietly reset off-screen elements below so scrolling down again replays smoothly.
              resetElementBelowFold(target);
            }
          });
        },
        {
          root: null,
          rootMargin: '0px 0px -6% 0px',
          threshold: 0.06,
        }
      );

      elements.forEach((el) => scrollObserver?.observe(el));
    }

    // Also observe DOM mutations for elements inside newly revealed panels/tabs
    const mutationObserver = new MutationObserver(() => {
      if (prefersReducedMotion || isPerfLite()) return;
      registerElements(scrollObserver);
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
      elements.forEach((el) => clearSettleTimer(el));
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
