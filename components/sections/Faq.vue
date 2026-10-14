<template>
  <section class="faq">
    <div class="faq__container container">
      <div class="faq__head section-head">
        <div class="faq__wrapper section-head__wrapper">
          <UiLiquidGlass :text="badge" />
          <h2 class="faq__title section-title">
            <span class="faq__title--accent section-title--accent">
              {{ titleAccent }}
            </span>
            {{ title }}
          </h2>
        </div>

        <p class="faq__slogan paragraph-main section-head__slogan">{{ slogan }}</p>
      </div>
      <div class="faq__accordion">
        <AccordionOnly :items="items" />
        <div
          ref="mapEl"
          class="faq__map"
          role="region"
          aria-label="Davidson Detail locations in Franklin and Hilton Head"
        ></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import UiLiquidGlass from '@/components/ui/UiLiquidGlass.vue'
import AccordionOnly from '@/components/sections/AccordionOnly.vue'
import { contacts } from '~/content/shared/contacts.js'

const locations = [contacts.address, contacts.addressHiltonHead]
const mapEl = ref(null)
let map = null

onMounted(async () => {
  const leaflet = await import('leaflet')
  await import('leaflet/dist/leaflet.css')
  const L = leaflet.default ?? leaflet
  const el = mapEl.value
  if (!el) return

  const list = el.parentElement?.querySelector('.accordion')
  if (list && window.matchMedia('(min-width: 1101px)').matches) {
    el.style.height = `${list.offsetHeight}px`
  }

  const icon = L.divIcon({
    className: 'faq-pin-wrap',
    html: '<span class="faq-pin"></span>',
    iconSize: [24, 34],
    iconAnchor: [12, 32],
    popupAnchor: [0, -28],
  })

  map = L.map(mapEl.value, {
    scrollWheelZoom: false,
  })

  L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
    subdomains: '0123',
    maxZoom: 20,
    attribution: '&copy; Google',
  }).addTo(map)

  const points = locations.map((location) => {
    const marker = L.marker([location.lat, location.lng], { icon }).addTo(map)
    marker.bindPopup(
      `<a href="${location.href}" target="_blank" rel="noopener noreferrer">${location.label}</a>`,
    )
    return [location.lat, location.lng]
  })

  map.fitBounds(points, { padding: [40, 40] })
})

onBeforeUnmount(() => {
  map?.remove()
  map = null
})

defineProps({
  title: {
    type: String,
    required: true,
  },
  titleAccent: {
    type: String,
    required: true,
  },
  slogan: {
    type: String,
    required: true,
  },
  badge: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.faq {
  border-top: 1px solid $color-gray-dark;

  .accordion {
    max-width: 600px;
  }

  &__container {
    padding: 100px 0;
  }

  &__head {
    margin-bottom: 50px;
  }

  &__slogan {
    max-width: 486px;
  }

  &__accordion {
    display: flex;
    justify-content: space-between;
    gap: 20px;
  }

  &__map {
    z-index: 0;
    align-self: stretch;
    min-height: 320px;
    margin-bottom: 40px;
    max-width: 640px;
    width: 100%;
  }

  :deep(.faq-pin-wrap) {
    background: none;
    border: none;
  }

  :deep(.faq-pin) {
    display: block;
    width: 18px;
    height: 18px;
    margin: 8px auto 0;
    background: #ea4335;
    border: 2px solid #fff;
    border-radius: 50% 50% 50% 0;
    box-shadow: 0 1px 3px rgb(0 0 0 / 40%);
    transform: rotate(-45deg);
  }
}

@include below(1024px) {
  .faq {
    &__slogan {
      max-width: none;
      width: 100%;
      text-align: left;
    }
  }
}

@include below-tablet {
  .faq {
    &__container {
      padding: 70px 0;
    }

    &__accordion {
      flex-direction: column;
      gap: 32px;
    }

    .accordion {
      max-width: none;
    }

    &__map {
      max-width: none;
      min-height: 280px;
      aspect-ratio: 16 / 10;
      margin-bottom: 0;
    }
  }
}

@include below-mobile {
  .faq {
    border-top: none;

    &__container {
      padding: 70px 0;
    }

    &__head {
      margin-bottom: 32px;
    }
  }
}
</style>
