import { contacts } from '~/content/shared/contacts.js'

const contactBlock = {
  name: 'Davidson Detail',
  phoneHref: contacts.phone.href,
  phoneLabel: '615-719-2728',
  emailHref: contacts.email.href,
  emailLabel: contacts.email.label,
}

export const privacyPage = {
  title: 'Privacy Policy',
  effectiveDate: 'August 9, 2026',
  intro:
    'Davidson Detail (“we,” “us,” or “our”) operates Davidsondetail.com and provides mobile and in-shop auto detailing services. This Privacy Policy explains what information we collect from our customers and website visitors, how we use it, and the choices you have. By using our website or booking a service with us, you agree to the practices described here.',
  sections: [
    {
      title: '1. Information We Collect',
      subsections: [
        {
          title: 'Contact information',
          paragraphs: [
            'Your name, phone number, and email address, which you provide when you book an appointment, request a quote, or contact us.',
          ],
        },
        {
          title: 'Service address',
          paragraphs: [
            'Your home, work, or pickup address, so we can perform mobile detailing or arrange vehicle drop-off and pickup.',
          ],
        },
        {
          title: 'Vehicle information',
          paragraphs: [
            'Make, model, year, and VIN, so we can prepare the right products and quote your service accurately.',
          ],
        },
        {
          title: 'Payment information',
          paragraphs: [
            'When you pay for a service, your payment is processed by our third-party payment processor, Square/Stripe. We do not store your full card number on our own systems — the processor handles that in accordance with its own privacy policy and PCI-DSS security standards.',
          ],
        },
        {
          title: 'Website usage information',
          paragraphs: [
            'If you visit our website, we may automatically collect standard technical data such as your IP address, browser type, device type, and which pages you viewed. This is typically gathered through Squarespace, Invoice Fly, and Meta Ads, and helps us understand how people use the site.',
          ],
        },
      ],
    },
    {
      title: '2. How We Use Your Information',
      paragraphs: ['We use the information above to:'],
      list: [
        'Schedule, confirm, and provide detailing services',
        'Process payments for services rendered',
        'Communicate with you about appointments (confirmations, reminders, follow-ups)',
        'Respond to questions, quote requests, and customer service issues',
        'Improve our website and services',
        'Send promotional offers or updates, but only if you’ve opted in — you can unsubscribe at any time',
      ],
    },
    {
      title: '3. How We Share Your Information',
      paragraphs: ['We do not sell your personal information. We only share it with:'],
      list: [
        'Service providers who help us run the business — our payment processor, scheduling software, and similar tools — solely so they can perform their function for us',
        'Legal authorities, if required to comply with a law, subpoena, or legal process',
        'A successor business, if Davidson Detail is ever sold or transferred',
      ],
    },
    {
      title: '4. Data Security',
      paragraphs: [
        'We take reasonable steps to protect your information, including relying on payment processors that meet industry security standards. However, no method of storage or transmission is 100% secure, and we can’t guarantee absolute security.',
      ],
    },
    {
      title: '5. Data Retention',
      paragraphs: [
        'We keep customer and appointment records for as long as needed to provide services, maintain business records, and meet any legal or tax obligations, after which we delete or anonymize the information.',
      ],
    },
    {
      title: '6. Your Choices and Rights',
      paragraphs: ['You can:'],
      list: [
        'Ask us what personal information we have about you',
        'Ask us to correct inaccurate information',
        'Ask us to delete your information (subject to any records we’re legally required to keep)',
        'Opt out of marketing emails or texts at any time',
      ],
      note: 'To make any of these requests, contact us using the information in Section 9. Note: South Carolina does not currently have a comprehensive state consumer privacy law that generally grants residents the rights described above. However, certain privacy and data protection laws may apply depending on the business and the type of data involved. We honor the requests above as a matter of good practice regardless.',
    },
    {
      title: '7. Cookies',
      paragraphs: [
        'Our website may use cookies or similar technologies (often through our website host or booking tool) to remember preferences and understand site traffic. You can disable cookies through your browser settings, though some site features may not work as well.',
      ],
    },
    {
      title: '8. Children’s Privacy',
      paragraphs: [
        'Our services and website are not directed at children, and we do not knowingly collect personal information from anyone under 13.',
      ],
    },
    {
      title: '9. Contact Us',
      paragraphs: ['Questions about this policy or your information? Reach out:'],
      contact: contactBlock,
    },
    {
      title: '10. Changes to This Policy',
      paragraphs: [
        'We may update this Privacy Policy occasionally. The “Effective Date” at the top will reflect the most recent revision. Continued use of our website or services after changes means you accept the updated policy.',
      ],
    },
  ],
}
