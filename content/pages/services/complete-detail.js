import heroBackground from '~/assets/img/services/complete-detail/hero.webp'
import heroBackgroundMobile from '~/assets/img/services/complete-detail/hero-mobile.webp'
import aboutImage from '~/assets/img/services/complete-detail/about-service.webp'
import IconInterior from '~/assets/img/services/complete-detail/included/icon-interior.svg?component'
import IconExteriorWash from '~/assets/img/services/complete-detail/included/icon-exterior-wash.svg?component'
import IconClayBar from '~/assets/img/services/complete-detail/included/icon-clay-bar.svg?component'
import IconWax from '~/assets/img/services/complete-detail/included/icon-wax.svg?component'
import IconWheels from '~/assets/img/services/complete-detail/included/icon-wheels.svg?component'
import IconBugRemoval from '~/assets/img/services/complete-detail/included/icon-bug-removal.svg?component'
import IconDoorJamb from '~/assets/img/services/complete-detail/included/icon-door-jamb.svg?component'
import IconWindows from '~/assets/img/services/complete-detail/included/icon-windows.svg?component'
import whyChooseImage from '~/assets/img/services/complete-detail/more-than.webp'
import IconRestore from '~/assets/img/services/complete-detail/why-choose/icon-restore.svg?component'
import IconProtect from '~/assets/img/services/complete-detail/why-choose/icon-protect.svg?component'
import IconInteriorHealth from '~/assets/img/services/complete-detail/why-choose/icon-interior-health.svg?component'
import IconSaveTime from '~/assets/img/services/complete-detail/why-choose/icon-save-time.svg?component'
import { ctas } from '~/content/shared/cta.js'
import { sharedGetStarted } from '~/content/pages/services/shared.js'

export default {
  slug: 'complete-detail',
  name: 'Complete Detail',
  seo: {
    title: 'Complete Detail | Davidson Detail',
    description:
      'Our most comprehensive mobile detailing package in Hilton Head Island, SC — full interior and exterior restoration with showroom-quality results.',
  },
  hero: {
    badge: 'PREMIUM MOBILE DETAILING',
    title: 'Complete Detail',
    description:
      'Our most comprehensive detailing package, designed to restore your vehicle inside and out. From deep interior cleaning to paint decontamination and premium protection, this service delivers a complete transformation with showroom-quality results.',
    reviewsRating: '5.0',
    background: heroBackground,
    backgroundMobile: heroBackgroundMobile,
  },
  about: {
    badge: 'ABOUT THE SERVICE',
    titleBefore: 'A ',
    titleAccent: 'Complete Reset',
    titleAfter: ' For Your Vehicle',
    slogan: 'Professional interior and exterior care delivered right to your door',
    image: aboutImage,
    imageAlt: 'Complete Detail mobile car detailing',
    paragraphs: [
      {
        parts: [
          {
            text: `Whether your vehicle hasn't been professionally detailed in months or simply deserves extra care, our Complete Detail package is designed to restore its appearance from top to bottom.`,
          },
        ],
      },
      {
        parts: [
          { text: 'Every surface receives ' },
          { text: 'meticulous attention', accent: true },
          {
            text: ' — from deep interior cleaning and upholstery care to exterior decontamination, clay bar treatment, and long-lasting paint protection.',
          },
        ],
      },
      {
        parts: [
          {
            text: 'We bring our fully equipped mobile detailing service directly to your home or workplace, making it easy to ',
          },
          { text: 'enjoy premium results', accent: true },
          { text: ' without disrupting your day.' },
        ],
      },
    ],
  },
  included: {
    badge: "WHAT'S INCLUDED",
    titleAccent: 'Everything',
    titleAfter: ' Your Vehicle Needs',
    cta: ctas.bookDetail,
    items: [
      {
        badge: '',
        title: 'Deep Interior Cleaning',
        description:
          'Complete vacuuming, air blow-out of hard-to-reach areas, upholstery care, floor mat cleaning, and detailed cleaning of every interior surface',
        icon: IconInterior,
      },
      {
        badge: '',
        title: 'Exterior Hand Wash',
        description:
          "A safe hand wash removes dirt, road grime, and surface contaminants while protecting your vehicle's finish",
        icon: IconExteriorWash,
      },
      {
        badge: '',
        title: 'Clay Bar Treatment',
        description:
          'Removes embedded contaminants from the paint, creating a smooth surface and preparing it for protection',
        icon: IconClayBar,
      },
      {
        badge: '',
        title: 'Professional Liquid Wax',
        description:
          'A premium wax application enhances gloss while adding lasting protection against UV rays, weather, and everyday contaminants',
        icon: IconWax,
      },
      {
        badge: '',
        title: 'Wheels & Tires',
        description:
          'Deep cleaning followed by professional tire dressing to restore a rich, clean finish',
        icon: IconWheels,
      },
      {
        badge: '',
        title: 'Bug / Road Grime Removal',
        description:
          'Safely removes stubborn bug residue and road buildup without damaging the paint',
        icon: IconBugRemoval,
      },
      {
        badge: '',
        title: 'Door Jamb Detailing',
        description:
          'Even the hidden areas receive professional attention for a truly complete detail',
        icon: IconDoorJamb,
      },
      {
        badge: '',
        title: 'Crystal-Clear Windows',
        description:
          'Interior and exterior glass cleaned for maximum visibility and a streak-free finish',
        icon: IconWindows,
      },
    ],
  },
  whyChoose: {
    badge: 'WHY CHOOSE COMPLETE DETAIL',
    titleAccent: 'More',
    titleAfter: ' Than Just A Clean Car',
    slogan:
      "Our Complete Detail package is designed to improve your vehicle's appearance while helping protect it for the long term.",
    image: whyChooseImage,
    imageAlt: 'Complete Detail results',
    items: [
      {
        badge: '',
        title: 'Restore Appearance',
        description:
          'Bring back the deep gloss and clean finish that makes your vehicle look its absolute best',
        icon: IconRestore,
      },
      {
        badge: '',
        title: 'Protect Your Investment',
        description:
          'Professional detailing helps preserve your paint, interior materials, and long-term resale value',
        icon: IconProtect,
      },
      {
        badge: '',
        title: 'Enjoy A Healthier Interior',
        description:
          'Remove dust, dirt, allergens, and buildup for a cleaner and more comfortable driving experience',
        icon: IconInteriorHealth,
      },
      {
        badge: '',
        title: 'Save Time',
        description:
          'We come directly to your home or workplace with everything needed to complete the job',
        icon: IconSaveTime,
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
