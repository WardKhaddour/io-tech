'use client'

import { Locale, NextIntlClientProvider } from 'next-intl'
import { Toaster } from 'react-hot-toast'
import { Provider } from 'react-redux'
import { store } from '.'
import { LanguageProvider } from './language-provider'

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
      <Provider store={store}>
        <LanguageProvider locale={locale} />
        <Toaster position='bottom-right' />
        {children}
      </Provider>
    </NextIntlClientProvider>
  )
}
