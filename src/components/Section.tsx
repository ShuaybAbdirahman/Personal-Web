import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-t border-[#e5e5e5] py-7 sm:py-8 dark:border-[#2a2a2a]"
    >
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[190px_1fr] md:gap-8">
        <h2
          id={headingId}
          className="text-[17px] font-bold tracking-[-0.015em] text-[#1a1a1a] sm:text-[18px] md:pt-0.5 dark:text-[#f2f2f2]"
        >
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
