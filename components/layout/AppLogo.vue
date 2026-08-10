<template>
  <NuxtLink
    class="header-logo"
    to="/"
  >
    <img
      class="header-logo__img"
      :src="logoSrc"
      width="191"
      height="69"
      alt="Davidson Detail"
      decoding="async"
    />
  </NuxtLink>
</template>

<script setup>
import logoSrc from '~/assets/img/logo.svg?url'
</script>

<style scoped lang="scss">
.header-logo {
  display: block;
  line-height: 0;
}

.header-logo__img {
  display: block;
  height: 70px;
  width: auto;
  max-width: 100%;
  object-fit: contain;
}

@include below-tablet {
  .header-logo__img {
    height: 52px;
  }
}

@include below-phone {
  .header-logo__img {
    height: 44px;
  }
}
</style>
