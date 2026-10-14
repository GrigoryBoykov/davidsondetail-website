import { contacts } from '~/content/shared/contacts.js'

export const footerAbout = {
  logoAlt: 'Davidson Detail',
  text: 'Davidson Detail provides premium mobile detailing services throughout Franklin and Middle Tennessee, delivering professional vehicle care directly to your home or workplace.',
}

export const footerQuickLinksSection = {
  title: 'Quick Links',
  columns: [
    [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      { label: 'Services', to: '/services/complete-detail' },
    ],
    [
      { label: 'Gallery', to: '/gallery' },
      { label: 'Blog', to: '/blog' },
      { label: 'Contact', to: '/contact' },
    ],
  ],
}

export const footerContactSection = {
  title: 'Contact Us',
  rows: [
    { icon: 'phone', href: contacts.phone.href, label: contacts.phone.label },
    { icon: 'mail', href: contacts.email.href, label: contacts.email.label },
    {
      icon: 'pin',
      href: contacts.address.href,
      label: contacts.address.label,
      external: true,
    },
    {
      icon: 'pin',
      href: contacts.addressHiltonHead.href,
      label: contacts.addressHiltonHead.label,
      external: true,
    },
  ],
}

export const footerSocialSection = {
  title: 'Social Media',
  links: [
    {
      name: 'instagram',
      href: 'https://www.instagram.com/davidsondetail?igsh=N3ZpeXQ0dm5xcWl0&utm_source=qr',
    },
    {
      name: 'tiktok',
      href: 'https://www.tiktok.com/@davidson.detail?_r=1&_t=ZT-98NsQKwTKOs',
    },
    {
      name: 'facebook',
      href: 'https://www.facebook.com/share/1EVXm8sQzA/?mibextid=wwXIfr',
    },
  ],
}

export const footerLegal = {
  copyright: '© 2026 Davidson Detail. All rights reserved.',
  links: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
  ],
}
