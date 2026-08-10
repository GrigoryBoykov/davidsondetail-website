<template>
  <section class="contact">
    <div class="contact__inner container">
      <div class="contact__content">
        <div
          class="contact__intro stagger-item"
          :style="{ '--stagger': 0 }"
        >
          <h1 class="contact__title section-title">
            {{ content.title }}
            <span class="contact__title--accent section-title--accent">
              {{ content.titleAccent }}
            </span>
          </h1>
          <p class="contact__description paragraph-main">
            {{ content.description }}
          </p>
        </div>

        <form
          class="contact__form"
          novalidate
          @submit.prevent="onSubmit"
        >
          <div
            class="contact__honeypot"
            aria-hidden="true"
          >
            <label>
              Company
              <input
                v-model="form.company"
                type="text"
                name="company"
                tabindex="-1"
                autocomplete="off"
              />
            </label>
          </div>

          <div class="contact__fields">
            <div class="contact__fields-col">
              <div
                class="contact-field stagger-item"
                :style="{ '--stagger': 1 }"
              >
                <input
                  id="contact-first-name"
                  v-model.trim="form.firstName"
                  class="contact-field__input"
                  type="text"
                  name="firstName"
                  placeholder=" "
                  :autocomplete="content.fields.firstName.autocomplete"
                  required
                />
                <label
                  class="contact-field__label"
                  for="contact-first-name"
                >
                  {{ content.fields.firstName.label }}
                </label>
              </div>

              <div
                class="contact-field stagger-item"
                :style="{ '--stagger': 3 }"
              >
                <input
                  id="contact-phone"
                  :value="form.phone"
                  class="contact-field__input"
                  type="tel"
                  name="phone"
                  inputmode="tel"
                  maxlength="14"
                  placeholder=" "
                  :autocomplete="content.fields.phone.autocomplete"
                  required
                  @input="onPhoneInput"
                />
                <label
                  class="contact-field__label"
                  for="contact-phone"
                >
                  {{ content.fields.phone.label }}
                </label>
              </div>

              <div
                class="contact-field stagger-item"
                :style="{ '--stagger': 5 }"
              >
                <input
                  id="contact-email"
                  v-model.trim="form.email"
                  class="contact-field__input"
                  type="email"
                  name="email"
                  placeholder=" "
                  :autocomplete="content.fields.email.autocomplete"
                  required
                />
                <label
                  class="contact-field__label"
                  for="contact-email"
                >
                  {{ content.fields.email.label }}
                </label>
              </div>
            </div>

            <div class="contact__fields-col">
              <div
                class="contact-field stagger-item"
                :style="{ '--stagger': 2 }"
              >
                <input
                  id="contact-last-name"
                  v-model.trim="form.lastName"
                  class="contact-field__input"
                  type="text"
                  name="lastName"
                  placeholder=" "
                  :autocomplete="content.fields.lastName.autocomplete"
                  required
                />
                <label
                  class="contact-field__label"
                  for="contact-last-name"
                >
                  {{ content.fields.lastName.label }}
                </label>
              </div>

              <div
                class="contact-field contact-field--message stagger-item"
                :style="{ '--stagger': 4 }"
              >
                <textarea
                  id="contact-message"
                  v-model.trim="form.message"
                  class="contact-field__input contact-field__textarea"
                  name="message"
                  placeholder=" "
                  aria-describedby="contact-message-hint"
                  required
                />
                <label
                  class="contact-field__label"
                  for="contact-message"
                >
                  {{ content.fields.message.label }}
                </label>
                <span
                  id="contact-message-hint"
                  class="contact-field__hint"
                >
                  {{ content.fields.message.hint }}
                </span>
              </div>
            </div>
          </div>

          <div class="contact__services">
            <p
              class="contact__services-title stagger-item"
              :style="{ '--stagger': 6 }"
            >
              {{ content.servicesTitle }}
            </p>

            <div class="contact__services-body">
              <div class="contact__services-cols">
                <div
                  v-for="(column, columnIndex) in serviceColumns"
                  :key="columnIndex"
                  class="contact__services-col"
                >
                  <label
                    v-for="(service, serviceIndex) in column"
                    :key="service.value"
                    class="contact-check stagger-item"
                    :class="{ 'contact-check--active': isServiceSelected(service.value) }"
                    :style="{ '--stagger': 7 + columnIndex + serviceIndex * 2 }"
                  >
                    <input
                      v-model="form.services"
                      class="contact-check__input"
                      type="checkbox"
                      name="services[]"
                      :value="service.value"
                    />
                    <span
                      class="contact-check__box"
                      aria-hidden="true"
                    >
                      <TickIcon
                        v-if="isServiceSelected(service.value)"
                        class="contact-check__tick"
                      />
                    </span>
                    <span class="contact-check__label">{{ service.label }}</span>
                  </label>
                </div>
              </div>

              <UiButtonLink
                class="contact__submit stagger-item"
                :style="{ '--stagger': 13 }"
                :text="submitLabel"
                type="submit"
                :disabled="isSubmitting"
              />
            </div>
          </div>

          <p
            v-if="statusMessage"
            class="contact__status"
            :class="`contact__status--${statusType}`"
            role="status"
          >
            {{ statusMessage }}
          </p>
        </form>
      </div>

      <div
        class="contact__media stagger-item"
        :style="{ '--stagger': 2 }"
      >
        <img
          :src="content.image"
          :alt="content.imageAlt"
          class="contact__image"
          fetchpriority="high"
          decoding="async"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { contactSection } from '~/content/pages/contact.js'
import UiButtonLink from '@/components/ui/UiButtonLink.vue'
import TickIcon from '@/assets/img/contact/tick.svg?component'

const content = contactSection
const { getUsPhoneDigits, onPhoneInput: formatPhoneInput } = useUsPhoneMask()

const form = reactive({
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  message: '',
  services: [...content.defaultServices],
  company: '',
})

const isSubmitting = ref(false)
const statusMessage = ref('')
const statusType = ref('info')

const serviceColumns = computed(() => {
  const mid = Math.ceil(content.services.length / 2)
  return [content.services.slice(0, mid), content.services.slice(mid)]
})

const submitLabel = computed(() => {
  return isSubmitting.value ? 'Sending...' : content.submitText
})

const isServiceSelected = (value) => form.services.includes(value)

const resetStatus = () => {
  statusMessage.value = ''
  statusType.value = 'info'
}

const onPhoneInput = (event) => {
  const formatted = formatPhoneInput(event)
  form.phone = formatted
  event.target.value = formatted
}

const validate = () => {
  if (!form.firstName || !form.lastName || !form.phone || !form.email || !form.message) {
    statusType.value = 'error'
    statusMessage.value = 'Please fill in all required fields.'
    return false
  }

  if (getUsPhoneDigits(form.phone).length !== 10) {
    statusType.value = 'error'
    statusMessage.value = 'Please enter a valid 10-digit US phone number.'
    return false
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(form.email)) {
    statusType.value = 'error'
    statusMessage.value = 'Please enter a valid email address.'
    return false
  }

  return true
}

const onSubmit = async () => {
  resetStatus()

  if (!validate()) {
    return
  }

  isSubmitting.value = true

  const payload = {
    firstName: form.firstName,
    lastName: form.lastName,
    phone: form.phone,
    email: form.email,
    message: form.message,
    services: form.services,
    company: form.company,
  }

  try {
    const response = await fetch(content.endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Unable to send your message. Please try again.')
    }

    statusType.value = 'success'
    statusMessage.value = data.message || 'Thank you! Your message has been sent.'

    form.firstName = ''
    form.lastName = ''
    form.phone = ''
    form.email = ''
    form.message = ''
    form.services = [...content.defaultServices]
    form.company = ''
  } catch (error) {
    statusType.value = 'error'
    statusMessage.value =
      error instanceof Error
        ? error.message
        : 'Unable to send your message. Please try again later.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped lang="scss">
section.contact {
  padding: 60px 30px 120px;
  border-top: 1px solid $color-gray-dark;
}

.contact {
  &__inner {
    display: flex;
    align-items: center;
    gap: 40px;
  }

  &__content {
    @include flex-column(30px, stretch);
    flex: 1 1 0;
    width: 100%;
    min-width: 0;
  }

  &__intro {
    @include flex-column(20px, stretch);
  }

  &__title {
    margin: 0;
  }

  &__description {
    max-width: 627px;
    line-height: 24px;
  }

  &__form {
    @include flex-column(30px, stretch);
    width: 100%;
  }

  &__honeypot {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  &__fields {
    display: flex;
    gap: 16px;
    align-items: stretch;
  }

  &__fields-col {
    @include flex-column(20px, stretch);
    flex: 1 1 0;
    min-width: 0;
  }

  &__services {
    @include flex-column(20px, flex-start);
    width: 100%;
  }

  &__services-title {
    @include font(24px, 400, 'inter');
    margin: 0;
    width: 100%;
    color: $color-gray;
    line-height: normal;
  }

  &__services-body {
    @include flex-column(40px, flex-start);
    width: 100%;
  }

  &__services-cols {
    display: flex;
    gap: 40px;
    width: 100%;
    min-width: 0;
  }

  &__services-col {
    @include flex-column(16px, stretch);
    flex: 0 1 182px;
  }

  &__submit {
    width: 203px;
    height: 42px;
    padding-top: 10px;
    padding-bottom: 10px;
  }

  &__status {
    @include font(14px, 400, 'inter', 20px);
    margin: 0;

    &--success {
      color: $color-accent;
    }

    &--error {
      color: #e35d5d;
    }
  }

  &__media {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1 1 0;
    width: 100%;
    min-width: 0;
  }

  &__image {
    display: block;
    width: 100%;
    height: auto;
    max-height: 465px;
    object-fit: cover;
    object-position: center;
  }
}

.contact-field {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;

  &__label {
    @include font(16px, 400, 'inter', 24px);
    position: absolute;
    top: 16px;
    left: 16px;
    color: $color-gray;
    pointer-events: none;
    transform-origin: left top;
    transition:
      transform 0.18s ease,
      color 0.18s ease;
  }

  &__hint {
    @include font(13px, 400, 'inter', 18px);
    margin-top: 6px;
    color: #3d3d3d;
  }

  &__input {
    @include font(16px, 400, 'inter', 24px);
    display: block;
    width: 100%;
    padding: 26px 16px 10px;
    border: 1px solid $color-gray-dark;
    border-radius: 0;
    background: transparent;
    color: $color-white;
    outline: none;
    transition: border-color 0.2s ease;
    caret-color: $color-white;

    &::placeholder {
      color: transparent;
    }

    &:hover {
      border-color: $color-gray-line;

      + .contact-field__label {
        color: $color-white;
      }
    }

    &:focus-visible {
      border-color: $color-accent;
      box-shadow: 0 0 0 1px $color-accent;
    }

    &:focus + .contact-field__label,
    &:not(:placeholder-shown) + .contact-field__label,
    &:-webkit-autofill + .contact-field__label {
      transform: translateY(-11px) scale(0.75);
    }

    &:focus + .contact-field__label {
      color: $color-accent;
    }

    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-text-fill-color: $color-white;
      caret-color: $color-white;
      box-shadow: 0 0 0 1000px $color-bg inset;
      transition: background-color 99999s ease-out;
    }
  }

  &__textarea {
    flex: 1 1 auto;
    width: 100%;
    min-height: 108px;
    height: 100%;
    resize: vertical;
  }

  &--message {
    flex: 1 1 auto;
    min-height: 0;
  }
}

.contact-check {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  cursor: pointer;
  user-select: none;

  &__input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
    margin: 0;
    pointer-events: none;
  }

  &__box {
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    flex: 0 0 16px;
    width: 16px;
    height: 16px;
    padding: 4px;
    border: 1px solid $color-gray-dark;
    box-sizing: border-box;
    transition: border-color 0.2s ease;
  }

  &__tick {
    display: block;
    width: 8px;
    height: 8px;
    color: $color-white;
  }

  &__label {
    @include font(20px, 400, 'inter');
    color: $color-gray;
    line-height: normal;
    white-space: nowrap;
    transition: color 0.2s ease;
  }

  &:hover {
    .contact-check__box {
      border-color: $color-white;
    }

    .contact-check__label {
      color: $color-white;
    }
  }

  &--active {
    .contact-check__box {
      border-color: $color-white;
    }

    .contact-check__label {
      color: $color-white;
    }
  }

  &:focus-within {
    .contact-check__box {
      border-color: $color-accent;
      box-shadow: 0 0 0 1px $color-accent;
    }

    .contact-check__label {
      color: $color-white;
    }
  }
}

@include below-tablet {
  .contact {
    &__inner {
      flex-direction: column;
      align-items: stretch;
    }

    &__image {
      max-height: 420px;
    }
  }
}

@include below-mobile {
  .contact {
    &__fields {
      flex-direction: column;
    }

    &__services-cols {
      flex-direction: column;
      gap: 16px;
    }

    &__services-col {
      flex-basis: auto;
    }
  }

  .contact-check__label {
    white-space: normal;
  }
}

@include below-phone {
  .contact {
    &__image {
      max-height: 280px;
    }
  }
}
</style>
