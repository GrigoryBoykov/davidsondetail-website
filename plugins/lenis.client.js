export default defineNuxtPlugin((nuxtApp) => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isMobileViewport = window.matchMedia('(max-width: 768px)').matches

  if (prefersReducedMotion || isMobileViewport) {
    return
  }

  // Stub so $lenis is always defined; real instance is wired after idle.
  const api = {
    _instance: null,
    stop(...args) {
      return this._instance?.stop?.(...args)
    },
    start(...args) {
      return this._instance?.start?.(...args)
    },
    scrollTo(...args) {
      return this._instance?.scrollTo?.(...args)
    },
    resize(...args) {
      return this._instance?.resize?.(...args)
    },
    destroy(...args) {
      return this._instance?.destroy?.(...args)
    },
  }

  nuxtApp.provide('lenis', api)

  let rafId = 0
  let idleId = 0
  let timeoutId = 0
  let started = false

  const startLenis = async () => {
    if (started) return
    started = true

    const [{ default: Lenis }] = await Promise.all([
      import('lenis'),
      import('lenis/dist/lenis.css'),
    ])

    const lenis = new Lenis({
      lerp: 0.055,
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.15,
    })

    api._instance = lenis

    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)
  }

  const scheduleStart = () => {
    const run = () => {
      void startLenis()
    }

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(run, { timeout: 2000 })
    } else {
      timeoutId = window.setTimeout(run, 1500)
    }
  }

  if (document.readyState === 'complete') {
    scheduleStart()
  } else {
    window.addEventListener('load', scheduleStart, { once: true })
  }

  nuxtApp.hook('page:finish', () => {
    api.resize()
  })

  const router = useRouter()
  router.afterEach((to, from) => {
    if (to.path === from.path) return
    api.scrollTo(0, { immediate: true })
  })

  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId)
      }
      if (timeoutId) window.clearTimeout(timeoutId)
      cancelAnimationFrame(rafId)
      api.destroy()
      api._instance = null
    })
  }
})
