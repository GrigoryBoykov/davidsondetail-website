<template>
  <LegalPage :document="termsPage" />
</template>

<script setup>
import { termsPage } from '~/content/pages/terms.js'
import LegalPage from '@/components/legal/LegalPage.vue'

usePageSeo({
  title: 'Terms and Conditions | Davidson Detail',
  description:
    'Terms and Conditions for Davidson Detail — booking, payment, cancellations, and service policies for mobile auto detailing in Hilton Head Island, SC.',
})
</script>
