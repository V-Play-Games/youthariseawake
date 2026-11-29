import type { SiteConfig } from '../types';

export const SITE_CONFIG: SiteConfig = {
  brandName: 'YUVA 2027',
  organization: 'Vivekanand Swadhyay Mandal',
  logo: {
    src: '/img/brand/logo.png',
    alt: 'YUVA Logo',
  },
  forms: {
    conference: 'https://forms.gle/6RnbJbcr39h3rUw48',
    paperSubmission: 'https://forms.gle/JZ5s1Binujg3w5mx8',
    debate: 'https://forms.gle/M331NjromxwtMoQBA',
  },
  navItems: [
    { label: 'Home', to: '/' },
    {
      label: 'Register',
      children: [
        {
          label: 'National Youth Conference',
          href: 'https://forms.gle/6RnbJbcr39h3rUw48',
          external: true,
        },
        {
          label: 'Paper Submission',
          href: 'https://forms.gle/JZ5s1Binujg3w5mx8',
          external: true,
        },
        {
          label: 'Manthan Competitions',
          to: '/conference#competitions',
        },
        {
          label: 'National Debate',
          href: 'https://forms.gle/M331NjromxwtMoQBA',
          external: true,
        },
      ],
    },
    {
      label: 'Events',
      children: [
        {
          label: 'National Youth Conference',
          to: '/conference',
        },
        {
          label: '↳ Manthan Competitions',
          to: '/conference#competitions',
        },
        {
          label: 'National Debate',
          to: '/debate',
        },
      ],
    },
    {
      label: 'Brochures',
      children: [
        {
          label: 'National Youth Conference',
          href: '/docs/manthan-brochure.pdf',
          external: true,
        },
        {
          label: 'Manthan Competitions',
          to: '/conference#competitions',
        },
        {
          label: 'National Debate',
          href: '/docs/udbhav-brochure.pdf',
          external: true,
        },
      ],
    },
    { label: 'Dignitaries', to: '/dignitaries' },
    { label: 'Contact', to: '/contact' },
  ],
  socialLinks: [
    {
      id: 'facebook',
      label: 'Facebook',
      href: 'https://www.facebook.com/yuva.pantnagar',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/vsmpantnagar/',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      href: 'https://www.youtube.com/user/vsmpantnagarchannel',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/vivekananda-swadhyay-mandal',
    },
  ],
  footer: {
    address: {
      organization: 'Vivekanand Swadhyay Mandal',
      location: 'Pantnagar, Uttarakhand',
      pincode: 'Pincode - 263145',
      email: 'iyc.pantnagar@gmail.com',
    },
    quickLinks: [
      { label: 'VSM Website', href: 'https://www.vsmpantnagar.org' },
      {
        label: 'Locate Us (Map)',
        href: 'https://www.google.com/maps/place/G.B.+Pant+University+Of+Agriculture+And+Technology/@29.0228673,79.4857472,17z/data=!3m1!4b1!4m5!3m4!1s0x39091c4086dd02cb:0x39248f0543ed8f5a!8m2!3d29.0228626!4d79.4879412?hl=en-US',
      },
    ],
    copyrightYear: '2027',
    teamName: 'Team VSM',
    orgFootnote: 'Vivekanand Swadhyay Mandal, Pantnagar',
  },
};
