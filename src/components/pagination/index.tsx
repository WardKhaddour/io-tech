import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils/cn'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

type PaginationLinkProps = {
  page: number
  href: string
  currentPage: number
  isCurrent?: boolean
}

const PaginationLink: React.FC<PaginationLinkProps> = ({
  page,
  href,
  currentPage,
  isCurrent = false,
}) => {
  const isActive = isCurrent || page === currentPage

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'inline-flex h-9 min-w-[36px] items-center justify-center rounded-lg px-3 text-sm transition-colors duration-150',
        isActive ? 'text-brown underline' : 'text-black hover:underline',
      )}
    >
      {page}
    </Link>
  )
}

type Props = {
  page: number
  lastPage: number
  align?: 'start' | 'center' | 'end'
  className?: string
  searchParams?: Record<string, string>
}

export const Pagination: React.FC<Props> = ({
  page,
  lastPage,
  align = 'start',
  className = '',
  searchParams = {},
}) => {
  const pages: (number | 'dots')[] = []
  const alignment = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
  }

  if (lastPage <= 5) {
    for (let i = 1; i <= lastPage; i++) pages.push(i)
  } else {
    pages.push(1)
    if (page > 3) pages.push('dots')
    if (page > 2) pages.push(page - 1)
    if (page !== 1 && page !== lastPage) pages.push(page)
    if (page < lastPage - 1) pages.push(page + 1)
    if (page < lastPage - 2) pages.push('dots')
    pages.push(lastPage)
  }

  const getHref = (page: string | number) => {
    const params = new URLSearchParams(searchParams)
    params.append('page', page.toString())
    return params.toString()
  }

  return (
    <div
      className={cn(
        'flex w-full items-center gap-2',
        alignment[align],
        className,
      )}
    >
      {page > 1 && (
        <Link
          href={getHref(page - 1)}
          className='inline-flex h-9 w-9 items-center justify-center rounded-lg text-black hover:bg-gray-100'
        >
          <FaChevronLeft className='rtl:rotate-180' />
        </Link>
      )}

      <div className='hidden items-center gap-2 min-[28rem]:flex'>
        {pages.map((p, idx) =>
          p === 'dots' ? (
            <span key={idx} className='rounded border px-2 text-black'>
              ...
            </span>
          ) : (
            <PaginationLink
              key={p}
              page={p}
              currentPage={page}
              href={getHref(p)}
            />
          ),
        )}
      </div>

      <div className='flex min-[28rem]:hidden'>
        <PaginationLink
          page={page}
          currentPage={page}
          isCurrent
          href={getHref(page)}
        />
      </div>

      {page < lastPage && (
        <Link
          href={getHref(page + 1)}
          className='inline-flex h-9 w-9 items-center justify-center rounded-lg text-black hover:bg-gray-100'
        >
          <FaChevronRight className='rtl:rotate-180' />
        </Link>
      )}
    </div>
  )
}
