import img1 from '@/assets/img/blog/paint/image-1.webp?url'
import img2 from '@/assets/img/blog/paint/image-2.webp?url'
import img3 from '@/assets/img/blog/paint/image-3.webp?url'

export const paintCorrectionPost = {
  slug: 'what-is-paint-correction-and-does-your-vehicle-need-it',
  breadcrumbTitle: 'What Is Paint Correction & Does Your Vehicle Need It?',
  seo: {
    title: 'What Is Paint Correction & Does Your Vehicle Need It? | Davidson Detail Blog',
    description:
      'Learn how paint correction removes swirl marks, light scratches, and oxidation to restore clarity, depth, and a showroom-quality finish for your vehicle.',
  },
  date: 'November 15, 2025',
  title: 'What Is Paint Correction & Does Your Vehicle Need It?',
  blocks: [
    {
      type: 'intro',
      paragraphs: [
        'If your vehicle has lost its shine or you’ve noticed swirl marks, light scratches, or dull paint, paint correction may be exactly what it needs. At Davidson Detail in Hilton Head Island, SC, we specialize in restoring your vehicle’s finish with professional paint correction services that bring back depth, clarity, and gloss.',
        'But what is paint correction, and how do you know if your vehicle is a good candidate? Let’s take a closer look.',
      ],
      image: {
        src: img1,
        alt: 'Paint correction detail on a red vehicle',
      },
      followUp: {
        title: 'What Is Paint Correction?',
        paragraphs: [
          'Paint correction is a professional polishing process designed to remove imperfections from your vehicle’s clear coat. Using specialized compounds and machine polishers, we safely eliminate swirl marks, light scratches, oxidation, and other defects that prevent your paint from looking its best.',
          'Unlike waxing, which simply adds temporary shine, paint correction restores the surface itself—revealing a smoother, glossier finish.',
        ],
      },
    },
    {
      type: 'list',
      title: 'Benefits of Paint Correction',
      listStyle: 'bullet',
      items: [
        {
          title: 'Removes Swirl Marks & Scratches',
          text: 'Professional machine polishing significantly reduces swirl marks, light scratches, and other surface imperfections caused by everyday driving and improper washing.',
        },
        {
          title: 'Restores Gloss & Clarity',
          text: 'Paint correction brings back the deep reflections and rich color your vehicle had when it was new.',
        },
        {
          title: 'Increases Vehicle Value',
          text: 'A well-maintained exterior helps preserve your vehicle’s appearance and can improve resale value.',
        },
        {
          title: 'Prepares for Ceramic Coating',
          text: 'Paint correction creates the ideal surface for ceramic coating, allowing it to bond properly and provide maximum long-term protection.',
        },
      ],
    },
    {
      type: 'process',
      title: 'The Davidson Detail Paint Correction Process',
      image: {
        src: img2,
        alt: 'Silver Mercedes after paint correction',
      },
      items: [
        {
          title: 'Vehicle Inspection',
          text: 'We carefully inspect your paint to identify scratches, swirl marks, oxidation, and other imperfections.',
        },
        {
          title: 'Paint Correction',
          text: 'Using professional polishing equipment and premium compounds, we restore the paint by removing defects and enhancing clarity.',
        },
        {
          title: 'Surface Refinement',
          text: 'The finish is refined to maximize gloss, depth, and reflection.',
        },
        {
          title: 'Final Inspection',
          text: 'Every panel is carefully inspected to ensure a consistent, showroom-quality finish.',
        },
      ],
    },
    {
      type: 'image-text',
      title: 'Why Choose Davidson Detail in Hilton Head Island, SC?',
      image: {
        src: img3,
        alt: 'Davidson Detail mobile service van',
      },
      paragraphs: [
        'Davidson Detail provides professional mobile paint correction services throughout Hilton Head Island and the surrounding areas. We combine premium products, professional equipment, and meticulous attention to detail to restore your vehicle’s finish while delivering exceptional customer service from start to finish.',
      ],
    },
    {
      type: 'cta',
      title: 'Restore Your Vehicle’s Shine Today',
      paragraphs: [
        'Paint correction is one of the best ways to dramatically improve your vehicle’s appearance without repainting it. Whether your paint has become dull over time or you simply want your vehicle looking its absolute best, Davidson Detail is here to help.',
      ],
      lead: 'Book your paint correction service today and experience the difference professional restoration can make.',
      button: {
        text: 'Book Online',
        to: '/book',
        variant: 'primary',
      },
    },
    {
      type: 'faq',
      title: 'FAQ About Paint Correction',
      items: [
        {
          question: 'What is paint correction?',
          answer:
            'Paint correction is a professional polishing process that removes or reduces imperfections in your vehicle’s clear coat, including swirl marks, light scratches, oxidation, and surface defects. It restores gloss, clarity, and a smoother appearance without repainting the vehicle.',
          open: true,
        },
        {
          question: 'Does paint correction remove all scratches?',
          answer:
            'Paint correction can significantly improve or remove many light scratches and surface imperfections, but deeper scratches that have gone through the clear coat or paint may require additional repair. A professional inspection can determine what results are possible.',
        },
        {
          question: 'How long does paint correction last?',
          answer:
            'The results of paint correction can last for years when the vehicle is properly maintained. Regular washing techniques, proper care, and protective treatments such as ceramic coating can help preserve the corrected finish.',
        },
        {
          question: 'Is paint correction better than waxing?',
          answer:
            'Yes. Wax adds a temporary layer of shine and protection, but paint correction actually improves the condition of the paint surface by removing imperfections. Many vehicles are waxed or coated after correction to protect the restored finish.',
        },
        {
          question: 'Does my vehicle need paint correction before ceramic coating?',
          answer:
            'In many cases, paint correction is recommended before ceramic coating because it creates a clean, smooth surface for the coating to bond to. This helps maximize gloss, durability, and overall performance.',
        },
        {
          question: 'How do I know if my vehicle needs paint correction?',
          answer:
            'Your vehicle may benefit from paint correction if you notice swirl marks, faded or dull paint, light scratches, water spots, oxidation, or a lack of gloss. A professional detailer can inspect the paint and recommend the right solution.',
        },
      ],
    },
  ],
}
