<template>
  <section class="about-hero">
    <div class="about-hero__inner container">
      <div class="about-hero__content">
        <div class="about-hero__intro">
          <UiLiquidGlass :text="content.badge" />

          <h1 class="about-hero__title">
            <span class="about-hero__title--accent">{{ content.titleAccent }}</span>
            {{ content.title }}
          </h1>

          <UiGoogleReviews :rating="content.reviewsRating" />

          <p class="about-hero__description paragraph-main">
            {{ content.description }}
          </p>
        </div>

        <UiButtonLink
          :text="ctas.bookDetail.text"
          :to="ctas.bookDetail.to"
          :variant="ctas.bookDetail.variant"
          class="about-hero__button"
        />
      </div>

      <div class="about-hero__media">
        <img
          :src="content.image"
          :alt="content.imageAlt"
          class="about-hero__image"
          fetchpriority="high"
          decoding="async"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { aboutHeroSection } from '~/content/pages/about.js'
import { ctas } from '~/content/shared/cta.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import UiGoogleReviews from '@/components/ui/GoogleReviews.vue'
import UiButtonLink from '@/components/ui/UiButtonLink.vue'

const content = aboutHeroSection
</script>

<style scoped lang="scss">
.about-hero {
  padding: 60px 30px 0;

  &__inner {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 40px;
  }

  &__content {
    @include flex-column(40px, flex-start);
    flex: 1 1 auto;
    width: 100%;
    max-width: 640px;
    min-width: 0;
  }

  &__intro {
    @include flex-column(24px, flex-start);
    width: 100%;
  }

  &__title {
    @include font(64px, 400, 'nohemi', 72px);
    margin: 0;
    max-width: 533px;
    color: $color-white;

    &--accent {
      display: block;
      color: $color-accent;
    }
  }

  &__description {
    max-width: 641px;
    line-height: 24px;
  }

  &__button {
    height: 52px;
    padding: 10px 30px;
    @include font(16px, 500, 'inter');
  }

  &__media {
    flex: 1 1 auto;
    width: 100%;
    max-width: 620px;
    min-width: 0;
  }

  &__image {
    display: block;
    width: 100%;
    height: auto;
    max-height: 551px;
    object-fit: cover;
    object-position: center;
  }
}

@include below-tablet {
  .about-hero {
    &__inner {
      flex-direction: column;
    }

    &__content,
    &__media {
      max-width: none;
    }

    &__title {
      max-width: none;
      font-size: to-rem(48px);
      line-height: 56px;
    }
  }
}

@include below-mobile {
  .about-hero {
    padding-inline: 16px;

    &__title {
      font-size: to-rem(36px);
      line-height: 1.15;
    }
  }
}
</style>
