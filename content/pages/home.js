import { contacts } from '~/content/shared/contacts.js'

export const heroSection = {
  badge: 'Serving Franklin, TN, Hilton Head & nearby',
  title: 'Premium Mobile Detailing That Comes',
  titleAccent: 'To You',
  buttonText: 'Book Your Detail',
  reviewsRating: '5.0',
  description:
    'Restore, protect, and maintain your vehicle with professional mobile detailing services delivered directly to your home or workplace',
}

export const statsSection = {
  items: [
    {
      value: 250,
      suffix: '+',
      label: 'Vehicles Detailed',
    },
    {
      value: 5.0,
      suffix: '',
      label: 'Google Rating',
      hasStars: true,
      decimals: 1,
    },
    {
      value: 10,
      suffix: '+',
      label: 'Years of Experience',
    },
    {
      value: 100,
      suffix: '%',
      label: 'Mobile Service',
    },
  ],
}

import IconComplete from '@/assets/img/home/services/icon-complete.svg?component'
import IconExpress from '@/assets/img/home/services/icon-express.svg?component'
import IconInterior from '@/assets/img/home/services/icon-interior.svg?component'
import IconExterior from '@/assets/img/home/services/icon-exterior.svg?component'
import IconPaint from '@/assets/img/home/services/icon-paint.svg?component'
import IconCeramic from '@/assets/img/home/services/icon-ceramic.svg?component'

export const servicesSection = {
  badge: 'Our Services',
  title: 'Professional Detailing Solutions',
  titleAccent: 'For Every Vehicle',
  slogan: 'Premium detailing services designed to restore, protect, and maintain your vehicle',
  items: [
    {
      badge: 'MOST COMPREHENSIVE',
      title: 'COMPLETE DETAIL',
      description: 'Complete interior and exterior restoration',
      buttonText: 'Learn More',
      icon: IconComplete,
      to: '/services/complete-detail',
    },
    {
      badge: 'BEST VALUE',
      title: 'EXPRESS DETAIL',
      description: 'A quick refresh with professional results',
      buttonText: 'Learn More',
      icon: IconExpress,
      to: '/services/express-detail',
    },
    {
      badge: 'DEEP CLEAN',
      title: 'Interior Detail',
      description: `Refresh and restore your vehicle's interior`,
      buttonText: 'Learn More',
      icon: IconInterior,
      to: '/services/interior-detail',
    },
    {
      badge: 'SHOWROOM SHINE',
      title: 'Exterior Detail',
      description: 'Restore shine and protect your paint',
      buttonText: 'Learn More',
      icon: IconExterior,
      to: '/services/exterior-detail',
    },
    {
      badge: 'PAINT RESTORATION',
      title: 'Paint Correction',
      description: 'Remove imperfections and restore gloss',
      buttonText: 'Learn More',
      icon: IconPaint,
      to: '/services/paint-correction',
    },
    {
      badge: 'LONG-LASTING PROTECTION',
      title: 'Ceramic Coating',
      description: 'Durable protection with incredible shine',
      buttonText: 'Learn More',
      icon: IconCeramic,
      to: '/services/ceramic-coating',
    },
  ],
}

import IconConvenience from '@/assets/img/home/why/icon-convenience.svg?component'
import IconResults from '@/assets/img/home/why/icon-results.svg?component'
import IconService from '@/assets/img/home/why/icon-service.svg?component'
import IconProtection from '@/assets/img/home/why/icon-protection.svg?component'

import slide1 from '@/assets/img/home/results/slide-1.webp?url'
import slide2 from '@/assets/img/home/results/slide-2.webp?url'
import slide3 from '@/assets/img/home/results/slide-3.webp?url'
import slide4 from '@/assets/img/home/results/slide-4.webp?url'
import slide5 from '@/assets/img/home/results/slide-5.webp?url'
import slide6 from '@/assets/img/home/results/slide-6.webp?url'
import slide7 from '@/assets/img/home/results/slide-7.webp?url'
import slide8 from '@/assets/img/home/results/slide-8.webp?url'

export const resultsSection = {
  badge: 'REAL RESULTS',
  titleBefore: 'See ',
  titleAccent: 'The Difference',
  titleAfter: ' Professional Detailing Makes',
  slogan:
    'Every transformation reflects our commitment to quality, precision, and attention to detail',
  cta: {
    text: 'Book Your Detail',
    to: '/contact',
    variant: 'primary',
  },
  slides: [
    { src: slide1, alt: 'Before and after detailing comparison 1' },
    { src: slide2, alt: 'Before and after detailing comparison 2' },
    { src: slide3, alt: 'Before and after detailing comparison 3' },
    { src: slide4, alt: 'Before and after detailing comparison 4' },
    { src: slide5, alt: 'Before and after detailing comparison 5' },
    { src: slide6, alt: 'Before and after detailing comparison 6' },
    { src: slide7, alt: 'Before and after detailing comparison 7' },
    { src: slide8, alt: 'Before and after detailing comparison 8' },
  ],
}

export const whySection = {
  badge: 'WHY DAVIDSON DETAIL',
  title: 'Than Just A Car Wash',
  titleAccent: 'More',
  slogan: 'Professional detailing that protects your investment and delivers exceptional results',
  items: [
    {
      badge: '',
      title: 'Convenience',
      description:
        'We come directly to your home or workplace, saving you time without sacrificing quality',
      icon: IconConvenience,
    },
    {
      badge: '',
      title: 'Professional Results',
      description:
        'Every vehicle receives meticulous attention using premium-grade products and professional equipment',
      icon: IconResults,
    },
    {
      badge: '',
      title: 'Reliable Service',
      description:
        'Transparent communication, dependable appointments, and consistent workmanship every time',
      icon: IconService,
    },
    {
      badge: '',
      title: 'Long-Term Protection',
      description: `Our services help preserve your vehicle's appearance and maintain its value for years to come`,
      icon: IconProtection,
    },
  ],
}

import imgLeftTop from '@/assets/img/home/projects/left-top.webp?url'
import imgLeftBottom from '@/assets/img/home/projects/left-bottom.webp?url'
import imgMiddle from '@/assets/img/home/projects/middle.webp?url'
import imgRightTop from '@/assets/img/home/projects/right-top.webp?url'
import imgRightBottom from '@/assets/img/home/projects/right-bottom.webp?url'

import imgLeftTopFull from '@/assets/img/home/projects/left-top-full.webp?url'
import imgLeftBottomFull from '@/assets/img/home/projects/left-bottom-full.webp?url'
import imgMiddleFull from '@/assets/img/home/projects/middle-full.webp?url'
import imgRightTopFull from '@/assets/img/home/projects/right-top-full.webp?url'
import imgRightBottomFull from '@/assets/img/home/projects/right-bottom-full.webp?url'

export const projectsSection = {
  title: 'Real Vehicles. Real',
  titleAccent: 'Results.',
  slogan:
    'Explore some of our recent detailing projects, from family SUVs to luxury sports cars and daily drivers',
  badge: 'RECENT PROJECTS',
  gallery: {
    leftImages: [
      {
        src: imgLeftTop,
        full: imgLeftTopFull,
        alt: 'White BMW SUV after a mobile detail on a Franklin driveway',
      },
      {
        src: imgLeftBottom,
        full: imgLeftBottomFull,
        alt: 'White Audi A8 sedan with a freshly detailed exterior finish',
      },
    ],
    middleImage: {
      src: imgMiddle,
      full: imgMiddleFull,
      alt: 'Glossy black Dodge Challenger after professional paint and wheel detailing',
    },
    rightImages: [
      {
        src: imgRightTop,
        full: imgRightTopFull,
        alt: 'Black Mercedes-Benz sedan detailed inside a residential garage',
      },
      {
        src: imgRightBottom,
        full: imgRightBottomFull,
        alt: 'Dark grey Porsche 911 Targa GTS after exterior detailing',
      },
    ],
  },
}

export const testimonialsSection = {
  badge: 'CLIENT REVIEWS',
  titleAccent: 'What Our',
  title: 'Customers Say',
  slogan:
    'Our reputation is built on trust, quality, and consistently exceeding customer expectations',
  slides: [
    {
      rating: '5.0',
      stars: 5,
      author: 'Kevin C.',
      text: `"Had my truck and my wife's SUV detailed. Nick took care of us and made everything look brand new again. Would recommend Davidson Detail to anyone who wants to have their vehicles professionally worked on."`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Joseph R.',
      text: `"Nick did amazing!! I had a big engine oil spill in the interior carpet. He tackled that like a pro 💪🏼💪🏼. Great service and attitude! Definitely, would hire him again!"`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'William T.',
      text: `"I had an excellent experience with Davidson Detail from start to finish. From the initial phone call to the final result, I was thoroughly impressed. I will definitely be using Davidson Detail regularly for all our detailing needs and highly recommend them to anyone."`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Jordyn S.',
      text: `"Nick was thorough and kind. Timely and efficient. Would highly recommend him for anyone looking to get their car detailed without having to leave their home 🙂"`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Kennedy G.',
      text: `"Nick ceramic coated my new Acura Integra and it looks incredible! Great pricing, fast communication, and outstanding attention to detail. The paint shines beautifully—I highly recommend him!"`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Trish P.',
      text: `"Nick did an excellent job detailing our truck and Land Cruiser. He removed every dog hair, made both vehicles look like new, and was punctual and easy to work with. We'll definitely be calling him again!"`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Al G.',
      text: `"Excellent service! Very pleased! Would highly recommend this service!"`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Dan B.',
      text: `"Arrived 20 minutes early to the appointment. Great experience overall not only was his price much better than all the surrounding competitors the quality of the work is the best I've had. Highly recommended."`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Adam W.',
      text: `"Nick did an amazing job cleaning our minivan after four kids had put it through its paces. It looks like new, he even removed stubborn window stickers, and arrived on time with everything he needed. Highly recommended!"`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Caleb R.',
      text: `"Nick did a phenomenal job on cleaning my car!! From not having full running water and hand wash the entire car to perfection. Car was not cleaned in 2 months and was extremely dirty. Very pleased with the experience!!"`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Preston F.',
      text: `"Nick at Davidson Detail was absolutely flawless with his work on my Dodge Challenger! He showed up early and went right to work. His communication was amazing throughout the process. He sent videos and photos. Highly recommended and I could not be happier with my new ceramic coating!! Thanks Nick!!!"`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Matt M.',
      text: `"Nick was not only on time, but a few minutes early, got right to work and did a fantastic job on our Rav 4, which was badly in need of a detail. Professional, great service!"`,
    },
    {
      rating: '5.0',
      stars: 5,
      author: 'Evan B.',
      text: `"Nick did a great job on my car! Looked brand new once he was done. 100% recommend"`,
    },
  ],
}

export const faqSection = {
  badge: 'FREQUENTLY ASKED QUESTIONS',
  titleAccent: 'Everything',
  title: 'You Need To Know',
  slogan:
    'Servicing Franklin and the greater Nashville Area. Click on the map to read the experiences of previous clients.',
  items: [
    {
      question: 'How long does a detailing appointment take?',
      answer:
        'Most detailing appointments take about 2–4 hours, depending on the size of the vehicle and the level of service. A full detail may take longer.',
      open: true,
    },
    {
      question: 'Do I need to provide water or electricity?',
      answer:
        'No. Our vans carry their own water supply and power, so all we need is a parking space next to your vehicle.',
    },
    {
      question: 'What areas do you service?',
      answer:
        'We cover Franklin and the surrounding Nashville area. If you are outside that radius, reach out — we often make exceptions.',
    },
    {
      question: 'How often should I have my vehicle detailed?',
      answer:
        'For most daily drivers we recommend a full detail every four to six months, with lighter maintenance details in between.',
    },
    {
      question: `What's included in each package?`,
      answer:
        'Every package lists its exact steps on the service page, from interior deep cleaning to paint decontamination and protection.',
    },
    {
      question: 'Do you offer recurring maintenance plans?',
      answer:
        'Yes. Monthly and quarterly plans keep your vehicle in showroom condition and come at a lower rate than one-off appointments.',
    },
  ],
}

export const getStartedSection = {
  badge: 'READY TO GET STARTED?',
  title: 'Give Your Vehicle The Care',
  titleAccent: 'It Deserves',
  description:
    "Whether you're preparing for a special occasion, protecting your investment, or simply keeping your vehicle looking its best, we're here to help",
  primaryCta: {
    text: 'Book Your Detail',
    to: '/contact',
  },
  secondaryCta: {
    text: 'Call now',
    href: contacts.phone.href,
  },
}
