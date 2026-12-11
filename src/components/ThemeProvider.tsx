'use client';

import React, { useCallback, useEffect, useSyncExternalStore } from 'react';
import { MoonIcon, SunIcon } from './Icons';

const STORAGE_KEY = 'portfolio-theme';

type ThemeMode = 'dark' | 'light';

function readTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'dark';
  if (document.body.classList.contains('theme-light')) return 'light';
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onTheme = () => callback();
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      const isLight = event.newValue === 'light';
      document.body.classList.toggle('theme-light', isLight);
      callback();
    }
  };
  window.addEventListener('themechange', onTheme);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener('themechange', onTheme);
    window.removeEventListener('storage', onStorage);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore<ThemeMode>(subscribeTheme, readTheme, () => 'dark');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const isLight = saved === 'light';
      if (document.body.classList.contains('theme-light') !== isLight) {
        document.body.classList.toggle('theme-light', isLight);
        window.dispatchEvent(new CustomEvent('themechange'));
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const isCurrentlyLight = document.body.classList.contains('theme-light');
    const nextMode: ThemeMode = isCurrentlyLight ? 'dark' : 'light';
    document.body.classList.toggle('theme-light', nextMode === 'light');
    try {
      window.localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage failures
    }
    window.dispatchEvent(new CustomEvent('themechange'));
  }, []);

  return { theme, isLight: theme === 'light', toggleTheme };
}

export function ThemeToggle({
  variant = 'topbar',
}: {
  variant?: 'mobile' | 'desktop' | 'topbar';
}) {
  const { isLight, toggleTheme } = useTheme();

  const variantClass =
    variant === 'mobile'
      ? 'theme-toggle theme-toggle--mobile'
      : variant === 'desktop'
        ? 'theme-toggle theme-toggle--desktop'
        : 'theme-toggle';

  const label = isLight ? 'Switch to dark mode' : 'Switch to light mode';

  return (
    <button
      type="button"
      className={variantClass}
      data-theme-toggle
      aria-label={label}
      title={label}
      aria-pressed={isLight}
      onClick={toggleTheme}
    >
      <span className="theme-toggle__icon" aria-hidden="true">
        <SunIcon />
        <MoonIcon />
      </span>
    </button>
  );
}
