import { nextTick, onBeforeUnmount, onMounted, shallowRef, unref } from 'vue'

async function getImageSize(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      resolve({
        width: img.naturalWidth || 1600,
        height: img.naturalHeight || 1067,
      })
    }
    img.onerror = () => {
      resolve({ width: 1600, height: 1067 })
    }
    img.src = src
  })
}

export function useGalleryLightbox(imagesRef, getRootEl) {
  const lightbox = shallowRef(null)

  let resolveReady = () => {}
  const readyPromise = new Promise((resolve) => {
    resolveReady = resolve
  })

  onMounted(async () => {
    const [{ default: PhotoSwipeLightbox }] = await Promise.all([
      import('photoswipe/lightbox'),
      import('photoswipe/style.css'),
    ])

    const instance = new PhotoSwipeLightbox({
      dataSource: [],
      pswpModule: () => import('photoswipe'),
      showHideAnimationType: 'fade',
      bgOpacity: 0.92,
      padding: { top: 24, bottom: 24, left: 24, right: 24 },
      wheelToZoom: false,
      doubleTapAction: false,
      imageClickAction: 'close',
      tapAction: 'close',
      pinchToClose: true,
    })

    instance.addFilter('thumbEl', (thumbEl, data, index) => {
      const root = getRootEl?.()
      const el = root?.querySelector(`[data-gallery-index="${index}"] img`)
      return el || thumbEl
    })

    instance.addFilter('placeholderSrc', (placeholderSrc, slide) => {
      const root = getRootEl?.()
      const el = root?.querySelector(`[data-gallery-index="${slide.index}"] img`)
      return el?.currentSrc || el?.src || placeholderSrc
    })

    instance.on('beforeOpen', () => {
      const { $lenis } = useNuxtApp()
      $lenis?.stop?.()
    })

    instance.on('close', () => {
      const { $lenis } = useNuxtApp()
      $lenis?.start?.()
    })

    instance.init()
    lightbox.value = instance
    resolveReady()
  })

  onBeforeUnmount(() => {
    lightbox.value?.destroy()
    lightbox.value = null
    const { $lenis } = useNuxtApp()
    $lenis?.start?.()
  })

  async function open(index) {
    await readyPromise

    const images = unref(imagesRef) || []
    if (!images.length || !lightbox.value) return

    const dataSource = images.map((image) => ({
      src: image.full || image.src,
      width: image.width || 1600,
      height: image.height || 1067,
      alt: image.alt || '',
      msrc: image.src,
    }))

    const neighbors = [index - 1, index, index + 1].filter((i) => i >= 0 && i < images.length)
    await Promise.all(
      neighbors.map(async (i) => {
        const size = await getImageSize(dataSource[i].src)
        dataSource[i].width = size.width
        dataSource[i].height = size.height
      }),
    )

    lightbox.value.options.dataSource = dataSource
    await nextTick()
    lightbox.value.loadAndOpen(index)
  }

  return { open }
}
