/**
 * Central business configuration.
 * Replace placeholder details below with your verified business information before publishing.
 * Do not invent customer testimonials, company history, certifications, or completed event counts.
 */
export const businessConfig = {
  brandName: 'Raj Darbar Catering',
  brandTagline: 'Bespoke Indian Culinary Hospitality',
  heroHeadline: 'A Royal Feast for Every Celebration',
  heroSubheadline:
    'Experience the richness of authentic Indian cuisine, thoughtfully prepared for weddings, celebrations, and unforgettable gatherings.',
  primaryCtaLabel: 'Explore Our Menu',
  secondaryCtaLabel: 'Build Your Catering Menu',
  /** International format WITHOUT '+' or spaces, e.g. 9198XXXXXXXX */
  whatsappNumber: '919000000000',
  displayPhone: '+91 90000 00000 (Placeholder)',
  email: 'enquiries@example-catering.in',
  serviceArea: 'Your City & Surrounding Regions (Editable in src/config/business.ts)',
  addressLine: 'Studio Kitchen Address Placeholder — Update before launch',
  operatingHours: 'By Appointment & Event Schedule (Editable)',
  socialLinks: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  siteUrl: 'https://satyadenim.github.io/catering.github.io/',
  notice:
    'Demonstration configuration: brand contact details, imagery pairings, and menu entries are editable placeholders until replaced with confirmed business information.',
  dietaryDisclaimer:
    'Dietary classifications (Vegetarian, Non-Vegetarian, and Jain Option on Request) are indicative placeholders. Strict allergen safety, cross-contact prevention, and Jain preparation must always be confirmed directly with the catering team.',
} as const;
