export type SocialPlatformId = 'facebook' | 'instagram' | 'youtube' | 'linkedin';

export interface NavChildLink {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
}

export interface NavItem {
  label: string;
  to?: string;
  children?: NavChildLink[];
}

export interface SocialLink {
  id: SocialPlatformId;
  label: string;
  href: string;
}
