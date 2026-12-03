export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function isValidPhilippinePhoneNumber(value) {
  return /^(\+63|0)9\d{9}$/.test(value.replace(/[\s-]/g, ''))
}
