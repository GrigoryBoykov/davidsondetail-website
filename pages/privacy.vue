<template>
  <LegalPage :document="privacyPage" />
</template>

<script setup>
import { privacyPage } from '~/content/pages/privacy.js'
import LegalPage from '@/components/legal/LegalPage.vue'

usePageSeo({
  title: 'Privacy Policy | Davidson Detail',
  description:
    'Privacy Policy for Davidson Detail — how we collect, use, and protect your information when you use our website or book mobile detailing services.',
})
</script>
