import { howOftenPost } from './how-often.js'
import { completeDetailPost } from './complete-detail.js'
import { mobileDetailingPost } from './mobile-detailing.js'
import { paintCorrectionPost } from './paint-correction.js'
import { ceramicCoatingPost } from './ceramic-coating.js'

const blogPostPages = {
  [howOftenPost.slug]: howOftenPost,
  [completeDetailPost.slug]: completeDetailPost,
  [mobileDetailingPost.slug]: mobileDetailingPost,
  [paintCorrectionPost.slug]: paintCorrectionPost,
  [ceramicCoatingPost.slug]: ceramicCoatingPost,
}

export function getBlogPost(slug) {
  return blogPostPages[slug] || null
}
