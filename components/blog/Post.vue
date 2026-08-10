<template>
  <article class="blog-post">
    <nav
      class="blog-post__breadcrumb container"
      aria-label="Breadcrumb"
    >
      <NuxtLink
        to="/blog"
        class="blog-post__crumb blog-post__crumb--link"
      >
        Blog
      </NuxtLink>
      <span
        class="blog-post__crumb-sep"
        aria-hidden="true"
      >
        >
      </span>
      <span class="blog-post__crumb blog-post__crumb--current">
        {{ post.breadcrumbTitle || post.title }}
      </span>
    </nav>

    <div class="blog-post__content">
      <template
        v-for="(block, index) in post.blocks"
        :key="index"
      >
        <section
          v-if="block.type === 'intro'"
          class="blog-post__section"
        >
          <time class="blog-post__date">{{ post.date }}</time>
          <h1 class="blog-post__title">{{ post.title }}</h1>
          <div class="blog-post__paragraphs">
            <p
              v-for="(paragraph, pIndex) in block.paragraphs"
              :key="pIndex"
              class="blog-post__text"
            >
              {{ paragraph }}
            </p>
          </div>
          <div
            v-if="block.image"
            class="blog-post__media"
          >
            <img
              :src="block.image.src"
              :alt="block.image.alt"
              class="blog-post__image"
              loading="eager"
            />
          </div>
          <div
            v-if="block.followUp"
            class="blog-post__follow-up"
          >
            <h2 class="blog-post__heading">{{ block.followUp.title }}</h2>
            <div class="blog-post__paragraphs">
              <p
                v-for="(paragraph, pIndex) in block.followUp.paragraphs"
                :key="pIndex"
                class="blog-post__text"
              >
                {{ paragraph }}
              </p>
            </div>
          </div>
        </section>

        <section
          v-else-if="block.type === 'text'"
          class="blog-post__section"
        >
          <h2
            v-if="block.title"
            class="blog-post__heading"
          >
            {{ block.title }}
          </h2>
          <div class="blog-post__paragraphs">
            <p
              v-for="(paragraph, pIndex) in block.paragraphs"
              :key="pIndex"
              class="blog-post__text"
            >
              {{ paragraph }}
            </p>
          </div>
        </section>

        <section
          v-else-if="block.type === 'list'"
          class="blog-post__section"
        >
          <h2 class="blog-post__heading">{{ block.title }}</h2>
          <ul
            class="blog-post__list"
            :class="`blog-post__list--${block.listStyle || 'bullet'}`"
          >
            <li
              v-for="(item, itemIndex) in block.items"
              :key="itemIndex"
              class="blog-post__list-item"
            >
              <p class="blog-post__list-title">{{ item.title }}</p>
              <div class="blog-post__list-body">
                <p
                  v-for="(paragraph, pIndex) in itemParagraphs(item)"
                  :key="`p-${pIndex}`"
                  class="blog-post__text"
                >
                  {{ paragraph }}
                </p>
                <ul
                  v-if="item.bullets?.length"
                  class="blog-post__sublist"
                >
                  <li
                    v-for="(bullet, bIndex) in item.bullets"
                    :key="bIndex"
                    class="blog-post__sublist-item"
                  >
                    {{ bullet }}
                  </li>
                </ul>
                <p
                  v-for="(paragraph, pIndex) in itemAfterParagraphs(item)"
                  :key="`a-${pIndex}`"
                  class="blog-post__text"
                >
                  {{ paragraph }}
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section
          v-else-if="block.type === 'process'"
          class="blog-post__section"
        >
          <h2 class="blog-post__heading">{{ block.title }}</h2>
          <div
            v-if="block.image"
            class="blog-post__media"
          >
            <img
              :src="block.image.src"
              :alt="block.image.alt"
              class="blog-post__image"
              loading="lazy"
            />
          </div>
          <ol class="blog-post__list blog-post__list--number">
            <li
              v-for="(item, itemIndex) in block.items"
              :key="itemIndex"
              class="blog-post__list-item"
            >
              <p class="blog-post__list-title">{{ item.title }}</p>
              <div class="blog-post__list-body">
                <p
                  v-for="(paragraph, pIndex) in itemParagraphs(item)"
                  :key="pIndex"
                  class="blog-post__text"
                >
                  {{ paragraph }}
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section
          v-else-if="block.type === 'image-text'"
          class="blog-post__section"
        >
          <h2 class="blog-post__heading">{{ block.title }}</h2>
          <div
            v-if="block.image"
            class="blog-post__media"
          >
            <img
              :src="block.image.src"
              :alt="block.image.alt"
              class="blog-post__image"
              loading="lazy"
            />
          </div>
          <div class="blog-post__paragraphs">
            <p
              v-for="(paragraph, pIndex) in block.paragraphs"
              :key="pIndex"
              class="blog-post__text"
            >
              {{ paragraph }}
            </p>
          </div>
        </section>

        <section
          v-else-if="block.type === 'cta'"
          class="blog-post__section blog-post__section--cta"
        >
          <h2 class="blog-post__heading blog-post__heading--accent">
            {{ block.title }}
          </h2>
          <div class="blog-post__paragraphs">
            <p
              v-for="(paragraph, pIndex) in block.paragraphs"
              :key="pIndex"
              class="blog-post__text"
            >
              {{ paragraph }}
            </p>
          </div>
          <p
            v-if="block.lead"
            class="blog-post__lead"
          >
            {{ block.lead }}
          </p>
          <UiButtonLink
            v-if="block.button"
            :text="block.button.text"
            :to="block.button.to"
            :variant="block.button.variant || 'primary'"
            class="blog-post__cta"
          />
        </section>

        <section
          v-else-if="block.type === 'faq'"
          class="blog-post__section"
        >
          <h2 class="blog-post__heading">{{ block.title }}</h2>
          <AccordionOnly :items="block.items" />
        </section>
      </template>
    </div>
  </article>
</template>

<script setup>
import AccordionOnly from '@/components/sections/AccordionOnly.vue'
import UiButtonLink from '@/components/ui/UiButtonLink.vue'

defineProps({
  post: {
    type: Object,
    required: true,
  },
})

function itemParagraphs(item) {
  if (item.paragraphs?.length) return item.paragraphs
  if (item.text) return [item.text]
  return []
}

function itemAfterParagraphs(item) {
  if (item.afterParagraphs?.length) return item.afterParagraphs
  if (item.after) return [item.after]
  return []
}
</script>

<style scoped lang="scss">
.blog-post {
  padding: 30px 30px 80px;

  &__breadcrumb {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    align-items: center;
    @include font(14px, 400, 'inter');
    line-height: normal;
  }

  &__crumb {
    &--link {
      color: $color-gray-light;
      text-decoration: none;
      transition: color 0.2s ease;

      &:hover {
        color: $color-white;
      }
    }

    &--current {
      color: #b4b4b4;
    }
  }

  &__crumb-sep {
    color: $color-gray-light;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 80px;
    width: 100%;
    max-width: 860px;
    margin: 40px auto 0;
  }

  &__section {
    display: flex;
    flex-direction: column;
    gap: 24px;
    width: 100%;
    padding: 0;
  }

  &__date {
    @include font(18px, 400, 'inter');
    color: $color-gray-secondary;
    line-height: normal;
  }

  &__title {
    @include font(48px, 400, 'nohemi', 56px);
    margin: 0;
    color: $color-white;
  }

  &__heading {
    @include font(36px, 400, 'nohemi', 44px);
    margin: 0;
    color: $color-white;

    &--accent {
      color: $color-accent;
      line-height: normal;
    }
  }

  &__paragraphs {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__text {
    @include font(18px, 400, 'inter', 24px);
    margin: 0;
    color: $color-gray;
  }

  &__lead {
    @include font(18px, 700, 'inter', 24px);
    margin: 0;
    color: $color-white;
  }

  &__media {
    width: 100%;
    height: 430px;
    overflow: hidden;
  }

  &__image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__follow-up {
    display: flex;
    flex-direction: column;
    gap: 24px;
    width: 100%;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 24px;
    margin: 0;
    padding: 0;
    list-style: none;

    &--bullet,
    &--number {
      .blog-post__list-title {
        display: flex;
        gap: 12px;
        align-items: baseline;

        &::before {
          flex-shrink: 0;
          color: $color-white;
        }
      }
    }

    &--bullet .blog-post__list-title::before {
      content: '•';
      width: 24px;
      text-align: center;
    }

    &--number {
      counter-reset: blog-step;

      .blog-post__list-item {
        counter-increment: blog-step;
      }

      .blog-post__list-title::before {
        content: counter(blog-step) '.';
        min-width: 24px;
      }
    }
  }

  &__list-item {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__list-body {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  &__list-title {
    @include font(24px, 600, 'inter');
    margin: 0;
    color: $color-white;
    line-height: normal;
  }

  &__sublist {
    margin: 0;
    padding: 0 0 0 27px;
    list-style: disc;
  }

  &__sublist-item {
    @include font(18px, 400, 'inter', 24px);
    color: $color-gray;
  }

  &__cta {
    align-self: flex-start;
    height: 52px;
    padding-inline: 30px;
    @include font(16px, 500, 'inter');
  }
}

@include below(1024px) {
  .blog-post {
    padding-inline: 16px;
  }
}

@include below-tablet {
  .blog-post {
    &__title {
      font-size: to-rem(36px);
      line-height: 44px;
    }

    &__heading {
      font-size: to-rem(28px);
      line-height: 36px;
    }

    &__media {
      height: auto;
      aspect-ratio: 860 / 430;
    }

    &__list-title {
      font-size: to-rem(20px);
    }
  }
}

@include below-mobile {
  .blog-post {
    &__title {
      font-size: to-rem(28px);
      line-height: 36px;
    }

    &__text,
    &__lead {
      font-size: to-rem(16px);
      line-height: 22px;
    }
  }
}
</style>
