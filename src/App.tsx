import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Section } from './components/Section';
import { SocialIcon } from './components/SocialIcons';
import {
  ABOUT_PARAGRAPHS,
  CONTACT_ITEMS,
  EDUCATION,
  HERO_LINKS,
  INTERESTS,
  PROFILE,
  PROJECTS,
  SECTION_IDS,
  TOOLS,
} from './data/portfolio';
import {
  THEME_STORAGE_KEY,
  getNextTheme,
  resolveInitialTheme,
  type Theme,
} from './utils/theme';

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light';
  }
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    stored = null;
  }
  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return resolveInitialTheme(stored, prefersDark);
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((current) => getNextTheme(current));
  };

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] dark:bg-[#111111] dark:text-[#f2f2f2]">
      <Header theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="mx-auto max-w-[960px] px-5 sm:px-8">
        <section
          id={SECTION_IDS.home}
          aria-labelledby="hero-heading"
          className="pt-10 pb-8 sm:pt-12 sm:pb-10"
        >
          <h1
            id="hero-heading"
            className="text-balance text-[2.375rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#1a1a1a] sm:text-[3.125rem] dark:text-[#f2f2f2]"
          >
            {PROFILE.name}
          </h1>
          <p className="mt-2.5 text-balance text-[19px] font-semibold leading-[1.4] text-[#5c5c5c] sm:text-[22px] dark:text-[#b4b4b4]">
            {PROFILE.role}
          </p>
          <p className="mt-4 max-w-[68ch] text-[18px] font-medium leading-[1.58] text-[#1a1a1a] sm:text-[20px] dark:text-[#f2f2f2]">
            {PROFILE.heroSummary}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2.5">
            {HERO_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-0.5 text-[17px] font-semibold text-[#1a1a1a] underline decoration-[#b8b8b8] decoration-2 underline-offset-[5px] hover:decoration-[#1a1a1a] sm:text-[18px] dark:text-[#f2f2f2] dark:decoration-[#5c5c5c] dark:hover:decoration-[#f2f2f2]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>

        <Section id={SECTION_IDS.about} title="About">
          <div className="max-w-[68ch] space-y-3 text-[18px] font-medium leading-[1.6] text-[#1a1a1a] sm:text-[19px] dark:text-[#f2f2f2]">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id={SECTION_IDS.education} title="Education">
          <div>
            <p className="text-[19px] font-bold leading-[1.4] text-[#1a1a1a] sm:text-[20px] dark:text-[#f2f2f2]">
              {EDUCATION.institution}
            </p>
            <p className="mt-1 text-[18px] font-semibold leading-[1.5] text-[#1a1a1a] sm:text-[19px] dark:text-[#f2f2f2]">
              {EDUCATION.degree}
            </p>
            <dl className="mt-3 space-y-1.5 text-[17px] leading-[1.5] sm:text-[18px]">
              <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[96px_1fr] sm:gap-4">
                <dt className="font-medium text-[#5c5c5c] dark:text-[#b4b4b4]">
                  Field
                </dt>
                <dd className="font-semibold text-[#1a1a1a] dark:text-[#f2f2f2]">
                  {EDUCATION.field}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[96px_1fr] sm:gap-4">
                <dt className="font-medium text-[#5c5c5c] dark:text-[#b4b4b4]">
                  Started
                </dt>
                <dd className="font-semibold text-[#1a1a1a] tabular-nums dark:text-[#f2f2f2]">
                  {EDUCATION.started}
                </dd>
              </div>
            </dl>
          </div>
        </Section>

        <Section id={SECTION_IDS.projects} title="Projects">
          <div className="space-y-6">
            {PROJECTS.map((project) => (
              <article key={project.title}>
                <h3 className="text-[19px] font-bold leading-[1.4] text-[#1a1a1a] sm:text-[20px] dark:text-[#f2f2f2]">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} — View Project (opens in a new tab)`}
                    className="group inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[#1a1a1a] hover:text-[#444444] dark:text-[#f2f2f2] dark:hover:text-[#cccccc]"
                  >
                    <span>{project.title}</span>
                    <span
                      aria-hidden="true"
                      className="text-[#5c5c5c] dark:text-[#b4b4b4]"
                    >
                      →
                    </span>
                    <span className="text-[17px] font-semibold underline decoration-[#b8b8b8] decoration-2 underline-offset-[4px] group-hover:decoration-[#1a1a1a] sm:text-[18px] dark:decoration-[#5c5c5c] dark:group-hover:decoration-[#f2f2f2]">
                      View Project
                    </span>
                  </a>
                </h3>
                <p className="mt-1.5 max-w-[68ch] text-[18px] font-medium leading-[1.6] text-[#1a1a1a] sm:text-[19px] dark:text-[#f2f2f2]">
                  {project.description}
                </p>
                <dl className="mt-3 text-[17px] leading-[1.5] sm:text-[18px]">
                  <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[215px_1fr] sm:gap-4">
                    <dt className="font-medium text-[#5c5c5c] dark:text-[#b4b4b4]">
                      Development approach
                    </dt>
                    <dd className="font-semibold text-[#1a1a1a] dark:text-[#f2f2f2]">
                      {project.approach}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </Section>

        <Section id={SECTION_IDS.interests} title="Interests">
          <ul className="grid grid-cols-1 gap-x-8 gap-y-2 text-[17px] font-semibold leading-[1.5] text-[#1a1a1a] sm:grid-cols-2 sm:text-[18px] lg:grid-cols-3 dark:text-[#f2f2f2]">
            {INTERESTS.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </Section>

        <Section id={SECTION_IDS.tools} title="Tools">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[17px] font-semibold leading-[1.5] text-[#1a1a1a] sm:text-[18px] dark:text-[#f2f2f2]">
            {TOOLS.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </Section>

        <Section id={SECTION_IDS.contact} title="Contact">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[17px] font-semibold leading-[1.5] sm:text-[18px]">
            {CONTACT_ITEMS.map((item) => (
              <li key={item.platform}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label} (opens in a new tab)`}
                  className="group inline-flex items-center gap-2.5 py-0.5 text-[#1a1a1a] hover:text-[#444444] dark:text-[#f2f2f2] dark:hover:text-[#cccccc]"
                >
                  <SocialIcon
                    platform={item.platform}
                    className="h-5 w-5 shrink-0 text-[#1a1a1a] group-hover:text-[#444444] dark:text-[#f2f2f2] dark:group-hover:text-[#cccccc]"
                  />
                  <span className="underline decoration-[#b8b8b8] decoration-2 underline-offset-[4px] group-hover:decoration-[#1a1a1a] dark:decoration-[#5c5c5c] dark:group-hover:decoration-[#f2f2f2]">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
