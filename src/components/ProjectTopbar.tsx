'use client';

import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from './ThemeProvider';

export function ProjectTopbar() {
  return (
    <header className="project-topbar">
      <div className="project-topbar__inner">
        <Link href="/" className="project-topbar__home" aria-label="Atikul Islam Munna home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/icons/logo.png"
            alt="Atikul Islam Munna logo"
            width={40}
            height={40}
            decoding="async"
          />
          <span>Home</span>
        </Link>
        <ThemeToggle variant="topbar" />
      </div>
    </header>
  );
}
