<template>
  <div
    ref="root"
    class="slider"
  >
    <component
      :is="Swiper"
      v-if="swiperReady"
      class="slider__swiper"
      :modules="modules"
      :slides-per-view="1"
      :space-between="40"
      :speed="700"
      :loop="true"
      :autoplay="autoplay"
      :breakpoints="breakpoints"
      :navigation="navigation"
      :style="slideMinHeight ? { '--slide-min-height': `${slideMinHeight}px` } : null"
      @swiper="onSwiper"
    >
      <component
        :is="SwiperSlide"
        v-for="(slide, index) in slides"
        :key="`${slide.author}-${index}`"
        class="slider__slide"
      >
        <ReviewCard :item="slide" />
      </component>
    </component>
  </div>
</template>

<script setup>
import { markRaw, nextTick, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import ReviewCard from '@/components/sections/cards/ReviewCard.vue'
import { useWhenVisible } from '~/composables/useWhenVisible.js'

const props = defineProps({
  slides: {
    type: Array,
    required: true,
  },
})

const root = ref(null)
const slideMinHeight = ref(null)
const Swiper = shallowRef(null)
const SwiperSlide = shallowRef(null)
const modules = shallowRef([])
const swiperReady = ref(false)
let swiperInstance = null
let isUpdatingHeight = false

const autoplay = {
  delay: 4000,
  disableOnInteraction: false,
}

const breakpoints = {
  0: { slidesPerView: 1 },
  768: { slidesPerView: 2 },
  1024: { slidesPerView: 3 },
}

const navigation = {
  prevEl: '.slider-button-prev',
  nextEl: '.slider-button-next',
}

const onSwiper = (swiper) => {
  swiperInstance = swiper
  updateSlideHeights()
}

const updateSlideHeights = async () => {
  const el = root.value
  if (!el || isUpdatingHeight) return

  isUpdatingHeight = true
  slideMinHeight.value = null

  try {
    await nextTick()
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))

    const cards = el.querySelectorAll('.review-card')
    if (!cards.length) return

    let maxHeight = 0
    cards.forEach((card) => {
      maxHeight = Math.max(maxHeight, card.getBoundingClientRect().height)
    })

    const nextHeight = maxHeight > 0 ? Math.ceil(maxHeight) : null
    if (nextHeight !== slideMinHeight.value) {
      slideMinHeight.value = nextHeight
      await nextTick()
      swiperInstance?.update()
    }
  } finally {
    isUpdatingHeight = false
  }
}

let swiperLoading = false

useWhenVisible(root, async () => {
  if (swiperReady.value || swiperLoading) return
  swiperLoading = true

  const [{ Swiper: SwiperComp, SwiperSlide: SlideComp }, swiperModules] = await Promise.all([
    import('swiper/vue'),
    import('swiper/modules'),
    import('swiper/css'),
  ])

  Swiper.value = markRaw(SwiperComp)
  SwiperSlide.value = markRaw(SlideComp)
  modules.value = [swiperModules.Autoplay, swiperModules.Navigation]
  swiperReady.value = true

  window.addEventListener('resize', updateSlideHeights)
  await updateSlideHeights()
})

watch(
  () => props.slides,
  () => updateSlideHeights(),
  { deep: true },
)

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateSlideHeights)
  swiperInstance = null
})
</script>

<style scoped lang="scss">
.slider {
  width: 100%;

  :deep(.swiper-wrapper) {
    align-items: stretch;
  }

  &__slide {
    height: auto;
    min-height: var(--slide-min-height, auto);
  }

  :deep(.review-card) {
    min-height: var(--slide-min-height, 100%);
  }
}
</style>
