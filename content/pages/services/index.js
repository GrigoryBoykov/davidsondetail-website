import completeDetail from './complete-detail.js'
import expressDetail from './express-detail.js'
import interiorDetail from './interior-detail.js'
import exteriorDetail from './exterior-detail.js'
import paintCorrection from './paint-correction.js'
import ceramicCoating from './ceramic-coating.js'
import { servicesNav } from './nav.js'

export { servicesNav }

export const servicesPages = {
  'complete-detail': completeDetail,
  'express-detail': expressDetail,
  'interior-detail': interiorDetail,
  'exterior-detail': exteriorDetail,
  'paint-correction': paintCorrection,
  'ceramic-coating': ceramicCoating,
}

export function getServicePage(slug) {
  return servicesPages[slug] || null
}

export function getServiceNavItem(slug) {
  return servicesNav.find((item) => item.slug === slug) || null
}
