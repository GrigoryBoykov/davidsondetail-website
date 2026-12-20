<template>
  <div class="page-about">
    <AboutHero />

    <UiSectionReveal>
      <AboutWhoWeAre />
    </UiSectionReveal>

    <UiSectionReveal>
      <AboutFounder />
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
import {
  faqSection,
  projectsSection,
  testimonialsSection,
} from '~/content/pages/home.js'
import { ctas } from '~/content/shared/cta.js'
import AboutHero from '@/components/about/Hero.vue'
import AboutWhoWeAre from '@/components/about/WhoWeAre.vue'
import AboutFounder from '@/components/about/Founder.vue'
import HomeGetStarted from '@/components/home/GetStarted.vue'
import UiSectionReveal from '@/components/ui/SectionReveal.vue'

usePageSeo({
  title: 'About Us | Davidson Detail',
  description:
    'Learn about Davidson Detail — premium mobile detailing driven by quality and defined by detail in Hilton Head Island, SC.',
  image: '/og/about.jpg',
})
</script>

<style scoped lang="scss"></style>
