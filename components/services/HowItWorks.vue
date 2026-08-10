<template>
  <section class="service-steps">
    <div class="service-steps__head-wrap">
      <div class="service-steps__head section-head container">
        <div class="service-steps__head-main section-head__wrapper">
          <UiLiquidGlass :text="badge" />
          <h2 class="service-steps__title section-title">
            <span class="service-steps__title--accent section-title--accent">{{
              titleAccent
            }}</span
            >{{ titleAfter }}
          </h2>
        </div>

        <p class="service-steps__slogan paragraph-main section-head__slogan">
          {{ slogan }}
        </p>
      </div>
    </div>

    <div class="service-steps__items container">
      <StepCard
        v-for="(item, index) in items"
        :key="item.step"
        class="service-steps__item stagger-item"
        :style="{ '--stagger': index }"
        :step="item.step"
        :title="item.title"
        :description="item.description"
      />
    </div>
  </section>
</template>

<script setup>
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import StepCard from '@/components/services/cards/StepCard.vue'

defineProps({
  badge: {
    type: String,
    required: true,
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
})
</script>

<style scoped lang="scss">
.service-steps {
  padding: 100px 0;

  &__head-wrap {
    padding: 0 30px;
  }

  &__head-main {
    max-width: 790px;
  }

  &__slogan {
    max-width: 241px;
  }

  &__items {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-top: 50px;
  }
}

@include below(1024px) {
  .service-steps {
    padding-inline: 30px;

    &__head-wrap {
      padding-inline: 0;
    }

    &__head-main {
      max-width: none;
    }

    &__slogan {
      max-width: none;
      width: 100%;
      text-align: left;
    }
  }
}

@include below-tablet {
  .service-steps {
    padding-top: 70px;
    padding-bottom: 70px;

    &__head-wrap {
      padding-inline: 0;
    }

    &__items {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}

@include below-mobile {
  .service-steps {
    padding-top: 70px;
    padding-bottom: 50px;
    padding-inline: 20px;

    &__items {
      grid-template-columns: 1fr;
      margin-top: 32px;
      gap: 20px;
    }
  }
}
</style>
