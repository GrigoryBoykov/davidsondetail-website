<template>
  <section class="about-founder">
    <div class="about-founder__head-wrap">
      <div class="about-founder__head section-head container">
        <div class="about-founder__head-main section-head__wrapper">
          <UiLiquidGlass :text="content.badge" />
          <h2 class="about-founder__title section-title">
            {{ content.titleBefore }}
            <span class="about-founder__title--accent section-title--accent">
              {{ content.titleAccent }}
            </span>
            {{ content.titleAfter }}
          </h2>
        </div>

        <p class="about-founder__slogan paragraph-main section-head__slogan">
          {{ content.slogan }}
        </p>
      </div>
    </div>

    <div class="about-founder__panel">
      <div class="about-founder__body container">
        <div class="about-founder__content">
          <div class="about-founder__info">
            <div class="about-founder__identity">
              <p class="about-founder__name">{{ content.name }}</p>
              <span
                class="about-founder__line"
                aria-hidden="true"
              />
              <p class="about-founder__role">{{ content.role }}</p>
            </div>
            <p class="about-founder__quote">{{ content.quote }}</p>
          </div>
        </div>

        <div class="about-founder__media">
          <img
            :src="content.image"
            :alt="content.imageAlt"
            class="about-founder__image"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { aboutFounderSection } from '~/content/pages/about.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'

const content = aboutFounderSection
</script>

<style scoped lang="scss">
.about-founder {
  padding: 100px 0 0;

  &__head-wrap {
    padding: 0 30px;
  }

  &__head-main {
    max-width: 638px;
  }

  &__slogan {
    max-width: 460px;
  }

  &__panel {
    margin-top: 50px;
    padding: 0 30px;
    border-top: 1px solid $color-gray-dark;
    border-bottom: 1px solid $color-gray-dark;
  }

  &__body {
    display: flex;
    align-items: center;
    gap: 126px;
    border-left: 1px solid $color-gray-dark;
    border-right: 1px solid $color-gray-dark;
  }

  &__content {
    display: flex;
    flex: 1 1 auto;
    justify-content: flex-end;
    align-items: center;
    width: 100%;
    max-width: 596px;
    min-width: 0;
    padding: 58px 0 58px 60px;
  }

  &__info {
    @include flex-column(40px, flex-start);
    width: 100%;
    max-width: 375px;
  }

  &__identity {
    @include flex-column(20px, flex-start);
    width: 100%;
    max-width: 238px;
  }

  &__name {
    @include font(36px, 400, 'nohemi');
    margin: 0;
    color: $color-white;
    line-height: normal;
  }

  &__line {
    display: block;
    width: 200px;
    height: 1px;
    background-color: $color-accent;
  }

  &__role {
    @include font(18px, 400, 'inter');
    margin: 0;
    color: $color-gray;
    line-height: normal;
  }

  &__quote {
    @include font(16px, 400, 'inter', 24px);
    margin: 0;
    color: $color-gray;
    font-style: italic;
  }

  &__media {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex: 1 1 auto;
    width: 100%;
    max-width: 645px;
    min-width: 0;
    padding-right: 60px;
  }

  &__image {
    display: block;
    width: 100%;
    max-width: 420px;
    height: auto;
    object-fit: cover;
    object-position: center top;
  }
}

@include below-tablet {
  .about-founder {
    &__body {
      flex-direction: column;
      gap: 40px;
    }

    &__content {
      justify-content: flex-start;
      padding: 40px 0 0 30px;
    }

    &__info {
      max-width: none;
    }

    &__media {
      max-width: none;
      min-height: 360px;
      padding-right: 30px;
      padding-bottom: 40px;
    }

    &__image {
      max-width: 320px;
    }

    &__head {
      flex-direction: column;
      align-items: flex-start;
    }

    &__slogan {
      max-width: none;
      text-align: left;
    }
  }
}

@include below(1024px) {
  .about-founder {
    padding-top: 70px;

    &__body {
      flex-direction: row;
      flex-wrap: nowrap;
      align-items: center;
      gap: 40px;
    }

    &__content {
      justify-content: flex-end;
      max-width: none;
      padding: 40px 0 40px 30px;
    }

    &__info {
      max-width: none;
    }

    &__media {
      max-width: none;
      min-height: 0;
      padding-right: 30px;
      padding-bottom: 0;
    }

    &__image {
      max-width: 320px;
    }
  }
}

@include below-mobile {
  .about-founder {
    &__head-wrap,
    &__panel {
      padding-inline: 16px;
    }

    &__panel {
      margin-top: 30px;
    }

    &__body {
      flex-direction: column;
      gap: 20px;
      border-left: none;
      border-right: none;
    }

    &__content {
      padding: 28px 0 0;
    }

    &__info {
      gap: 20px;
    }

    &__name {
      font-size: to-rem(24px);
    }

    &__media {
      justify-content: center;
      min-height: 0;
      padding-right: 0;
      padding-bottom: 28px;
    }

    &__image {
      max-width: 260px;
    }
  }
}
</style>
