import type { ActionLinkItem, RichTextContent } from './common';

export interface HeroData {
  tag: string;
  titlePrefix: string;
  titleHighlight: string;
  editionNumber: string;
  editionSuffix: string;
  subtitleTail: string;
  description: string;
  backgroundImage: string;
}

export interface QuoteItem {
  text: string;
  author: string;
}

export interface AboutData {
  eyebrow: string;
  heading: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface StatItem {
  target: number;
  suffix?: string;
  label: string;
}

export interface FlagshipEvent {
  id: string;
  variant: 'manthan' | 'udbhav';
  tag: string;
  title: string;
  date: string;
  description: RichTextContent;
  themeLabel: string;
  themeQuote: string;
  themeAccent: 'navy' | 'saffron';
  actions: ActionLinkItem[];
}

export interface OtherEventItem {
  title: string;
  accent: 'navy' | 'saffron' | 'gold';
  description: string;
}

export interface VideoGlimpseItem {
  src: string;
  title: string;
}
