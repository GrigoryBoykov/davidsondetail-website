<template>
  <div class="page-gallery">
    <GalleryHero v-model:active-tab="activeTab" />

    <UiSectionReveal>
      <GalleryPanels :active-tab="activeTab" />
    </UiSectionReveal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { galleryHeroSection } from '~/content/pages/gallery.js'
import GalleryHero from '@/components/gallery/Hero.vue'
import GalleryPanels from '@/components/gallery/Panels.vue'
import UiSectionReveal from '@/components/ui/SectionReveal.vue'

const activeTab = ref(galleryHeroSection.tabs[0]?.id ?? '')

usePageSeo({
  title: 'Gallery | Davidson Detail',
  description:
    'Browse our gallery of professionally detailed vehicles and see the Davidson Detail difference across every service.',
  image: '/og/gallery.jpg',
})
</script>

<style scoped lang="scss"></style>
