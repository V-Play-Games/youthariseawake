export type RichTextSegment = string | { strong: string };

export type RichTextContent = string | RichTextSegment[];

export type ButtonVariant = 'primary' | 'secondary' | 'outline';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ActionLinkItem {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  variant?: ButtonVariant;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface Coordinator {
  name: string;
  phone: string;
  display: string;
}

export interface GuidelinesCta {
  heading: string;
  subheading?: string;
  centered?: boolean;
  actions: ActionLinkItem[];
}

export interface GuidelinesData {
  id?: string;
  title: string;
  ordered?: boolean;
  items: RichTextContent[];
  cta?: GuidelinesCta;
}

export interface EventContactData {
  title: string;
  roleHeading: string;
  coordinators: Coordinator[];
  email: string;
}
