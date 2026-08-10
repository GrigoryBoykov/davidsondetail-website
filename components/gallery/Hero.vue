<template>
  <section class="gallery-hero">
    <div class="gallery-hero__intro">
      <div class="gallery-hero__content">
        <UiLiquidGlass :text="content.badge" />

        <h1 class="gallery-hero__title">
          {{ content.titleBefore
          }}<span class="gallery-hero__title--accent">{{ content.titleAccent }}</span>
        </h1>

        <p class="gallery-hero__description">
          {{ content.description }}
        </p>
      </div>

      <p class="gallery-hero__browse">{{ content.browseLabel }}</p>
    </div>

    <div class="gallery-hero__tabs-panel">
      <div class="gallery-hero__tabs container">
        <button
          v-for="(tab, index) in content.tabs"
          :key="tab.id"
          type="button"
          class="gallery-hero__tab stagger-item"
          :class="{ 'gallery-hero__tab--active': activeTab === tab.id }"
          :style="{ '--stagger': index }"
          :aria-pressed="activeTab === tab.id"
          @click="activeTab = tab.id"
        >
          <span class="gallery-hero__tab-inner">
            <UiLiquidGlass class="gallery-hero__tab-glass">
              <template #icon>
                <component
                  :is="tab.icon"
                  class="gallery-hero__tab-icon"
                />
              </template>
            </UiLiquidGlass>
            <span class="gallery-hero__tab-label">{{ tab.label }}</span>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { galleryHeroSection } from '~/content/pages/gallery.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'

const content = galleryHeroSection

const activeTab = defineModel('activeTab', {
  type: String,
  default: galleryHeroSection.tabs[0]?.id ?? '',
})
</script>

<style scoped lang="scss">
.gallery-hero {
  padding-inline: 0;
  overflow-x: clip;
  border-top: 1px solid $color-gray-dark;

  &__intro {
    max-width: 868px;
    margin-inline: auto;
    padding: 60px 60px 30px;
    border-left: 1px solid $color-gray-dark;
    border-right: 1px solid $color-gray-dark;
  }

  &__content {
    @include flex-column(24px, center);
    width: 100%;
    max-width: 756px;
    margin-inline: auto;
    text-align: center;
  }

  &__title {
    @include font(64px, 400, 'nohemi', 72px);
    margin: 0;
    color: $color-white;
    text-align: center;

    &--accent {
      color: $color-accent;
    }
  }

  &__description {
    @include font(18px, 400, 'inter', 24px);
    margin: 0;
    color: $color-gray;
    text-align: center;
  }

  &__browse {
    @include font(24px, 400, 'inter', 24px);
    margin: 55px 0 0;
    color: $color-white;
    text-align: center;
  }

  &__tabs-panel {
    margin-top: 0;
    overflow-x: clip;
    border-top: 1px solid $color-gray-dark;
    border-bottom: 1px solid $color-gray-dark;
  }

  &__tabs {
    display: flex;
    align-items: stretch;
  }

  &__tab {
    position: relative;
    z-index: 0;
    display: flex;
    flex: 1 1 0;
    align-items: center;
    justify-content: center;
    min-width: 0;
    padding: 30px 20px;
    border: none;
    border-right: 1px solid $color-gray-dark;
    background: transparent;
    cursor: pointer;
    transition: none;

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      background-color: $color-footer-bg;
      opacity: 0;
      transition: opacity 0.25s ease;
      pointer-events: none;
    }

    &:first-child::before {
      left: calc(-1 * max(0px, (100vw - #{$container-width}) / 2));
    }

    &:last-child {
      border-right: none;

      &::before {
        right: calc(-1 * max(0px, (100vw - #{$container-width}) / 2));
      }
    }

    &:hover::before,
    &--active::before {
      opacity: 1;
    }

    :deep(.liquid-glass) {
      padding: 8px 16px;
      border-radius: 20px;
    }

    :deep(.liquid-glass .liquid-glass__icon-wrapper) {
      width: 32px;
      height: 32px;
      font-size: 32px;
    }

    :deep(.liquid-glass .liquid-glass__icon-wrapper svg),
    :deep(.liquid-glass .gallery-hero__tab-icon) {
      width: 32px;
      height: 32px;
      min-width: 32px;
      min-height: 32px;
    }
  }

  &__tab-inner {
    @include flex-column(12px, center);
    width: 100%;
  }

  &__tab-glass {
    border-radius: 20px;
  }

  &__tab-icon {
    display: block;
    width: 32px;
    height: 32px;
  }

  &__tab-label {
    @include font(20px, 400, 'nohemi', 24px);
    color: $color-white;
    white-space: nowrap;
  }
}

@include below-tablet {
  .gallery-hero {
    &__intro {
      max-width: none;
      margin-inline: 0;
      padding: 40px 0 0;
    }

    &__title {
      font-size: to-rem(40px);
      line-height: 48px;
    }

    &__tabs {
      flex-wrap: wrap;
    }

    &__tab {
      flex: 1 1 33.333%;
      border-bottom: 1px solid $color-gray-dark;

      &:nth-child(3n) {
        border-right: none;
      }

      &:nth-last-child(-n + 3) {
        border-bottom: none;
      }
    }

    &__tab-label {
      white-space: normal;
      text-align: center;
    }
  }
}

@include below(1024px) {
  .gallery-hero {
    &__browse {
      margin-top: 30px;
    }

    &__tabs-panel {
      margin-top: 20px;
      padding-top: 0;
    }
  }
}

@include below-mobile {
  .gallery-hero {
    padding-inline: 0;

    &__intro {
      padding-top: 28px;
      padding-inline: 16px;
      border-left: none;
      border-right: none;
    }

    &__title {
      font-size: to-rem(32px);
      line-height: 1.15;
    }

    &__tabs {
      max-width: none;
      width: 100%;
    }

    &__tab {
      flex: 1 1 50%;
      min-height: 52px;

      &:nth-child(3n) {
        border-right: 1px solid $color-gray-dark;
      }

      &:nth-child(2n) {
        border-right: none;
      }

      &:nth-last-child(-n + 3) {
        border-bottom: 1px solid $color-gray-dark;
      }

      &:nth-last-child(-n + 2) {
        border-bottom: none;
      }
    }
  }
}

@include below-phone {
  .gallery-hero {
    &__title {
      font-size: to-rem(28px);
    }

    &__tab-label {
      font-size: to-rem(13px);
    }
  }
}
</style>
