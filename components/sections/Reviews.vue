<template>
  <section class="reviews">
    <div class="reviews__container container">
      <div class="reviews__head section-head">
        <div class="reviews__wrapper section-head__wrapper">
          <UiLiquidGlass :text="badge" />
          <h2 class="reviews__title section-title">
            <span class="reviews__title--accent section-title--accent">
              {{ titleAccent }}
            </span>
            {{ title }}
          </h2>
        </div>

        <p class="reviews__slogan paragraph-main section-head__slogan">{{ slogan }}</p>
      </div>
      <div class="reviews__slider">
        <div class="reviews__controls">
          <button
            type="button"
            class="reviews__control slider-button-prev"
            aria-label="Previous slide"
          >
            <IconArrow class="reviews__control-icon reviews__control-icon--prev" />
          </button>
          <button
            type="button"
            class="reviews__control slider-button-next"
            aria-label="Next slide"
          >
            <IconArrow class="reviews__control-icon" />
          </button>
        </div>
        <SliderOnly :slides="slides" />
      </div>
    </div>
  </section>
</template>

<script setup>
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import SliderOnly from '@/components/sections/SliderOnly.vue'
import IconArrow from '@/components/icon/Arrow.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  titleAccent: {
    type: String,
    required: true,
  },
  slogan: {
    type: String,
    required: true,
  },
  badge: {
    type: String,
    required: true,
  },
  slides: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.reviews {
  position: relative;
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: calc(50% + min(#{$container-width}, 100% - 60px) / 2);
    border-top: 1px solid $color-gray-dark;
    pointer-events: none;
  }

  &__container {
    padding: 100px 0 0;
    border-right: 1px solid $color-gray-dark;
  }

  &__head {
    margin-bottom: 50px;
  }

  .slider {
    max-width: 1010px;
    order: 1;
  }

  .reviews__slider {
    display: flex;
    gap: 50px;
  }

  &__controls {
    display: flex;
    align-items: end;
    gap: 20px;
    order: 2;
    margin-bottom: 40px;
  }

  &__control {
    display: flex;
    align-items: center;
    justify-content: center;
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

@include below(1300px) {
  .reviews {
    .reviews__slider {
      gap: 24px;
      min-width: 0;
    }

    .slider {
      flex: 1 1 auto;
      max-width: none;
      min-width: 0;
    }

    &__controls {
      flex: 0 0 auto;
    }

    &__control {
      width: 64px;
      height: 48px;
    }
  }
}

@include below-tablet {
  .reviews {
    &::before {
      width: 100%;
    }

    &__container {
      padding: 70px 0 0;
      border-right: none;
    }

    .reviews__slider {
      flex-direction: column;
      gap: 24px;
    }

    &__controls {
      order: 2;
      margin-bottom: 0;
      justify-content: flex-end;
    }

    .slider {
      max-width: none;
      order: 1;
    }
  }
}

@include below-mobile {
  .reviews {
    &__container {
      padding-top: 70px;
    }

    &__head {
      margin-bottom: 32px;
    }

    &__controls {
      gap: 12px;
    }

    &__control {
      width: 56px;
      height: 40px;
    }
  }
}
</style>
