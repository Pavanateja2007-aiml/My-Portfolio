import { ArrowDownRight, ArrowUpRight, FileText, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import type { ThemeMode } from '../utils/portfolioLogic';

interface HeroSectionProps {
  theme: ThemeMode;
  onSelectTheme: (next: ThemeMode) => void;
}

export function HeroSection({ theme, onSelectTheme }: HeroSectionProps) {
  const isDark = theme === 'dark';

  return (
    <section
      id="top"
      className="scroll-mt-20 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6 pt-8 pb-20 lg:px-8 lg:pt-10 lg:pb-28">
        {/* Compact Theme Selector cleanly positioned above the Hero */}
        <div className="mb-10 flex justify-end lg:mb-14">
          <div
            role="group"
            aria-label="Theme selector"
            data-testid="theme-selector"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200/90 dark:border-zinc-800 bg-zinc-100/90 dark:bg-zinc-900/80 p-1"
          >
            <button
              type="button"
              onClick={() => onSelectTheme('dark')}
              aria-pressed={isDark}
              data-testid="theme-noir-dark"
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                isDark
                  ? 'bg-zinc-950 text-zinc-50 shadow-sm dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-700 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Noir Dark</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTheme('light')}
              aria-pressed={!isDark}
              data-testid="theme-studio-light"
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                !isDark
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Studio Light</span>
            </button>
          </div>
        </div>

        {/* Open, Balanced Two-Column Layout: Standalone Colour Portrait Left, Scientific Introduction Right */}
        <div>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,375px)_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[minmax(0,395px)_minmax(0,1fr)] xl:gap-20">
            {/* Left Column: Standalone Colour Portrait (Zero Text or Captions Beneath) */}
            <div
              data-testid="hero-portrait-frame"
              className="mx-auto w-full max-w-[340px] overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-zinc-100 dark:bg-zinc-900 shadow-[0_22px_50px_-26px_rgba(0,0,0,0.22)] dark:shadow-[0_26px_64px_-28px_rgba(0,0,0,0.85)] sm:max-w-[380px] lg:mx-0 lg:max-w-none"
            >
              <img
                src={PROFILE.portraits.heroColor.src}
                alt={PROFILE.portraits.heroColor.alt}
                referrerPolicy="no-referrer"
                className="block aspect-[4/5] w-full object-cover object-top"
              />
            </div>

            {/* Right Column: Exact Scientific Introduction */}
            <div className="max-w-xl lg:max-w-none">
              <p className="text-[13.5px] font-bold tracking-[0.03em] text-[#1D4ED8] dark:text-[#60A5FA] sm:text-sm">
                {PROFILE.heroKicker}
              </p>
              <p className="mt-1 text-[13.5px] text-zinc-500 dark:text-zinc-400">
                {PROFILE.location}
              </p>

              <h1 className="mt-4 text-[clamp(1.85rem,2.7vw,2.55rem)] font-bold leading-[1.18] tracking-[-0.015em] text-zinc-950 dark:text-zinc-50">
                {PROFILE.heroHeadline}
              </h1>

              <div className="mt-5 max-w-[58ch] space-y-3.5 text-[15.5px] leading-[1.72] text-zinc-700 dark:text-zinc-300">
                {PROFILE.heroParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <p className="mt-5 max-w-[58ch] border-l-2 border-[#1D4ED8]/70 dark:border-[#60A5FA]/70 pl-4 text-[15.5px] italic font-bold leading-[1.6] text-zinc-950 dark:text-zinc-100">
                {PROFILE.heroClosingStatement}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1D4ED8] dark:bg-[#3B82F6] px-6 py-2.5 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] dark:focus-visible:ring-offset-[#050505]"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent px-5 py-2.5 text-sm font-bold text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-100 dark:hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
