import { useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { AboutSection } from '../components/AboutSection';
import { BeyondTechSection } from '../components/BeyondTechSection';
import { ContactSection } from '../components/ContactSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { HeroSection } from '../components/HeroSection';
import { LeadershipSection } from '../components/LeadershipSection';
import { SelectedWorkSection } from '../components/SelectedWorkSection';
import { SkillsSection } from '../components/SkillsSection';

export function HomePage() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [prefersReducedMotion],
  );

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = window.setTimeout(() => scrollToSection(id), 80);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash, scrollToSection]);

  return (
    <main id="main-content">
      {/* 1. Floating Pill Navbar + Centered Hero with Orange Semicircle */}
      <HeroSection onScrollToSection={scrollToSection} />
      {/* 2. Let's Have a Look at my Portfolio (4-Project Marquee Reel) */}
      <SelectedWorkSection />
      {/* 3. Soft Gray Rounded About / Why Collaborate Section */}
      <AboutSection />
      {/* 4. Dotted Vertical Competition & Milestone Timeline */}
      <ExperienceSection />
      {/* 5. Rounded Dark Workflow & Leadership Showcase */}
      <LeadershipSection />
      {/* 6. Technical Skills + Outside the Lab */}
      <SkillsSection />
      <BeyondTechSection />
      {/* 7. Full Validated Contact Hub (flows into Rounded Dark Footer) */}
      <ContactSection />
    </main>
  );
}
