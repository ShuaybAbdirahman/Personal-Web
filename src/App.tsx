import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Section } from './components/Section';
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
import { SocialIcon } from './components/SocialIcons';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#222222]">
      <Header />

      <main className="mx-auto max-w-[820px] px-6 sm:px-8">
        <section
          id={SECTION_IDS.home}
          aria-labelledby="hero-heading"
          className="pt-14 pb-12 sm:pt-20 sm:pb-16"
        >
          <h1
            id="hero-heading"
            className="text-balance text-[1.875rem] font-semibold leading-[1.18] tracking-[-0.025em] text-[#222222] sm:text-[2.25rem]"
          >
            {PROFILE.name}
          </h1>
          <p className="mt-3 text-balance text-[16px] leading-[1.5] text-[#767676] sm:text-[17px]">
            {PROFILE.role}
          </p>
          <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#222222]">
            {PROFILE.heroSummary}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            {HERO_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 text-[15px] font-medium text-[#222222] underline decoration-[#c6c6c6] underline-offset-[5px] hover:decoration-[#222222]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>

        <Section id={SECTION_IDS.about} title="About">
          <div className="space-y-4 text-[15px] leading-[1.75] text-[#222222] sm:text-[16px]">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id={SECTION_IDS.education} title="Education">
          <div>
            <p className="text-[16px] font-medium leading-[1.5] text-[#222222]">
              {EDUCATION.institution}
            </p>
            <p className="mt-1 text-[15px] leading-[1.6] text-[#222222]">
              {EDUCATION.degree}
            </p>
            <dl className="mt-4 space-y-2 text-[15px] leading-[1.6]">
              <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[92px_1fr] sm:gap-4">
                <dt className="text-[#767676]">Field</dt>
                <dd className="text-[#222222]">{EDUCATION.field}</dd>
              </div>
              <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[92px_1fr] sm:gap-4">
                <dt className="text-[#767676]">Started</dt>
                <dd className="text-[#222222] tabular-nums">
                  {EDUCATION.started}
                </dd>
              </div>
            </dl>
          </div>
        </Section>

        <Section id={SECTION_IDS.projects} title="Projects">
          <div className="space-y-8">
            {PROJECTS.map((project) => (
              <article key={project.title}>
                <h3 className="text-[16px] font-medium leading-[1.5] text-[#222222]">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} — View Project (opens in a new tab)`}
                    className="group inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[#222222] hover:text-[#555555]"
                  >
                    <span>{project.title}</span>
                    <span aria-hidden="true" className="text-[#767676]">
                      →
                    </span>
                    <span className="text-[15px] font-normal underline decoration-[#c6c6c6] underline-offset-[4px] group-hover:decoration-[#222222]">
                      View Project
                    </span>
                  </a>
                </h3>
                <p className="mt-2 text-[15px] leading-[1.7] text-[#222222] sm:text-[16px]">
                  {project.description}
                </p>
                <dl className="mt-4 text-[15px] leading-[1.6]">
                  <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[176px_1fr] sm:gap-4">
                    <dt className="text-[#767676]">Development approach</dt>
                    <dd className="text-[#222222]">{project.approach}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </Section>

        <Section id={SECTION_IDS.interests} title="Interests">
          <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 text-[15px] leading-[1.6] text-[#222222] sm:grid-cols-2">
            {INTERESTS.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </Section>

        <Section id={SECTION_IDS.tools} title="Tools">
          <ul className="space-y-2 text-[15px] leading-[1.6] text-[#222222]">
            {TOOLS.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </Section>

        <Section id={SECTION_IDS.contact} title="Contact">
          <ul className="space-y-3 text-[15px] leading-[1.6]">
            {CONTACT_ITEMS.map((item) => (
              <li key={item.platform}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label} (opens in a new tab)`}
                  className="group inline-flex items-center gap-2.5 py-0.5 text-[#222222] hover:text-[#555555]"
                >
                  <SocialIcon
                    platform={item.platform}
                    className="h-4 w-4 shrink-0 text-[#222222] group-hover:text-[#555555]"
                  />
                  <span className="underline decoration-[#c6c6c6] underline-offset-[4px] group-hover:decoration-[#222222]">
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
