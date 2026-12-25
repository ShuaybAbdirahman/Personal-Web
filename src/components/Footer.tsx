import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#e8e8e8]">
      <div className="mx-auto max-w-[820px] px-6 py-10 sm:px-8">
        <p className="text-[14px] font-medium text-[#222222]">{PROFILE.name}</p>
        <p className="mt-1 text-[14px] text-[#767676]">{PROFILE.role}</p>
        <p className="mt-4 text-[13px] text-[#767676] tabular-nums">
          {PROFILE.copyright}
        </p>
      </div>
    </footer>
  );
}
