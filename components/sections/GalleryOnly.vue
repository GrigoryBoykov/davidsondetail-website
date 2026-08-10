<template>
  <div
    ref="rootEl"
    class="gallery"
  >
    <div class="gallery__column gallery__column--left">
      <button
        v-for="(image, index) in leftImages"
        :key="'left-' + index"
        type="button"
        class="gallery__item gallery__item--button stagger-item"
        :style="{ '--stagger': index }"
        :data-gallery-index="index"
        :aria-label="`Open image: ${image.alt || 'Gallery image'}`"
        @click="open(index)"
      >
        <img
          :src="image.src"
          :alt="image.alt || 'Gallery image'"
          loading="lazy"
        />
      </button>
    </div>

    <div class="gallery__column gallery__column--middle">
      <button
        type="button"
        class="gallery__item gallery__item--large gallery__item--button stagger-item"
        :style="{ '--stagger': 2 }"
        data-gallery-index="2"
        :aria-label="`Open image: ${middleImage.alt || 'Gallery image'}`"
        @click="open(2)"
      >
        <img
          :src="middleImage.src"
          :alt="middleImage.alt || 'Gallery image'"
          loading="lazy"
        />
      </button>
    </div>

    <div class="gallery__column gallery__column--right">
      <button
        v-for="(image, index) in rightImages"
        :key="'right-' + index"
        type="button"
        class="gallery__item gallery__item--button stagger-item"
        :style="{ '--stagger': index + 3 }"
        :data-gallery-index="index + 3"
        :aria-label="`Open image: ${image.alt || 'Gallery image'}`"
        @click="open(index + 3)"
      >
        <img
          :src="image.src"
          :alt="image.alt || 'Gallery image'"
          loading="lazy"
        />
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useGalleryLightbox } from '@/composables/useGalleryLightbox.js'

const props = defineProps({
  leftImages: {
    type: Array,
    required: true,
    validator: (value) => value.length === 2,
  },
  middleImage: {
    type: Object,
    required: true,
  },
  rightImages: {
    type: Array,
    required: true,
    validator: (value) => value.length === 2,
  },
})

const rootEl = ref(null)

const flatImages = computed(() => [...props.leftImages, props.middleImage, ...props.rightImages])

const { open } = useGalleryLightbox(flatImages, () => rootEl.value)
</script>

<style lang="scss" scoped>
.gallery {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 20px;
  width: 100%;

  &__column--left,
  &__column--right {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__item {
    flex: 1;
    overflow: hidden;
    height: 100%;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__item--button {
    display: block;
    width: 100%;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    color: inherit;
    text-align: left;

    &:focus-visible {
      outline: 2px solid $color-accent;
      outline-offset: 2px;
    }
  }
}

@include below-tablet {
  .gallery {
    grid-template-columns: 1fr 1fr;
    gap: 16px;

    &__column--middle {
      grid-column: 1 / -1;
      order: -1;
    }

    &__column--left,
    &__column--right {
      gap: 16px;
    }

    &__item--large {
      min-height: 280px;
    }
  }
}

@include below-mobile {
  .gallery {
    grid-template-columns: 1fr;
    gap: 12px;

    &__column--middle {
      grid-column: auto;
      order: 0;
    }

    &__item {
      min-height: 220px;
    }

    &__item--large {
      min-height: 260px;
    }
  }
}
</style>
