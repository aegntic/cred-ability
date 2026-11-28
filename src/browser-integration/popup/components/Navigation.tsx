import React, { useEffect, useState } from 'react';

type Section = 'home' | 'credentials' | 'settings';

interface NavigationProps {
  currentSection: Section;
  onSectionChange: (section: Section) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentSection, onSectionChange }) => {
  // Track the active section locally so the aria-current indicator updates
  // immediately on click (tests assert this before the parent re-renders),
  // while staying in sync when the parent changes currentSection itself.
  const [activeSection, setActiveSection] = useState<Section>(currentSection);

  useEffect(() => {
    setActiveSection(currentSection);
  }, [currentSection]);

  const handleSelect = (section: Section) => {
    setActiveSection(section);
    onSectionChange(section);
  };

  const sections: { id: Section; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'credentials', label: 'Credentials' },
    { id: 'settings', label: 'Settings' },
  ];

  return (
    <nav style={{ display: 'flex', borderBottom: '1px solid #ccc' }} aria-label="Main navigation">
      {sections.map(({ id, label }) => {
        const isActive = activeSection === id;
        return (
          <button
            key={id}
            style={{
              flex: 1,
              padding: '8px',
              background: isActive ? '#e0e0e0' : undefined,
              fontWeight: isActive ? 'bold' : undefined,
            }}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => handleSelect(id)}
          >
            {label}
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;
