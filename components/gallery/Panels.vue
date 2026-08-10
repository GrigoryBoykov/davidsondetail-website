<template>
  <section class="gallery-panels">
    <div class="gallery-panels__stage container">
      <Transition name="gallery-panel">
        <div
          v-if="panel"
          :key="activeTab"
          class="gallery-panels__panel"
        >
          <h2 class="gallery-panels__title section-title">
            {{ panel.title }}
          </h2>

          <GalleryOnly
            class="gallery-panels__grid"
            :left-images="panel.gallery.leftImages"
            :middle-image="panel.gallery.middleImage"
            :right-images="panel.gallery.rightImages"
          />
        </div>
      </Transition>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { galleryPanels } from '~/content/pages/gallery.js'
import GalleryOnly from '@/components/sections/GalleryOnly.vue'

const props = defineProps({
  activeTab: {
    type: String,
    required: true,
  },
})

const panel = computed(() => galleryPanels[props.activeTab] ?? null)
</script>

<style scoped lang="scss">
.gallery-panels {
  padding: 70px 30px 100px;

  &__stage {
    position: relative;
  }

  &__panel {
    width: 100%;
  }

  &__title {
    margin: 0;
  }

  &__grid {
    margin-top: 40px;
  }
}

@include below-tablet {
  .gallery-panels {
    padding: 50px 0 70px;
  }
}

@include below(1024px) {
  .gallery-panels {
    padding-inline: 16px;
  }
}

@include below-mobile {
  .gallery-panels {
    padding-top: 36px;
    padding-bottom: 50px;
    padding-inline: 16px;

    &__grid {
      margin-top: 24px;
    }
  }
}

.gallery-panel-enter-active,
.gallery-panel-leave-active {
  transition:
    opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform;
}

.gallery-panel-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  pointer-events: none;
}

.gallery-panel-enter-from {
  opacity: 0;
  transform: translate3d(0, 16px, 0);
}

.gallery-panel-leave-to {
  opacity: 0;
  transform: translate3d(0, -10px, 0);
}

@media (prefers-reduced-motion: reduce) {
  .gallery-panel-enter-active,
  .gallery-panel-leave-active {
    transition: opacity 0.2s ease;
  }

  .gallery-panel-enter-from,
  .gallery-panel-leave-to {
    transform: none;
  }
}
</style>
