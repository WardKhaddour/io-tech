import { Banner, Footer } from '@/components'
import { isRTL, routing } from '@/i18n/routing'
import { cn } from '@/lib/utils/cn'
import { Providers } from '@/store/providers'
import { hasLocale } from 'next-intl'
import { DM_Sans } from 'next/font/google'
import { notFound } from 'next/navigation'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
})

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}
export const metadata = {
  title: 'IO Tech',
  description: "World's leading software development",
  keywords: 'software, saas',
  author: 'John doe',
  viewport: 'width=device-width, initial-scale=1',
}

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }
  const messages = (await import(`@/i18n/locales/${locale}.json`)).default
  return (
    <html lang={locale} dir={isRTL(locale) ? 'rtl' : 'ltr'}>
      <body className={cn('antialiased', dmSans.className)}>
        <Providers locale={locale} messages={messages}>
          <Banner />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
