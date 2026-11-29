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

export interface QuickLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  brandName: string;
  organization: string;
  logo: {
    src: string;
    alt: string;
  };
  forms: {
    conference: string;
    paperSubmission: string;
    debate: string;
  };
  navItems: NavItem[];
  socialLinks: SocialLink[];
  footer: {
    address: {
      organization: string;
      location: string;
      pincode: string;
      email: string;
    };
    quickLinks: QuickLink[];
    copyrightYear: string;
    teamName: string;
    orgFootnote: string;
  };
}
