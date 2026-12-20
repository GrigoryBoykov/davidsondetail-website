<template>
  <section class="book">
    <div class="book__inner container">
      <div class="book__intro">
        <h1 class="book__title section-title">
          {{ bookSection.title }}
          <span class="book__title--accent section-title--accent">
            {{ bookSection.titleAccent }}
          </span>
        </h1>
      </div>

      <div
        class="book__scheduler"
        :class="{ 'book__scheduler--loaded': isLoaded }"
      >
        <iframe
          ref="frameEl"
          :src="frameSrc || undefined"
          :title="bookSection.scheduler.title"
          width="100%"
          :height="bookSection.scheduler.height"
          :style="frameHeight ? { height: `${frameHeight}px` } : null"
          frameBorder="0"
          allow="payment"
          @load="onFrameLoad"
        ></iframe>

        <div
          class="book__loader"
          aria-hidden="true"
        >
          <span class="book__spinner"></span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { bookSection } from '~/content/pages/book.js'

const frameEl = ref(null)
const frameSrc = ref('')
const isLoaded = ref(false)
const frameHeight = ref(0)
let embedScript = null
let fallbackTimer = null

function sendInit() {
  frameEl.value?.contentWindow?.postMessage('acuity:init', '*')
}

function onMessage(event) {
  if (!frameEl.value || event.source !== frameEl.value.contentWindow) return
  if (typeof event.data !== 'string') return

  const [type, value] = event.data.split(':')
  const height = parseInt(value, 10)

  if (type === 'sizing' && height > 150) {
    frameHeight.value = height
    isLoaded.value = true
  } else if (type === 'load') {
    sendInit()
  }
}

function onFrameLoad() {
  if (!frameSrc.value) return
  sendInit()
  clearTimeout(fallbackTimer)
  fallbackTimer = setTimeout(() => {
    isLoaded.value = true
  }, 8000)
}

onMounted(async () => {
  window.addEventListener('message', onMessage)
  frameSrc.value = `${bookSection.scheduler.src}&_=${Date.now()}`
  await nextTick()

  embedScript = document.createElement('script')
  embedScript.src = bookSection.scheduler.script
  embedScript.type = 'text/javascript'
  document.body.appendChild(embedScript)
})

onBeforeUnmount(() => {
  window.removeEventListener('message', onMessage)
  clearTimeout(fallbackTimer)
  embedScript?.remove()
  embedScript = null
})
</script>

<style scoped lang="scss">
section.book {
  padding: 60px 30px 120px;
  border-top: 1px solid $color-gray-dark;
}

.book {
  &__inner {
    @include flex-column(40px, stretch);
  }

  &__intro {
    @include flex-column(20px, stretch);
  }

  &__title {
    margin: 0;
  }

  &__scheduler {
    position: relative;
    overflow: hidden;
    border-radius: 20px;
    min-height: 800px;

    iframe {
      display: block;
      width: 100%;
      border: 0;
    }
  }

  &__loader {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: 200px;
    background: $color-bg;
    transition:
      opacity 0.4s ease,
      visibility 0.4s ease;
  }

  &__scheduler--loaded &__loader {
    opacity: 0;
    visibility: hidden;
  }

  &__spinner {
    width: 48px;
    height: 48px;
    border: 3px solid $color-gray-dark;
    border-top-color: $color-accent;
    border-radius: 50%;
    animation: book-spin 0.8s linear infinite;
  }
}

@keyframes book-spin {
  to {
    transform: rotate(360deg);
  }
}

@include below-phone {
  .book__scheduler {
    margin-inline: -30px;
    border-radius: 0;
  }
}
</style>
