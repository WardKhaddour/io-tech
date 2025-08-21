'use client'

import { inputClassNames } from '@/common/constants/class-names'
import { addSubscriber } from '@/lib/api/subscribe'
import { cn } from '@/lib/utils/cn'
import { useFormik } from 'formik'
import { withZodSchema } from 'formik-validator-zod'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { z } from 'zod'
export const SubscribeNewsLetter = () => {
  const t = useTranslations()
  const [isPending, setIsPending] = useState(false)
  const schema = z.object({
    email: z.string().email({
      message: t('forms.invalidEmail'),
    }),
  })

  const formik = useFormik({
    initialValues: { email: '' },
    validate: withZodSchema(schema),
    onSubmit: async values => {
      try {
        setIsPending(true)
        await addSubscriber(values.email)
        toast.success(t('forms.subscribeSuccess'))
      } catch (_) {
        console.log('', _)

        toast.error(t('forms.subscribeFailed'))
      } finally {
        setIsPending(false)
      }
    },
  })

  return (
    <form className='relative w-full sm:w-72' onSubmit={formik.handleSubmit}>
      <input
        name='email'
        type='email'
        className={cn(inputClassNames, 'w-full pe-10')}
        placeholder={t('forms.emailPH')}
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        disabled={isPending}
      />
      <button
        type='submit'
        className='bg-brown hover:bg-brown/80 absolute end-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-lg px-2 py-1 transition-colors'
        disabled={isPending || !formik.isValid}
      >
        {t('actions.subscribe')}
      </button>
    </form>
  )
}
