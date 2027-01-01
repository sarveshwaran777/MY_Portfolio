/**
 * CENTRALIZED SITE & CONTACT CONFIGURATION
 * ---------------------------------------------------------------------------
 * Update your real email, social profile URLs, and EmailJS credentials here
 * (or via Vite environment variables in `.env`).
 */

export interface SocialLinkConfig {
  id: 'email' | 'phone' | 'linkedin' | 'github' | 'x' | 'instagram';
  label: string;
  handle: string;
  href: string;
  isConfigured: boolean;
  placeholderNote: string;
}

export const SITE_CONFIG = {
  owner: {
    name: 'Sarveshwaran M',
    wordmark: 'SARVESHWARAN M',
    identity: 'Creative Technologist & Entrepreneur',
    degree: 'B.E. Electrical and Electronics Engineering',
    institution: 'V.S.B. Engineering College, Karur',
    period: '2024–2028',
    location: 'Karur, Tamil Nadu, India',
    positioning: 'Engineering × Artificial Intelligence × Entrepreneurship',
    availabilityText: 'Open to internships, collaborations & research',
    edition: 'FOLIO ED. 2026',
  },

  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
    get isConfigured(): boolean {
      return Boolean(
        this.serviceId.trim() && this.templateId.trim() && this.publicKey.trim(),
      );
    },
  },

  // Replace `isConfigured: false` with `true` once you fill in your real URLs.
  socialLinks: [
    {
      id: 'email',
      label: 'Email',
      handle: 'sarvesh729.07@gmail.com',
      href: 'mailto:sarvesh729.07@gmail.com',
      isConfigured: true,
      placeholderNote: 'Email configured in src/config/site.ts',
    },
    {
      id: 'phone',
      label: 'Phone',
      handle: '+91 6381880565',
      href: 'tel:+916381880565',
      isConfigured: true,
      placeholderNote: 'Phone number configured in src/config/site.ts',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'LinkedIn Profile',
      href: 'https://www.linkedin.com/in/sarveshwaran-m-9b8913351/',
      isConfigured: true,
      placeholderNote: 'LinkedIn profile configured in src/config/site.ts',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@sarveshwaran777',
      href: 'https://github.com/sarveshwaran777',
      isConfigured: true,
      placeholderNote: 'GitHub profile configured in src/config/site.ts',
    },
  ] satisfies SocialLinkConfig[],
};
