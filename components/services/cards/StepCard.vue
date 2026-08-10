<template>
  <div class="step-card">
    <UiLiquidGlass
      variant="step"
      :text="step"
    />

    <div class="step-card__content">
      <h3 class="step-card__title">{{ title }}</h3>
      <p class="step-card__description">{{ description }}</p>
    </div>
  </div>
</template>

<script setup>
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'

defineProps({
  step: {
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
})
</script>

<style scoped lang="scss">
.step-card {
  @include flex-column(30px, center);
  height: 100%;
  padding: 0 30px;
  text-align: center;

  &__content {
    @include flex-column(16px, center);
    width: 100%;
  }

  &__title {
    @include font(24px, 400, 'nohemi');
    margin: 0;
    color: $color-white;
    text-transform: uppercase;
  }

  &__description {
    @include font(18px, 400, 'inter');
    margin: 0;
    color: $color-gray;
  }
}

@include below-mobile {
  .step-card {
    gap: 20px;

    &__title {
      font-size: to-rem(20px);
    }
  }
}
</style>
