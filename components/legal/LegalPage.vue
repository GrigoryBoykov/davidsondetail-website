<template>
  <article class="legal-page">
    <div class="legal-page__inner container">
      <header class="legal-page__head">
        <p class="legal-page__brand">DAVIDSON DETAIL</p>
        <p class="legal-page__tagline">Mobile &amp; In-Shop Auto Detailing</p>
        <h1 class="legal-page__title">{{ document.title }}</h1>
        <p class="legal-page__date">Effective Date: {{ document.effectiveDate }}</p>
      </header>

      <p
        v-if="document.intro"
        class="legal-page__intro"
      >
        {{ document.intro }}
      </p>

      <section
        v-for="(section, index) in document.sections"
        :key="index"
        class="legal-page__section"
      >
        <h2 class="legal-page__heading">{{ section.title }}</h2>

        <template
          v-for="(subsection, subIndex) in section.subsections || []"
          :key="`sub-${subIndex}`"
        >
          <h3
            v-if="subsection.title"
            class="legal-page__subheading"
          >
            {{ subsection.title }}
          </h3>
          <p
            v-for="(paragraph, pIndex) in subsection.paragraphs || []"
            :key="`sub-p-${subIndex}-${pIndex}`"
            class="legal-page__text"
          >
            {{ paragraph }}
          </p>
        </template>

        <p
          v-for="(paragraph, pIndex) in section.paragraphs || []"
          :key="`p-${pIndex}`"
          class="legal-page__text"
        >
          {{ paragraph }}
        </p>

        <ul
          v-if="section.list?.length"
          class="legal-page__list"
        >
          <li
            v-for="(item, itemIndex) in section.list"
            :key="itemIndex"
            class="legal-page__list-item"
          >
            {{ item }}
          </li>
        </ul>

        <p
          v-if="section.note"
          class="legal-page__note"
        >
          {{ section.note }}
        </p>

        <div
          v-if="section.contact"
          class="legal-page__contact"
        >
          <p class="legal-page__contact-name">{{ section.contact.name }}</p>
          <a
            :href="section.contact.phoneHref"
            class="legal-page__contact-link"
          >
            {{ section.contact.phoneLabel }}
          </a>
          <a
            :href="section.contact.emailHref"
            class="legal-page__contact-link"
          >
            {{ section.contact.emailLabel }}
          </a>
        </div>
      </section>
    </div>
  </article>
</template>

<script setup>
defineProps({
  document: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.legal-page {
  padding: 60px 30px 100px;

  &__inner {
    max-width: 860px;
    margin-inline: auto;
  }

  &__head {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 32px;
    padding-bottom: 32px;
    border-bottom: 1px solid $color-gray-dark;
  }

  &__brand {
    @include font(14px, 500, 'inter');
    margin: 0;
    color: $color-accent;
    letter-spacing: 0.08em;
  }

  &__tagline {
    @include font(14px, 400, 'inter');
    margin: 0;
    color: $color-gray;
  }

  &__title {
    @include font(40px, 400, 'nohemi');
    margin: 12px 0 0;
    color: $color-white;
    line-height: 1.15;
  }

  &__date {
    @include font(14px, 400, 'inter');
    margin: 8px 0 0;
    color: $color-gray;
  }

  &__intro {
    @include font(18px, 400, 'inter', 28px);
    margin: 0 0 40px;
    color: $color-gray;
  }

  &__section {
    &:not(:last-child) {
      margin-bottom: 36px;
    }
  }

  &__heading {
    @include font(24px, 400, 'nohemi');
    margin: 0 0 16px;
    color: $color-white;
    line-height: 1.25;
  }

  &__subheading {
    @include font(18px, 500, 'inter');
    margin: 20px 0 8px;
    color: $color-white;
    line-height: 1.35;
  }

  &__text {
    @include font(16px, 400, 'inter', 26px);
    margin: 0 0 12px;
    color: $color-gray;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__list {
    margin: 0 0 12px;
    padding-left: 24px;
    list-style: disc;
  }

  &__list-item {
    @include font(16px, 400, 'inter', 26px);
    color: $color-gray;

    &:not(:last-child) {
      margin-bottom: 8px;
    }
  }

  &__note {
    @include font(15px, 400, 'inter', 24px);
    margin: 16px 0 0;
    padding: 16px 20px;
    border-left: 2px solid $color-accent;
    color: $color-gray;
    background-color: rgba($color-accent, 0.06);
  }

  &__contact {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;
  }

  &__contact-name {
    @include font(18px, 500, 'inter');
    margin: 0;
    color: $color-white;
  }

  &__contact-link {
    @include font(16px, 400, 'inter');
    color: $color-accent;
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: $color-white;
    }
  }
}

@include below(1024px) {
  .legal-page {
    padding-inline: 16px;
  }
}

@include below-mobile {
  .legal-page {
    padding-top: 48px;
    padding-bottom: 72px;

    &__title {
      font-size: to-rem(32px);
    }

    &__heading {
      font-size: to-rem(22px);
    }
  }
}
</style>
