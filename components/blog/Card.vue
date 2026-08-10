<template>
  <article class="blog-card">
    <div class="blog-card__media">
      <img
        :src="post.image"
        :alt="post.imageAlt"
        class="blog-card__image"
        loading="lazy"
      />
    </div>

    <div class="blog-card__body">
      <time class="blog-card__date">{{ post.date }}</time>
      <h2 class="blog-card__title">{{ post.title }}</h2>
      <div class="blog-card__divider" aria-hidden="true" />
      <p class="blog-card__excerpt">{{ post.excerpt }}</p>
      <span class="blog-card__more">
        Read more
        <IconArrowRight class="blog-card__more-icon" />
      </span>
    </div>
  </article>
</template>

<script setup>
import IconArrowRight from '@/assets/img/home/services/arrow-right.svg?component'

defineProps({
  post: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.blog-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid $color-gray-dark;
  background-color: transparent;
  overflow: hidden;

  &__media {
    width: 100%;
    height: 260px;
    overflow: hidden;
    flex-shrink: 0;
  }

  &__image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &__body {
    @include flex-column(20px, flex-start);
    flex: 1 1 auto;
    padding: 30px;
  }

  &__date {
    @include font(18px, 400, 'inter');
    color: $color-gray-secondary;
    line-height: normal;
  }

  &__title {
    @include font(24px, 400, 'nohemi', 30px);
    margin: 0;
    color: $color-white;
  }

  &__divider {
    width: 60px;
    border-bottom: 1px solid $color-accent;
  }

  &__excerpt {
    @include font(16px, 400, 'inter', 24px);
    margin: 0;
    color: #808080;
  }

  &__more {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-top: auto;
    @include font(16px, 500, 'inter');
    color: $color-white;
    text-transform: uppercase;
    line-height: normal;
    transition: color 0.2s ease;
  }

  &__more-icon {
    display: block;
    width: 16px;
    height: 14px;
    color: inherit;
    transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);

    :deep(path) {
      fill: currentColor;
      transition: fill 0.2s ease;
    }
  }
}
</style>
