<template>
  <footer class="footer">
    <div class="footer__top">
      <div class="footer__inner container">
        <div class="footer__col footer__col--about">
          <LayoutAppLogo />

          <p class="footer__text">
            {{ footerAbout.text }}
          </p>
        </div>

        <span class="footer__divider" />

        <div class="footer__col footer__col--links">
          <p class="footer__title">
            {{ footerQuickLinksSection.title }}
          </p>

          <div class="footer__links">
            <ul
              v-for="(column, index) in footerQuickLinksSection.columns"
              :key="index"
              class="footer__links-column"
            >
              <li
                v-for="link in column"
                :key="link.label"
              >
                <NuxtLink
                  :to="link.to"
                  class="footer__link"
                >
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <span class="footer__divider" />

        <div class="footer__col footer__col--contact">
          <p class="footer__title">
            {{ footerContactSection.title }}
          </p>

          <ul class="footer__contact-list">
            <li
              v-for="row in footerContactSection.rows"
              :key="row.label"
              class="footer__contact-row"
            >
              <a
                v-if="row.href"
                :href="row.href"
                class="footer__contact-link"
                :target="row.external ? '_blank' : undefined"
                :rel="row.external ? 'noopener noreferrer' : undefined"
              >
                <component
                  :is="contactIcon(row.icon)"
                  class="footer__contact-icon"
                />
                <span class="footer__contact-text">{{ row.label }}</span>
              </a>
              <template v-else>
                <component
                  :is="contactIcon(row.icon)"
                  class="footer__contact-icon"
                />
                <span class="footer__contact-text">{{ row.label }}</span>
              </template>
            </li>
          </ul>
        </div>

        <span class="footer__divider" />

        <div class="footer__col footer__col--social">
          <p class="footer__title">
            {{ footerSocialSection.title }}
          </p>

          <div class="footer__socials">
            <a
              v-for="link in footerSocialSection.links"
              :key="link.name"
              :href="link.href || undefined"
              class="footer__social"
              :aria-label="link.name"
              target="_blank"
              rel="noopener noreferrer"
            >
              <UiLiquidGlass>
                <template #icon>
                  <IconInstagram v-if="link.name === 'instagram'" />
                  <IconTiktok v-else-if="link.name === 'tiktok'" />
                  <IconFacebook v-else-if="link.name === 'facebook'" />
                </template>
              </UiLiquidGlass>
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="footer__bottom">
      <p class="footer__copyright">
        {{ footerLegal.copyright }}
      </p>

      <div class="footer__legal">
        <NuxtLink
          v-for="link in footerLegal.links"
          :key="link.label"
          :to="link.to"
          class="footer__legal-link"
        >
          {{ link.label }}
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>

<script setup>
import LayoutAppLogo from '@/components/layout/AppLogo.vue'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import IconPhone from '@/components/icon/Phone.vue'
import IconMail from '@/components/icon/Mail.vue'
import IconPin from '@/components/icon/Pin.vue'
import IconInstagram from '@/components/icon/Instagram.vue'
import IconTiktok from '@/components/icon/Tiktok.vue'
import IconFacebook from '@/components/icon/Facebook.vue'
import {
  footerAbout,
  footerContactSection,
  footerLegal,
  footerQuickLinksSection,
  footerSocialSection,
} from '~/content/footer.js'

const contactIcons = {
  phone: IconPhone,
  mail: IconMail,
  pin: IconPin,
}

function contactIcon(name) {
  return contactIcons[name] || IconPhone
}
</script>

<style scoped lang="scss">
$footer-inner-py: 50px;

.footer {
  padding-left: 0;
  padding-right: 0;
  border-top: 1px solid $color-gray-medium;
  background-color: $color-footer-bg;
}

.footer__top {
  border-bottom: 1px solid $color-gray-medium;
}

.footer__inner {
  display: flex;
  align-items: stretch;
  gap: clamp(24px, 4vw, 40px);
  padding: $footer-inner-py 30px;
}

.footer__col {
  display: flex;
  flex-direction: column;
  flex: 0 1 auto;
  min-width: 0;
  gap: 20px;
}

.footer__col--about {
  flex: 1 1 280px;
  max-width: 360px;
}

.footer__col--contact {
  flex: 1 1 300px;
  max-width: 400px;
  gap: 27px;
}

.footer__col--social {
  flex: 0 0 auto;
  min-width: 120px;
}

.footer__divider {
  align-self: stretch;
  width: 1px;
  margin: -$footer-inner-py 0;
  box-shadow: 1px 0 0 0 $color-gray-medium;
}

.footer__logo {
  height: 70px;
  width: auto;
}

.footer__text {
  color: $color-gray;
  font-size: 0.875rem;
  line-height: 20px;
}

.footer__title {
  color: $color-gray;
  font-size: 1.25rem;
  font-weight: 400;
  line-height: normal;
}

.footer__links {
  display: flex;
  gap: 40px;
}

.footer__links-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__link {
  color: $color-gray;
  font-size: 1rem;
  line-height: normal;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: $color-white;
  }
}

.footer__contact-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__contact-row {
  display: flex;
  align-items: center;
  gap: 8px;
  color: $color-gray;
}

.footer__contact-link {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  color: $color-gray;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: $color-white;
  }
}

.footer__contact-icon {
  flex-shrink: 0;
}

.footer__contact-text {
  min-width: 0;
  font-size: 1rem;
  line-height: normal;
  overflow-wrap: anywhere;
}

.footer__socials {
  display: flex;
  align-items: center;
  gap: 15px;
}

.footer__social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;
  color: $color-white;
  text-decoration: none;

  :deep(.liquid-glass) {
    padding: 10px;
  }

  :deep(.liquid-glass__icon-wrapper) {
    width: 32px;
    height: 32px;
  }

  :deep(.liquid-glass__icon-wrapper svg) {
    width: auto;
    height: 32px;
    max-width: 32px;
  }
}

.footer__bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 20px 30px;
}

.footer__copyright {
  color: $color-gray;
  font-size: 0.875rem;
  line-height: normal;
}

.footer__legal {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer__legal-link {
  color: $color-gray;
  font-size: 0.875rem;
  line-height: normal;
  text-decoration: none;

  &:not(:last-child)::after {
    content: '|';
    margin-left: 8px;
  }

  &:hover {
    color: $color-white;
  }
}

@include below-tablet {
  .footer__inner {
    flex-wrap: wrap;
    gap: 32px 24px;
  }

  .footer__divider {
    display: none;
  }

  .footer__col--about,
  .footer__col--contact {
    flex: 1 1 calc(50% - 12px);
    max-width: none;
    gap: 20px;
  }

  .footer__col--social {
    flex: 1 1 100%;
  }

  .footer__logo {
    height: 56px;
  }
}

@include below(1024px) {
  .footer__inner {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    justify-items: center;
    align-items: start;
    gap: 32px 24px;
    text-align: center;
  }

  .footer__divider {
    display: none;
  }

  .footer__col,
  .footer__col--about,
  .footer__col--links,
  .footer__col--contact,
  .footer__col--social {
    flex: unset;
    max-width: none;
    width: 100%;
    align-items: center;
    text-align: center;
  }

  .footer__links {
    justify-content: center;
  }

  .footer__links-column {
    align-items: center;
  }

  .footer__contact-list {
    align-items: center;
  }

  .footer__contact-row,
  .footer__contact-link {
    justify-content: center;
  }

  .footer__socials {
    justify-content: center;
  }

  .footer__logo {
    height: 56px;
  }
}

@include below-mobile {
  .footer__inner {
    gap: 28px 20px;
    padding: 36px 20px;
  }

  .footer__links {
    gap: 28px;
  }

  .footer__bottom {
    padding: 16px 20px;
    text-align: center;
  }
}

@include below-phone {
  .footer__inner {
    grid-template-columns: 1fr;
    gap: 28px;
    padding-inline: 16px;
  }

  .footer__bottom {
    padding-inline: 16px;
  }

  .footer__logo {
    height: 48px;
  }

  .footer__links {
    flex-direction: column;
    gap: 12px;
  }
}
</style>
