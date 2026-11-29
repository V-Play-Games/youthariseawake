import type { Coordinator } from '../types';

export const DEBATE_MOTION = {
  english:
    '"AI-led development is compatible for generating mass employment opportunities for Indian youth."',
  hindi:
    '"कृत्रिम बुद्धिमत्ता आधारित विकास भारतीय युवाओं के लिये व्यापक रोजगार के अवसर सृजित करने में संगत है।"',
} as const;

export const DEBATE_CONTACT: Coordinator[] = [
  { name: 'Sonakshi Singh', phone: '8273567103' },
  { name: 'Yash Gupta', phone: '8354900677' },
  { name: 'Jatin Rathi', phone: '9368270794' },
];
