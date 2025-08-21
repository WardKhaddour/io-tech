import { SearchResult } from '@/components'
import { Pagination } from '@/components/pagination'
import { ServicesSkeleton } from '@/components/search-result/skeleton'
import { Link } from '@/i18n/navigation'
import { search } from '@/lib/api/search'
import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'
import { FaChevronLeft } from 'react-icons/fa'

type Props = {
  searchParams: Promise<{ term?: string; page?: string }>
}

export default async function Search({ searchParams }: Props) {
  const params = await searchParams
  const { term, page } = params
  const t = await getTranslations()
  const services = search({
    searchTerm: term || '',
    page: page || '1',
  })
  return (
    <main className='bg-gray-50 px-8 py-8 md:px-24'>
      <Link href='/' className='mb-8 flex items-center gap-2 font-bold'>
        <FaChevronLeft className='rtl:rotate-180' />
        {t('links.back')}
      </Link>
      <div className='container mx-auto px-4'>
        <Suspense fallback={<ServicesSkeleton />}>
          <SearchResult servicesPromise={services} term={term} />
        </Suspense>
      </div>
      <Pagination lastPage={2} page={1} align='end' searchParams={params} />
    </main>
  )
}
