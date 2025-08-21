import { getClients } from '@/lib/api/client'
import { getTranslations } from 'next-intl/server'
import { TestimonialsList } from './list'

export const Testimonials = async () => {
  const t = await getTranslations()
  const reviews = getClients()

  return (
    <section className='bg-brown flex flex-col gap-5 px-8 py-32 text-white md:px-32'>
      <h3 className='text-5xl font-bold'>{t('testimonials.title')}</h3>
      <p className='max-w-5xl text-lg'>{t('testimonials.description')}</p>
      <TestimonialsList reviews={reviews} className='mt-10' />
    </section>
  )
}
