<template>
  <section class="service-about">
    <div class="service-about__head-wrap">
      <div class="service-about__head section-head container">
        <div class="service-about__head-main section-head__wrapper">
          <UiLiquidGlass :text="badge" />
          <h2 class="service-about__title section-title">
            {{ titleBefore }}<span class="service-about__title--accent section-title--accent">{{
              titleAccent
            }}</span
            >{{ titleAfter }}
          </h2>
        </div>

        <p class="service-about__slogan paragraph-main section-head__slogan">
          {{ slogan }}
        </p>
      </div>
    </div>

    <div class="service-about__panel">
      <div class="service-about__body container">
        <div class="service-about__media">
          <img
            :src="imageSrc"
            :alt="imageAlt"
            class="service-about__image"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div class="service-about__content">
          <p
            v-for="(paragraph, index) in paragraphs"
            :key="index"
            class="service-about__text"
          >
            <template
              v-for="(part, partIndex) in paragraph.parts"
              :key="partIndex"
            >
              <span
                v-if="part.accent"
                class="service-about__text--accent"
                >{{ part.text }}</span
              >
              <template v-else>{{ part.text }}</template>
            </template>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'

const props = defineProps({
  badge: {
    type: String,
    required: true,
  },
  titleBefore: {
    type: String,
    default: '',
  },
  titleAccent: {
    type: String,
    required: true,
  },
  titleAfter: {
    type: String,
    default: '',
  },
  slogan: {
    type: String,
    required: true,
  },
  image: {
    type: [String, Object],
    required: true,
  },
  imageAlt: {
    type: String,
    default: '',
  },
  paragraphs: {
    type: Array,
    required: true,
  },
})

const imageSrc = computed(() => {
  return typeof props.image === 'string' ? props.image : props.image?.src || props.image
})
</script>

<style scoped lang="scss">
.service-about {
  padding: 100px 0 0;

  &__head-wrap {
    padding: 0 30px;
  }

  &__slogan {
    max-width: 300px;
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
    gap: 60px;
    border-right: 1px solid $color-gray-dark;
  }

  &__media {
    flex: 0 0 640px;
    width: 640px;
    max-width: 640px;
    min-height: 100%;
    overflow: hidden;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  &__content {
    @include flex-column(16px, stretch);
    flex: 1 1 auto;
    min-width: 0;
    padding: 120px 67px 120px 0;
  }

  &__text {
    @include font(18px, 400, 'inter', 24px);
    margin: 0;
    color: $color-gray;

    &--accent {
      color: $color-accent;
    }
  }
}

@include below(1024px) {
  .service-about {
    &__slogan {
      max-width: none;
      width: 100%;
      text-align: left;
    }

    &__body {
      flex-direction: row;
      align-items: stretch;
      gap: 24px;
      border-right: 1px solid $color-gray-dark;
    }

    &__media {
      flex: 1 1 48%;
      width: auto;
      max-width: none;
      min-width: 0;
      min-height: 0;
      aspect-ratio: auto;
    }

    &__content {
      flex: 1 1 52%;
      padding: 40px 20px 40px 0;
    }
  }
}

@include below-tablet {
  .service-about {
    padding-top: 70px;

    &__media {
      flex: 1 1 48%;
      width: auto;
      max-width: none;
      min-width: 0;
    }

    &__content {
      padding: 40px 20px 40px 0;
    }
  }
}

@include below-mobile {
  .service-about {
    padding-top: 30px;

    &__head-wrap {
      padding-inline: 16px;
    }

    &__panel {
      margin-top: 32px;
      border-bottom: none;
    }

    &__body {
      flex-direction: column;
      gap: 0;
      border-right: none;
    }

    &__media {
      flex: none;
      width: 100%;
      max-width: none;
      aspect-ratio: 16 / 10;
      min-height: 0;
    }

    &__content {
      padding: 36px 0 48px;
    }

    &__text {
      font-size: to-rem(16px);
      line-height: 24px;
    }
  }
}
</style>
