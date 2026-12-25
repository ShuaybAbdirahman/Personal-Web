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
      className="border-t border-[#e8e8e8] py-10 sm:py-12"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-[160px_1fr] md:gap-10">
        <h2
          id={headingId}
          className="text-[14px] font-semibold tracking-[-0.01em] text-[#222222] md:pt-0.5"
        >
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
