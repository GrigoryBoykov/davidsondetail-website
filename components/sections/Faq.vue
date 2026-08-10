<template>
  <section class="faq">
    <div class="faq__container container">
      <div class="faq__head section-head">
        <div class="faq__wrapper section-head__wrapper">
          <UiLiquidGlass :text="badge" />
          <h2 class="faq__title section-title">
            <span class="faq__title--accent section-title--accent">
              {{ titleAccent }}
            </span>
            {{ title }}
          </h2>
        </div>

        <p class="faq__slogan paragraph-main section-head__slogan">{{ slogan }}</p>
      </div>
      <div class="faq__accordion">
        <AccordionOnly :items="items" />
        <div class="faq__map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d21730.83198214117!2d-86.84811357453812!3d35.93944695609278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x237085d0906f5129%3A0x4ae7e034f1dcc18a!2sDavidson%20Detail!5e0!3m2!1sen!2sar!4v1785535842798!5m2!1sen!2sar"
            :title="mapTitle"
            style="border: 0"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import AccordionOnly from '@/components/sections/AccordionOnly.vue'
import { contacts } from '~/content/shared/contacts.js'

const mapTitle = `Davidson Detail location map — ${contacts.address.label}`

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
  items: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.faq {
  border-top: 1px solid $color-gray-dark;

  .accordion {
    max-width: 600px;
  }

  &__container {
    padding: 100px 0;
  }

  &__head {
    margin-bottom: 50px;
  }

  &__slogan {
    max-width: 486px;
  }

  &__accordion {
    display: flex;
    justify-content: space-between;
    gap: 20px;
  }

  &__map {
    padding-bottom: 40px;
    max-width: 640px;
    width: 100%;

    iframe {
      width: 100%;
      height: 100%;
      min-height: 320px;
    }
  }
}

@include below(1024px) {
  .faq {
    &__slogan {
      max-width: none;
      width: 100%;
      text-align: left;
    }
  }
}

@include below-tablet {
  .faq {
    &__container {
      padding: 70px 0;
    }

    &__accordion {
      flex-direction: column;
      gap: 32px;
    }

    .accordion {
      max-width: none;
    }

    &__map {
      max-width: none;
      padding-bottom: 0;

      iframe {
        min-height: 280px;
        aspect-ratio: 16 / 10;
        height: auto;
      }
    }
  }
}

@include below-mobile {
  .faq {
    border-top: none;

    &__container {
      padding: 70px 0;
    }

    &__head {
      margin-bottom: 32px;
    }
  }
}
</style>
