<template>
  <header class="header">
    <div class="header__inner container">
      <LayoutAppNav
        class="header__nav"
        :items="mainNavigation"
      />

      <button
        ref="burgerRef"
        type="button"
        class="header__burger"
        :aria-expanded="menuOpen"
        aria-controls="header-mobile-menu"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        @click="toggleMenu"
      >
        <span
          class="header__burger-line"
          aria-hidden="true"
        />
        <span
          class="header__burger-line"
          aria-hidden="true"
        />
        <span
          class="header__burger-line"
          aria-hidden="true"
        />
      </button>

      <LayoutAppLogo class="header__logo" />

      <div class="header__right">
        <UiContactLink
          :href="contacts.phone.href"
          :label="contacts.phone.label"
        >
          <IconPhone />
        </UiContactLink>

        <UiButtonLink
          :text="ctas.bookDetail.text"
          :to="ctas.bookDetail.to"
          :variant="ctas.bookDetail.variant"
        />
      </div>

      <a
        class="header__phone-compact"
        :href="contacts.phone.href"
        :aria-label="contacts.phone.label"
      >
        <IconPhone />
      </a>
    </div>

    <div
      id="header-mobile-menu"
      ref="menuRef"
      class="header-menu"
      :class="{ 'header-menu--open': menuOpen }"
      :aria-hidden="!menuOpen"
      :inert="!menuOpen"
    >
      <nav
        class="header-menu__nav"
        aria-label="Mobile"
      >
        <ul class="header-menu__list">
          <li
            v-for="item in mainNavigation"
            :key="item.label"
            class="header-menu__item"
          >
            <template v-if="item.hasDropdown">
              <button
                type="button"
                class="header-menu__link header-menu__link--toggle"
                :aria-expanded="servicesOpen"
                @click="servicesOpen = !servicesOpen"
              >
                {{ item.label }}
                <IconChevronDown
                  class="header-menu__chevron"
                  :class="{ 'header-menu__chevron--open': servicesOpen }"
                />
              </button>
              <div
                class="header-menu__sub"
                :class="{ 'header-menu__sub--open': servicesOpen }"
                :aria-hidden="!servicesOpen"
                :inert="!servicesOpen"
              >
                <ul class="header-menu__sublist">
                  <li
                    v-for="child in item.children"
                    :key="child.to"
                  >
                    <NuxtLink
                      :to="child.to"
                      class="header-menu__sublink"
                      @click="closeMenu"
                    >
                      {{ child.label }}
                    </NuxtLink>
                  </li>
                </ul>
              </div>
            </template>
            <NuxtLink
              v-else
              :to="item.to"
              class="header-menu__link"
              @click="closeMenu"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <UiButtonLink
        class="header-menu__cta"
        :text="ctas.bookDetail.text"
        :to="ctas.bookDetail.to"
        :variant="ctas.bookDetail.variant"
      />
    </div>
  </header>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { mainNavigation } from '~/content/header.js'
import { contacts } from '~/content/shared/contacts.js'
import { ctas } from '~/content/shared/cta.js'
import IconPhone from '@/components/icon/Phone.vue'
import IconChevronDown from '@/components/icon/ChevronDown.vue'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

const menuOpen = ref(false)
const servicesOpen = ref(false)
const burgerRef = ref(null)
const menuRef = ref(null)
const route = useRoute()

function lockScroll(lock) {
  if (!import.meta.client) return
  const { $lenis } = useNuxtApp()
  if (lock) {
    $lenis?.stop?.()
    document.documentElement.style.overflow = 'hidden'
  } else {
    $lenis?.start?.()
    document.documentElement.style.overflow = ''
  }
}

function getFocusable(container) {
  if (!container) return []
  return [...container.querySelectorAll(FOCUSABLE)].filter((el) => {
    if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') return false
    return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length)
  })
}

function closeMenu({ restoreFocus = false } = {}) {
  menuOpen.value = false
  servicesOpen.value = false
  if (restoreFocus) {
    nextTick(() => burgerRef.value?.focus())
  }
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function onDocumentKeydown(event) {
  if (!menuOpen.value) return

  if (event.key === 'Escape') {
    event.preventDefault()
    closeMenu({ restoreFocus: true })
    return
  }

  if (event.key !== 'Tab') return

  const focusables = getFocusable(menuRef.value)
  if (!focusables.length) return

  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  const active = document.activeElement

  if (event.shiftKey && (active === first || !menuRef.value?.contains(active))) {
    event.preventDefault()
    last.focus()
    return
  }

  if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(menuOpen, async (open) => {
  lockScroll(open)
  if (!open) return
  await nextTick()
  const first = getFocusable(menuRef.value)[0]
  first?.focus()
})

watch(
  () => route.fullPath,
  () => closeMenu(),
)

onMounted(() => {
  document.addEventListener('keydown', onDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onDocumentKeydown)
  lockScroll(false)
})
</script>

<style scoped lang="scss">
.header {
  position: relative;
  z-index: 100;
  background: transparent;
}

.header__inner {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 30px 0;
}

.header__nav {
  justify-self: start;
}

.header__logo {
  justify-self: center;
}

.header__right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 30px;
}

.header__burger,
.header__phone-compact {
  display: none;
}

.header__burger {
  width: 44px;
  height: 44px;
  margin: 0;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
  justify-self: start;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 6px;

  &[aria-expanded='true'] {
    .header__burger-line:nth-child(1) {
      transform: translateY(8px) rotate(45deg);
    }

    .header__burger-line:nth-child(2) {
      opacity: 0;
    }

    .header__burger-line:nth-child(3) {
      transform: translateY(-8px) rotate(-45deg);
    }
  }

  &:focus-visible {
    outline: 2px solid $color-accent;
    outline-offset: 2px;
  }
}

.header__burger-line {
  display: block;
  width: 22px;
  height: 2px;
  border-radius: 1px;
  background: $color-white;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

.header__phone-compact {
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  justify-self: end;
  border-radius: 4px;
  color: $color-white;
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid $color-accent;
    outline-offset: 2px;
  }
}

.header-menu {
  display: none;
}

@include below-tablet {
  .header__inner {
    padding: 16px 0;
  }

  .header__nav,
  .header__right {
    display: none;
  }

  .header__burger,
  .header__phone-compact {
    display: inline-flex;
  }

  .header-menu {
    display: flex;
    flex-direction: column;
    gap: 28px;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 99;
    max-height: calc(100dvh - 100%);
    overflow-y: auto;
    padding: 8px 30px 32px;
    background: rgba(0, 1, 0, 0.97);
    border-bottom: 1px solid $color-gray-medium;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: translateY(-8px);
    transition:
      opacity 0.2s ease,
      transform 0.2s ease,
      visibility 0.2s ease;

    &--open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateY(0);
    }
  }

  .header-menu__list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .header-menu__link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 14px 0;
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 0;
    background: none;
    color: $color-white;
    font-size: to-rem(18px);
    font-weight: 400;
    line-height: normal;
    text-align: left;
    text-decoration: none;
    cursor: pointer;

    &:focus-visible {
      color: $color-accent;
      outline: 2px solid $color-accent;
      outline-offset: 4px;
    }
  }

  .header-menu__chevron {
    transition: transform 0.42s ease;

    &--open {
      transform: rotate(180deg);
    }
  }

  .header-menu__sub {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
    transition:
      grid-template-rows 0.42s ease,
      opacity 0.35s ease;

    &--open {
      grid-template-rows: 1fr;
      opacity: 1;
    }
  }

  .header-menu__sublist {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-height: 0;
    margin: 0;
    padding: 0 0 8px 12px;
    overflow: hidden;
    list-style: none;
  }

  .header-menu__sublink {
    display: block;
    padding: 10px 0;
    border-radius: 4px;
    color: $color-gray;
    font-size: to-rem(16px);
    text-decoration: none;

    &:hover,
    &.router-link-active {
      color: $color-accent;
    }

    &:focus-visible {
      color: $color-accent;
      outline: 2px solid $color-accent;
      outline-offset: 2px;
    }
  }

  .header-menu__cta {
    width: 100%;
    max-width: none;
  }
}

@include below-mobile {
  .header-menu {
    padding-inline: 20px;
  }
}

@include below-phone {
  .header-menu {
    padding-inline: 16px;
  }

  .header-menu__link {
    font-size: to-rem(17px);
  }
}
</style>
