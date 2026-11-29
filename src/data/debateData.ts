import type {
  DebateAwardsData,
  DebateHeroData,
  DebateMotionData,
  EventContactData,
  GuidelinesData,
  PageMeta,
} from '../types';

export const DEBATE_META: PageMeta = {
  title: 'Udbhav 2027 | National Inter-University Debate Competition',
  description:
    'Udbhav: 20th National Inter-University Debate Competition under YUVA 2027. Bilingual debate platform for university students across India.',
};

export const DEBATE_HERO: DebateHeroData = {
  title: 'Udbhav 2027',
  editionNumber: '20',
  editionSuffix: 'th',
  subtitleTail: 'National Inter-University Debate Competition · January 14-15, 2027',
};

export const DEBATE_MOTION: DebateMotionData = {
  label: 'Debate Motion / वाद-विवाद का विषय',
  english:
    '"AI-led development is compatible for generating mass employment opportunities for Indian youth."',
  hindi:
    '"कृत्रिम बुद्धिमत्ता आधारित विकास भारतीय युवाओं के लिये व्यापक रोजगार के अवसर सृजित करने में संगत है।"',
};

export const DEBATE_AWARDS: DebateAwardsData = {
  poster: {
    src: '/img/posters/udbhav-poster.png',
    alt: 'Udbhav 2027 poster',
  },
  heading: 'Awards & Recognition',
  intro:
    'Udbhav provides a nationwide competitive stage to celebrate debate eloquence. Outstanding speakers are honored with prestigious awards, trophies, and cash prizes to recognize their debating talent.',
  prizes: [
    { title: 'Winner Prize', amount: 'Rs. 5,000', featured: true },
    { title: 'Runner Up', amount: 'Rs. 3,000', featured: false },
  ],
  extrasIntro: 'Additionally, each category (Hindi & English) will feature:',
  extras: [
    ['A prestigious ', { strong: "Winner's Shield" }, ' awarded to the top university team'],
    [{ strong: 'Two Consolation Prizes' }, ' for outstanding speakers'],
    [{ strong: 'Four Special Recognition Prizes' }, ' in each language category'],
    ['Official ', { strong: 'Participation Certificates' }, ' awarded to all contest delegates'],
  ],
  note: 'Note: The Pantnagar University host team competes for individual speaker prizes only.',
};

export const DEBATE_GUIDELINES: GuidelinesData = {
  title: 'Debate Rules & Guidelines',
  items: [
    [
      { strong: 'Bilingual Contest Structure:' },
      ' The debate is conducted in Hindi and English separately on the campus of G.B. Pant University of Agriculture & Technology.',
    ],
    [
      { strong: 'Team Representation:' },
      ' Each participating university is entitled to enter two teams of two delegates each (one Hindi, one English team). In each team, one member speaks ',
      { strong: 'for' },
      ' and one member speaks ',
      { strong: 'against' },
      ' the topic.',
    ],
    [
      { strong: 'Fostering New Talents:' },
      ' To constantly promote and encourage new speakers, any previous participants who have secured first position in this contest in past years are not eligible to compete.',
    ],
    [
      { strong: 'Time Allotment:' },
      ' Each speaker is allotted ',
      { strong: '5 + 1 minutes' },
      '. Immediately following each speech, there will be a Q&A session.',
    ],
    [
      { strong: 'Question & Answer Round:' },
      " The questions from judges/house will be restricted to 1 minute, and the speaker's response must be completed in the next 2 minutes.",
    ],
    [
      { strong: 'No Written Speeches:' },
      ' Speakers reading from pre-written text will not be eligible for prizes. A single slip of paper bearing only brief key bullet points is permitted.',
    ],
    [
      { strong: 'Final Adjudication:' },
      ' The decisions of the judging panel shall be final and binding on all participating universities.',
    ],
    [
      { strong: 'Registration Deadline:' },
      ' The final date for debate team registration is ',
      { strong: 'December 05, 2026' },
      '.',
    ],
  ],
  cta: {
    heading: 'Join the National Debate Arena',
    centered: true,
    actions: [
      {
        label: 'Register for National Debate',
        href: 'https://forms.gle/M331NjromxwtMoQBA',
        variant: 'primary',
      },
    ],
  },
};

export const DEBATE_ACCOMMODATION: GuidelinesData = {
  id: 'accommodation',
  title: 'Accommodation',
  ordered: true,
  items: [
    [
      'Accommodation will be provided from the evening of 13 Jan, 2027 to 15 Jan, 2027.',
    ],
    ['Meals will be provided from 14 Jan, 2027 to 15 Jan, 2027.'],
    [
      'Participants are requested to make their own arrangements for accommodation and meals beyond the aforementioned period.',
    ],
  ],
};

export const DEBATE_CONTACT: EventContactData = {
  title: 'Contact Info for Udbhav',
  roleHeading: 'Debate Coordinators',
  coordinators: [
    { name: 'Sonakshi Singh', phone: '8273567103', display: '+91 82735 67103' },
    { name: 'Yash Gupta', phone: '8354900677', display: '+91 83549 00677' },
    { name: 'Jatin Rathi', phone: '9368270794', display: '+91 93682 70794' },
  ],
  email: 'yuva.pantnagar@gmail.com',
};
