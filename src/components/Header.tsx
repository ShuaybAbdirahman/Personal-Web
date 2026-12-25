import { NAV_ITEMS, PROFILE, SECTION_IDS } from '../data/portfolio';

export function Header() {
  return (
    <header className="border-b border-[#e8e8e8]">
      <div className="mx-auto flex max-w-[820px] flex-col gap-3 px-6 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-8">
        <a
          href={`#${SECTION_IDS.home}`}
          className="shrink-0 whitespace-nowrap text-[15px] font-medium tracking-[-0.01em] text-[#222222] hover:underline hover:decoration-[#c6c6c6] hover:underline-offset-[4px]"
        >
          {PROFILE.name}
        </a>

        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap py-1 text-[14px] text-[#767676] hover:text-[#222222] hover:underline hover:decoration-[#222222] hover:underline-offset-[4px]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
