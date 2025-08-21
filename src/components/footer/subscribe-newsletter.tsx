'use client'

import { inputClassNames } from '@/common/constants/class-names'
import { cn } from '@/lib/utils/cn'
import { useTranslations } from 'next-intl'

export const SubscribeNewsLetter = () => {
  const t = useTranslations()
  return (
    <form className='relative w-full sm:w-72'>
      <input
        className={cn(inputClassNames, 'w-full pe-10')}
        placeholder={t('forms.emailPH')}
      />
      <button className='bg-brown hover:bg-brown/80 absolute end-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-lg px-2 py-1 transition-colors'>
        {t('actions.subscribe')}
      </button>
    </form>
  )
}
