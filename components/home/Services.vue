<template>
  <section class="services">
    <div class="services__container container">
      <div class="services__head section-head">
        <div class="services__wrapper section-head__wrapper">
          <UiLiquidGlass :text="servicesSection.badge" />
          <h2 class="services__title section-title">
            {{ servicesSection.title }}
            <br />
            <span class="services__title--accent section-title--accent">
              {{ servicesSection.titleAccent }}
            </span>
          </h2>
        </div>
        <p class="services__slogan paragraph-main section-head__slogan">
          {{ servicesSection.slogan }}
        </p>
      </div>

      <div class="services__items">
        <ServiceCard
          v-for="(item, index) in servicesSection.items"
          :key="item.title"
          class="stagger-item"
          :style="{ '--stagger': index }"
          :item="item"
        >
          <template #icon>
            <component
              :is="item.icon"
              v-if="item.icon"
            />
          </template>

          <template #button-icon>
            <component :is="servicesSection.buttonIcon" />
          </template>
        </ServiceCard>
      </div>
    </div>
  </section>
</template>

<script setup>
import { servicesSection } from '~/content/pages/home.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import ServiceCard from '@/components/home/cards/ServiceCard.vue'
</script>

<style scoped lang="scss">
.services {
  &__container {
    padding: 50px 0 0;
  }

  &__slogan {
    display: flex;
    align-items: end;
    max-width: 395px;
    text-align: right;
  }

  &__items {
    margin-top: 50px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px 30px;
  }
}

@include below(1024px) {
  .services {
    &__slogan {
      align-items: flex-start;
      max-width: none;
      width: 100%;
      text-align: left;
    }
  }
}

@include below-tablet {
  .services {
    &__items {
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }
  }
}

@include below-mobile {
  .services {
    &__container {
      padding-top: 40px;
    }

    &__items {
      grid-template-columns: 1fr;
      margin-top: 32px;
    }
  }
}
</style>
