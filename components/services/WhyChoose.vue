<template>
  <section class="service-why">
    <div class="service-why__head-wrap">
      <div class="service-why__head section-head container">
        <div class="service-why__head-main section-head__wrapper">
          <UiLiquidGlass :text="badge" />
          <h2 class="service-why__title section-title">
            {{ titleBefore }}<span class="service-why__title--accent section-title--accent">{{
              titleAccent
            }}</span
            >{{ titleAfter }}
          </h2>
        </div>

        <p class="service-why__slogan paragraph-main section-head__slogan">
          {{ slogan }}
        </p>
      </div>
    </div>

    <div class="service-why__body container">
      <div class="service-why__cards">
        <IncludedCard
          v-for="(item, index) in items"
          :key="item.title"
          class="service-why__card stagger-item"
          :style="{ '--stagger': index }"
          align="start"
          :item="item"
        >
          <template #icon>
            <component
              :is="item.icon"
              v-if="item.icon"
            />
          </template>
        </IncludedCard>
      </div>

      <div class="service-why__media">
        <img
          :src="imageSrc"
          :alt="imageAlt"
          class="service-why__image"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import IncludedCard from '@/components/services/cards/IncludedCard.vue'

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
  items: {
    type: Array,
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
})

const imageSrc = computed(() => {
  return typeof props.image === 'string' ? props.image : props.image?.src || props.image
})
</script>

<style scoped lang="scss">
.service-why {
  padding: 100px 0 0;

  &__head-wrap {
    padding: 0 30px;
  }

  &__slogan {
    max-width: 367px;
  }

  &__body {
    display: flex;
    align-items: stretch;
    gap: 40px;
    margin-top: 50px;
  }

  &__cards {
    display: grid;
    flex: 1 1 auto;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    min-width: 0;
  }

  &__card {
    border: 1px solid $color-gray-dark;
  }

  &__media {
    flex: 0 0 600px;
    width: 600px;
    max-width: 600px;
    overflow: hidden;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
}

@include below(1024px) {
  .service-why {
    padding-inline: 30px;

    &__head-wrap {
      padding-inline: 0;
    }

    &__slogan {
      max-width: none;
      width: 100%;
      text-align: left;
    }
  }
}

@include below-tablet {
  .service-why {
    padding-top: 70px;

    &__head-wrap {
      padding-inline: 0;
    }

    &__body {
      flex-direction: column;
      gap: 24px;
    }

    &__media {
      flex: none;
      width: 100%;
      max-width: none;
      aspect-ratio: 16 / 10;
      order: -1;
    }
  }
}

@include below-mobile {
  .service-why {
    padding-top: 70px;
    padding-inline: 20px;

    &__body {
      margin-top: 32px;
    }

    &__cards {
      grid-template-columns: 1fr;
    }
  }
}
</style>
