'use client'

import { inputClassNames } from '@/common/constants/class-names'
import { cn } from '@/lib/utils/cn'
import { useTranslations } from 'next-intl'
import Form from 'next/form'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'

export const SearchForm = () => {
  const t = useTranslations()
  const [isOpen, setIsOpen] = useState(false)
  const searchParams = useSearchParams()
  const term = searchParams.get('term') || ''
  return (
    <div className='relative'>
      <button
        className='transition-colors hover:text-gray-300'
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <FiX className='text-xl' />
        ) : (
          <FiSearch className='text-xl' />
        )}
      </button>

      {isOpen && (
        <div className='absolute top-full right-0 mt-2 min-w-[300px] rounded-lg bg-white p-4 shadow-lg rtl:right-auto rtl:left-0'>
          <Form
            action='/search'
            className='relative w-full sm:w-72'
            onSubmit={() => setIsOpen(false)}
          >
            <input
              className={cn(
                inputClassNames,
                'border-brown w-full border pe-10 !ring-offset-0',
              )}
              name='term'
              placeholder={t('forms.searchPH')}
              defaultValue={term}
              // eslint-disable-next-line jsx-a11y/no-autofocus
              autoFocus
            />
            <button className='bg-brown hover:bg-brown/80 absolute end-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-lg px-2 py-1 transition-colors'>
              <FiSearch className='text-xl' />
            </button>
          </Form>
        </div>
      )}
    </div>
  )
}
