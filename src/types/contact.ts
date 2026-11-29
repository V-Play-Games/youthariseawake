import type { Coordinator } from './common';

export interface ContactHeroData {
  title: string;
  subtitle: string;
}

export interface ContactVenueData {
  title: string;
  lines: string[];
}

export interface ContactPhoneGroup {
  heading: string;
  people: Coordinator[];
}

export interface ContactPhonesData {
  title: string;
  groups: ContactPhoneGroup[];
}

export interface ContactEmailItem {
  label: string;
  email: string;
}

export interface ContactEmailsData {
  title: string;
  items: ContactEmailItem[];
}
