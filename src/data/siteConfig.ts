import type { NavItem, SocialLink } from '../types';

export const FESTIVAL_YEAR = 2027;
export const YUVA_EDITION = FESTIVAL_YEAR - 2005;
export const CONFERENCE_EDITION = FESTIVAL_YEAR - 2005;
export const DEBATE_EDITION = FESTIVAL_YEAR - 2007;
export const VSM_YEARS = FESTIVAL_YEAR - 2000;

export const FORM_LINKS = {
  conference: 'https://forms.gle/6RnbJbcr39h3rUw48',
  paperSubmission: 'https://forms.gle/JZ5s1Binujg3w5mx8',
  debate: 'https://forms.gle/M331NjromxwtMoQBA',
} as const;

export const OFFICIAL_EMAILS = {
  conference: 'iyc.pantnagar@gmail.com',
  debate: 'yuva.pantnagar@gmail.com',
} as const;

export const DEADLINES = {
  paperSubmission: 'November 15, 2026',
  debateRegistration: 'December 05, 2026',
  manthanCompetitions: 'December 20, 2026',
} as const;

export const EVENT_DATES = {
  festival: `January 12 to 16, ${FESTIVAL_YEAR}`,
  manthan: `January 12–13, ${FESTIVAL_YEAR}`,
  udbhav: `January 14–15, ${FESTIVAL_YEAR}`,
} as const;

export const VENUE = {
  short: 'GBPUAT, Pantnagar',
  full: 'G.B. Pant University of Agriculture & Technology, Pantnagar',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Register',
    children: [
      {
        label: 'National Youth Conference',
        href: FORM_LINKS.conference,
        external: true,
      },
      {
        label: 'Paper Submission',
        href: FORM_LINKS.paperSubmission,
        external: true,
      },
      {
        label: 'Manthan Competitions',
        to: '/conference#competitions',
      },
      {
        label: 'National Debate',
        href: FORM_LINKS.debate,
        external: true,
      },
    ],
  },
  {
    label: 'Events',
    children: [
      {
        label: 'National Youth Conference',
        to: '/conference',
      },
      {
        label: '↳ Manthan Competitions',
        to: '/conference#competitions',
      },
      {
        label: 'National Debate',
        to: '/debate',
      },
    ],
  },
  {
    label: 'Brochures',
    children: [
      {
        label: 'National Youth Conference',
        href: '/docs/manthan-brochure.pdf',
        external: true,
      },
      {
        label: 'Manthan Competitions',
        to: '/conference#competitions',
      },
      {
        label: 'National Debate',
        href: '/docs/udbhav-brochure.pdf',
        external: true,
      },
    ],
  },
  { label: 'Dignitaries', to: '/dignitaries' },
  { label: 'Contact', to: '/contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/yuva.pantnagar',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/vsmpantnagar',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/user/vsmpantnagarchannel',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/vivekananda-swadhyay-mandal',
  },
];
