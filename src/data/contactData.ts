import type {
  ContactEmailsData,
  ContactHeroData,
  ContactPhonesData,
  ContactVenueData,
  PageMeta,
} from '../types';

export const CONTACT_META: PageMeta = {
  title: 'Contact Us | YUVA 2027',
  description:
    'Get in touch with Vivekanand Swadhyay Mandal for YUVA 2027 queries, registrations, venues, or coordination.',
};

export const CONTACT_HERO: ContactHeroData = {
  title: 'Contact Us',
  subtitle: 'Get in Touch with Team VSM',
};

export const CONTACT_VENUE: ContactVenueData = {
  title: 'Event Venue Address',
  lines: [
    'G.B. Pant University of Agriculture & Technology, Pantnagar',
    'Udham Singh Nagar (263145) – Uttarakhand, India',
  ],
};

export const CONTACT_PHONES: ContactPhonesData = {
  title: 'Phone Contacts',
  groups: [
    {
      heading: 'National Youth Conference (Manthan):',
      people: [
        { name: 'Tannu Kalauni', phone: '9058067550', display: '+91 90580 67550' },
        { name: 'Kavya Upadhyay', phone: '9389913527', display: '+91 93899 13527' },
        { name: 'Saksham Chhabra', phone: '9389801077', display: '+91 93898 01077' },
      ],
    },
    {
      heading: 'National Debate Competition (Udbhav):',
      people: [
        { name: 'Sonakshi Singh', phone: '8273567103', display: '+91 82735 67103' },
        { name: 'Yash Gupta', phone: '8354900677', display: '+91 83549 00677' },
        { name: 'Jatin Rathi', phone: '9368270794', display: '+91 93682 70794' },
      ],
    },
  ],
};

export const CONTACT_EMAILS: ContactEmailsData = {
  title: 'Official Email Addresses',
  items: [
    { label: 'For Conference:', email: 'iyc.pantnagar@gmail.com' },
    { label: 'For Debate:', email: 'yuva.pantnagar@gmail.com' },
  ],
};

export const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=govind%20ballabh%20university%20pantnagar&t=&z=13&ie=UTF8&iwloc=&output=embed';
