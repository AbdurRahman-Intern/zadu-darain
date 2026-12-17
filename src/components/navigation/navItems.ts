/** Main navigation. Labels come from the "nav" translation namespace. */
export const navItems = [
  { to: '/', key: 'home', end: true },
  // { to: '/courses', key: 'courses', end: false },
  { to: '/about', key: 'about', end: true },
  { to: '/teachers', key: 'teachers', end: false },
  { to: '/pricing', key: 'pricing', end: true },
  { to: '/programs', key: 'programs', end: true },
  { to: '/faq', key: 'faq', end: true },
  { to: '/contact', key: 'contact', end: true },
] as const;
