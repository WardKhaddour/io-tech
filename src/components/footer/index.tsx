import { Link } from '@/i18n/navigation'
import { getTranslations } from 'next-intl/server'
import { FaFacebookF, FaGooglePlusG, FaTwitter } from 'react-icons/fa'
import { SubscribeNewsLetter } from './subscribe-newsletter'

const socialLinks = [
  { label: <FaTwitter className='h-5 w-5' />, href: '#', name: 'twitter' },
  { label: <FaFacebookF className='h-5 w-5' />, href: '#', name: 'facebook' },
  { label: <FaGooglePlusG className='h-7 w-7' />, href: '#', name: 'google' },
]

const currentYear = new Date().getFullYear()

export const Footer = async () => {
  const t = await getTranslations()

  const links = [
    { label: t('links.about'), href: '#', name: 'about' },
    { label: t('links.strategy'), href: '#', name: 'strategy' },
    { label: t('links.advantages'), href: '#', name: 'advantages' },
    { label: t('links.responsibility'), href: '#', name: 'responsibility' },
    { label: t('links.ourServices'), href: '#', name: 'services' },
  ]
  return (
    <footer className='bg-brown dark:text-brown flex flex-col gap-8 p-8 text-white dark:bg-white'>
      <section className='flex flex-col gap-4 md:flex-row md:items-center md:justify-end'>
        <SubscribeNewsLetter />
        <nav>
          <ul className='flex items-center gap-4'>
            <li>
              <Link href='#' className='transition-all hover:underline'>
                {t('links.contacts')}
              </Link>
            </li>
            {socialLinks.map(({ href, label, name }) => (
              <li key={name}>
                <Link
                  href={href}
                  className='transition-transform hover:scale-110'
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <div className='mx-auto h-[2px] w-full bg-white/20'></div>

      <section className='flex flex-col justify-between gap-4 md:flex-row md:flex-wrap md:items-center'>
        <ul className='flex flex-col gap-4 md:flex-row'>
          {links.map(({ href, label, name }) => (
            <li key={name}>
              <Link
                href={href}
                className='transition-transform hover:scale-110'
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <p>
          &copy; {currentYear}. {t('copyRights.title')}
        </p>
      </section>
    </footer>
  )
}
