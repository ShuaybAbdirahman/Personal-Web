import { Moon, Sun } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SECTION_IDS } from '../data/portfolio';
import type { Theme } from '../utils/theme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header className="border-b border-[#e5e5e5] dark:border-[#2a2a2a]">
      <div className="mx-auto grid max-w-[960px] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2.5 px-5 py-4 sm:grid-cols-[auto_1fr_auto] sm:gap-x-6 sm:px-8">
        <a
          href={`#${SECTION_IDS.home}`}
          className="col-start-1 row-start-1 shrink-0 whitespace-nowrap text-[17px] font-bold tracking-[-0.02em] text-[#1a1a1a] hover:underline hover:decoration-[#c4c4c4] hover:underline-offset-[4px] sm:text-[19px] dark:text-[#f2f2f2] dark:hover:decoration-[#525252]"
        >
          {PROFILE.name}
        </a>

        <nav
          aria-label="Primary"
          className="col-span-2 row-start-2 flex flex-wrap items-center gap-x-6 gap-y-1.5 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:justify-end"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap py-0.5 text-[16px] font-semibold text-[#4a4a4a] hover:text-[#1a1a1a] hover:underline hover:decoration-[#1a1a1a] hover:underline-offset-[4px] sm:text-[17px] dark:text-[#bcbcbc] dark:hover:text-[#f2f2f2] dark:hover:decoration-[#f2f2f2]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={isDark}
          className="col-start-2 row-start-1 inline-flex shrink-0 cursor-pointer items-center gap-1.5 justify-self-end whitespace-nowrap rounded-md border border-[#c8c8c8] px-3 py-1.5 text-[15px] font-semibold text-[#1a1a1a] hover:border-[#1a1a1a] sm:col-start-3 dark:border-[#444444] dark:text-[#f2f2f2] dark:hover:border-[#f2f2f2]"
        >
          {isDark ? (
            <>
              <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Light</span>
            </>
          ) : (
            <>
              <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Dark</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
