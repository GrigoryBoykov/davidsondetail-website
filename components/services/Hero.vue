<template>
  <section class="service-hero">
    <picture
      class="service-hero__media"
      aria-hidden="true"
    >
      <source
        v-if="backgroundMobileSrc"
        :srcset="backgroundMobileSrc"
        media="(max-width: 768px)"
        type="image/webp"
      />
      <img
        :src="backgroundSrc"
        alt=""
        class="service-hero__image"
        width="2880"
        height="1218"
        sizes="100vw"
        fetchpriority="high"
        decoding="async"
      />
    </picture>

    <div class="service-hero__container container">
      <div class="service-hero__left">
        <UiLiquidGlass :text="badge" />
        <span
          class="service-hero__divider"
          aria-hidden="true"
        />
        <h1 class="service-hero__title">{{ title }}</h1>
      </div>

      <div class="service-hero__right">
        <p class="service-hero__description">{{ description }}</p>
        <UiGoogleReviews
          :rating="reviewsRating"
          class="service-hero__reviews"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import UiGoogleReviews from '@/components/ui/GoogleReviews.vue'

const props = defineProps({
  badge: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  reviewsRating: {
    type: String,
    default: '5.0',
  },
  background: {
    type: [String, Object],
    required: true,
  },
  backgroundMobile: {
    type: [String, Object],
    default: null,
  },
})

const resolveSrc = (value) => {
  if (!value) return ''
  return typeof value === 'string' ? value : value?.src || value
}

const backgroundSrc = computed(() => resolveSrc(props.background))
const backgroundMobileSrc = computed(() => resolveSrc(props.backgroundMobile))

useHead(() => {
  const links = []

  if (backgroundMobileSrc.value) {
    links.push({
      key: 'hero-image-mobile',
      rel: 'preload',
      as: 'image',
      href: backgroundMobileSrc.value,
      type: 'image/webp',
      media: '(max-width: 768px)',
      fetchpriority: 'high',
    })
    links.push({
      key: 'hero-image-desktop',
      rel: 'preload',
      as: 'image',
      href: backgroundSrc.value,
      type: 'image/webp',
      media: '(min-width: 769px)',
      fetchpriority: 'high',
    })
  } else {
    links.push({
      key: 'hero-image',
      rel: 'preload',
      as: 'image',
      href: backgroundSrc.value,
      fetchpriority: 'high',
    })
  }

  return { link: links }
})
</script>

<style scoped lang="scss">
.service-hero {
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
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 40px;
    padding: 350px 0 80px;
  }

  &__left {
    @include flex-column(20px, flex-start);
    flex: 1 1 auto;
    max-width: 712px;
    min-width: 0;
  }

  &__divider {
    display: block;
    width: 100%;
    max-width: 260px;
    height: 1px;
    background-color: $color-gray-line;
  }

  &__title {
    @include font(96px, 400, 'nohemi', 106px);
    margin: 0;
    color: $color-white;
  }

  &__right {
    @include flex-column(20px, flex-end);
    flex: 0 1 449px;
    max-width: 453px;
    min-width: 0;
  }

  &__description {
    @include font(18px, 400, 'inter', 24px);
    margin: 0;
    color: $color-gray;
    text-align: right;
  }

  &__reviews {
    width: max-content;
  }
}

@include below-tablet {
  .service-hero {
    &__container {
      flex-direction: column;
      align-items: flex-start;
      gap: 24px;
      padding: 220px 0 60px;
    }

    &__left,
    &__right {
      flex: none;
      max-width: none;
      width: 100%;
    }

    &__right {
      align-items: flex-start;
      height: auto;
      min-height: 0;
    }

    &__title {
      font-size: to-rem(64px);
      line-height: 1.1;
    }

    &__description {
      text-align: left;
    }
  }
}

@include below(1024px) {
  .service-hero {
    &__container {
      padding: 150px 0 50px;
    }

    &__divider {
      display: none;
    }

    &__right {
      flex: none;
      height: auto;
      min-height: 0;
    }
  }
}

@include below-mobile {
  .service-hero {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding-left: 0;
    padding-right: 0;

    &__media {
      position: relative;
      inset: auto;
      display: block;
      width: 100%;
      aspect-ratio: 1200 / 780;
    }

    &__image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }

    &__container {
      gap: 18px;
      padding: 20px 20px 50px;
    }

    &__title {
      font-size: to-rem(42px);
    }
  }
}

@include below-phone {
  .service-hero {
    &__container {
      gap: 18px;
      padding: 20px 16px 40px;
    }

    &__title {
      font-size: to-rem(34px);
      line-height: 1.15;
    }

    &__description {
      font-size: to-rem(16px);
      line-height: 22px;
    }
  }
}
</style>
