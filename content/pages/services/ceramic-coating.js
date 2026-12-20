import heroBackground from '~/assets/img/services/ceramic-coating/hero.webp'
import heroBackgroundMobile from '~/assets/img/services/ceramic-coating/hero-mobile.webp'
import aboutImage from '~/assets/img/services/ceramic-coating/about-service.webp'
import whyChooseImage from '~/assets/img/services/ceramic-coating/more-than.webp'
import IconIncluded1 from '~/assets/img/services/ceramic-coating/included/icon-1.svg?component'
import IconIncluded2 from '~/assets/img/services/ceramic-coating/included/icon-2.svg?component'
import IconIncluded3 from '~/assets/img/services/ceramic-coating/included/icon-3.svg?component'
import IconIncluded4 from '~/assets/img/services/ceramic-coating/included/icon-4.svg?component'
import IconIncluded5 from '~/assets/img/services/ceramic-coating/included/icon-5.svg?component'
import IconIncluded6 from '~/assets/img/services/ceramic-coating/included/icon-6.svg?component'
import IconWhy1 from '~/assets/img/services/ceramic-coating/why-choose/icon-1.svg?component'
import IconWhy2 from '~/assets/img/services/ceramic-coating/why-choose/icon-2.svg?component'
import IconWhy3 from '~/assets/img/services/ceramic-coating/why-choose/icon-3.svg?component'
import IconWhy4 from '~/assets/img/services/ceramic-coating/why-choose/icon-4.svg?component'
import { ctas } from '~/content/shared/cta.js'
import { sharedGetStarted } from '~/content/pages/services/shared.js'

export default {
  slug: 'ceramic-coating',
  name: 'Ceramic Coating',
  seo: {
    title: 'Ceramic Coating | Davidson Detail',
    description:
      'Professional ceramic coating in Hilton Head Island, SC — long-lasting gloss, hydrophobic protection, and defense against the elements.',
  },
  hero: {
    badge: 'PREMIUM MOBILE DETAILING',
    title: 'Ceramic Coating',
    description:
      'Give your vehicle the ultimate protection with a professional ceramic coating that delivers incredible gloss, superior hydrophobic performance, and long-lasting defense against the elements',
    reviewsRating: '5.0',
    background: heroBackground,
    backgroundMobile: heroBackgroundMobile,
  },
  about: {
    badge: 'ABOUT THE SERVICE',
    titleBefore: '',
    titleAccent: 'Protect',
    titleAfter: ' Your Paint For Years To Come',
    slogan: 'Advanced ceramic protection that keeps your vehicle looking newer, longer',
    image: aboutImage,
    imageAlt: 'Ceramic Coating detailing',
    paragraphs: [
      {
        parts: [
          { text: 'Ceramic coating creates a ' },
          { text: 'durable protective layer ', accent: true },
          {
            text: "over your vehicle's paint, shielding it from UV rays, dirt, water, road grime, and environmental contaminants. Unlike traditional wax, ceramic coatings provide ",
          },
          { text: 'long-lasting protection ', accent: true },
          { text: 'while making routine maintenance faster and easier.' },
        ],
      },
      {
        parts: [
          {
            text: 'The result is a deeper gloss, easier cleaning, and a finish that stays protected mile after mile.',
          },
        ],
      },
    ],
  },
  included: {
    badge: "WHAT'S INCLUDED",
    titleBefore: 'Complete Ceramic Protection',
    titleAccent: '',
    titleAfter: '',
    cta: ctas.bookDetail,
    items: [
      {
        badge: '',
        title: 'Surface Preparation',
        description:
          'The paint is thoroughly cleaned and prepared to ensure maximum ceramic coating adhesion',
        icon: IconIncluded1,
      },
      {
        badge: '',
        title: 'Ceramic Coating',
        description:
          "A premium ceramic coating is professionally applied to protect your vehicle's paint",
        icon: IconIncluded2,
      },
      {
        badge: '',
        title: 'Hydrophobic Protection',
        description:
          'Creates a water-repelling surface that helps keep your vehicle cleaner for longer',
        icon: IconIncluded3,
      },
      {
        badge: '',
        title: 'UV Protection',
        description:
          "Helps prevent fading, oxidation, and sun damage while preserving your vehicle's finish",
        icon: IconIncluded4,
      },
      {
        badge: '',
        title: 'Enhanced Gloss',
        description:
          'Delivers a deep, mirror-like shine that lasts far longer than traditional wax',
        icon: IconIncluded5,
      },
      {
        badge: '',
        title: 'Easier Maintenance',
        description:
          'Dirt, water, and contaminants are easier to remove, making future washes faster and simpler',
        icon: IconIncluded6,
      },
    ],
  },
  whyChoose: {
    badge: 'WHY CHOOSE CERAMIC COATING',
    titleBefore: 'The ',
    titleAccent: 'Ultimate',
    titleAfter: ' Paint Protection',
    slogan:
      'Ceramic coating protects your vehicle from everyday exposure while preserving its shine and making maintenance significantly easier',
    image: whyChooseImage,
    imageAlt: 'Ceramic Coating results',
    items: [
      {
        badge: '',
        title: 'Long-Lasting Protection',
        description:
          'Create a durable barrier against road grime, contaminants, and harsh weather',
        icon: IconWhy1,
      },
      {
        badge: '',
        title: 'Easier Maintenance',
        description:
          'Water and dirt slide off the surface, making every wash quicker and easier',
        icon: IconWhy2,
      },
      {
        badge: '',
        title: 'Incredible Gloss',
        description:
          'Enjoy a deeper, richer shine that lasts significantly longer than traditional wax',
        icon: IconWhy3,
      },
      {
        badge: '',
        title: 'Preserve Your Finish',
        description:
          'Help prevent fading, oxidation, and environmental damage while maintaining a like-new appearance',
        icon: IconWhy4,
      },
    ],
  },
  howItWorks: {
    badge: 'HOW IT WORKS',
    titleAccent: 'Professional',
    titleAfter: ' Detailing Made Simple',
    slogan: 'A simple, stress-free process from start to finish',
    items: [
      {
        step: '01',
        title: 'Book Your Detail',
        description:
          'Tell us about your vehicle and choose the detailing package that best fits your needs',
      },
      {
        step: '02',
        title: 'We Come To You',
        description:
          'Our fully equipped mobile detailing service arrives at your home or workplace',
      },
      {
        step: '03',
        title: 'Detail & Protect',
        description:
          'We carefully clean, restore, and protect every surface using premium products and proven techniques',
      },
      {
        step: '04',
        title: 'Enjoy The Results',
        description:
          'Drive away in a cleaner, better-protected vehicle that looks and feels like new',
      },
    ],
  },
  getStarted: sharedGetStarted,
}
