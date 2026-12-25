export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  field: string;
  started: string;
}

export interface ProjectEntry {
  title: string;
  description: string;
  url: string;
  approach: string;
}

export type SocialPlatform = 'linkedin' | 'github' | 'facebook';

export interface ContactItem {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export const SECTION_IDS = {
  home: 'home',
  about: 'about',
  education: 'education',
  projects: 'projects',
  interests: 'interests',
  tools: 'tools',
  contact: 'contact',
} as const;

export const PROFILE = {
  name: 'Shuayb Abdirahman Hussein',
  role: 'Electrical Engineering Student | AI-Assisted Developer',
  heroSummary:
    'A first-year Electrical Engineering student interested in Artificial Intelligence, technology, innovation, and building practical digital projects.',
  copyright: '© 2026 Shuayb Abdirahman Hussein.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_LINKS: NavItem[] = [
  { label: 'View My Projects', href: '#projects' },
  { label: 'Contact Me', href: '#contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a first-year Electrical Engineering student pursuing a Bachelor of Engineering, with a strong interest in Artificial Intelligence, technology, and digital innovation.',
  'I enjoy exploring emerging technologies and using AI-assisted development to turn ideas into practical digital solutions.',
  'My AI development journey began with Claude, continued with Google AI Studio as my primary development environment, and later included exploring Arena.ai.',
  'I believe in continuous learning, practical experimentation, and consistent improvement.',
];

export const EDUCATION: EducationEntry = {
  institution: 'Somali National University',
  degree: 'Bachelor of Engineering (B.Eng.)',
  field: 'Electrical Engineering',
  started: '2026',
};

export const PROJECTS: ProjectEntry[] = [
  {
    title: 'Faculty Quiz Platform',
    description:
      'A web-based educational project designed to support students with academic practice and preparation.',
    url: 'https://shuaybabdirahman.github.io/Faculty-quiz/',
    approach: 'AI-Assisted Development / Vibe Coding.',
  },
];

export const INTERESTS: string[] = [
  'Artificial Intelligence',
  'Electrical Engineering',
  'Emerging Technologies',
  'AI-Assisted Development',
  'Web Development',
  'Digital Innovation',
  'Problem-Solving',
];

export const TOOLS: string[] = ['Claude', 'Google AI Studio', 'Arena.ai'];

export const CONTACT_ITEMS: ContactItem[] = [
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shuayb-abdirahman-hussein-3a74643b2?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },
  {
    platform: 'github',
    label: 'GitHub',
    href: 'https://github.com/ShuaybAbdirahman',
  },
  {
    platform: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1MPmYrE8sb/',
  },
];
