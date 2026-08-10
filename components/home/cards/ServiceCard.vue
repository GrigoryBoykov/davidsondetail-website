<template>
  <div class="services__item">
    <UiLiquidGlass :text="item.badge">
      <template #icon>
        <slot name="icon" />
      </template>
    </UiLiquidGlass>

    <div class="services__item-content">
      <h3 class="services__item-title">{{ item.title }}</h3>
      <div class="services__item-divider"></div>
      <p class="services__item-description">{{ item.description }}</p>
    </div>

    <UiButtonLink
      :text="ctas.exploreDetail.text"
      :to="item.to || ctas.exploreDetail.to"
      :variant="ctas.exploreDetail.variant"
      class="service-card__button"
    >
      <template #icon>
        <component
          v-if="ctas.exploreDetail.buttonIcon"
          :is="ctas.exploreDetail.buttonIcon"
        />
      </template>
    </UiButtonLink>
  </div>
</template>

<script setup>
import { ctas } from '~/content/shared/cta.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import UiButtonLink from '@/components/ui/UiButtonLink.vue'

defineProps({
  item: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.services__item {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 50px 30px;
  align-items: center;
  border: 1px solid $color-gray-dark;

  &-content {
    display: flex;
    flex-direction: column;
    gap: 15px;
    align-items: center;
  }

  &-title {
    @include font(32px, 400, 'nohemi');
    color: $color-white;
    line-height: 30px;
    text-align: center;
  }

  &-divider {
    width: 60px;
    border-bottom: 1px solid $color-gray-dark;
  }

  &-description {
    @include font(18px, 400);
    color: $color-accent;
    line-height: normal;
  }

  :deep(.liquid-glass__icon-wrapper),
  :deep(.liquid-glass__icon-wrapper svg) {
    width: 20px;
    height: 20px;
  }
}

.service-card__button {
  padding: 16px 30px;
  @include font(16px, 500, 'inter');
}

@include below-mobile {
  .services__item {
    padding: 20px;

    &-title {
      font-size: to-rem(24px);
      line-height: 1.2;
    }

    &-description {
      text-align: center;
    }
  }
}
</style>
