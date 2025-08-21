import { Link } from '@/i18n/navigation'
import { getServices } from '@/lib/api/services'
import { getTranslations } from 'next-intl/server'
import { FiChevronDown, FiHome } from 'react-icons/fi'
import { NavLink } from '../nav-link'
import { MobileNav } from './mobile-nav'
import { SearchForm } from './search-form'

export const Header = async () => {
  const t = await getTranslations()
  const services = await getServices()

  const links = [
    { name: 'home', label: t('links.home'), href: '/' },
    { name: 'aboutUs', label: t('links.aboutUs'), href: '#' },
    {
      name: 'services',
      label: t('links.services'),
      href: '#',
      dropdown: services.map(service => ({
        label: service.title,
        href: `/services/${service.slug}`,
      })),
    },
    { name: 'blog', label: t('links.blog'), href: '#' },
    { name: 'ourTeam', label: t('links.ourTeam'), href: '#' },
    { name: 'contactUs', label: t('links.contactUs'), href: '#' },
  ]

  return (
    <header className='z-50 px-6 py-4 md:px-4 lg:px-28'>
      <div className='relative mx-auto flex items-center justify-between'>
        <Link href='/'>
          <FiHome className='text-2xl' />
        </Link>

        <nav className='mx-auto hidden w-full flex-1 items-center justify-center gap-4 md:flex'>
          {links.map(link => (
            <div key={link.name} className='group'>
              <NavLink
                href={link.href}
                className={{
                  active: 'underline underline-offset-4',
                  main: 'flex items-center gap-1 py-2 transition-colors hover:text-gray-300',
                }}
              >
                {link.label}
                {link.dropdown && (
                  <FiChevronDown className='text-sm transition-transform duration-200 group-hover:rotate-180' />
                )}
              </NavLink>

              {link.dropdown ? (
                <div className='bg-brown fixed top-15 left-1/2 -z-10 w-[90vw] -translate-x-1/2 -translate-y-full transform p-8 text-white opacity-0 shadow-2xl transition-all duration-300 group-hover:z-50 group-hover:translate-y-0 group-hover:opacity-100'>
                  <div className='mx-auto max-w-7xl'>
                    <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                      {link.dropdown.map((item, idx) => (
                        <Link
                          key={idx}
                          href={item.href}
                          className='group/item flex items-start space-x-3 rounded-lg p-3 transition-all duration-200 hover:underline'
                        >
                          <div className='font-medium'>{item.label}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className='hidden items-center justify-end gap-4 md:flex'>
          <SearchForm />
          <Link
            href='#'
            className='rounded border border-current px-4 py-2 text-sm transition'
          >
            {t('actions.bookAppointment')}
          </Link>
        </div>

        <MobileNav links={links} />
      </div>
    </header>
  )
}
