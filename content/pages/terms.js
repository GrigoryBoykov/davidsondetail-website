import { contacts } from '~/content/shared/contacts.js'

const contactBlock = {
  name: 'Davidson Detail',
  phoneHref: contacts.phone.href,
  phoneLabel: '615-719-2728',
  emailHref: contacts.email.href,
  emailLabel: contacts.email.label,
}

export const termsPage = {
  title: 'Terms and Conditions',
  effectiveDate: 'August 9, 2026',
  intro:
    'Welcome to Davidson Detail. These Terms and Conditions (“Terms”) govern your use of our website davidsondetail.com and any detailing services you book with us. By scheduling a service or using our website, you agree to these Terms.',
  sections: [
    {
      title: '1. Our Services',
      paragraphs: [
        'Davidson Detail provides auto detailing services, including exterior wash, interior cleaning, waxing, ceramic coatings, and paint correction, performed as a mobile service at your address. Specific services, pricing, and packages are as listed on our website or quoted directly to you.',
      ],
    },
    {
      title: '2. Booking and Scheduling',
      paragraphs: [
        'Appointments can be booked through website booking, phone, or email. We’ll confirm your appointment time and location. Please provide accurate contact and vehicle information so we can prepare properly.',
      ],
    },
    {
      title: '3. Cancellations and Rescheduling',
      paragraphs: [
        'We ask for at least 24 hours’ notice to cancel or reschedule an appointment. Cancellations made with less notice, or missed appointments (“no-shows”), may be subject to a cancellation fee of $50.',
        'We reserve the right to reschedule appointments due to severe weather, safety concerns, or circumstances beyond our control, at no charge to you.',
      ],
    },
    {
      title: '4. Payment',
      paragraphs: [
        'Payment is due upon completion of service, via Square/Stripe. Prices are as quoted at booking; additional charges may apply if your vehicle requires significantly more work than expected (e.g., excessive pet hair, biohazard cleanup, heavy staining), and we’ll let you know before proceeding.',
        'All sales are final once service is rendered, except as described in Section 7 (Satisfaction).',
      ],
    },
    {
      title: '5. Your Responsibilities',
      paragraphs: ['Before your appointment, please:'],
      list: [
        'Remove all personal belongings, valuables, and loose items from the vehicle. Davidson Detail is not responsible for lost, damaged, or missing personal items left in the vehicle.',
        'Disclose any pre-existing damage, aftermarket modifications, or fragile/delicate surfaces (e.g., cracked trim, loose upholstery, prior paint damage) before we begin work.',
        'Ensure we have safe, reasonable access to the vehicle and, for mobile service, access to a nearby water source and power outlet if required for the service.',
      ],
    },
    {
      title: '6. Service Limitations',
      paragraphs: ['Detailing can significantly improve the condition of a vehicle, but we cannot guarantee:'],
      list: [
        'Complete removal of deep-set stains, odors, or permanent discoloration',
        'Restoration of severely worn, faded, or damaged surfaces to “like-new” condition',
        'Results on pre-existing paint damage, rust, or upholstery tears',
      ],
      note: 'We’ll always communicate realistic expectations before starting work, and we may decline to service a vehicle that is unsafe or unreasonably hazardous to work on (e.g., biohazards, pest infestations).',
    },
    {
      title: '7. Satisfaction and Re-Dos',
      paragraphs: [
        'If you’re not satisfied with a service, please contact us within 24 hours of completion so we can review and, at our discretion, offer a re-clean of the affected area. We do not offer cash refunds for completed services except where required by law.',
      ],
    },
    {
      title: '8. Limitation of Liability',
      paragraphs: ['To the extent permitted by law, Davidson Detail is not liable for:'],
      list: [
        'Pre-existing damage or wear to your vehicle',
        'Damage arising from undisclosed defects (e.g., already-loose trim that detaches during cleaning)',
        'Indirect, incidental, or consequential damages related to our services',
      ],
      note: 'Our total liability for any claim related to a service is limited to the amount you paid for that service.',
    },
    {
      title: '9. Website Use',
      paragraphs: [
        'Content on our website (text, images, logos) is owned by Davidson Detail or used with permission and may not be copied or reused without our consent.',
      ],
    },
    {
      title: '10. Governing Law',
      paragraphs: [
        'These Terms are governed by the laws of the State of South Carolina, without regard to conflict-of-law principles. Any disputes will be resolved in the courts of Beaufort County, South Carolina.',
      ],
    },
    {
      title: '11. Changes to These Terms',
      paragraphs: [
        'We may update these Terms from time to time. The “Effective Date” above reflects the latest revision. Continuing to use our services after changes means you accept the updated Terms.',
      ],
    },
    {
      title: '12. Contact Us',
      contact: contactBlock,
    },
  ],
}
