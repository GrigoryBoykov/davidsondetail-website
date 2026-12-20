import heroBackground from '~/assets/img/services/interior-detail/hero.webp'
import heroBackgroundMobile from '~/assets/img/services/interior-detail/hero-mobile.webp'
import aboutImage from '~/assets/img/services/interior-detail/about-service.webp'
import whyChooseImage from '~/assets/img/services/interior-detail/more-than.webp'
import IconIncluded1 from '~/assets/img/services/interior-detail/included/icon-1.svg?component'
import IconIncluded2 from '~/assets/img/services/interior-detail/included/icon-2.svg?component'
import IconIncluded3 from '~/assets/img/services/interior-detail/included/icon-3.svg?component'
import IconIncluded4 from '~/assets/img/services/interior-detail/included/icon-4.svg?component'
import IconWhy1 from '~/assets/img/services/interior-detail/why-choose/icon-1.svg?component'
import IconWhy2 from '~/assets/img/services/interior-detail/why-choose/icon-2.svg?component'
import IconWhy3 from '~/assets/img/services/interior-detail/why-choose/icon-3.svg?component'
import IconWhy4 from '~/assets/img/services/interior-detail/why-choose/icon-4.svg?component'
import { ctas } from '~/content/shared/cta.js'
import { sharedGetStarted } from '~/content/pages/services/shared.js'

export default {
  slug: 'interior-detail',
  name: 'Interior Detail',
  seo: {
    title: 'Interior Detail | Davidson Detail',
    description:
      'Restore the comfort, cleanliness, and freshness of your vehicle with professional deep interior detailing in Hilton Head Island, SC.',
  },
  hero: {
    badge: 'PREMIUM MOBILE DETAILING',
    title: 'Interior Detail',
    description:
      'Restore the comfort, cleanliness, and freshness of your vehicle with a professional deep interior detail. From carpets and upholstery to leather and interior surfaces, every detail is carefully cleaned and refreshed',
    reviewsRating: '5.0',
    background: heroBackground,
    backgroundMobile: heroBackgroundMobile,
  },
  about: {
    badge: 'ABOUT THE SERVICE',
    titleBefore: 'Bring ',
    titleAccent: 'Your Interior',
    titleAfter: ' Back To Life',
    slogan: 'A cleaner interior makes every drive more enjoyable.',
    image: aboutImage,
    imageAlt: 'Interior Detail mobile car detailing',
    paragraphs: [
      {
        parts: [
          {
            text: "Over time, dirt, dust, stains, and everyday use can leave your vehicle's interior looking worn and feeling less comfortable. Our Interior Detailing service is designed to restore every surface ",
          },
          {
            text: 'with professional cleaning techniques and premium products.',
            accent: true,
          },
        ],
      },
      {
        parts: [
          {
            text: 'From carpets and upholstery to leather, dashboards, and center consoles, we carefully clean, refresh, and ',
          },
          { text: "protect your vehicle's interior ", accent: true },
          { text: 'to create a cleaner, healthier driving environment.' },
        ],
      },
    ],
  },
  included: {
    badge: "WHAT'S INCLUDED",
    titleBefore: 'Complete',
    titleAccent: ' Interior',
    titleAfter: ' Care',
    cta: ctas.bookDetail,
    items: [
      {
        badge: '',
        title: 'Carpet & Upholstery',
        description:
          'Specialized equipment removes dirt, stains, odors, and embedded debris from carpets, cloth seats, and floor mats',
        icon: IconIncluded1,
      },
      {
        badge: '',
        title: 'Leather Care',
        description:
          'Premium leather cleaners and conditioners remove buildup while restoring softness and helping prevent cracking or fading',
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
        title: 'Odor Removal',
        description:
          'Professional odor-neutralizing treatments eliminate unwanted smells instead of simply masking them.',
        icon: IconIncluded4,
      },
    ],
  },
  whyChoose: {
    badge: 'WHY CHOOSE INTERIOR DETAILING',
    titleBefore: 'A Cleaner Interior Makes Every Drive ',
    titleAccent: 'Better',
    titleAfter: '',
    slogan:
      "Professional interior detailing does more than improve appearance — it creates a healthier, more comfortable environment while helping preserve your vehicle's value",
    image: whyChooseImage,
    imageAlt: 'Interior Detail results',
    items: [
      {
        badge: '',
        title: 'Improved Comfort',
        description:
          'Enjoy a cleaner, fresher cabin every time you get behind the wheel',
        icon: IconWhy1,
      },
      {
        badge: '',
        title: 'Protect Materials',
        description:
          'Regular detailing helps extend the life of leather, upholstery, plastics, and interior trim',
        icon: IconWhy2,
      },
      {
        badge: '',
        title: 'Preserve Vehicle Value',
        description:
          "Keeping your interior in excellent condition helps maintain your vehicle's resale value",
        icon: IconWhy3,
      },
      {
        badge: '',
        title: 'Remove Stains & Odors',
        description:
          'Deep cleaning eliminates stubborn dirt, spills, and unpleasant odors for a noticeably fresher interior',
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
