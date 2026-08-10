import { contacts } from './contacts.js'

export const SITE_NAME = 'Davidson Detail'

export const SITE_URL = 'https://www.davidsondetail.com'

export const SITE_LOCALE = 'en_US'

export const SITE_DEFAULT_DESCRIPTION =
  'Professional mobile detailing delivered to your home or workplace in Franklin and Middle Tennessee. Restore, protect, and maintain your vehicle with showroom-quality results.'

export const SITE_DEFAULT_OG_IMAGE = '/og/default.jpg'

export const SITE_SOCIAL_LINKS = [
  'https://www.instagram.com/davidsondetail?igsh=N3ZpeXQ0dm5xcWl0&utm_source=qr',
  'https://www.tiktok.com/@davidson.detail?_r=1&_t=ZT-98NsQKwTKOs',
  'https://www.facebook.com/share/1EVXm8sQzA/?mibextid=wwXIfr',
]

export const SERVICE_SLUGS = [
  'complete-detail',
  'express-detail',
  'interior-detail',
  'exterior-detail',
  'paint-correction',
  'ceramic-coating',
]

export const BLOG_SLUGS = [
  'how-often-should-you-have-your-vehicle-pro-detailed',
  'whats-included-in-a-professional-complete-detail',
  'why-drivers-choose-mobile-detailing-over-car-washes',
  'what-is-paint-correction-and-does-your-vehicle-need-it',
  'why-ceramic-coating-is-worth-it-for-your-vehicle-in-franklin-tn',
]

export const SITE_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/gallery', priority: '0.7', changefreq: 'weekly' },
  { path: '/blog', priority: '0.7', changefreq: 'weekly' },
  { path: '/contact', priority: '0.9', changefreq: 'monthly' },
  { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms', priority: '0.3', changefreq: 'yearly' },
  ...SERVICE_SLUGS.map((slug) => ({
    path: `/services/${slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
  ...BLOG_SLUGS.map((slug) => ({
    path: `/blog/${slug}`,
    priority: '0.6',
    changefreq: 'monthly',
  })),
]

export function absoluteUrl(path = '/', siteUrl = SITE_URL) {
  const origin = String(siteUrl || SITE_URL).replace(/\/$/, '')
  if (!path || path === '/') return `${origin}/`
  if (/^https?:\/\//i.test(path)) return path
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`
}

export function getLocalBusinessSchema(siteUrl = SITE_URL) {
  const origin = String(siteUrl || SITE_URL).replace(/\/$/, '')

  return {
    '@context': 'https://schema.org',
    '@type': 'AutomotiveBusiness',
    '@id': `${origin}/#business`,
    name: SITE_NAME,
    description: SITE_DEFAULT_DESCRIPTION,
    url: `${origin}/`,
    image: absoluteUrl(SITE_DEFAULT_OG_IMAGE, origin),
    logo: absoluteUrl('/og/logo.png', origin),
    telephone: contacts.phone.href.replace('tel:', ''),
    email: contacts.email.label,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '5000 Artessa Cir',
      addressLocality: 'Franklin',
      addressRegion: 'TN',
      postalCode: '37067',
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'City', name: 'Franklin' },
      { '@type': 'City', name: 'Nashville' },
      { '@type': 'AdministrativeArea', name: 'Middle Tennessee' },
    ],
    sameAs: SITE_SOCIAL_LINKS,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: contacts.phone.href.replace('tel:', ''),
      contactType: 'customer service',
      areaServed: 'US',
      availableLanguage: 'English',
    },
  }
}

export function getFaqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function getServiceSchema({ name, description, url, image }, siteUrl = SITE_URL) {
  const origin = String(siteUrl || SITE_URL).replace(/\/$/, '')

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(url, origin),
    image: absoluteUrl(image || SITE_DEFAULT_OG_IMAGE, origin),
    provider: {
      '@id': `${origin}/#business`,
    },
    areaServed: [
      { '@type': 'City', name: 'Franklin' },
      { '@type': 'City', name: 'Nashville' },
      { '@type': 'AdministrativeArea', name: 'Middle Tennessee' },
    ],
  }
}

export function getBlogPostingSchema(
  { title, description, url, image, datePublished, dateModified },
  siteUrl = SITE_URL,
) {
  const origin = String(siteUrl || SITE_URL).replace(/\/$/, '')

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    url: absoluteUrl(url, origin),
    image: absoluteUrl(image || SITE_DEFAULT_OG_IMAGE, origin),
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${origin}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/og/logo.png', origin),
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(url, origin),
    },
  }
}

export function toIsoDate(value) {
  if (!value) return undefined
  const parsed = Date.parse(value)
  if (Number.isNaN(parsed)) return undefined
  return new Date(parsed).toISOString().slice(0, 10)
}
