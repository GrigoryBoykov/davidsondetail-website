import { onBeforeUnmount, onMounted, unref } from 'vue'

/**
 * Run `callback` once when `target` intersects the viewport.
 * Used to defer heavy widgets (e.g. Swiper) until near the fold.
 */
export function useWhenVisible(target, callback, { rootMargin = '240px 0px', threshold = 0 } = {}) {
  let observer = null

  onMounted(() => {
    const el = unref(target)
    if (!el || typeof callback !== 'function') return

    if (typeof IntersectionObserver === 'undefined') {
      callback()
      return
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer?.disconnect()
        observer = null
        callback()
      },
      { rootMargin, threshold },
    )

    observer.observe(el)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })
}
