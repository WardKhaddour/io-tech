import { getTranslations } from 'next-intl/server'

export const Testimonials = async () => {
  const t = await getTranslations()
  return (
    <section className='bg-brown flex flex-col gap-5 p-8 text-white'>
      <h3 className='text-5xl font-bold'>{t('testimonials.title')}</h3>
      <p className='max-w-5xl text-lg'>{t('testimonials.description')}</p>
      <ul></ul>
    </section>
  )
}
