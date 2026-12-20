import heroBackground from '~/assets/img/services/express-detail/hero.webp'
import heroBackgroundMobile from '~/assets/img/services/express-detail/hero-mobile.webp'
import aboutImage from '~/assets/img/services/express-detail/about-service.webp'
import whyChooseImage from '~/assets/img/services/express-detail/more-than.webp'
import IconIncluded1 from '~/assets/img/services/express-detail/included/icon-1.svg?component'
import IconIncluded2 from '~/assets/img/services/express-detail/included/icon-2.svg?component'
import IconIncluded3 from '~/assets/img/services/express-detail/included/icon-3.svg?component'
import IconIncluded4 from '~/assets/img/services/express-detail/included/icon-4.svg?component'
import IconIncluded5 from '~/assets/img/services/express-detail/included/icon-5.svg?component'
import IconIncluded6 from '~/assets/img/services/express-detail/included/icon-6.svg?component'
import IconIncluded7 from '~/assets/img/services/express-detail/included/icon-7.svg?component'
import IconIncluded8 from '~/assets/img/services/express-detail/included/icon-8.svg?component'
import IconWhy1 from '~/assets/img/services/express-detail/why-choose/icon-1.svg?component'
import IconWhy2 from '~/assets/img/services/express-detail/why-choose/icon-2.svg?component'
import IconWhy3 from '~/assets/img/services/express-detail/why-choose/icon-3.svg?component'
import IconWhy4 from '~/assets/img/services/express-detail/why-choose/icon-4.svg?component'
import { ctas } from '~/content/shared/cta.js'
import { sharedGetStarted } from '~/content/pages/services/shared.js'

export default {
  slug: 'express-detail',
  name: 'Express Detail',
  seo: {
    title: 'Express Detail | Davidson Detail',
    description:
      'Professional mobile Express Detail in Hilton Head Island, SC — a clean, polished vehicle without the time or cost of a full detail.',
  },
  hero: {
    badge: 'PREMIUM MOBILE DETAILING',
    title: 'Express Detail',
    description:
      'Professional mobile detailing for drivers who want a clean, polished vehicle without the time or cost of a full detail.',
    reviewsRating: '5.0',
    background: heroBackground,
    backgroundMobile: heroBackgroundMobile,
  },
  about: {
    badge: 'ABOUT THE SERVICE',
    titleBefore: 'Professional Results ',
    titleAccent: 'In Less Time',
    titleAfter: '',
    slogan: 'The perfect balance between convenience and quality',
    image: aboutImage,
    imageAlt: 'Express Detail mobile car detailing',
    paragraphs: [
      {
        parts: [
          {
            text: 'Our Express Detail is designed for drivers who want a noticeable refresh without the time commitment of a full detail. This service focuses on the areas that make the biggest difference, leaving your vehicle looking ',
          },
          { text: 'clean, polished, and ready for the road', accent: true },
          { text: '.' },
        ],
      },
      {
        parts: [
          {
            text: "Whether you're preparing for an important meeting, a weekend trip, or simply maintaining your vehicle, Express Detail delivers ",
          },
          { text: 'premium results quickly', accent: true },
          { text: ' and conveniently at your location.' },
        ],
      },
    ],
  },
  included: {
    badge: "WHAT'S INCLUDED",
    titleBefore: 'Everything You Need For A ',
    titleAccent: 'Fresh Finish',
    titleAfter: '',
    cta: ctas.bookDetail,
    items: [
      {
        badge: '',
        title: 'Complete Interior Vacuum',
        description:
          'Thorough vacuuming removes dirt, dust, and debris from carpets, seats, and floor mats for a cleaner interior',
        icon: IconIncluded1,
      },
      {
        badge: '',
        title: 'Exterior Hand Wash',
        description:
          "A safe hand wash removes dirt, road grime, and surface contaminants while protecting your vehicle's finish",
        icon: IconIncluded2,
      },
      {
        badge: '',
        title: 'Dashboard & Console',
        description:
          'Interior surfaces are carefully cleaned and refreshed to remove dust, fingerprints, and everyday buildup',
        icon: IconIncluded3,
      },
      {
        badge: '',
        title: 'Professional Liquid Wax',
        description:
          'A premium wax application enhances gloss while adding lasting protection against UV rays, weather, and everyday contaminants',
        icon: IconIncluded4,
      },
      {
        badge: '',
        title: 'Wheels & Tires',
        description:
          'Deep cleaning followed by professional tire dressing to restore a rich, clean finish',
        icon: IconIncluded5,
      },
      {
        badge: '',
        title: 'Bug / Road Grime Removal',
        description:
          'Safely removes stubborn bug residue and road buildup without damaging the paint',
        icon: IconIncluded6,
      },
      {
        badge: '',
        title: 'Door Jamb Detailing',
        description:
          'Even the hidden areas receive professional attention for a truly complete detail',
        icon: IconIncluded7,
      },
      {
        badge: '',
        title: 'Crystal-Clear Windows',
        description:
          'Interior and exterior glass cleaned for maximum visibility and a streak-free finish',
        icon: IconIncluded8,
      },
    ],
  },
  whyChoose: {
    badge: 'WHY CHOOSE EXPRESS DETAIL',
    titleBefore: 'A Quick Refresh That Makes ',
    titleAccent: 'A Big Difference',
    titleAfter: '',
    slogan:
      "Designed for regular maintenance, Express Detail helps preserve your vehicle's appearance while saving you time and money.",
    image: whyChooseImage,
    imageAlt: 'Express Detail results',
    items: [
      {
        badge: '',
        title: 'Save Valuable Time',
        description:
          'Professional detailing completed efficiently without sacrificing quality',
        icon: IconWhy1,
      },
      {
        badge: '',
        title: 'Clean Appearance',
        description:
          'Keep your vehicle consistently looking polished inside and out',
        icon: IconWhy2,
      },
      {
        badge: '',
        title: 'Protect Your Paint',
        description:
          "Regular washing and spray wax help reduce buildup while maintaining your vehicle's finish",
        icon: IconWhy3,
      },
      {
        badge: '',
        title: 'Mobile Service',
        description:
          'We come directly to your home or workplace, making professional detailing easier than ever',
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
