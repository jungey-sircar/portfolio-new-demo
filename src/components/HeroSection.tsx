'use client';

import React, { useEffect, useRef, useState } from 'react';
import { HERO_CUBE_FRAMES } from '@/data/hero-cube-frames';
import { GITHUB_STATS, SITE_CONFIG } from '@/data/site';
import { GhStatIcon, GithubIcon } from './Icons';

interface Cell {
  x: number;
  y: number;
  level: number;
  glow: number;
}

function randomLevel(): number {
  const roll = Math.random();
  if (roll < 0.38) return 0;
  if (roll < 0.66) return 1;
  if (roll < 0.84) return 2;
  if (roll < 0.95) return 3;
  return 4;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function HeroContributionGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const hero = canvas.closest('.hero');
    if (!hero) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const performanceLite = document.documentElement.classList.contains('perf-lite');
    const isEdge =
      typeof navigator !== 'undefined' && /Edg\//.test(navigator.userAgent || '');
    const frameIntervalMs = performanceLite ? 66 : isEdge ? 30 : 16.7;

    let cells: Cell[] = [];
    let rafId: number | null = null;
    let isVisible = true;
    let lastFrameTs = 0;
    let scrollThrottleUntil = 0;
    let width = 0;
    let height = 0;
    const cellSize = performanceLite ? 18 : 14;
    const gap = performanceLite ? 5 : 3;

    const isLightThemeActive = () =>
      Boolean(document.body && document.body.classList.contains('theme-light'));

    const drawCell = (cell: Cell, isStatic = false) => {
      const base = 0.05 + cell.level * 0.08;
      const flash = isStatic ? 0 : cell.glow * 0.88;
      const alpha = Math.min(0.92, base + flash);
      ctx.fillStyle = isLightThemeActive()
        ? `rgba(17, 17, 17, ${alpha})`
        : `rgba(245, 245, 245, ${alpha})`;
      drawRoundedRect(ctx, cell.x, cell.y, cellSize, cellSize, 3);
      ctx.fill();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < cells.length; i += 1) {
        drawCell(cells[i], true);
      }
    };

    const setupCanvas = () => {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = performanceLite ? 1 : Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.max(8, Math.floor((width - gap) / (cellSize + gap)));
      const rows = Math.max(6, Math.floor((height - gap) / (cellSize + gap)));
      const gridWidth = cols * (cellSize + gap);
      const gridHeight = rows * (cellSize + gap);
      const offsetX = Math.max(0, (width - gridWidth) * 0.5);
      const offsetY = Math.max(0, (height - gridHeight) * 0.5);

      cells = [];
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          cells.push({
            x: offsetX + col * (cellSize + gap),
            y: offsetY + row * (cellSize + gap),
            level: randomLevel(),
            glow: 0,
          });
        }
      }

      if (reduceMotion) {
        drawStatic();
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
        const now =
          typeof ts === 'number'
            ? ts
            : typeof performance !== 'undefined'
              ? performance.now()
              : Date.now();
        let targetInterval = frameIntervalMs;
        if (isEdge && now < scrollThrottleUntil) {
          targetInterval = 52;
        }
        if (now - lastFrameTs < targetInterval) return;

        lastFrameTs = now;
        for (let i = 0; i < cells.length; i += 1) {
          const cell = cells[i];
          cell.glow *= 0.955;
          const chance = 0.0007 + cell.level * 0.0009;
          if (Math.random() < chance) {
            const burst = 0.14 + cell.level * 0.13 + Math.random() * 0.14;
            cell.glow = Math.max(cell.glow, burst);
          }
        }
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < cells.length; i += 1) {
          drawCell(cells[i]);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    setupCanvas();

    let visibilityObserver: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      visibilityObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible && !document.hidden && !reduceMotion) {
              animate();
            } else {
              stop();
            }
          });
        },
        { threshold: 0.1 }
      );
      visibilityObserver.observe(hero);
    }

    const onResize = () => setupCanvas();
    const onVisibility = () => {
      if (document.hidden) {
        stop();
      } else if (isVisible && !reduceMotion) {
        animate();
      }
    };
    const onScroll = () => {
      if (!isEdge) return;
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      scrollThrottleUntil = now + 170;
    };
    const onThemeChange = () => {
      if (reduceMotion) {
        drawStatic();
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('themechange', onThemeChange);

    if (reduceMotion) {
      drawStatic();
    } else {
      animate();
    }

    return () => {
      stop();
      visibilityObserver?.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('themechange', onThemeChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__contrib-grid" aria-hidden="true" />;
}

function HeroAsciiCube({ isSplit }: { isSplit: boolean }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const artRef = useRef<HTMLPreElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!isSplit) return;
    const wrap = wrapRef.current;
    const art = artRef.current;
    if (!wrap || !art) return;

    const revealRaf = requestAnimationFrame(() => setRevealed(true));

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!HERO_CUBE_FRAMES.length || reduceMotion || !('requestAnimationFrame' in window)) {
      return () => cancelAnimationFrame(revealRaf);
    }

    const fps = 24;
    const liteFps = 12;
    let index = 0;
    let running = false;
    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      if (!running) return;
      const lite = document.documentElement.classList.contains('perf-lite');
      const interval = 1000 / (lite ? liteFps : fps);
      if (now - last >= interval) {
        last = now;
        index = (index + 1) % HERO_CUBE_FRAMES.length;
        art.textContent = HERO_CUBE_FRAMES[index];
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            start();
          } else {
            stop();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(wrap);
    } else {
      start();
    }

    return () => {
      cancelAnimationFrame(revealRaf);
      stop();
      observer?.disconnect();
    };
  }, [isSplit]);

  return (
    <div
      ref={wrapRef}
      className={`hero__portrait${revealed ? ' is-revealed' : ''}`}
      aria-hidden="true"
    >
      <pre ref={artRef} className="hero__portrait-art" data-hero-portrait>
        {HERO_CUBE_FRAMES[0]}
      </pre>
    </div>
  );
}

export function HeroSection() {
  const [isSplit, setIsSplit] = useState(true);
  const [typingState, setTypingState] = useState<'idle' | 'queued' | 'typing' | 'complete'>('idle');
  const [typedText, setTypedText] = useState<string>(SITE_CONFIG.tagline);

  useEffect(() => {
    let split = true;
    try {
      const heroParam = new URLSearchParams(window.location.search).get('hero');
      split = heroParam !== 'classic' && heroParam !== 'full';
    } catch {
      split = true;
    }

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let startTimer = 0;
    let typeTimer = 0;
    let completeTimer = 0;

    const initRaf = requestAnimationFrame(() => {
      setIsSplit(split);

      const fullText = SITE_CONFIG.tagline.trim();
      if (!fullText || reduceMotion) {
        setTypedText(fullText);
        setTypingState('idle');
        return;
      }

      setTypingState('queued');
      const delay = split ? 350 : 4350;
      startTimer = window.setTimeout(() => {
        setTypingState('typing');
        setTypedText('');
        let idx = 0;

        const typeNext = () => {
          if (idx < fullText.length) {
            idx += 1;
            setTypedText(fullText.slice(0, idx));
            typeTimer = window.setTimeout(typeNext, 95);
            return;
          }
          completeTimer = window.setTimeout(() => {
            setTypingState('complete');
          }, 250);
        };

        typeNext();
      }, delay);
    });

    return () => {
      cancelAnimationFrame(initRaf);
      window.clearTimeout(startTimer);
      window.clearTimeout(typeTimer);
      window.clearTimeout(completeTimer);
    };
  }, []);

  const descriptionClass = [
    'hero__description',
    typingState === 'queued' ? 'hero__description--queued' : '',
    typingState === 'typing' || typingState === 'complete'
      ? 'hero__description--ready hero__description--typing'
      : '',
    typingState === 'complete' ? 'hero__description--typing-complete' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={`hero section${isSplit ? ' hero--split' : ''}`} id="hero">
      <HeroContributionGrid />
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__title">
            <span className="hero__greeting">{SITE_CONFIG.greeting}</span>
            <span className="hero__name">{SITE_CONFIG.name}</span>
          </h1>
          <div className="hero__subtitle-stage">
            <span className="hero__spark" aria-hidden="true">
              ✦
            </span>
            <p className="hero__subtitle">{SITE_CONFIG.role}</p>
            <p className={descriptionClass} data-hero-typing>
              {typedText}
            </p>
          </div>
          <div className="hero__cta">
            <a href="#contact" className="btn btn--primary btn--glass btn--large">
              Get In Touch
            </a>
            <a href="#projects" className="btn btn--secondary btn--glass btn--large">
              View Work
            </a>
            <a
              href={SITE_CONFIG.githubProfileUrl}
              className="btn btn--glass hero__cta-github"
              target="_blank"
              rel="noopener"
              aria-label="View GitHub profile"
            >
              <GithubIcon size={22} />
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <HeroAsciiCube isSplit={isSplit} />
          <ul className="hero__ghstats">
            {GITHUB_STATS.map((stat) => (
              <li key={stat.key} className="hero__ghstat">
                <GhStatIcon kind={stat.key} />
                <span className="hero__ghstat-num" data-github-stat={stat.key}>
                  {stat.value}
                </span>
                <span className="sr-only">{stat.srLabel}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
