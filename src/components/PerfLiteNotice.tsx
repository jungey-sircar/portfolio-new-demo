'use client';

import React, { useEffect, useState } from 'react';

const DISMISS_KEY = 'portfolio.perfLiteNoticeDismissed';

export function PerfLiteNotice() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  const dismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, 'true');
    } catch {
      // Ignore storage failures
    }
    window.setTimeout(() => setMounted(false), 220);
  };

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('perf-lite')) return;

    try {
      if (window.localStorage.getItem(DISMISS_KEY) === 'true') {
        return;
      }
    } catch {
      // Ignore storage failures
    }

    const showRaf = requestAnimationFrame(() => {
      setMounted(true);
      requestAnimationFrame(() => {
        setVisible(true);
      });
    });

    const autoTimer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.localStorage.setItem(DISMISS_KEY, 'true');
      } catch {
        // Ignore
      }
      window.setTimeout(() => setMounted(false), 220);
    }, 5000);

    return () => {
      cancelAnimationFrame(showRaf);
      window.clearTimeout(autoTimer);
    };
  }, []);

  return (
    <aside
      className={`perf-lite-notice${visible ? ' perf-lite-notice--visible' : ''}`}
      data-perf-lite-notice
      role="status"
      aria-live="polite"
      hidden={!mounted}
    >
      <span className="perf-lite-notice__mark" aria-hidden="true">
        !
      </span>
      <p className="perf-lite-notice__text">
        Optimized view enabled for smoother performance on this device.
      </p>
      <button
        type="button"
        className="perf-lite-notice__dismiss"
        data-perf-lite-notice-dismiss
        aria-label="Dismiss optimized version notice"
        onClick={dismiss}
      >
        ×
      </button>
    </aside>
  );
}
