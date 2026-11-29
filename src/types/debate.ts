import type { RichTextContent } from './common';

export interface DebateHeroData {
  title: string;
  editionNumber: string;
  editionSuffix: string;
  subtitleTail: string;
}

export interface DebateMotionData {
  label: string;
  english: string;
  hindi: string;
}

export interface PrizeItem {
  title: string;
  amount: string;
  featured: boolean;
}

export interface DebateAwardsData {
  poster: {
    src: string;
    alt: string;
  };
  heading: string;
  intro: string;
  prizes: PrizeItem[];
  extrasIntro: string;
  extras: RichTextContent[];
  note: string;
}
