import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#e5e5e5] dark:border-[#2a2a2a]">
      <div className="mx-auto max-w-[960px] px-5 py-7 sm:px-8">
        <p className="text-[17px] font-bold text-[#1a1a1a] dark:text-[#f2f2f2]">
          {PROFILE.name}
        </p>
        <p className="mt-1 text-[16px] font-medium text-[#5c5c5c] dark:text-[#b4b4b4]">
          {PROFILE.role}
        </p>
        <p className="mt-3 text-[15px] font-medium text-[#5c5c5c] tabular-nums dark:text-[#b4b4b4]">
          {PROFILE.copyright}
        </p>
      </div>
    </footer>
  );
}
