import { servicesNav } from '~/content/pages/services/nav.js'

export const mainNavigation = [
  {
    label: 'Services',
    hasDropdown: true,
    children: servicesNav,
  },
  {
    label: 'About Us',
    to: '/about',
  },
  {
    label: 'Gallery',
    to: '/gallery',
  },
  {
    label: 'Blog',
    to: '/blog',
  },
  {
    label: 'Contact',
    to: '/contact',
  },
]
