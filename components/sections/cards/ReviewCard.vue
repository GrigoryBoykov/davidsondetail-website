<template>
  <article class="review-card">
    <div class="review-card__head">
      <div class="review-card__rating">
        <p class="review-card__rating-value">{{ item.rating }}</p>

        <div class="review-card__stars">
          <IconStar
            v-for="star in item.stars"
            :key="star"
            class="review-card__star"
          />
        </div>
      </div>

      <p class="review-card__author">{{ item.author }}</p>
    </div>

    <p class="review-card__text">{{ item.text }}</p>
  </article>
</template>

<script setup>
import IconStar from '@/assets/img/home/testimonials/star.svg?component'

defineProps({
  item: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.review-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  height: 100%;
  padding: 40px 30px;
  border: 1px solid $color-gray-dark;

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  &__rating {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__rating-value {
    @include font(18px, 400);
    margin: 0;
    color: $color-white;
    line-height: normal;
    white-space: nowrap;
  }

  &__stars {
    display: flex;
    align-items: center;
    gap: 4px;
    width: 96px;
    height: 16px;
  }

  &__star {
    width: 16px;
    height: 16px;
    flex: 0 0 16px;
  }

  &__author {
    @include font(18px, 400, 'nohemi');
    margin: 0;
    color: $color-white;
    line-height: normal;
    text-align: center;
    white-space: nowrap;
  }

  &__text {
    @include font(16px, 400, 'inter', 24px);
    margin: 0;
    width: 100%;
    color: $color-gray;
    text-align: center;
  }
}
</style>
