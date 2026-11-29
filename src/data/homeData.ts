import type {
  AboutData,
  FlagshipEvent,
  HeroData,
  OtherEventItem,
  PageMeta,
  QuoteItem,
  StatItem,
  VideoGlimpseItem,
} from '../types';

export const HOME_META: PageMeta = {
  title: 'YUVA 2027 | National Youth Awakening Festival',
  description:
    'YUVA 2027 - 22nd National Youth Awakening Festival organized by Vivekanand Swadhyay Mandal, GBPUA&T Pantnagar. Commemorating Swami Vivekanand and Netaji Subhas Chandra Bose.',
};

export const HERO_DATA: HeroData = {
  tag: 'Vivekanand Swadhyay Mandal',
  titlePrefix: 'YUVA',
  titleHighlight: '2027',
  editionNumber: '22',
  editionSuffix: 'nd',
  subtitleTail: 'National Youth Awakening Festival',
  description:
    'A 5-day national festival celebrating youth awakening, intellectual discourse, leadership development, and nation-building from January 12 to 16, 2027.',
  backgroundImage: '/img/backgrounds/yuva_2025.jpg',
};

export const QUOTES_DATA: QuoteItem[] = [
  {
    text: '"A brave, frank, clean-hearted, courageous and aspiring youth is the only foundation on which the future nation can be built."',
    author: '- Swami Vivekanand',
  },
  {
    text: '"Take up one idea. Make that one idea your life – think of it, dream of it, live on that idea. Let the brain, muscles, nerves, every part of your body, be full of that idea, and just leave every other idea alone. This is the way to success."',
    author: '- Swami Vivekanand',
  },
  {
    text: '"My hope of the future lies in the youths of character — intelligent, renouncing all for the service of others, and obedient — who can sacrifice their lives in working out my ideas and thereby do good to themselves and the country at large."',
    author: '- Swami Vivekanand',
  },
  {
    text: '"Strength is Life, Weakness is Death. Expansion is Life, Contraction is Death. Love is Life, Hatred is Death."',
    author: '- Swami Vivekanand',
  },
  {
    text: '"All the powers in the universe are already ours. It is we who have put our hands before our eyes and cry that it is dark."',
    author: '- Swami Vivekanand',
  },
];

export const ABOUT_DATA: AboutData = {
  eyebrow: 'Welcome to YUVA 2027',
  heading: 'Man-Making & Nation-Building',
  image: {
    src: '/img/dignitaries/swami_vivekananda.jpg',
    alt: 'Swami Vivekanand Portrait',
  },
};

export const STATS_DATA: StatItem[] = [
  { target: 27, suffix: ' Yrs', label: 'Inspiring Leadership' },
  { target: 50, suffix: '+', label: 'Universities Represented' },
  { target: 3000, suffix: '+', label: 'Enthusiastic Participants' },
];

export const FLAGSHIP_EVENTS_DATA: FlagshipEvent[] = [
  {
    id: 'manthan',
    variant: 'manthan',
    tag: 'National Youth Conference',
    title: 'Manthan',
    date: 'January 12-13, 2027',
    description: [
      'Manthan is a premium forum designed to encourage constructive social dialogues around subjects of prime importance. Participants can present research papers or compete in 4 flagship innovation challenges: ',
      { strong: 'SAMADHAN' },
      ' (Idea Pitching), ',
      { strong: 'VICHAAR-DHARA' },
      ' (Innovation Relay), ',
      { strong: 'Infographic Contest' },
      ', and ',
      { strong: 'SANCHAAR' },
      ' (Newsroom Contest).',
    ],
    themeLabel: 'Conference Theme',
    themeQuote:
      '"Developing the Indian Model of Sustainable and Inclusive Development: Roles and Responsibilities of Indian Youth"',
    themeAccent: 'navy',
    actions: [
      { label: 'Learn More', to: '/conference', variant: 'outline' },
      {
        label: 'Competitions',
        to: '/conference#competitions',
        variant: 'secondary',
      },
      {
        label: 'Register',
        href: 'https://forms.gle/6RnbJbcr39h3rUw48',
        external: true,
        variant: 'primary',
      },
    ],
  },
  {
    id: 'udbhav',
    variant: 'udbhav',
    tag: 'Inter-University Debate',
    title: 'Udbhav',
    date: 'January 14-15, 2027',
    description: [
      'Gathering representing speakers from over 50 universities across India. Udbhav represents a major platform to debate, deliberate and dialogue on complex sociocultural topics, testing public speaking, logic, and reasoning capabilities of the youth.',
    ],
    themeLabel: 'Debate Topic',
    themeQuote:
      '"AI-led development is compatible for generating mass employment opportunities for Indian youth."',
    themeAccent: 'saffron',
    actions: [
      { label: 'Learn More', to: '/debate', variant: 'outline' },
      {
        label: 'Register',
        href: 'https://forms.gle/M331NjromxwtMoQBA',
        external: true,
        variant: 'primary',
      },
    ],
  },
];

export const OTHER_EVENTS_DATA: OtherEventItem[] = [
  {
    title: 'Orator of the Zone',
    accent: 'navy',
    description:
      'Specifically organized for class 6th to 12th school students around Pantnagar to highlight and nurture young public speaking capabilities.',
  },
  {
    title: 'Bharat Ko Jaano',
    accent: 'saffron',
    description:
      "An annual quiz competition attracting over 3000 students from schools of Haldwani, Pantnagar, Rudrapur & Kashipur to learn about India's culture and heritage.",
  },
  {
    title: 'Youth March',
    accent: 'gold',
    description:
      'A spectacular youth walk covering all 21 university hostels at GBPUA&T with participation of over 700 students and faculty members.',
  },
];

export const VIDEO_GLIMPSES_DATA: VideoGlimpseItem[] = [
  {
    src: 'https://www.youtube.com/embed/DH2M2ppnOts',
    title: 'YUVA Festival Overview',
  },
  {
    src: 'https://www.youtube.com/embed/sr5gLpqZfJk',
    title: 'YUVA Celebrations highlights',
  },
];
