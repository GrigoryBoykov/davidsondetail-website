<template>
  <div class="accordion">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="accordion__item"
      :class="{ 'accordion__item--open': openIndex === index }"
    >
      <button
        type="button"
        class="accordion__head"
        :id="`${groupName}-btn-${index}`"
        :aria-expanded="openIndex === index"
        :aria-controls="`${groupName}-panel-${index}`"
        @click="toggle(index)"
      >
        <h3 class="accordion__question">{{ item.question }}</h3>

        <span
          class="accordion__icon"
          aria-hidden="true"
        >
          <IconPlus class="accordion__icon-plus" />
          <IconMinus class="accordion__icon-minus" />
        </span>
      </button>

      <div
        :id="`${groupName}-panel-${index}`"
        class="accordion__panel"
        role="region"
        :aria-labelledby="`${groupName}-btn-${index}`"
      >
        <div class="accordion__panel-inner">
          <p class="accordion__answer">{{ item.answer }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, useId } from 'vue'

import IconPlus from '@/assets/img/home/faq/icon-plus.svg?component'
import IconMinus from '@/assets/img/home/faq/icon-minus.svg?component'

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const groupName = useId()
const openIndex = ref(props.items.findIndex((item) => item.open))

const toggle = (index) => {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<style scoped lang="scss">
.accordion {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}

.accordion__item {
  border: 1px solid $color-gray-dark;
  transition: border-color 0.3s ease;

  &--open {
    border-color: $color-accent;
  }
}

.accordion__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  margin: 0;
  padding: 16px 20px;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.accordion__question {
  @include font(20px, 400, 'nohemi');
  margin: 0;
  color: $color-white;
  line-height: normal;
}

.accordion__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.35s ease;
}

.accordion__item--open .accordion__panel {
  grid-template-rows: 1fr;
}

.accordion__panel-inner {
  overflow: hidden;
  min-height: 0;
}

.accordion__answer {
  @include font(16px, 400);
  margin: 0;
  padding: 0 20px 20px;
  color: $color-gray;
  line-height: 24px;
}

.accordion__icon {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}

.accordion__icon-plus {
  display: block;
  width: 24px;
  height: 24px;
}

.accordion__icon-minus {
  display: none;
  width: 24px;
  height: 1px;
}

.accordion__item--open {
  .accordion__icon-plus {
    display: none;
  }

  .accordion__icon-minus {
    display: block;
  }
}

@media (prefers-reduced-motion: reduce) {
  .accordion__item,
  .accordion__panel {
    transition: none;
  }
}
</style>
