'use client'

import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { FiArchive, FiChevronDown, FiMenu, FiSearch, FiX } from 'react-icons/fi'

type Props = {
  links: {
    name: string
    label: string
    href: string
    dropdown?: { label: string; href: string }[]
  }[]
}

export const MobileNav: React.FC<Props> = ({ links }) => {
  const t = useTranslations()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => {
    setMenuOpen(false)
    setOpenDropdown(null)
  }

  return (
    <>
      <button
        className='md:hidden'
        onClick={toggleMenu}
        aria-label='Toggle menu'
      >
        {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      <div
        className={`bg-brown fixed inset-0 z-40 transform text-white transition-all duration-300 ease-in-out md:hidden ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className='flex h-full flex-col'>
          <div className='flex items-center justify-between border-b border-gray-700 px-6 py-4'>
            <FiArchive className='text-2xl' />
            <button onClick={closeMenu} aria-label='Close menu'>
              <FiX size={24} />
            </button>
          </div>

          <nav className='flex-1 overflow-y-auto px-6 py-8'>
            {links.map(link => (
              <div key={link.name} className='mb-2'>
                <button
                  onClick={() =>
                    link.dropdown
                      ? setOpenDropdown(
                          openDropdown === link.name ? null : link.name,
                        )
                      : closeMenu()
                  }
                  className='flex cursor-pointer items-center justify-between py-3 text-lg hover:text-gray-300'
                >
                  {link.label}
                  {link.dropdown && <FiChevronDown className='ml-2' />}
                </button>

                {link.dropdown && openDropdown === link.name && (
                  <div className='ml-4 flex flex-col gap-2'>
                    {link.dropdown.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        onClick={closeMenu}
                        className='py-2 hover:text-gray-300'
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className='border-t border-gray-700 p-6'>
            <div className='flex items-center gap-4'>
              <Link
                href='#'
                className='transition-colors hover:text-gray-300'
                onClick={closeMenu}
              >
                <FiSearch className='text-xl' />
              </Link>
              <Link
                href='#'
                className='flex-1 rounded border border-white px-4 py-3 text-center text-sm transition hover:bg-white hover:text-black'
                onClick={closeMenu}
              >
                {t('actions.bookAppointment')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
