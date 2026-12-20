import heroBackground from '~/assets/img/services/exterior-detail/hero.webp'
import heroBackgroundMobile from '~/assets/img/services/exterior-detail/hero-mobile.webp'
import aboutImage from '~/assets/img/services/exterior-detail/about-service.webp'
import whyChooseImage from '~/assets/img/services/exterior-detail/more-than.webp'
import IconIncluded1 from '~/assets/img/services/exterior-detail/included/icon-1.svg?component'
import IconIncluded2 from '~/assets/img/services/exterior-detail/included/icon-2.svg?component'
import IconIncluded3 from '~/assets/img/services/exterior-detail/included/icon-3.svg?component'
import IconIncluded4 from '~/assets/img/services/exterior-detail/included/icon-4.svg?component'
import IconWhy1 from '~/assets/img/services/exterior-detail/why-choose/icon-1.svg?component'
import IconWhy2 from '~/assets/img/services/exterior-detail/why-choose/icon-2.svg?component'
import IconWhy3 from '~/assets/img/services/exterior-detail/why-choose/icon-3.svg?component'
import IconWhy4 from '~/assets/img/services/exterior-detail/why-choose/icon-4.svg?component'
import { ctas } from '~/content/shared/cta.js'
import { sharedGetStarted } from '~/content/pages/services/shared.js'

export default {
  slug: 'exterior-detail',
  name: 'Exterior Detail',
  seo: {
    title: 'Exterior Detail | Davidson Detail',
    description:
      "Restore your vehicle's shine and protect its finish with professional exterior detailing in Hilton Head Island, SC.",
  },
  hero: {
    badge: 'PREMIUM MOBILE DETAILING',
    title: 'Exterior Detail',
    description:
      "Restore your vehicle's shine and protect its finish with a professional exterior detail. From a safe hand wash to premium wax protection, every surface is cleaned, polished, and protected.",
    reviewsRating: '5.0',
    background: heroBackground,
    backgroundMobile: heroBackgroundMobile,
  },
  about: {
    badge: 'ABOUT THE SERVICE',
    titleBefore: '',
    titleAccent: 'Restore & Protect ',
    titleAfter: "Your Vehicle's Exterior",
    slogan: 'Professional exterior care that goes beyond a basic car wash',
    image: aboutImage,
    imageAlt: 'Exterior Detail mobile car detailing',
    paragraphs: [
      {
        parts: [
          {
            text: "Your vehicle's exterior is constantly exposed to dirt, UV rays, road grime, and harsh weather. Our Exterior Detail service is designed to safely clean, restore, and ",
          },
          { text: 'protect every exterior surface', accent: true },
          { text: " while enhancing your vehicle's overall appearance." },
        ],
      },
      {
        parts: [
          { text: 'Using ' },
          { text: 'premium products and professional techniques', accent: true },
          {
            text: ", we leave your vehicle with a deep shine, lasting protection, and a finish you'll be proud to drive.",
          },
        ],
      },
    ],
  },
  included: {
    badge: "WHAT'S INCLUDED",
    titleBefore: 'Complete',
    titleAccent: ' Exterior',
    titleAfter: ' Care',
    cta: ctas.bookDetail,
    items: [
      {
        badge: '',
        title: 'Exterior Hand Wash',
        description:
          "A safe hand wash removes dirt, road grime, and surface contaminants while protecting your vehicle's finish",
        icon: IconIncluded1,
      },
      {
        badge: '',
        title: 'Professional Liquid Wax',
        description:
          'A premium wax application enhances gloss while adding lasting protection against UV rays, weather, and everyday contaminants',
        icon: IconIncluded2,
      },
      {
        badge: '',
        title: 'Wheels & Tires',
        description:
          'Deep cleaning followed by professional tire dressing to restore a rich, clean finish',
        icon: IconIncluded3,
      },
      {
        badge: '',
        title: 'Crystal-Clear Windows',
        description:
          'Interior and exterior glass cleaned for maximum visibility and a streak-free finish',
        icon: IconIncluded4,
      },
    ],
  },
  whyChoose: {
    badge: 'WHY CHOOSE EXTERIOR DETAIL',
    titleBefore: '',
    titleAccent: 'More ',
    titleAfter: 'Than Just A Great Shine',
    slogan:
      "Professional exterior detailing helps preserve your vehicle's appearance while protecting it from everyday wear and environmental damage",
    image: whyChooseImage,
    imageAlt: 'Exterior Detail results',
    items: [
      {
        badge: '',
        title: 'Restore Your Shine',
        description:
          "Bring back a deep gloss and clean finish that instantly improves your vehicle's appearance",
        icon: IconWhy1,
      },
      {
        badge: '',
        title: 'Drive With Confidence',
        description:
          'Crystal-clear glass and a spotless exterior make every drive look and feel better',
        icon: IconWhy2,
      },
      {
        badge: '',
        title: 'Paint Protection',
        description:
          'Wax creates a protective barrier against UV rays, road grime, water spots, and environmental contaminants',
        icon: IconWhy3,
      },
      {
        badge: '',
        title: 'Preserve Vehicle Value',
        description:
          "Keeping your interior in excellent condition helps maintain your vehicle's resale value",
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
