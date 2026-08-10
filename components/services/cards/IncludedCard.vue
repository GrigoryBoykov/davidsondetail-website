<template>
  <div
    class="included-card"
    :class="`included-card--${align}`"
  >
    <UiLiquidGlass :text="item.badge || ''">
      <template
        v-if="$slots.icon"
        #icon
      >
        <slot name="icon" />
      </template>
    </UiLiquidGlass>

    <div class="included-card__content">
      <h3 class="included-card__title cards-title">{{ item.title }}</h3>
      <p class="included-card__description cards-description">{{ item.description }}</p>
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
  align: {
    type: String,
    default: 'center',
    validator: (value) => ['center', 'start'].includes(value),
  },
})
</script>

<style scoped lang="scss">
.included-card {
  height: 100%;

  &--center {
    @include flex-column(15px, center);
    padding: 35px;

    .included-card__content {
      @include flex-column(15px, center);
    }
  }

  &--start {
    @include flex-column(20px, flex-start);
    padding: 30px 20px;

    .included-card__content {
      @include flex-column(12px, flex-start);
    }

    .included-card__title,
    .included-card__description {
      text-align: left;
    }
  }

  :deep(.liquid-glass__icon-wrapper),
  :deep(.liquid-glass__icon-wrapper svg) {
    width: 32px;
    height: 32px;
  }
}
</style>
