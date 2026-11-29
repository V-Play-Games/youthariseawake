import type { Coordinator, RichTextContent } from './common';

export type CompetitionIconName =
  | 'star'
  | 'clock'
  | 'bolt'
  | 'trophy'
  | 'document'
  | 'film';

export interface ConferenceHeroData {
  title: string;
  editionNumber: string;
  editionSuffix: string;
  subtitleTail: string;
}

export interface ConferenceAboutData {
  heading: string;
  paragraphs: string[];
  poster: {
    src: string;
    alt: string;
  };
  centralTheme: {
    label: string;
    quote: string;
  };
}

export interface SubthemeItem {
  number: string;
  title: string;
  description: string;
}

export interface CompetitionMetaItem {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CompetitionCategoryItem {
  title: string;
  content: RichTextContent;
}

export type CompetitionSection =
  | {
      icon: CompetitionIconName;
      title: string;
      type: 'list';
      items: RichTextContent[];
    }
  | {
      icon: CompetitionIconName;
      title: string;
      type: 'categories';
      categories: CompetitionCategoryItem[];
    };

export interface CompetitionItem {
  id: string;
  pillLabel: string;
  poster: string;
  posterAlt: string;
  tag: string;
  title: string;
  tagline: string;
  description: string;
  meta: CompetitionMetaItem[];
  sections: CompetitionSection[];
  coordinators: Coordinator[];
  brochureHref: string;
  registerHref: string;
}
