import nohemiFont from '~/assets/fonts/Nohemi.woff2?url'
import interRegular from '~/assets/fonts/Inter_18pt-Regular.woff2?url'

export default defineNuxtPlugin(() => {
  useHead({
    link: [
      {
        key: 'font-nohemi',
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: nohemiFont,
        crossorigin: 'anonymous',
      },
      {
        key: 'font-inter-regular',
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: interRegular,
        crossorigin: 'anonymous',
      },
    ],
  })
})
