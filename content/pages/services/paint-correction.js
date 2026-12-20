import heroBackground from '~/assets/img/services/paint-correction/hero.webp'
import heroBackgroundMobile from '~/assets/img/services/paint-correction/hero-mobile.webp'
import aboutImage from '~/assets/img/services/paint-correction/about-service.webp'
import whyChooseImage from '~/assets/img/services/paint-correction/more-than.webp'
import IconIncluded1 from '~/assets/img/services/paint-correction/included/icon-1.svg?component'
import IconIncluded2 from '~/assets/img/services/paint-correction/included/icon-2.svg?component'
import IconIncluded3 from '~/assets/img/services/paint-correction/included/icon-3.svg?component'
import IconIncluded4 from '~/assets/img/services/paint-correction/included/icon-4.svg?component'
import IconIncluded5 from '~/assets/img/services/paint-correction/included/icon-5.svg?component'
import IconIncluded6 from '~/assets/img/services/paint-correction/included/icon-6.svg?component'
import IconWhy1 from '~/assets/img/services/paint-correction/why-choose/icon-1.svg?component'
import IconWhy2 from '~/assets/img/services/paint-correction/why-choose/icon-2.svg?component'
import IconWhy3 from '~/assets/img/services/paint-correction/why-choose/icon-3.svg?component'
import IconWhy4 from '~/assets/img/services/paint-correction/why-choose/icon-4.svg?component'
import { ctas } from '~/content/shared/cta.js'
import { sharedGetStarted } from '~/content/pages/services/shared.js'

export default {
  slug: 'paint-correction',
  name: 'Paint Correction',
  seo: {
    title: 'Paint Correction | Davidson Detail',
    description:
      "Remove swirl marks, light scratches, and oxidation with professional paint correction in Hilton Head Island, SC — restore your vehicle's depth, clarity, and shine.",
  },
  hero: {
    badge: 'PREMIUM MOBILE DETAILING',
    title: 'Paint Correction',
    description:
      "Remove swirl marks, light scratches, oxidation, and paint imperfections with professional machine polishing that restores your vehicle's true depth, clarity, and showroom shine",
    reviewsRating: '5.0',
    background: heroBackground,
    backgroundMobile: heroBackgroundMobile,
  },
  about: {
    badge: 'ABOUT THE SERVICE',
    titleBefore: 'Bring Your Paint ',
    titleAccent: 'Back To Life',
    titleAfter: '',
    slogan: 'Restore the finish your vehicle was meant to have',
    image: aboutImage,
    imageAlt: 'Paint Correction detailing',
    paragraphs: [
      {
        parts: [
          {
            text: 'Over time, even well-maintained vehicles develop swirl marks, fine scratches, oxidation, and other imperfections that reduce the depth and gloss of the paint. Our Paint Correction service carefully removes these defects through a',
          },
          {
            text: ' professional multi-stage polishing process.',
            accent: true,
          },
        ],
      },
      {
        parts: [
          {
            text: 'Using premium compounds, advanced polishing equipment, and ',
          },
          { text: 'expert techniques,', accent: true },
          {
            text: ' we restore clarity, enhance reflection, and reveal a deeper, richer finish without unnecessary paint removal.',
          },
        ],
      },
    ],
  },
  included: {
    badge: "WHAT'S INCLUDED",
    titleBefore: 'Professional',
    titleAccent: ' Paint Restoration',
    titleAfter: '',
    cta: ctas.bookDetail,
    items: [
      {
        badge: '',
        title: 'Paint Inspection',
        description:
          'A complete inspection identifies swirl marks, scratches, oxidation, and other paint imperfections',
        icon: IconIncluded1,
      },
      {
        badge: '',
        title: 'Multi-Stage Polishing',
        description:
          'Professional polishing removes light defects while restoring depth and gloss',
        icon: IconIncluded2,
      },
      {
        badge: '',
        title: 'Swirl Mark Removal',
        description:
          'Reduces or eliminates common swirl marks caused by improper washing techniques',
        icon: IconIncluded3,
      },
      {
        badge: '',
        title: 'Light Scratch Correction',
        description:
          'Safely minimizes light surface scratches and paint imperfections',
        icon: IconIncluded4,
      },
      {
        badge: '',
        title: 'Paint Refinement',
        description:
          'Enhances color depth, clarity, and reflection for a smoother finish',
        icon: IconIncluded5,
      },
      {
        badge: '',
        title: 'Surface Preparation',
        description:
          'The paint is prepared for optional wax, sealant, or ceramic coating protection',
        icon: IconIncluded6,
      },
    ],
  },
  whyChoose: {
    badge: 'WHY CHOOSE PAINT CORRECTION',
    titleBefore: 'Restore ',
    titleAccent: 'The Beauty',
    titleAfter: ' Of Your Paint',
    slogan:
      "Paint correction removes visible imperfections to restore your vehicle's original depth, clarity, and finish. It's the most effective way to revive dull or damaged paint without repainting your vehicle",
    image: whyChooseImage,
    imageAlt: 'Paint Correction results',
    items: [
      {
        badge: '',
        title: 'Remove Imperfections',
        description:
          "Reduce swirl marks, light scratches, oxidation, and other defects that diminish your vehicle's appearance",
        icon: IconWhy1,
      },
      {
        badge: '',
        title: 'Restore Paint Clarity',
        description:
          'Bring back the rich color, sharp reflections, and glossy finish hidden beneath surface imperfections',
        icon: IconWhy2,
      },
      {
        badge: '',
        title: 'Protect Your Investment',
        description:
          'Maintaining your paint in excellent condition helps protect your investment and improve resale value',
        icon: IconWhy3,
      },
      {
        badge: '',
        title: 'Ready For Protection',
        description:
          'Paint correction creates the ideal surface for wax, sealants, or ceramic coatings',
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
