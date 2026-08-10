<template>
  <span
    ref="counterRef"
    class="ui-counter"
    :aria-live="animated ? 'polite' : undefined"
  >
    {{ displayValue }}{{ suffix }}
  </span>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  value: {
    type: Number,
    required: true,
  },
  duration: {
    type: Number,
    default: 2000,
  },
  suffix: {
    type: String,
    default: '+',
  },
  startValue: {
    type: Number,
    default: 0,
  },
  delay: {
    type: Number,
    default: 0,
  },
  decimals: {
    type: Number,
    default: 0,
  },
})

const counterRef = ref(null)
const displayValue = ref(props.startValue)
const animated = ref(false)
let observer = null
let animationFrameId = null

const easeOutQuart = (t) => {
  return 1 - Math.pow(1 - t, 4)
}

const formatNumber = (num) => {
  if (props.decimals > 0) {
    return num.toFixed(props.decimals)
  }
  return num.toLocaleString('ru-RU')
}

const animate = () => {
  const startTime = performance.now()
  const startValue = props.startValue
  const endValue = props.value
  const duration = props.duration

  const update = (currentTime) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    const easedProgress = easeOutQuart(progress)

    const currentValue = startValue + (endValue - startValue) * easedProgress

    if (props.decimals > 0) {
      displayValue.value = currentValue.toFixed(props.decimals)
    } else {
      displayValue.value = Math.floor(currentValue)
    }

    if (progress < 1) {
      animationFrameId = requestAnimationFrame(update)
    } else {
      if (props.decimals > 0) {
        displayValue.value = endValue.toFixed(props.decimals)
      } else {
        displayValue.value = endValue
      }
      animated.value = true
    }
  }

  animationFrameId = requestAnimationFrame(update)
}

const handleIntersection = (entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !animated.value) {
      setTimeout(() => {
        animate()
      }, props.delay)

      if (observer) {
        observer.disconnect()
      }
    }
  })
}

onMounted(() => {
  observer = new IntersectionObserver(handleIntersection, {
    threshold: 0.5,
    rootMargin: '0px',
  })

  if (counterRef.value) {
    observer.observe(counterRef.value)
  }
})

onBeforeUnmount(() => {
  if (observer) {
    observer.disconnect()
  }

  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
  }
})
</script>

<style scoped lang="scss">
.ui-counter {
  @include font(96px, 400, 'nohemi');
  color: $color-gray-medium;
  line-height: 76px;
}
</style>
