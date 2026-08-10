<template>
  <span
    class="liquid-glass"
    :class="{ 'liquid-glass--step': variant === 'step' }"
  >
    <span
      v-if="variant !== 'step'"
      class="liquid-glass__shine"
      aria-hidden="true"
    />
    <span class="liquid-glass__content">
      <span
        v-if="$slots.icon"
        class="liquid-glass__icon-wrapper"
      >
        <slot name="icon" />
      </span>
      <template v-if="text">{{ text }}</template>
    </span>
  </span>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    default: '',
  },
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'step'].includes(value),
  },
})
</script>

<style scoped lang="scss">
.liquid-glass {
  --glass-tint: #{rgba($color-accent, 0.1)};
  --glass-fill: #{rgba(255, 255, 255, 0.06)};
  --glass-highlight: #{rgba(255, 255, 255, 0.18)};
  --glass-edge: #{rgba(255, 255, 255, 0.07)};

  position: relative;
  z-index: 0;
  display: inline-block;
  width: max-content;
  padding: 7px 15px;
  isolation: isolate;
  overflow: hidden;
  border-radius: 100px;
  border: 1px solid transparent;
  background:
    linear-gradient(
        165deg,
        rgba(255, 255, 255, 0.07) 0%,
        var(--glass-fill) 38%,
        rgba(0, 1, 0, 0.28) 72%,
        var(--glass-tint) 100%
      )
      padding-box,
    linear-gradient(
        165deg,
        var(--glass-highlight) 0%,
        var(--glass-edge) 28%,
        rgba(255, 255, 255, 0.025) 55%,
        rgba($color-accent, 0.18) 100%
      )
      border-box;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.11),
    inset 0 -1px 1px rgba(0, 0, 0, 0.3),
    0 4px 15px rgba(0, 0, 0, 0.22),
    0 0 0 1px rgba($color-accent, 0.045);
  -webkit-backdrop-filter: blur(18px) saturate(165%);
  backdrop-filter: blur(18px) saturate(165%);

  &__shine {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    border-radius: inherit;
    background: linear-gradient(
      115deg,
      rgba(255, 255, 255, 0.08) 0%,
      rgba(255, 255, 255, 0.025) 19%,
      transparent 36%,
      transparent 100%
    );
    opacity: 0.48;
  }

  &::after {
    content: '';
    position: absolute;
    top: 1px;
    right: 24%;
    left: 24%;
    z-index: 0;
    height: 35%;
    pointer-events: none;
    border-radius: 100px;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.08) 0%,
      rgba(255, 255, 255, 0) 100%
    );
    opacity: 0.4;
  }

  &__content {
    position: relative;
    z-index: 1;
    display: flex;
    gap: 8px;
    align-items: center;
    @include font(14px, 400);
    color: $color-white;
    line-height: normal;
    text-transform: uppercase;
    text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
  }

  &__icon-wrapper {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    color: $color-white;

    :deep(svg) {
      display: block;
      width: 1em;
      height: 1em;
    }
  }

  &--step {
    padding: 21px 24px 13px;
    overflow: visible;

    &::after {
      content: none;
    }

    .liquid-glass__content {
      @include font(36px, 400, 'nohemi');
      color: $color-white;
      line-height: normal;
      text-transform: none;
      text-shadow: none;
    }
  }
}

@include below-mobile {
  .liquid-glass--step {
    padding: 14px 20px 6px;

    .liquid-glass__content {
      font-size: to-rem(24px);
    }
  }
}

@media (prefers-reduced-transparency: reduce) {
  .liquid-glass {
    background:
      linear-gradient(165deg, rgba(255, 255, 255, 0.1), rgba(17, 17, 17, 0.92)) padding-box,
      linear-gradient(165deg, rgba(255, 255, 255, 0.28), rgba($color-accent, 0.22)) border-box;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
</style>
