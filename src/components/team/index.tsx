import { getTranslations } from 'next-intl/server'

export const Team = async () => {
  const t = await getTranslations()
  return (
    <section className='bg-light-grey text-brown flex flex-col items-center gap-5 p-8'>
      <h3 className='text-center text-5xl font-bold'>{t('team.title')}</h3>
      <p className='max-w-5xl text-center text-lg font-medium'>
        {t('team.description')}
      </p>
      <ul></ul>
    </section>
  )
}
