<template>
  <section class="results">
    <div class="results__head-wrap">
      <div class="results__head section-head container">
        <div class="results__head-main section-head__wrapper">
          <UiLiquidGlass :text="content.badge" />
          <h2 class="results__title section-title">
            {{ content.titleBefore }}
            <span class="results__title--accent section-title--accent">
              {{ content.titleAccent }}
            </span>
            {{ content.titleAfter }}
          </h2>
        </div>

        <div class="results__head-side">
          <p class="results__slogan paragraph-main section-head__slogan">
            {{ content.slogan }}
          </p>
          <UiButtonLink
            class="results__cta"
            :text="content.cta.text"
            :to="content.cta.to"
            :variant="content.cta.variant"
          />
        </div>
      </div>
    </div>

    <div class="results__panel">
      <div class="results__body container">
        <div
          ref="sliderRoot"
          class="results__slider"
        >
          <component
            :is="Swiper"
            v-if="swiperReady"
            class="results__swiper"
            :modules="modules"
            :slides-per-view="1"
            :space-between="0"
            :speed="700"
            :loop="content.slides.length > 1"
            :autoplay="autoplay"
            :navigation="navigation"
          >
            <component
              :is="SwiperSlide"
              v-for="(slide, index) in content.slides"
              :key="index"
              class="results__slide"
            >
              <img
                :src="slide.src"
                :alt="slide.alt"
                class="results__image"
                width="1000"
                height="666"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 768px) 100vw, 1014px"
              />
            </component>
          </component>
        </div>

        <div class="results__controls">
          <button
            type="button"
            class="results__control results-button-prev"
            aria-label="Previous slide"
          >
            <IconArrow class="results__control-icon results__control-icon--prev" />
          </button>
          <button
            type="button"
            class="results__control results-button-next"
            aria-label="Next slide"
          >
            <IconArrow class="results__control-icon" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { markRaw, shallowRef, ref } from 'vue'
import { resultsSection } from '~/content/pages/home.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import UiButtonLink from '@/components/ui/UiButtonLink.vue'
import IconArrow from '@/components/icon/Arrow.vue'
import { useWhenVisible } from '~/composables/useWhenVisible.js'

const content = resultsSection
const sliderRoot = ref(null)
const Swiper = shallowRef(null)
const SwiperSlide = shallowRef(null)
const modules = shallowRef([])
const swiperReady = ref(false)
let swiperLoading = false

const autoplay = {
  delay: 5000,
  disableOnInteraction: false,
}

const navigation = {
  prevEl: '.results-button-prev',
  nextEl: '.results-button-next',
}

useWhenVisible(sliderRoot, async () => {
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
})
</script>

<style scoped lang="scss">
.results {
  padding: 100px 0 0;

  &__head-wrap {
    padding: 0 30px;
  }

  &__head-side {
    @include flex-column(24px, flex-end);
    max-width: 395px;
    justify-content: flex-end;
  }

  &__slogan {
    max-width: 395px;
  }

  &__cta {
    align-self: flex-end;
  }

  &__panel {
    margin-top: 50px;
    padding: 0 30px;
    border-top: 1px solid $color-gray-dark;
    border-bottom: 1px solid $color-gray-dark;
  }

  &__body {
    display: flex;
    align-items: stretch;
    gap: 50px;
    border-right: 1px solid $color-gray-dark;
  }

  &__slider {
    flex: 1 1 auto;
    width: 100%;
    max-width: 1014px;
    min-width: 0;
  }

  &__swiper {
    width: 100%;
  }

  &__slide {
    height: auto;
  }

  &__image {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1015 / 676;
    object-fit: cover;
    object-position: center;
  }

  &__controls {
    display: flex;
    align-items: flex-end;
    justify-content: flex-start;
    flex: 1 1 auto;
    gap: 20px;
    min-width: 0;
    padding: 0 30px 40px 0;
  }

  &__control {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    width: 76px;
    height: 52px;
    padding: 0;
    border: none;
    border-radius: 26px;
    background-color: $color-accent;
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
      background-color: #39d0eb;
    }
  }

  &__control-icon--prev {
    transform: scaleX(-1);
  }
}

@include below(1024px) {
  .results {
    &__head-side {
      @include flex-column(16px, flex-start);
      max-width: none;
      width: 100%;
    }

    &__slogan {
      max-width: none;
      width: 100%;
      text-align: left;
    }

    &__cta {
      align-self: flex-start;
    }
  }
}

@include below-tablet {
  .results {
    &__body {
      flex-direction: column;
      gap: 30px;
    }

    &__slider {
      max-width: none;
    }

    &__controls {
      justify-content: flex-end;
      padding: 0 0 40px;
    }

    &__head {
      flex-direction: column;
      align-items: flex-start;
    }

    &__head-side {
      align-items: flex-start;
      max-width: none;
    }

    &__slogan {
      max-width: none;
      text-align: left;
    }

    &__cta {
      align-self: flex-start;
    }
  }
}

@include below-mobile {
  .results {
    padding: 60px 20px 0;

    &__head-wrap,
    &__panel {
      padding-inline: 0;
    }

    &__body {
      gap: 20px;
      border-right: none;
    }

    &__controls {
      gap: 12px;
      padding: 0 0 28px;
    }

    &__control {
      width: 56px;
      height: 40px;
    }
  }
}
</style>
