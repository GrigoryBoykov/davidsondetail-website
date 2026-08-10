<template>
  <div class="google-reviews">
    <ul class="google-reviews__avatars">
      <li
        v-for="(avatar, index) in reviewAvatars"
        :key="index"
        class="google-reviews__avatar"
      >
        <img
          :src="avatar"
          alt=""
          class="google-reviews__avatar-img"
          loading="lazy"
          decoding="async"
          width="40"
          height="40"
        />
      </li>
    </ul>

    <a
      class="google-reviews__rating"
      :href="contacts.googleReviews.href"
      :aria-label="contacts.googleReviews.label"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span class="google-reviews__rating-value">{{ rating }}</span>
      <img
        src="~/assets/img/home/reviews/google-review-logo.webp"
        alt="Google Reviews"
        class="google-reviews__rating-logo"
        loading="lazy"
        decoding="async"
        width="88"
        height="24"
      />
    </a>
  </div>
</template>

<script setup>
import avatar1 from '~/assets/img/home/reviews/avatar-1.png'
import avatar2 from '~/assets/img/home/reviews/avatar-2.png'
import avatar3 from '~/assets/img/home/reviews/avatar-3.png'
import avatar4 from '~/assets/img/home/reviews/avatar-4.png'
import avatar5 from '~/assets/img/home/reviews/avatar-5.png'
import { contacts } from '~/content/shared/contacts.js'

defineProps({
  rating: {
    type: String,
    default: '5.0',
  },
})

const reviewAvatars = [avatar1, avatar2, avatar3, avatar4, avatar5]
</script>

<style scoped lang="scss">
.google-reviews {
  display: flex;
  align-items: center;
  gap: 10px;

  &__avatars {
    display: flex;
    align-items: center;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__avatar {
    overflow: hidden;
    width: 30px;
    height: 30px;
    border: 2px solid $color-bg;
    border-radius: 50%;
    background-color: #292929;

    &:not(:last-child) {
      margin-right: -10px;
    }
  }

  &__avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__rating {
    display: flex;
    align-items: center;
    gap: 5px;
    text-decoration: none;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.85;
    }
  }

  &__rating-value {
    @include font(20px, 400, 'inter', 24px);
    color: $color-white;
    white-space: nowrap;
  }

  &__rating-logo {
    width: auto;
    height: 29px;
    object-fit: contain;
  }
}
</style>
