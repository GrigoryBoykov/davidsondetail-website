<template>
  <section class="get-started">
    <div class="get-started__inner">
      <div class="get-started__content">
        <UiLiquidGlass :text="content.badge" />

        <h2 class="get-started__title section-title">
          {{ content.title }}
          <span class="get-started__title--accent section-title--accent">
            {{ content.titleAccent }}
          </span>
        </h2>

        <p class="get-started__description paragraph-main">
          {{ content.description }}
        </p>
      </div>

      <div class="get-started__actions">
        <UiButtonLink
          :text="content.primaryCta.text"
          :to="content.primaryCta.to"
          variant="primary"
          class="get-started__button"
        />
        <UiButtonLink
          :text="content.secondaryCta.text"
          :href="content.secondaryCta.href || contacts.phone.href"
          class="get-started__button get-started__button--outline"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { getStartedSection } from '~/content/pages/home.js'
import { contacts } from '~/content/shared/contacts.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import UiButtonLink from '@/components/ui/UiButtonLink.vue'

const props = defineProps({
  badge: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  titleAccent: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  primaryCta: {
    type: Object,
    default: null,
  },
  secondaryCta: {
    type: Object,
    default: null,
  },
})

const content = computed(() => ({
  badge: props.badge || getStartedSection.badge,
  title: props.title || getStartedSection.title,
  titleAccent: props.titleAccent || getStartedSection.titleAccent,
  description: props.description || getStartedSection.description,
  primaryCta: props.primaryCta || getStartedSection.primaryCta,
  secondaryCta: props.secondaryCta || getStartedSection.secondaryCta,
}))
</script>

<style scoped lang="scss">
.get-started {
  padding-top: 170px;
  padding-bottom: 170px;
  background-color: $color-bg;
  background-image: url('~/assets/img/home/get-started/bg.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  &__inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    max-width: 829px;
    margin-inline: auto;
  }

  &__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    text-align: center;
  }

  &__title {
    @include font(64px, 400, 'nohemi');
    line-height: 76px;
    text-align: center;
  }

  &__description {
    max-width: 460px;
    text-align: center;
  }

  &__actions {
    display: flex;
    align-items: flex-start;
    gap: 20px;
  }

  &__button {
    height: 52px;
    padding: 10px 30px;
    @include font(16px, 500, 'inter');
  }

  &__button--outline {
    background-color: transparent;
    border: 1px solid $color-white;
    color: $color-white;

    &:hover {
      background-color: $color-white;
      border-color: $color-white;
      color: $color-bg;
    }
  }
}

@include below-tablet {
  .get-started {
    padding-top: 100px;
    padding-bottom: 100px;

    &__title {
      font-size: to-rem(48px);
      line-height: 1.15;
    }
  }
}

@include below-mobile {
  .get-started {
    padding-top: 72px;
    padding-bottom: 72px;

    &__title {
      font-size: to-rem(32px);
      line-height: 1.15;
    }

    &__actions {
      flex-direction: column;
      width: 100%;
      max-width: 360px;
    }

    &__button {
      width: 100%;
      justify-content: center;
    }
  }
}

@include below-phone {
  .get-started {
    padding-top: 56px;
    padding-bottom: 56px;

    &__content {
      gap: 18px;
    }
  }
}
</style>
