<template>
  <section class="projects">
    <div class="projects__container container">
      <div class="projects__head section-head">
        <div class="projects__wrapper section-head__wrapper">
          <UiLiquidGlass :text="badge" />
          <h2 class="projects__title section-title">
            {{ title }}
            <span class="projects__title--accent section-title--accent">
              {{ titleAccent }}
            </span>
          </h2>
        </div>

        <div class="projects__head-right">
          <UiButtonLink
            :text="cta.text"
            :to="cta.to"
            :variant="cta.variant"
            class="projects__head-button"
          >
            <template
              v-if="cta.buttonIcon"
              #icon
            >
              <component :is="cta.buttonIcon" />
            </template>
          </UiButtonLink>

          <p class="projects__slogan paragraph-main section-head__slogan">
            {{ slogan }}
          </p>
        </div>
      </div>
      <GalleryOnly
        :left-images="gallery.leftImages"
        :middle-image="gallery.middleImage"
        :right-images="gallery.rightImages"
      />
    </div>
  </section>
</template>

<script setup>
import GalleryOnly from '@/components/sections/GalleryOnly.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  titleAccent: {
    type: String,
    required: true,
  },
  slogan: {
    type: String,
    required: true,
  },
  badge: {
    type: String,
    required: true,
  },
  gallery: {
    type: Object,
    required: true,
  },
  cta: {
    type: Object,
    required: true,
    default: () => ({
      text: '',
      to: '/',
      variant: 'primary',
      buttonIcon: null,
    }),
  },
})
</script>

<style scoped lang="scss">
.projects {
  &__container {
    padding-top: 100px;
    border-left: 1px solid $color-gray-dark;
  }

  &__slogan {
    max-width: 430px;
  }

  &__head {
    margin-bottom: 50px;
  }

  &__head-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: space-between;
  }
}

@include below(1024px) {
  .projects {
    &__head-right {
      align-items: flex-start;
      gap: 16px;
      justify-content: flex-start;
      width: 100%;
    }

    &__slogan {
      max-width: none;
      width: 100%;
      text-align: left;
    }
  }
}

@include below-mobile {
  .projects {
    &__container {
      padding-top: 70px;
    }

    &__head {
      margin-bottom: 32px;
    }
  }
}
</style>
