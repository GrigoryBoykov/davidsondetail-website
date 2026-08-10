<template>
  <li
    ref="itemRef"
    class="header-nav__item"
    :class="{ 'header-nav__item--dropdown': hasDropdown }"
    @mouseenter="openDropdown"
    @mouseleave="closeDropdown"
    @focusin="openDropdown"
    @focusout="onFocusOut"
  >
    <template v-if="hasDropdown">
      <button
        type="button"
        class="header-nav__link"
        aria-haspopup="true"
        :aria-expanded="dropdownOpen"
        @click="toggleDropdown"
        @keydown.escape.prevent="closeDropdown"
      >
        {{ label }}
        <IconChevronDown class="header-nav__arrow" />
      </button>

      <ul
        v-if="children.length"
        class="header-nav__dropdown"
        :class="{ 'header-nav__dropdown--open': dropdownOpen }"
      >
        <li
          v-for="child in children"
          :key="child.to"
          class="header-nav__dropdown-item"
        >
          <NuxtLink
            :to="child.to"
            class="header-nav__dropdown-link"
          >
            {{ child.label }}
          </NuxtLink>
        </li>
      </ul>
    </template>

    <NuxtLink
      v-else
      :to="to"
      class="header-nav__link"
    >
      {{ label }}
    </NuxtLink>
  </li>
</template>

<script setup>
import { ref } from 'vue'
import IconChevronDown from '@/components/icon/ChevronDown.vue'

defineProps({
  label: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    default: '',
  },
  hasDropdown: {
    type: Boolean,
    default: false,
  },
  children: {
    type: Array,
    default: () => [],
  },
})

const itemRef = ref(null)
const dropdownOpen = ref(false)

function openDropdown() {
  dropdownOpen.value = true
}

function closeDropdown() {
  dropdownOpen.value = false
}

function toggleDropdown() {
  dropdownOpen.value = !dropdownOpen.value
}

function onFocusOut(event) {
  const next = event.relatedTarget
  if (next && itemRef.value?.contains(next)) return
  closeDropdown()
}
</script>

<style scoped lang="scss">
.header-nav__item {
  position: relative;
}

.header-nav__link {
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: none;
  color: $color-gray;
  font-size: 1.125rem;
  font-weight: 400;
  line-height: normal;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: $color-white;
  }

  &:focus-visible {
    color: $color-white;
    outline: 2px solid $color-accent;
    outline-offset: 4px;
  }
}

.header-nav__arrow {
  margin-left: 8px;
}

.header-nav__dropdown {
  position: absolute;
  top: calc(100% + 12px);
  left: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 220px;
  margin: 0;
  padding: 12px;
  list-style: none;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  background: rgba(17, 17, 17, 0.92);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
  opacity: 0;
  visibility: hidden;
  transform: translateY(6px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease,
    visibility 0.2s ease;
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  backdrop-filter: blur(16px) saturate(140%);

  &--open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
}

.header-nav__dropdown-link {
  display: block;
  padding: 10px 12px;
  border-radius: 8px;
  color: $color-gray;
  font-size: 1rem;
  line-height: normal;
  text-decoration: none;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;

  &:hover,
  &.router-link-active {
    color: $color-white;
    background-color: rgba(255, 255, 255, 0.06);
  }

  &:focus-visible {
    color: $color-white;
    background-color: rgba(255, 255, 255, 0.06);
    outline: 2px solid $color-accent;
    outline-offset: 2px;
  }
}
</style>
