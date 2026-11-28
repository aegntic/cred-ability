import React, { useState } from 'react';
import Navigation from './Navigation';
import './PopupContainer.css';

type Section = 'home' | 'credentials' | 'settings';

const SECTION_PLACEHOLDER: Record<Section, { heading: string; text: string } | null> = {
  home: { heading: 'CRED-ABILITY', text: 'Welcome to the credential manager extension' },
  credentials: { heading: 'Credentials', text: 'Credential list view coming soon' },
  settings: { heading: 'Settings', text: 'Settings panel coming soon' },
};

const PopupContainer: React.FC = () => {
  const [section, setSection] = useState<Section>('home');
  const placeholder = SECTION_PLACEHOLDER[section];

  return (
    <div>
      <Navigation currentSection={section} onSectionChange={setSection} />
      <main tabIndex={0} aria-live="polite">
        {placeholder && (
          <section aria-labelledby={`${section}-heading`}>
            <h1 id={`${section}-heading`}>{placeholder.heading}</h1>
            <p>{placeholder.text}</p>
          </section>
        )}
      </main>
    </div>
  );
};

export default PopupContainer;
