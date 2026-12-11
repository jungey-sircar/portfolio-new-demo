'use client';

import React, { useEffect, useRef } from 'react';
import { SITE_CONFIG, SOCIAL_LINKS } from '@/data/site';

interface RainDrop {
  x: number;
  y: number;
  speed: number;
  length: number;
  tick: number;
}

function ContactRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const section = canvas.closest('#contact');
    if (!section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const performanceLite = document.documentElement.classList.contains('perf-lite');
    const isEdge =
      typeof navigator !== 'undefined' && /Edg\//.test(navigator.userAgent || '');
    const frameIntervalMs = isEdge ? 42 : 28;
    const fontSize = 15;
    const columnStep = 18;
    const chars = '01';

    let drops: RainDrop[] = [];
    let rafId: number | null = null;
    let width = 0;
    let height = 0;
    let isVisible = true;
    let lastFrameTs = 0;

    const isLightThemeActive = () =>
      Boolean(document.body && document.body.classList.contains('theme-light'));

    const randomChar = () => chars.charAt(Math.floor(Math.random() * chars.length));

    const getFontFamily = () => {
      try {
        return getComputedStyle(document.body).fontFamily || 'Merriweather, serif';
      } catch {
        return 'Merriweather, serif';
      }
    };

    const buildDrops = () => {
      const cols = Math.max(8, Math.floor(width / columnStep));
      drops = [];
      for (let i = 0; i < cols; i += 1) {
        drops.push({
          x: i * columnStep + 6,
          y: -Math.random() * height,
          speed: 0.95 + Math.random() * 1.25,
          length: 5 + Math.floor(Math.random() * 8),
          tick: Math.random() * 100,
        });
      }
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px ${getFontFamily()}`;
      ctx.textBaseline = 'top';
      ctx.fillStyle = isLightThemeActive()
        ? 'rgba(17, 17, 17, 0.18)'
        : 'rgba(245, 245, 245, 0.12)';
      drops.forEach((drop) => {
        for (let i = 0; i < Math.min(4, drop.length); i += 1) {
          ctx.fillText(randomChar(), drop.x, i * fontSize * 1.15);
        }
      });
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px ${getFontFamily()}`;
      ctx.textBaseline = 'top';

      const bodyColor = isLightThemeActive()
        ? 'rgba(17, 17, 17, 0.24)'
        : 'rgba(245, 245, 245, 0.16)';
      const headColor = isLightThemeActive()
        ? 'rgba(17, 17, 17, 0.42)'
        : 'rgba(255, 255, 255, 0.34)';

      drops.forEach((drop) => {
        for (let i = 0; i < drop.length; i += 1) {
          const y = drop.y - i * fontSize * 1.08;
          if (y < -fontSize || y > height + fontSize) continue;
          ctx.fillStyle = i === 0 ? headColor : bodyColor;
          ctx.fillText(randomChar(), drop.x, y);
        }

        drop.y += drop.speed;
        drop.tick += 1;
        if (drop.y - drop.length * fontSize * 1.08 > height + 8) {
          drop.y = -Math.random() * 140;
          drop.speed = 0.95 + Math.random() * 1.25;
          drop.length = 5 + Math.floor(Math.random() * 8);
        }
      });
    };

    const setupCanvas = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDrops();
      if (reduceMotion || performanceLite) {
        renderStatic();
      }
    };

    const stop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastFrameTs = 0;
    };

    const animate = () => {
      if (rafId !== null) return;
      const tick = (ts: number) => {
        rafId = requestAnimationFrame(tick);
        const now = typeof ts === 'number' ? ts : performance.now();
        if (now - lastFrameTs < frameIntervalMs) return;
        lastFrameTs = now;
        renderFrame();
      };
      rafId = requestAnimationFrame(tick);
    };

    setupCanvas();

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible && !document.hidden && !reduceMotion && !performanceLite) {
              animate();
            } else {
              stop();
            }
          });
        },
        { threshold: 0.08 }
      );
      observer.observe(section);
    }

    const onResize = () => setupCanvas();
    const onVisibility = () => {
      if (document.hidden) {
        stop();
      } else if (isVisible && !reduceMotion && !performanceLite) {
        animate();
      }
    };
    const onThemeChange = () => {
      if (reduceMotion || performanceLite) {
        renderStatic();
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('themechange', onThemeChange);

    if (reduceMotion || performanceLite) {
      renderStatic();
    } else {
      animate();
    }

    return () => {
      stop();
      observer?.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('themechange', onThemeChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="contact__rain" aria-hidden="true" />;
}

export function ContactSection() {
  return (
    <section className="section section--light" id="contact">
      <ContactRain />
      <div className="section__container">
        <div className="section__content">
          <div className="contact-content">
            <p className="contact-intro">{SITE_CONFIG.contactIntro}</p>
            <div className="contact-actions">
              <div className="contact-primary">
                <a
                  className="contact-icon-link contact-icon-link--email contact-card"
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label="Send email to Atikul Islam Munna"
                >
                  <span
                    className="contact-icon-link__glyph contact-icon-link__glyph--email"
                    aria-hidden="true"
                  />
                  <span className="contact-icon-link__content">
                    <strong className="contact-icon-link__title">{SITE_CONFIG.email}</strong>
                    <span className="contact-icon-link__meta">{SITE_CONFIG.emailMeta}</span>
                  </span>
                </a>
              </div>
              <div
                className="contact-methods contact-methods--dock"
                role="group"
                aria-label="Social and research profiles"
              >
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.id}
                    className="contact-icon-link contact-icon-link--icon-only contact-card"
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={link.ariaLabel}
                  >
                    <span
                      className={`contact-icon-link__glyph ${link.glyphClass}`}
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <footer className="contact-footer" aria-label="Site footer">
            <p className="contact-footer-text">{SITE_CONFIG.copyright}</p>
          </footer>
        </div>
      </div>
    </section>
  );
}
