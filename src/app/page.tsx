import React from 'react';
import { AboutSection } from '@/components/AboutSection';
import { CertificationsSection } from '@/components/CertificationsSection';
import { ContactSection } from '@/components/ContactSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { HeroSection } from '@/components/HeroSection';
import { Navbar } from '@/components/Navbar';
import { PerfLiteNotice } from '@/components/PerfLiteNotice';
import { PortfolioRuntime } from '@/components/PortfolioRuntime';
import { ResearchSection } from '@/components/ResearchSection';
import { SkillsSection } from '@/components/SkillsSection';

export default function HomePage() {
  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <PerfLiteNotice />
      <PortfolioRuntime />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ResearchSection />
        <CertificationsSection />
        <ContactSection />
      </main>
    </>
  );
}
