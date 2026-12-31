/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutAndEducation from './components/AboutAndEducation';
import UiUxShowcase from './components/UiUxShowcase';
import SkillsAndProjects from './components/SkillsAndProjects';
import BharatanatyamSection from './components/BharatanatyamSection';
import ContactAndFooter from './components/ContactAndFooter';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F6F9F8] text-[#0E1717]">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">
          <Hero />
          <AboutAndEducation />
          <UiUxShowcase />
          <SkillsAndProjects />
          <BharatanatyamSection />
          <ContactAndFooter />
        </main>
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
