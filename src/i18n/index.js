import { readonly, ref } from 'vue'
import es from './locales/es.js'
import en from './locales/en.js'

const messages = { es, en }
const defaultLocale = 'es'
const storageKey = 'portfolio.locale'
const locale = ref(defaultLocale)
const currentLocale = readonly(locale)

function applyLocale(value) {
  document.documentElement.lang = value
  locale.value = value
  document.title = t('metadata.title')
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('metadata.description'))
}

export function initializeI18n() {
  let preference
  try {
    preference = window.localStorage.getItem(storageKey)
  } catch {
    // The portfolio remains usable when storage is blocked.
  }
  applyLocale(Object.hasOwn(messages, preference) ? preference : defaultLocale)
}

function setLocale(value) {
  if (!Object.hasOwn(messages, value) || value === locale.value) return
  applyLocale(value)
  try {
    window.localStorage.setItem(storageKey, value)
  } catch {
    // Keep the active language for this visit.
  }
}

function t(key, params = {}) {
  const catalog = messages[locale.value]
  const message = Object.hasOwn(catalog, key) ? catalog[key] : Object.hasOwn(es, key) ? es[key] : key
  return message.replace(/\{(\w+)\}/g, (placeholder, name) =>
    Object.hasOwn(params, name) ? String(params[name]) : placeholder,
  )
}

export function useI18n() {
  return { locale: currentLocale, setLocale, t }
}
