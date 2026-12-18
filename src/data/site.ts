// Central place for personal details, links and navigation.
// Edit here and every page updates.
export const site = {
  name: 'Prisha Jude',
  url: 'https://prishajude.github.io',
  role: 'Electronics Engineering (VLSI Design & Technology) student',
  description:
    'Prisha Jude: VLSI Design & Technology student at VIT Chennai (class of 2028). Transistor-level circuits in Cadence Virtuoso, SystemVerilog RTL, open-source RTL-to-GDSII flows. Working toward DFT and EDA R&D.',
  email: 'prisha.jude@gmail.com',
  github: 'https://github.com/prishajude',
  /** Add the full URL when available, e.g. 'https://www.linkedin.com/in/…'. Leave empty to hide. */
  linkedin: '',
  location: 'Chennai, India',
};

export const education = {
  institution: 'Vellore Institute of Technology, Chennai',
  degree: 'B.Tech, Electronics Engineering (VLSI Design and Technology)',
  years: '2024 – 2028 (expected)',
  cgpa: '8.66 / 10',
};

export const interests = [
  'Design for Testability (DFT)',
  'Digital design and RTL verification',
  'EDA tools and algorithms',
  'Semiconductor R&D',
];

export const resumes = [
  {
    title: 'DFT, Digital Design & ASIC Verification',
    file: '/resumes/Prisha-Jude-Resume-DFT-Digital-Design.pdf',
    note: 'Leads with RTL verification and the RTL-to-GDSII flow.',
  },
  {
    title: 'Semiconductor R&D & EDA Engineering',
    file: '/resumes/Prisha-Jude-Resume-RnD-EDA.pdf',
    note: 'Leads with tool flows, modelling and reproducible analysis.',
  },
];

export const categories = {
  vlsi: 'VLSI & Semiconductor',
  digital: 'Digital Design & RTL',
  hardware: 'Electronics & Hardware',
  software: 'Software',
} as const;

export const nav = [
  { href: '/projects/', label: 'Projects' },
  { href: '/journey/', label: 'Journey' },
  { href: '/skills/', label: 'Skills' },
  { href: '/about/', label: 'About' },
  { href: '/resume/', label: 'Résumé' },
  { href: '/contact/', label: 'Contact' },
];
