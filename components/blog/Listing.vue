<template>
  <section class="blog-listing">
    <div class="blog-listing__head">
      <UiLiquidGlass :text="hero.badge" />
      <h1 class="blog-listing__title">
        {{ hero.titleBefore }}
        <span class="blog-listing__title--accent">{{ hero.titleAccent }}</span>
      </h1>
      <p class="blog-listing__description">{{ hero.description }}</p>
    </div>

    <div class="blog-listing__grid container">
      <NuxtLink
        v-for="(post, index) in posts"
        :key="post.slug"
        :to="`/blog/${post.slug}`"
        class="blog-listing__item stagger-item"
        :style="{ '--stagger': index }"
      >
        <BlogCard :post="post" />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
import { blogHeroSection, blogPosts } from '~/content/pages/blog.js'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import BlogCard from '@/components/blog/Card.vue'

const hero = blogHeroSection
const posts = blogPosts
</script>

<style scoped lang="scss">
.blog-listing {
  padding: 30px 30px 100px;

  &__head {
    @include flex-column(20px, center);
    max-width: 746px;
    margin-inline: auto;
    text-align: center;
  }

  &__title {
    @include font(64px, 400, 'nohemi', 72px);
    margin: 0;
    color: $color-white;
    text-align: center;

    &--accent {
      color: $color-accent;
    }
  }

  &__description {
    @include font(18px, 400, 'inter', 24px);
    margin: 0;
    color: $color-gray;
    text-align: center;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-top: 50px;
  }

  &__item {
    display: block;
    height: 100%;
    color: inherit;
    text-decoration: none;

    &:hover :deep(.blog-card) {
      border-color: $color-gray-medium;
    }

    &:hover :deep(.blog-card__more) {
      color: $color-accent;
    }

    &:hover :deep(.blog-card__more-icon) {
      transform: translateX(4px);
    }

    &:hover :deep(.blog-card__image) {
      transform: scale(1.03);
    }
  }
}

@include below-tablet {
  .blog-listing {
    &__title {
      font-size: to-rem(40px);
      line-height: 48px;
    }

    &__grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}

@include below-mobile {
  .blog-listing {
    padding-inline: 16px;

    &__grid {
      grid-template-columns: 1fr;
      margin-top: 40px;
    }
  }
}
</style>
