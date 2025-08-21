'use client'

import { Locale, NextIntlClientProvider } from 'next-intl'
import { Provider } from 'react-redux'
import { store } from '.'

export function Providers({
  children,
  locale,
  messages,
}: {
  children: React.ReactNode
  locale: Locale
  messages: Record<string, string>
}) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Provider store={store}>{children}</Provider>
    </NextIntlClientProvider>
  )
}
