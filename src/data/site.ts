export const site = {
  title: 'beardless hq',
  description:
    'technology advisory and dark factory in stockholm. senior advice for teams that build, and a lights-out line of agents that ships our own ventures.',
  email: 'hello@beardless.io',
  location: 'stockholm — sweden',
  company: {
    legalName: 'beardless ab',
    orgNumber: '559078-7031',
    vatNumber: 'se559078703101',
    street: 'yrkesvägen 15',
    postcode: '122 31 enskede',
    country: 'sweden',
  },
  // appended to every venture link; utm_content is set per placement
  ventureUtm: 'utm_source=beardless.io&utm_medium=referral&utm_campaign=ventures',
  // PostHog project "beardless.io" (EU). The token is public by design.
  // footer icons: name (aria-label), url, icon file in src/icons/
  social: [
    { name: 'github', url: 'https://github.com/beardlesshq', icon: 'github' },
    { name: 'linkedin', url: 'https://www.linkedin.com/company/beardless/', icon: 'linkedin' },
  ],
  posthog: {
    key: 'phc_w7AXqkpjyUTMTozKXjxZ6MBvSvwuhfCAjn2QqgdPxrNb',
    host: 'https://eu.i.posthog.com',
    uiHost: 'https://eu.posthog.com',
  },
};
