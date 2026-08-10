<template>
  <div class="layout">
    <LayoutAppHeader />

    <main class="layout__main">
      <slot />
    </main>

    <LayoutAppFooter />
  </div>
</template>

<script setup>
import { getLocalBusinessSchema } from '~/content/shared/site.js'

const config = useRuntimeConfig()

useJsonLd(getLocalBusinessSchema(config.public.siteUrl), 'jsonld-local-business')
</script>

<style scoped lang="scss"></style>
