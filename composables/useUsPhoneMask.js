const US_PHONE_DIGIT_LIMIT = 10

export function formatUsPhone(value) {
  const digits = String(value ?? '').replace(/\D/g, '').slice(0, US_PHONE_DIGIT_LIMIT)

  if (!digits.length) {
    return ''
  }

  if (digits.length <= 3) {
    return `(${digits}`
  }

  if (digits.length <= 6) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  }

  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

export function getUsPhoneDigits(value) {
  return String(value ?? '').replace(/\D/g, '').slice(0, US_PHONE_DIGIT_LIMIT)
}

export function useUsPhoneMask() {
  const onPhoneInput = (event) => formatUsPhone(event.target.value)

  return {
    formatUsPhone,
    getUsPhoneDigits,
    onPhoneInput,
  }
}
