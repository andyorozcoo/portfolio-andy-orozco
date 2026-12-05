<script setup>
import { useI18n } from '../../i18n'
import { siGithub, siWhatsapp } from 'simple-icons'
import MotionReveal from '../ui/MotionReveal.vue'

const { t } = useI18n()

const channels = [
  {
    label: 'Email',
    detail: 'contact.channel.email',
    icon: 'M3 5h18v14H3z M3 6l9 7 9-7',
    href: 'mailto:andyorozcocastro98@gmail.com',
  },
  {
    label: 'LinkedIn',
    detail: 'contact.channel.linkedin',
    viewBox: '2.5 2.5 15 15',
    icon: 'M16.375 2.5H3.625C3.32663 2.5 3.04048 2.61853 2.8295 2.8295C2.61853 3.04048 2.5 3.32663 2.5 3.625V16.375C2.5 16.6734 2.61853 16.9595 2.8295 17.1705C3.04048 17.3815 3.32663 17.5 3.625 17.5H16.375C16.6734 17.5 16.9595 17.3815 17.1705 17.1705C17.3815 16.9595 17.5 16.6734 17.5 16.375V3.625C17.5 3.32663 17.3815 3.04048 17.1705 2.8295C16.9595 2.61853 16.6734 2.5 16.375 2.5ZM7 15.25H4.75V8.5H7V15.25ZM5.875 7.1875C5.61714 7.18013 5.36716 7.09693 5.15631 6.94831C4.94546 6.79968 4.78309 6.59221 4.68947 6.35183C4.59586 6.11145 4.57516 5.84881 4.62995 5.59673C4.68475 5.34465 4.81262 5.1143 4.99758 4.93448C5.18255 4.75466 5.4164 4.63332 5.66992 4.58565C5.92345 4.53797 6.1854 4.56606 6.42305 4.66641C6.6607 4.76675 6.86351 4.93491 7.00614 5.14986C7.14877 5.36481 7.22489 5.61703 7.225 5.875C7.21908 6.22776 7.07375 6.56384 6.82079 6.80977C6.56782 7.05571 6.22779 7.19151 5.875 7.1875ZM15.25 15.25H13V11.695C13 10.63 12.55 10.2475 11.965 10.2475C11.7935 10.2589 11.6259 10.3041 11.4719 10.3805C11.3179 10.4569 11.1805 10.5629 11.0676 10.6925C10.9547 10.8221 10.8685 10.9728 10.814 11.1358C10.7595 11.2988 10.7378 11.471 10.75 11.6425C10.7463 11.6774 10.7463 11.7126 10.75 11.7475V15.25H8.5V8.5H10.675V9.475C10.8944 9.14125 11.1958 8.86943 11.5504 8.68558C11.905 8.50172 12.3008 8.412 12.7 8.425C13.8625 8.425 15.22 9.07 15.22 11.17L15.25 15.25Z',
    href: 'https://www.linkedin.com/in/andy-orozco',
  },
  {
    label: 'GitHub',
    detail: 'contact.channel.github',
    icon: siGithub.path,
    href: 'https://github.com/andyorozcoo',
  },
  {
    label: 'WhatsApp',
    detail: 'contact.channel.whatsapp',
    icon: siWhatsapp.path,
    href: 'https://wa.me/50685419197',
  },
]
const contactHref = (channel) => {
  if (channel.label !== 'Email') return channel.href
  const subject = encodeURIComponent(t('contact.emailSubject'))
  const body = encodeURIComponent(t('contact.emailBody'))
  return `${channel.href}?subject=${subject}&body=${body}`
}
</script>

<template>
  <div class="section-container contact-layout">
    <MotionReveal as="header" class="section-heading" :y="16">
      <p class="section-eyebrow">{{ t('navigation.contact') }}</p>
      <h2 class="mt-3 font-semibold">{{ t('contact.heading') }}</h2>
      <p class="mt-3 text-pretty text-muted">
        {{ t('contact.intro') }}
      </p>
      <span class="contact-availability">{{ t('contact.availability') }}</span>
    </MotionReveal>

    <ul class="contact-channels" role="list">
      <MotionReveal v-for="(channel, index) in channels" :key="channel.href" as="li" :delay-ms="index * 90" :y="18">
        <a :href="contactHref(channel)" :target="channel.href.startsWith('https:') ? '_blank' : undefined" rel="noopener noreferrer" class="contact-channel">
          <svg aria-hidden="true" :viewBox="channel.viewBox || '0 0 24 24'" class="size-6 text-brand-blue" fill="currentColor">
            <path v-if="channel.label === 'Email'" :d="channel.icon" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
            <path v-else :d="channel.icon" />
          </svg>
          <span class="font-semibold">{{ channel.label }}</span>
          <span class="text-sm text-muted">{{ t(channel.detail) }}</span>
        </a>
      </MotionReveal>
    </ul>
  </div>
</template>
