'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '@/data/site';
import { HeroLedGrid3D } from './HeroLedGrid3D';
import { GithubIcon } from './Icons';
import { PortfolioImage } from './PortfolioImage';

function HeroPortrait({ isSplit }: { isSplit: boolean }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!isSplit) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    const hero = wrap.closest<HTMLElement>('.hero');

    const revealRaf = requestAnimationFrame(() => setRevealed(true));

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: fine)').matches;

    if (reduceMotion || !finePointer || !('requestAnimationFrame' in window)) {
      return () => cancelAnimationFrame(revealRaf);
    }

    let raf = 0;
    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    const tick = () => {
      raf = 0;
      const lite = document.documentElement.classList.contains('perf-lite');
      if (lite) {
        wrap.style.transform = '';
        wrap.style.setProperty('--portrait-pointer-o', '0');
        return;
      }

      tiltX += (targetTiltX - tiltX) * 0.1;
      tiltY += (targetTiltY - tiltY) * 0.1;

      const settled =
        Math.abs(targetTiltX - tiltX) < 0.01 && Math.abs(targetTiltY - tiltY) < 0.01;
      if (settled) {
        tiltX = targetTiltX;
        tiltY = targetTiltY;
      }

      if (tiltX === 0 && tiltY === 0 && targetTiltX === 0 && targetTiltY === 0) {
        wrap.style.transform = '';
      } else {
        wrap.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
      }

      if (!settled) {
        raf = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!hero || document.documentElement.classList.contains('perf-lite')) return;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetTiltY = Math.max(-1, Math.min(1, nx)) * 4.5;
      targetTiltX = Math.max(-1, Math.min(1, ny)) * -3.5;

      const wrapRect = wrap.getBoundingClientRect();
      if (wrapRect.width && wrapRect.height) {
        const px = ((e.clientX - wrapRect.left) / wrapRect.width) * 100;
        const py = ((e.clientY - wrapRect.top) / wrapRect.height) * 100;
        wrap.style.setProperty('--portrait-pointer-x', `${Math.max(0, Math.min(100, px)).toFixed(2)}%`);
        wrap.style.setProperty('--portrait-pointer-y', `${Math.max(0, Math.min(100, py)).toFixed(2)}%`);
        wrap.style.setProperty('--portrait-pointer-o', '0.28');
      }

      scheduleTick();
    };

    const onPointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
      wrap.style.setProperty('--portrait-pointer-o', '0');
      scheduleTick();
    };

    hero?.addEventListener('pointermove', onPointerMove, { passive: true });
    hero?.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      cancelAnimationFrame(revealRaf);
      if (raf) cancelAnimationFrame(raf);
      hero?.removeEventListener('pointermove', onPointerMove);
      hero?.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [isSplit]);

  return (
    <div
      ref={wrapRef}
      className={`hero__portrait${revealed ? ' is-revealed' : ''}`}
    >
      <div className="hero__portrait-frame">
        <PortfolioImage
          src={SITE_CONFIG.portraitUrl}
          alt={SITE_CONFIG.name}
          width={672}
          height={1024}
          className="hero__portrait-img"
          loading="eager"
        />
      </div>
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
      <HeroLedGrid3D />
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
            <a href="#experience" className="btn btn--secondary btn--glass btn--large">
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
          <HeroPortrait isSplit={isSplit} />
        </div>
      </div>
    </section>
  );
}
