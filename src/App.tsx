import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { TechnicalSkillsSection } from './components/TechnicalSkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificationsSection } from './components/CertificationsSection';
import { PhotographySection } from './components/PhotographySection';
import { ConnectSection } from './components/ConnectSection';
import { Footer } from './components/Footer';
import {
  resolveInitialTheme,
  toggleThemeMode,
  type ThemeMode,
} from './utils/portfolioLogic';

const THEME_STORAGE_KEY = 'pv_portfolio_theme';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return resolveInitialTheme(saved, true);
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => toggleThemeMode(prev));
  };

  return (
    <div
      data-theme-root={theme}
      className="min-h-screen bg-[#FAFAFA] text-[#111113] dark:bg-[#050505] dark:text-[#F4F4F5] transition-colors duration-200"
    >
      <Header />
      <main>
        <HeroSection theme={theme} onSelectTheme={setTheme} />
        <ProjectsSection />
        <EducationSection />
        <TechnicalSkillsSection />
        <ExperienceSection />
        <CertificationsSection />
        <PhotographySection />
        <ConnectSection />
      </main>
      <Footer theme={theme} onToggleTheme={handleToggleTheme} />
    </div>
  );
}
