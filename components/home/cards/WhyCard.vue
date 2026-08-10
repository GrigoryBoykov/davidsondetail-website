<template>
  <div class="why__item">
    <UiLiquidGlass :text="item.badge">
      <template #icon>
        <slot name="icon" />
      </template>
    </UiLiquidGlass>

    <div class="why__item-content">
      <h3 class="why__item-title cards-title">{{ item.title }}</h3>
      <p class="why__item-description cards-description">{{ item.description }}</p>
    </div>
  </div>
</template>

<script setup>
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'

defineProps({
  item: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.why {
  &__item {
    padding: 35px;
    display: flex;
    flex-direction: column;
    gap: 15px;
    align-items: center;
    border-right: 1px solid $color-gray-dark;
    &:last-child {
      border-right: none;
    }

    &-content {
      display: flex;
      flex-direction: column;
      gap: 15px;
      align-items: center;
    }

    :deep(.liquid-glass__icon-wrapper),
    :deep(.liquid-glass__icon-wrapper svg) {
      width: 32px;
      height: 32px;
    }
  }
}

@include below-tablet {
  .why__item {
    &:nth-child(2n) {
      border-right: none;
    }

    &:nth-child(n + 3) {
      border-top: 1px solid $color-gray-dark;
    }
  }
}

@include below-mobile {
  .why__item {
    border-right: none;
    padding: 28px 20px;

    &:not(:last-child) {
      border-bottom: 1px solid $color-gray-dark;
    }

    &:nth-child(n + 3) {
      border-top: none;
    }
  }
}
</style>
