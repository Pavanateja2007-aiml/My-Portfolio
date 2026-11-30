import { PROFILE } from '../data/profileData';
import type { ThemeMode } from '../utils/portfolioLogic';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  return (
    <footer className="bg-zinc-100/60 dark:bg-[#070709]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 text-xs text-zinc-600 dark:text-zinc-400 sm:flex-row sm:items-center lg:px-8 lg:py-12">
        <p>
          © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <a href="#top" className="hover:text-zinc-950 dark:hover:text-zinc-100">
            Back to Top
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            className="font-bold text-zinc-900 dark:text-zinc-200 hover:underline cursor-pointer"
          >
            Switch to {theme === 'dark' ? 'Studio Light' : 'Noir Dark'}
          </button>
        </div>
      </div>
    </footer>
  );
}
