<template>
  <div class="page-book">
    <BookSection />
  </div>
</template>

<script setup>
import BookSection from '@/components/book/BookSection.vue'

usePageSeo({
  title: 'Book Online | Davidson Detail',
  description:
    'Book your mobile detailing appointment online with Davidson Detail in Hilton Head Island, SC. Choose a service, date, and time in a few clicks.',
  image: '/og/contact.jpg',
})
</script>
