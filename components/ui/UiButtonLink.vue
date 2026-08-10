<template>
  <NuxtLink
    v-if="to"
    :to="to"
    class="button-link"
    :class="`button-link--${variant}`"
  >
    {{ text }}
    <slot name="icon" />
  </NuxtLink>

  <a
    v-else-if="href"
    :href="href"
    class="button-link"
    :class="`button-link--${variant}`"
  >
    {{ text }}
    <slot name="icon" />
  </a>

  <button
    v-else
    :type="type"
    class="button-link"
    :class="`button-link--${variant}`"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    {{ text }}
    <slot name="icon" />
  </button>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    default: '',
  },
  href: {
    type: String,
    default: '',
  },
  variant: {
    type: String,
    default: 'primary',
  },
  type: {
    type: String,
    default: 'button',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['click'])
</script>

<style scoped lang="scss">
.button-link {
  text-transform: uppercase;
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
  padding: 13px 20px;
  border: none;
  border-radius: 100px;
  @include font(14px, 500, 'inter');
  font-style: normal;
  line-height: normal;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  &--primary {
    background-color: $color-white;
    color: $color-bg;

    &:hover {
      background-color: $color-accent;
      color: $color-bg;
    }
  }

  &--secondary {
    background-color: $color-gray-secondary;
    color: $color-white;

    &:hover {
      background-color: $color-gray-medium;
    }
  }
}
</style>
