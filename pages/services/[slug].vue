<template>
  <div class="page-service">
    <template v-if="page">
      <ServicesHero
        :badge="page.hero.badge"
        :title="page.hero.title"
        :description="page.hero.description"
        :reviews-rating="page.hero.reviewsRating"
        :background="page.hero.background"
        :background-mobile="page.hero.backgroundMobile"
      />

      <UiSectionReveal>
        <ServicesAbout
          :badge="page.about.badge"
          :title-before="page.about.titleBefore"
          :title-accent="page.about.titleAccent"
          :title-after="page.about.titleAfter"
          :slogan="page.about.slogan"
          :image="page.about.image"
          :image-alt="page.about.imageAlt"
          :paragraphs="page.about.paragraphs"
        />
      </UiSectionReveal>

      <UiSectionReveal>
        <ServicesIncluded
          :badge="page.included.badge"
          :title-before="page.included.titleBefore"
          :title-accent="page.included.titleAccent"
          :title-after="page.included.titleAfter"
          :cta="page.included.cta"
          :items="page.included.items"
        />
      </UiSectionReveal>

      <UiSectionReveal>
        <ServicesWhyChoose
          :badge="page.whyChoose.badge"
          :title-before="page.whyChoose.titleBefore"
          :title-accent="page.whyChoose.titleAccent"
          :title-after="page.whyChoose.titleAfter"
          :slogan="page.whyChoose.slogan"
          :items="page.whyChoose.items"
          :image="page.whyChoose.image"
          :image-alt="page.whyChoose.imageAlt"
        />
      </UiSectionReveal>

      <UiSectionReveal>
        <ServicesHowItWorks
          :badge="page.howItWorks.badge"
          :title-accent="page.howItWorks.titleAccent"
          :title-after="page.howItWorks.titleAfter"
          :slogan="page.howItWorks.slogan"
          :items="page.howItWorks.items"
        />
      </UiSectionReveal>

      <UiSectionReveal>
        <HomeGetStarted
          v-if="page.getStarted"
          :description="page.getStarted.description"
        />
      </UiSectionReveal>
    </template>
  </div>
</template>

<script setup>
import { computed, watchEffect } from 'vue'
import { getServicePage } from '~/content/pages/services/index.js'
import { getServiceSchema } from '~/content/shared/site.js'
import ServicesHero from '@/components/services/Hero.vue'
import ServicesAbout from '@/components/services/About.vue'
import ServicesIncluded from '@/components/services/Included.vue'
import ServicesWhyChoose from '@/components/services/WhyChoose.vue'
import ServicesHowItWorks from '@/components/services/HowItWorks.vue'
import HomeGetStarted from '@/components/home/GetStarted.vue'
import UiSectionReveal from '@/components/ui/SectionReveal.vue'

const route = useRoute()
const config = useRuntimeConfig()
const page = computed(() => getServicePage(String(route.params.slug)))

watchEffect(() => {
  if (!page.value) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Service not found',
    })
  }
})

usePageSeo({
  title: () => page.value?.seo.title,
  description: () => page.value?.seo.description,
  image: () => `/og/services/${route.params.slug}.jpg`,
})

useJsonLd(() => {
  if (!page.value) return null
  return getServiceSchema(
    {
      name: page.value.seo.title.replace(/\s*\|\s*Davidson Detail$/, ''),
      description: page.value.seo.description,
      url: `/services/${route.params.slug}`,
      image: `/og/services/${route.params.slug}.jpg`,
    },
    config.public.siteUrl,
  )
}, 'jsonld-service')
</script>

<style scoped lang="scss"></style>
