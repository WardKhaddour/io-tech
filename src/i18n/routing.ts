import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'fr', 'ar'],

  defaultLocale: 'en',
})
export const isRTL = (l: string) => l === 'ar'
