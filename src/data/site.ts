import { withBase } from '../lib/url';

// Central place for personal details, links and navigation.
// Edit here and every page updates.
export const site = {
  name: 'Prisha Jude',
  url: 'https://prishajude.github.io/resume/',
  role: 'Electronics Engineering (VLSI Design & Technology) student',
  description:
    'Prisha Jude: VLSI Design & Technology student at VIT Chennai (class of 2028). Transistor-level circuits in Cadence Virtuoso, SystemVerilog RTL, open-source RTL-to-GDSII flows. Working toward DFT and EDA R&D.',
  email: 'prisha.jude@gmail.com',
  github: 'https://github.com/prishajude',
  /** Add the full URL when available, e.g. 'https://www.linkedin.com/in/…'. Leave empty to hide. */
  linkedin: 'https://www.linkedin.com/in/prisha-jude-9a6788337/',
  /** Shown on the contact page and in the footer. Leave empty to hide. */
  phone: '+91 8110834367',
  location: 'Chennai, India',
};

export const education = {
  institution: 'Vellore Institute of Technology, Chennai',
  degree: 'B.Tech, Electronics Engineering (VLSI Design and Technology)',
  years: '2024 – 2028',
  cgpa: '8.66 / 10',
};

export const interests = [
  'Design for Testability (DFT)',
  'Digital design and RTL verification',
  'EDA tools and algorithms',
  'Semiconductor R&D',
];

/** To update: replace public/resumes/Prisha-Jude-Resume.pdf with the new PDF (same filename). */
export const resume = {
  title: 'Resume',
  file: withBase('/resumes/Prisha-Jude-Resume.pdf'),
  note: 'VLSI Design | RTL Design & Verification | DFT & EDA R&D. One page, PDF.',
};

export const categories = {
  vlsi: 'VLSI & Semiconductor',
  digital: 'Digital Design & RTL',
  hardware: 'Electronics & Hardware',
  software: 'Software',
} as const;

export const nav = [
  { href: withBase('/projects/'), label: 'Projects' },
  { href: withBase('/journey/'), label: 'Journey' },
  { href: withBase('/skills/'), label: 'Skills' },
  { href: withBase('/about/'), label: 'About' },
  { href: withBase('/resume/'), label: 'Resume' },
  { href: withBase('/contact/'), label: 'Contact' },
];
