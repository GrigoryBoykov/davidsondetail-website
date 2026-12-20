<template>
  <div class="page-home">
    <HomeHero />

    <UiSectionReveal>
      <HomeStats />
    </UiSectionReveal>

    <UiSectionReveal>
      <HomeServices />
    </UiSectionReveal>

    <UiSectionReveal>
      <HomeResults />
    </UiSectionReveal>

    <UiSectionReveal>
      <HomeWhy />
    </UiSectionReveal>

    <UiSectionReveal>
      <SectionsProjects
        :title="projectsSection.title"
        :title-accent="projectsSection.titleAccent"
        :slogan="projectsSection.slogan"
        :badge="projectsSection.badge"
        :gallery="projectsSection.gallery"
        :cta="ctas.seeMoreProjects"
      />
    </UiSectionReveal>

    <UiSectionReveal>
      <SectionsReviews
        :title="testimonialsSection.title"
        :title-accent="testimonialsSection.titleAccent"
        :slogan="testimonialsSection.slogan"
        :badge="testimonialsSection.badge"
        :slides="testimonialsSection.slides"
      />
    </UiSectionReveal>

    <UiSectionReveal>
      <SectionsFaq
        :title="faqSection.title"
        :title-accent="faqSection.titleAccent"
        :slogan="faqSection.slogan"
        :badge="faqSection.badge"
        :items="faqSection.items"
      />
    </UiSectionReveal>

    <UiSectionReveal>
      <HomeGetStarted />
    </UiSectionReveal>
  </div>
</template>

<script setup>
import { faqSection, projectsSection, testimonialsSection } from '~/content/pages/home.js'
import { ctas } from '~/content/shared/cta.js'
import { getFaqSchema, SITE_DEFAULT_DESCRIPTION } from '~/content/shared/site.js'
import HomeGetStarted from '@/components/home/GetStarted.vue'
import UiSectionReveal from '@/components/ui/SectionReveal.vue'

usePageSeo({
  title: 'Davidson Detail | Premium Mobile Detailing in Hilton Head Island, SC',
  description: SITE_DEFAULT_DESCRIPTION,
  image: '/og/default.jpg',
})

useJsonLd(getFaqSchema(faqSection.items), 'jsonld-faq')
</script>

<style scoped lang="scss"></style>
