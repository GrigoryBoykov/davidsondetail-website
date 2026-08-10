import heroBackground from '~/assets/img/services/__SLUG__/hero.webp'
import heroBackgroundMobile from '~/assets/img/services/__SLUG__/hero-mobile.webp'
import aboutImage from '~/assets/img/services/__SLUG__/about-service.webp'
import whyChooseImage from '~/assets/img/services/__SLUG__/more-than.webp'
import IconIncluded1 from '~/assets/img/services/__SLUG__/included/icon-1.svg?component'
import IconIncluded2 from '~/assets/img/services/__SLUG__/included/icon-2.svg?component'
import IconIncluded3 from '~/assets/img/services/__SLUG__/included/icon-3.svg?component'
import IconIncluded4 from '~/assets/img/services/__SLUG__/included/icon-4.svg?component'
import IconIncluded5 from '~/assets/img/services/__SLUG__/included/icon-5.svg?component'
import IconIncluded6 from '~/assets/img/services/__SLUG__/included/icon-6.svg?component'
import IconIncluded7 from '~/assets/img/services/__SLUG__/included/icon-7.svg?component'
import IconIncluded8 from '~/assets/img/services/__SLUG__/included/icon-8.svg?component'
import IconWhy1 from '~/assets/img/services/__SLUG__/why-choose/icon-1.svg?component'
import IconWhy2 from '~/assets/img/services/__SLUG__/why-choose/icon-2.svg?component'
import IconWhy3 from '~/assets/img/services/__SLUG__/why-choose/icon-3.svg?component'
import IconWhy4 from '~/assets/img/services/__SLUG__/why-choose/icon-4.svg?component'
import { ctas } from '~/content/shared/cta.js'
import { sharedGetStarted } from '~/content/pages/services/shared.js'

export default {
  slug: '__SLUG__',
  name: '__NAME__',
  seo: {
    title: '__NAME__ | Davidson Detail',
    description: '',
  },
  hero: {
    badge: '',
    title: '',
    description: '',
    reviewsRating: '5.0',
    background: heroBackground,
    backgroundMobile: heroBackgroundMobile,
  },
  about: {
    badge: '',
    titleBefore: '',
    titleAccent: '',
    titleAfter: '',
    slogan: '',
    image: aboutImage,
    imageAlt: '',
    paragraphs: [
      {
        parts: [{ text: '' }],
      },
      {
        parts: [
          { text: '' },
          { text: '', accent: true },
          { text: '' },
        ],
      },
      {
        parts: [
          { text: '' },
          { text: '', accent: true },
          { text: '' },
        ],
      },
    ],
  },
  included: {
    badge: '',
    titleAccent: '',
    titleAfter: '',
    cta: ctas.bookDetail,
    items: [
      { badge: '', title: '', description: '', icon: IconIncluded1 },
      { badge: '', title: '', description: '', icon: IconIncluded2 },
      { badge: '', title: '', description: '', icon: IconIncluded3 },
      { badge: '', title: '', description: '', icon: IconIncluded4 },
      { badge: '', title: '', description: '', icon: IconIncluded5 },
      { badge: '', title: '', description: '', icon: IconIncluded6 },
      { badge: '', title: '', description: '', icon: IconIncluded7 },
      { badge: '', title: '', description: '', icon: IconIncluded8 },
    ],
  },
  whyChoose: {
    badge: '',
    titleAccent: '',
    titleAfter: '',
    slogan: '',
    image: whyChooseImage,
    imageAlt: '',
    items: [
      { badge: '', title: '', description: '', icon: IconWhy1 },
      { badge: '', title: '', description: '', icon: IconWhy2 },
      { badge: '', title: '', description: '', icon: IconWhy3 },
      { badge: '', title: '', description: '', icon: IconWhy4 },
    ],
  },
  howItWorks: {
    badge: '',
    titleAccent: '',
    titleAfter: '',
    slogan: '',
    items: [
      { step: '01', title: '', description: '' },
      { step: '02', title: '', description: '' },
      { step: '03', title: '', description: '' },
      { step: '04', title: '', description: '' },
    ],
  },
  getStarted: sharedGetStarted,
}
