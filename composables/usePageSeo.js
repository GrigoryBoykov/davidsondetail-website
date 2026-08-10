import {
  SITE_DEFAULT_OG_IMAGE,
  SITE_LOCALE,
  SITE_NAME,
  absoluteUrl,
} from '~/content/shared/site.js'

function resolveValue(value) {
  return typeof value === 'function' ? value() : unref(value)
}

export function usePageSeo(options = {}) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const siteUrl = config.public.siteUrl

  const canonicalPath = computed(() => {
    const path = route.path === '/' ? '/' : route.path.replace(/\/$/, '') || '/'
    return absoluteUrl(path, siteUrl)
  })

  const imageUrl = computed(() => {
    const image = resolveValue(options.image) || SITE_DEFAULT_OG_IMAGE
    return absoluteUrl(image, siteUrl)
  })

  useSeoMeta({
    title: () => resolveValue(options.title),
    description: () => resolveValue(options.description),
    ogTitle: () => resolveValue(options.title),
    ogDescription: () => resolveValue(options.description),
    ogType: () => resolveValue(options.type) || 'website',
    ogUrl: () => canonicalPath.value,
    ogImage: () => imageUrl.value,
    ogImageAlt: () => resolveValue(options.title) || SITE_NAME,
    ogSiteName: SITE_NAME,
    ogLocale: SITE_LOCALE,
    twitterCard: 'summary_large_image',
    twitterTitle: () => resolveValue(options.title),
    twitterDescription: () => resolveValue(options.description),
    twitterImage: () => imageUrl.value,
    robots: () => (resolveValue(options.noindex) ? 'noindex, nofollow' : 'index, follow'),
  })

  useHead({
    link: [
      {
        key: 'canonical',
        rel: 'canonical',
        href: () => canonicalPath.value,
      },
    ],
  })
}

export function useJsonLd(schema, key = 'jsonld') {
  useHead({
    script: () => {
      const value = resolveValue(schema)
      if (!value) return []
      return [
        {
          key,
          type: 'application/ld+json',
          children: JSON.stringify(value),
        },
      ]
    },
  })
}
