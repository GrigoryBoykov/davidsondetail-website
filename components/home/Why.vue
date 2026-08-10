<template>
  <section class="why">
    <div class="why__inner">
      <div class="why__head section-head container">
        <div class="why__wrapper section-head__wrapper">
          <UiLiquidGlass :text="whySection.badge" />
          <h2 class="why__title section-title">
            <span class="why__title--accent section-title--accent">
              {{ whySection.titleAccent }}
            </span>
            {{ whySection.title }}
          </h2>
        </div>
        <p class="why__slogan paragraph-main section-head__slogan">{{ whySection.slogan }}</p>
      </div>
    </div>
    <div class="why__inner">
      <div class="why__items container">
        <WhyCard
          v-for="(item, index) in whySection.items"
          :key="item.title"
          class="stagger-item"
          :style="{ '--stagger': index }"
          :item="item"
        >
          <template #icon>
            <component :is="item.icon" />
          </template>
        </WhyCard>
      </div>
    </div>
  </section>
</template>

<script setup>
import { whySection } from '~/content/pages/home.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import WhyCard from '@/components/home/cards/WhyCard.vue'
</script>

<style scoped lang="scss">
section {
  padding: 0;
}

.why {
  padding-top: 100px;

  &__container {
    padding: 50px 0;
  }

  &__inner {
    margin-top: 50px;
    padding: 0 30px;
    border-top: 1px solid $color-gray-dark;
    border-bottom: 1px solid $color-gray-dark;
  }

  &__items {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0;
  }
  &__inner:first-child {
    margin: 0;
    border: none;
  }
}

@include below-tablet {
  .why {
    padding-top: 70px;

    &__inner {
      padding: 0 30px;
    }

    &__items {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}

@include below-mobile {
  .why {
    padding-top: 50px;

    &__inner {
      margin-top: 32px;
      padding: 0 20px;
    }

    &__items {
      grid-template-columns: 1fr;
    }
  }
}

@include below-phone {
  .why {
    &__inner {
      padding: 0 16px;
    }
  }
}
</style>
