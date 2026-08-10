<template>
  <section class="stats">
    <div class="stats__container container">
      <div class="stats__list">
        <template
          v-for="(item, index) in statsSection.items"
          :key="index"
        >
          <div class="stats__item">
            <div class="stats__number">
              <UiCounter
                :value="item.value"
                :suffix="item.suffix"
                :duration="1500"
                :delay="index * 200"
                :decimals="item.decimals || 0"
              />
            </div>
            <div class="stats__label-wrapper">
              <div
                v-if="item.hasStars"
                class="stats__stars"
              >
                <svg
                  v-for="starIndex in 5"
                  :key="starIndex"
                  class="stats__star-icon"
                  width="16"
                  height="15"
                  viewBox="0 0 16 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.6084 0L9.40451 5.52786H15.2169L10.5146 8.94427L12.3107 14.4721L7.6084 11.0557L2.90612 14.4721L4.70223 8.94427L-5.38826e-05 5.52786H5.81229L7.6084 0Z"
                    fill="#BDA918"
                  />
                </svg>
              </div>
              <p class="stats__label">{{ item.label }}</p>
            </div>
          </div>

          <div
            v-if="index < statsSection.items.length - 1"
            class="stats__divider"
          />
        </template>
      </div>
    </div>
  </section>
</template>

<script setup>
import { statsSection } from '~/content/pages/home.js'
import UiCounter from '@/components/ui/UiCounter.vue'
</script>

<style scoped lang="scss">
.stats__container {
  padding: 80px 0 50px;
}

.stats__list {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.stats__item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.stats__divider {
  height: 80px;
  border-right: 1px solid $color-gray-dark;
}

.stats__label {
  @include font(18px, 400, 'inter');
  color: $color-gray-light;
  font-style: normal;
}

.stats__label-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stats__stars {
  display: flex;
  align-items: center;
  gap: 4px;
}

@include below-tablet {
  .stats__container {
    padding: 50px 0 40px;
  }

  .stats__list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 28px 20px;
  }

  .stats__divider {
    display: none;
  }
}

@include below(1024px) {
  .stats__container {
    padding: 50px 0 40px;
  }

  .stats__list {
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  .stats__item {
    min-width: 0;
  }

  .stats__divider {
    display: block;
    flex: 0 0 auto;
    height: 56px;
  }

  .stats__number {
    :deep(.ui-counter) {
      font-size: to-rem(56px);
      line-height: 1;
    }
  }

  .stats__label {
    font-size: to-rem(15px);
  }

  .stats__label-wrapper {
    gap: 8px;
  }

  .stats__star-icon {
    width: 12px;
    height: 11px;
  }
}

@include below-mobile {
  .stats__container {
    padding: 40px 0 32px;
  }

  .stats__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
  }

  .stats__divider {
    display: none;
  }

  .stats__item {
    align-items: center;
    gap: 5px;
  }

  .stats__label-wrapper {
    flex-direction: column;
    align-items: center;
    gap: 0;
  }

  .stats__label {
    font-size: to-rem(14px);
    text-align: center;
  }

  .stats__number {
    :deep(.ui-counter) {
      font-size: to-rem(48px);
      line-height: 1;
    }
  }
}

@include below-phone {
  .stats__container {
    padding: 36px 0 28px;
  }

  .stats__number {
    :deep(.ui-counter) {
      font-size: to-rem(40px);
      line-height: 1;
    }
  }

  .stats__label {
    font-size: to-rem(13px);
  }
}
</style>
