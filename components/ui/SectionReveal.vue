<template>
  <div
    ref="root"
    class="section-reveal"
    :class="{ 'section-reveal--visible': isVisible }"
  >
    <slot />
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const root = ref(null)
const isVisible = ref(false)

let observer = null

function reveal() {
  if (isVisible.value) return
  isVisible.value = true
  observer?.disconnect()
  observer = null
}

function shouldReveal(el) {
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight || 0
  return rect.top < vh * 0.75 && rect.bottom > 0
}

onMounted(async () => {
  const el = root.value
  if (!el || !import.meta.client) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveal()
    return
  }

  await nextTick()
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))

  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
        reveal()
      }
    },
    {
      threshold: 0,
      rootMargin: '0px 0px -25% 0px',
    },
  )

  observer.observe(el)

  if (shouldReveal(el)) reveal()
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
</script>

<style lang="scss">
.section-reveal {
  width: 100%;
  opacity: 0;
  transform: translate3d(0, 56px, 0);
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform;

  &--visible {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  .stagger-item {
    opacity: 0;
    transform: translate3d(0, 28px, 0);
    transition:
      opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    transition-delay: calc(var(--stagger, 0) * 90ms + 160ms);
  }

  &--visible .stagger-item {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .section-reveal {
    opacity: 1;
    transform: none;
    transition: none;

    .stagger-item {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
}
</style>
