<template>
  <section class="hero">
    <picture
      class="hero__media"
      aria-hidden="true"
    >
      <source
        :srcset="heroBackgroundMobile"
        media="(max-width: 768px)"
        type="image/webp"
      />
      <img
        :src="heroBackground"
        alt=""
        class="hero__image"
        width="2880"
        height="1296"
        sizes="(max-width: 768px) 100vw, 100vw"
        decoding="async"
        fetchpriority="high"
      />
    </picture>

    <div class="hero__container container">
      <div class="hero__content">
        <UiLiquidGlass :text="heroSection.badge" />

        <h1 class="hero__title section-title">
          {{ heroSection.title }}
          <span class="hero__title--accent section-title--accent">
            {{ heroSection.titleAccent }}
          </span>
        </h1>

        <UiGoogleReviews :rating="heroSection.reviewsRating" />

        <p class="hero__description paragraph-main">
          {{ heroSection.description }}
        </p>
      </div>
      <UiButtonLink
        :text="ctas.bookDetail.text"
        :to="ctas.bookDetail.to"
        :variant="ctas.bookDetail.variant"
        class="hero__button"
      />
    </div>
  </section>
</template>

<script setup>
import heroBackground from '~/assets/img/home/hero.webp?url'
import heroBackgroundMobile from '~/assets/img/home/hero-mobile.webp?url'
import { heroSection } from '~/content/pages/home.js'
import { ctas } from '~/content/shared/cta.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import UiGoogleReviews from '@/components/ui/GoogleReviews.vue'
import UiButtonLink from '@/components/ui/UiButtonLink.vue'

useHead({
  link: [
    {
      key: 'hero-image-mobile',
      rel: 'preload',
      as: 'image',
      href: heroBackgroundMobile,
      type: 'image/webp',
      media: '(max-width: 768px)',
      fetchpriority: 'high',
    },
    {
      key: 'hero-image-desktop',
      rel: 'preload',
      as: 'image',
      href: heroBackground,
      type: 'image/webp',
      media: '(min-width: 769px)',
      fetchpriority: 'high',
    },
  ],
})
</script>

<style scoped lang="scss">
.hero {
  position: relative;
  overflow: hidden;

  &__media {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  &__container {
    position: relative;
    z-index: 1;
    padding: 90px 0 140px;
  }

  &__content {
    max-width: 760px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  &__title {
    font-size: 64px;
    line-height: 72px;
  }

  &__description {
    max-width: 583px;
  }

  &__button {
    margin-top: 40px;
    max-width: 214px;
  }
}

@include below-tablet {
  .hero {
    &__title {
      font-size: to-rem(48px);
      line-height: 1.15;
    }

    &__container {
      padding: 70px 0 100px;
    }
  }
}

@include below-mobile {
  .hero {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding-left: 0;
    padding-right: 0;

    &__media {
      position: relative;
      inset: auto;
      order: 2;
      display: block;
      width: 100%;
      aspect-ratio: 1200 / 780; /* matches Figma mobile hero 3x */
    }

    &__image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center right;
    }

    &__container {
      order: 1;
      padding: 36px 20px 20px;
    }

    &__title {
      font-size: to-rem(32px);
      line-height: 1.15;
    }

    &__content {
      gap: 18px;
    }

    &__button {
      margin-top: 28px;
      max-width: none;
      width: 100%;
    }
  }
}

@include below-phone {
  .hero {
    &__container {
      padding: 28px 16px 20px;
    }
  }
}
</style>
