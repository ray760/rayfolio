/** Site-wide details that do not depend on Ray's employer. */
export const site = {
  name: 'Ray Robertson',
  title: 'Product Owner',
  focus: 'Design systems, UX and accessibility',
  // One line, no employer name, so it survives a job change.
  tagline:
    'I turn design intent into products teams can build and customers trust.',
  description:
    'Ray Robertson is a Product Owner focused on design systems, UX and accessibility.',
  // TODO(Ray): confirm which email goes on the site.
  email: 'ray760@yahoo.com',
  linkedin: 'https://www.linkedin.com/in/rayarobertson',
  github: 'https://github.com/ray760',
  // TODO(Ray): add a resume PDF to public/ with no phone number, then set this
  // to its path, for example '/Ray-Robertson-Resume.pdf'. Null hides the buttons.
  resumeUrl: null as string | null,
};

export const principles = [
  {
    title: 'Compare, then commit',
    body: 'I test alternate experiences in UAT, such as inline versus on-submit validation, and let user feedback decide.',
  },
  {
    title: 'Clear stories, less carryover',
    body: 'Tight acceptance criteria and gaps closed before development mean sprints finish what they start.',
  },
  {
    title: 'Accessible by default',
    body: 'WCAG AA belongs in the component, not in a fix-it ticket after launch.',
  },
  {
    title: 'Fluent in build',
    body: 'Ten years of front-end work means I can talk to engineers in their terms and spot risk early.',
  },
];

export const experience = [
  { org: 'Q2', role: 'Product Owner, Tecton design system', years: '2022 to now' },
  { org: 'SAIC', role: 'Product Owner, then UI Developer, CBP Design System', years: '2019 to 2022' },
  { org: 'Trusted.com, CTAC, USA Today, Microsoft, DoubleClick', role: 'Front-end and rich media development', years: '2006 to 2019' },
];
