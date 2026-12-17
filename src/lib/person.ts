// Who the site is about, for search engines and AI assistants.
// The blog already points at this same @id, so keep the two in step
// (dennislysenko-tech-blog/src/lib/site.ts).
export const SITE_URL = 'https://dennislysenko.tech';
export const PERSON_ID = `${SITE_URL}/#person`;

// DRAFT: label waits on Dennis's pick.
export const LABEL = 'Fractional Monetization Lead for subscription apps';

export const personJsonLd = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Dennis Lysenko',
  jobTitle: LABEL,
  url: `${SITE_URL}/`,
  email: 'mailto:dennis@dennislysenko.tech',
  description:
    'Dennis Lysenko helps subscription apps with paywalls and pricing, and writes the iOS code to ship the changes.',
  knowsAbout: [
    'Paywall optimization',
    'App subscription pricing',
    'A/B testing',
    'RevenueCat',
    'Superwall',
    'Adapty',
    'StoreKit 2',
    'iOS development',
  ],
  sameAs: [
    'https://www.linkedin.com/in/dennis-lysenko-2038aa57/',
    'https://www.upwork.com/freelancers/dennisl',
    'https://github.com/dennislysenko',
    'https://x.com/dennis_lysenko',
    'https://blog.dennislysenko.tech',
    'https://tools.dennislysenko.tech',
  ],
};
