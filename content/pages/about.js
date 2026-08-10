import heroImage from '~/assets/img/about/hero.webp'
import whoWeAreImage from '~/assets/img/about/who-we-are.webp'
import founderImage from '~/assets/img/about/founder.webp'

export const aboutHeroSection = {
  badge: 'ABOUT DAVIDSON DETAIL',
  titleAccent: 'Davidson Detail.',
  title: 'Driven By Quality. Defined By Detail.',
  reviewsRating: '5.0',
  description:
    'At Davidson Detail, we believe every vehicle deserves exceptional care. Our team is committed to delivering premium mobile detailing services with unmatched craftsmanship, attention to detail, and customer-first service throughout Franklin, Tennessee.',
  buttonText: 'Book Your Detail',
  image: heroImage,
  imageAlt: 'Luxury vehicle interior detailed by Davidson Detail',
}

export const aboutWhoWeAreSection = {
  badge: 'WHO WE ARE',
  titleAccent: 'Premium Mobile Detailing',
  titleAfter: ' Built Around Excellence',
  slogan: 'Trusted Mobile Detailing for Franklin and the Surrounding Communities',
  image: whoWeAreImage,
  imageAlt: 'Davidson Detail mobile detailing van',
  paragraphs: [
    {
      parts: [
        { text: 'Davidson Detail', accent: true },
        {
          text: ' is a professional mobile detailing company proudly serving Franklin, Tennessee, and the surrounding communities. We specialize in restoring, protecting, and maintaining vehicles through premium detailing services designed to deliver lasting results.',
        },
      ],
    },
    {
      parts: [
        {
          text: 'Our experienced team combines professional-grade products, proven techniques, and meticulous attention to detail to ensure ',
        },
        { text: 'every vehicle receives the highest level of care.', accent: true },
        {
          text: ` Whether it's a routine maintenance detail, paint correction, or ceramic coating, we approach every vehicle with the same commitment to quality and precision.`,
        },
      ],
    },
    {
      parts: [
        {
          text: `We don't believe in shortcuts — only exceptional workmanship, honest service, and `,
        },
        { text: 'results our customers can be proud of.', accent: true },
      ],
    },
  ],
}

export const aboutFounderSection = {
  badge: 'MEET THE FOUNDER',
  titleBefore: 'Leading ',
  titleAccent: 'Davidson Detail',
  titleAfter: ' With Passion & Precision',
  slogan:
    'The vision behind Davidson Detail is simple: deliver exceptional workmanship, build lasting trust, and treat every vehicle with the care it deserves',
  name: 'Nick Davidson',
  role: 'Founder & Director',
  quote:
    '"At Davidson Detail, we believe every vehicle deserves the highest level of care. It\'s not just about making a car look great today—it\'s about protecting your investment, paying attention to every detail, and delivering results we\'re proud to stand behind. That\'s the standard we bring to every vehicle, every single time."',
  image: founderImage,
  imageAlt: 'Nick Davidson, Founder & Director of Davidson Detail',
}
