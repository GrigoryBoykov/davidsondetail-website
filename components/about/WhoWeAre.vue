<template>
  <section class="about-who">
    <div class="about-who__head-wrap">
      <div class="about-who__head section-head container">
        <div class="about-who__head-main section-head__wrapper">
          <UiLiquidGlass :text="content.badge" />
          <h2 class="about-who__title section-title">
            <span class="about-who__title--accent section-title--accent">
              {{ content.titleAccent }}
            </span>
            {{ content.titleAfter }}
          </h2>
        </div>

        <p class="about-who__slogan paragraph-main section-head__slogan">
          {{ content.slogan }}
        </p>
      </div>
    </div>

    <div class="about-who__panel">
      <div class="about-who__body container">
        <div class="about-who__media">
          <img
            :src="content.image"
            :alt="content.imageAlt"
            class="about-who__image"
            loading="lazy"
          />
        </div>

        <div class="about-who__content">
          <p
            v-for="(paragraph, index) in content.paragraphs"
            :key="index"
            class="about-who__text"
          >
            <template
              v-for="(part, partIndex) in paragraph.parts"
              :key="partIndex"
            >
              <span
                v-if="part.accent"
                class="about-who__text--accent"
              >
                {{ part.text }}
              </span>
              <template v-else>{{ part.text }}</template>
            </template>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { aboutWhoWeAreSection } from '~/content/pages/about.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'

const content = aboutWhoWeAreSection
</script>

<style scoped lang="scss">
.about-who {
  padding: 100px 0 0;

  &__head-wrap {
    padding: 0 30px;
  }

  &__head-main {
    max-width: 638px;
  }

  &__slogan {
    max-width: 348px;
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
    gap: 61px;
    border-right: 1px solid $color-gray-dark;
  }

  &__media {
    flex: 1 1 auto;
    width: 100%;
    max-width: 640px;
    min-width: 0;
    min-height: 100%;
    overflow: hidden;
  }

  &__image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
  }

  &__content {
    @include flex-column(16px, flex-start);
    flex: 1 1 auto;
    min-width: 0;
    padding: 66px 60px 66px 0;
  }

  &__text {
    @include font(16px, 400, 'inter');
    margin: 0;
    width: 100%;
    max-width: 489px;
    color: #b4b4b4;
    line-height: normal;
    text-align: left;

    &--accent {
      font-weight: 600;
      color: $color-accent;
    }
  }
}

@include below-tablet {
  .about-who {
    &__body {
      flex-direction: column;
      gap: 40px;
    }

    &__media {
      max-width: none;
      min-height: 360px;
    }

    &__content {
      padding: 40px 30px 40px 0;
    }

    &__text {
      max-width: none;
    }

    &__head {
      flex-direction: column;
      align-items: flex-start;
    }

    &__slogan {
      max-width: none;
      text-align: left;
    }
  }
}

@include below-mobile {
  .about-who {
    padding-top: 70px;

    &__head-wrap,
    &__panel {
      padding-inline: 16px;
    }

    &__body {
      gap: 16px;
    }

    &__media {
      min-height: auto;
    }

    &__content {
      padding: 28px 0;
    }
  }
}
</style>
