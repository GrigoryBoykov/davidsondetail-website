<template>
  <section class="service-included">
    <div class="service-included__head-wrap">
      <div class="service-included__head section-head container">
        <div class="service-included__head-main section-head__wrapper">
          <UiLiquidGlass :text="badge" />
          <h2 class="service-included__title section-title">
            {{ titleBefore }}<span class="service-included__title--accent section-title--accent">{{
              titleAccent
            }}</span
            >{{ titleAfter }}
          </h2>
        </div>

        <div class="service-included__cta section-head__slogan">
          <UiButtonLink
            :text="cta.text"
            :to="cta.to"
            :variant="cta.variant"
          />
        </div>
      </div>
    </div>

    <div class="service-included__panel">
      <div class="service-included__row-wrap">
        <div class="service-included__items container">
          <IncludedCard
            v-for="(item, index) in topItems"
            :key="`top-${index}`"
            class="service-included__item stagger-item"
            :style="{ '--stagger': index }"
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
      </div>

      <div
        v-if="bottomItems.length"
        class="service-included__divider"
        aria-hidden="true"
      />

      <div
        v-if="bottomItems.length"
        class="service-included__row-wrap"
      >
        <div class="service-included__items container">
          <IncludedCard
            v-for="(item, index) in bottomItems"
            :key="`bottom-${index}`"
            class="service-included__item stagger-item"
            :style="{ '--stagger': index + topItems.length }"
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
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import UiButtonLink from '@/components/ui/UiButtonLink.vue'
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
  cta: {
    type: Object,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
})

const topItems = computed(() => props.items.slice(0, 4))
const bottomItems = computed(() => props.items.slice(4))
</script>

<style scoped lang="scss">
.service-included {
  padding: 100px 0 0;

  &__head-wrap {
    padding: 0 30px;
  }

  &__cta {
    display: flex;
    align-items: flex-end;
    max-width: none;
  }

  &__panel {
    margin-top: 50px;
    border-top: 1px solid $color-gray-dark;
    border-bottom: 1px solid $color-gray-dark;
  }

  &__row-wrap {
    padding: 0 30px;
  }

  &__divider {
    width: 100%;
    height: 1px;
    background-color: $color-gray-dark;
  }

  &__items {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
  }

  &__item {
    border-right: 1px solid $color-gray-dark;

    &:last-child {
      border-right: none;
    }
  }
}

@include below(1024px) {
  .service-included {
    padding-inline: 30px;

    &__head-wrap,
    &__row-wrap {
      padding-inline: 0;
    }

    &__cta {
      align-items: flex-start;
      width: 100%;
    }
  }
}

@include below-tablet {
  .service-included {
    padding-top: 70px;

    &__head-wrap,
    &__row-wrap {
      padding-inline: 0;
    }

    &__items {
      grid-template-columns: repeat(2, 1fr);
    }

    &__item {
      &:nth-child(2n) {
        border-right: none;
      }

      &:nth-child(n + 3) {
        border-top: 1px solid $color-gray-dark;
      }
    }
  }
}

@include below-mobile {
  .service-included {
    padding-top: 50px;
    padding-inline: 20px;

    &__panel {
      margin-top: 32px;
    }

    &__items {
      grid-template-columns: 1fr;
    }

    &__item {
      border-right: none;

      &:not(:last-child) {
        border-bottom: 1px solid $color-gray-dark;
      }

      &:nth-child(n + 3) {
        border-top: none;
      }
    }
  }
}
</style>
