/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProgramsSection } from './components/ProgramsSection';
import { AdmissionSection } from './components/AdmissionSection';
import { TestimonialsAndContact } from './components/TestimonialsAndContact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('');
  const [focusTrigger, setFocusTrigger] = useState(0);

  const scrollToTopEnquiry = (programName?: string) => {
    if (programName) {
      setSelectedProgram(programName);
    }
    setFocusTrigger((prev) => prev + 1);
    const homeEl = document.getElementById('home');
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#373435]">
      <Navbar onOpenEnquiry={() => scrollToTopEnquiry()} />

      <main className="flex-1">
        <HeroSection selectedProgram={selectedProgram} focusTrigger={focusTrigger} />
        <AboutSection />
        <ProgramsSection onEnquireProgram={(programName) => scrollToTopEnquiry(programName)} />
        <AdmissionSection onGoToEnquiry={() => scrollToTopEnquiry()} />
        <TestimonialsAndContact />
      </main>

      <Footer onOpenEnquiry={() => scrollToTopEnquiry()} />
    </div>
  );
}
