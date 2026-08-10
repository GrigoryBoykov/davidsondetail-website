import { servicesNav } from '~/content/pages/services/nav.js'
import contactImage from '~/assets/img/contact/hero.webp'

export const contactSection = {
  title: 'Contact',
  titleAccent: 'Us',
  description:
    "Request a free quote, ask a question, or book your next detailing service. We're here to help and typically respond as quickly as possible.",
  fields: {
    firstName: {
      name: 'firstName',
      label: 'Your First Name*',
      autocomplete: 'given-name',
      required: true,
    },
    lastName: {
      name: 'lastName',
      label: 'Your Last Name*',
      autocomplete: 'family-name',
      required: true,
    },
    phone: {
      name: 'phone',
      label: 'Your Phone Number*',
      autocomplete: 'tel',
      type: 'tel',
      required: true,
    },
    email: {
      name: 'email',
      label: 'Your Email*',
      autocomplete: 'email',
      type: 'email',
      required: true,
    },
    message: {
      name: 'message',
      label: 'Your Message*',
      hint: 'Include the make/model of your vehicle',
      required: true,
    },
  },
  servicesTitle: 'Choose a service',
  services: servicesNav.map((service) => ({
    value: service.slug,
    label: service.label,
  })),
  defaultServices: [],
  submitText: 'Submit',
  image: contactImage,
  imageAlt: 'Davidson Detail branded detailing van rear doors',
  endpoint: '/api/contact.php',
}
