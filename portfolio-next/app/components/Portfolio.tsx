'use client';
import { useState, useEffect } from 'react';
import { Navigation } from './sections/Navigation';
import { HeroSection } from './sections/HeroSection';
import { MetricsDashboard } from './sections/MetricsDashboard';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ExperienceTimeline } from './sections/ExperienceTimeline';
import { ProjectsSection } from './sections/ProjectsSection';
import { TestingDomains } from './sections/TestingDomains';
import { EducationSection } from './sections/EducationSection';
import { ResumeSection } from './sections/ResumeSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';
import { C } from './theme';

const SECTIONS = ['about', 'skills', 'experience', 'projects', 'contact'];

export function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const current = SECTIONS.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: C.bg, color: C.text, fontFamily: 'Inter, sans-serif' }}>
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
        :focus-visible { outline: 2px solid ${C.accent}; outline-offset: 2px; border-radius: 4px; }
        .view-more-btn {
          display: block; margin: 24px auto 0; padding: 10px 28px;
          border: 1.5px solid ${C.accent}; border-radius: 8px;
          background: transparent; color: ${C.accent};
          font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 500;
          cursor: pointer; transition: all 0.2s ease;
        }
        .view-more-btn:hover { background: ${C.accent}; color: white; }
      `}</style>

      <Navigation
        isScrolled={isScrolled}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      <main>
        <HeroSection scrollToSection={scrollToSection} />
        <MetricsDashboard />
        <AboutSection />
        <SkillsSection />
        <ExperienceTimeline />
        <ProjectsSection selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
        <TestingDomains />
        <EducationSection />
        <ResumeSection />
        <ContactSection />
      </main>

      <Footer scrollToSection={scrollToSection} />
    </div>
  );
}
