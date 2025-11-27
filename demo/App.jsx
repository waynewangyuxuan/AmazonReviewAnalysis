import React, { useState } from 'react';
import { Navigation } from './components';
import {
  CoverSection,
  ProblemSection,
  DataSection,
  EDASection,
  ModelsSection,
  ResultsSection,
  ConclusionSection,
} from './sections';

const SECTIONS = [
  { id: 'cover', Component: CoverSection },
  { id: 'problem', Component: ProblemSection },
  { id: 'data', Component: DataSection },
  { id: 'eda', Component: EDASection },
  { id: 'models', Component: ModelsSection },
  { id: 'results', Component: ResultsSection },
  { id: 'conclusion', Component: ConclusionSection },
];

export default function App() {
  const [currentSection, setCurrentSection] = useState(0);

  const handleNavigate = (index) => {
    setCurrentSection(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const CurrentSection = SECTIONS[currentSection].Component;
  const sectionProps = currentSection === 0
    ? { onStart: () => handleNavigate(1) }
    : {};

  return (
    <div
      className="min-h-screen"
      style={{ fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, serif" }}
    >
      {/* Paper texture background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-20 z-0"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")'
        }}
      />

      {/* Navigation */}
      <Navigation
        currentSection={currentSection}
        onNavigate={handleNavigate}
        totalSections={SECTIONS.length}
      />

      {/* Content */}
      <div className={`relative z-10 ${currentSection > 0 ? 'pt-12' : ''}`}>
        <CurrentSection {...sectionProps} />
      </div>
    </div>
  );
}
