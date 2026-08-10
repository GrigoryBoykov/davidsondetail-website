<template>
  <div class="page-blog">
    <BlogListing />
  </div>
</template>

<script setup>
import BlogListing from '@/components/blog/Listing.vue'

usePageSeo({
  title: 'Blog | Davidson Detail',
  description:
    'Explore expert guides, detailing tips, and practical advice to protect your vehicle and get the most out of every detail.',
  image: '/og/blog.jpg',
})
</script>

<style scoped lang="scss"></style>
