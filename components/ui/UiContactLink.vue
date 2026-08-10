<template>
  <a
    class="contact-link"
    :href="href"
  >
    <span class="contact-link__icon">
      <slot />
    </span>

    <span class="contact-link__label">
      {{ label }}
    </span>
  </a>
</template>

<script setup>
defineProps({
  href: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.contact-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: $color-gray;
  font-size: 1.125rem;
  font-weight: 400;
  line-height: normal;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: $color-white;
  }
}

.contact-link__icon {
  display: flex;
  flex-shrink: 0;
}
</style>
