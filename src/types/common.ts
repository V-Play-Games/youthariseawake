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

export interface Coordinator {
  name: string;
  phone: string;
}

export interface GuidelinesCta {
  heading: string;
  subheading?: string;
  centered?: boolean;
  actions: ActionLinkItem[];
}
