'use client'

import { Link } from '@/i18n/navigation'
import { Service } from '@/lib/api/services'
import { useTranslations } from 'next-intl'
import { use } from 'react'

type Props = {
  servicesPromise: Promise<{ services: Service[] }>
  term?: string
}

export const SearchResult: React.FC<Props> = ({ servicesPromise, term }) => {
  const t = useTranslations()
  const { services } = use(servicesPromise)
  console.log(services)

  if (!services || services.length === 0) {
    return (
      <div className='py-12 text-center'>
        <svg
          className='mx-auto h-12 w-12 text-gray-400'
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
          />
        </svg>

        <p className='mt-1 text-gray-500'>
          {term
            ? t('services.noResultsForTerm', { term })
            : t('services.noServicesAvailable')}
        </p>
      </div>
    )
  }
  return (
    <ul className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
      {services.map(service => (
        <li className='text-brown mb-4' key={service.id}>
          <h2 className='font-medium'>{service.title}</h2>
          <Link
            href={`/services/${service.slug}`}
            className='font-bold underline'
          >
            {t('links.learnMore')}
          </Link>
        </li>
      ))}
    </ul>
  )
}
