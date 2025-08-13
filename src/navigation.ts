import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Home',
      href: '/',
    },
    {
      text: 'Contact',
      href: getPermalink('/contact'),
    },
    {
      text: 'Get Started',
      href: getPermalink('/getstarted'),
    },

    {
      text: 'About us',
      href: getPermalink('/landing/pre-launch'),
    },
  ],
};

export const footerData = {
  links: [],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/Daksha-RC/daksha-rc-core' },
  ],
  footNote: `    
    Made by <a class="text-blue-600 underline dark:text-muted">Daksha-RC</a> · All rights reserved.`,
};
