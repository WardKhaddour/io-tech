import { getTeamMembers } from '@/lib/api/team'
import { getTranslations } from 'next-intl/server'
import { TeamList } from './list'

export const Team = async () => {
  const t = await getTranslations()
  const team = getTeamMembers()

  return (
    <section className='bg-light-grey text-brown flex flex-col items-center gap-5 px-8 py-8 md:px-32'>
      <h3 className='text-center text-5xl font-bold'>{t('team.title')}</h3>
      <p className='max-w-5xl text-center text-lg font-medium'>
        {t('team.description')}
      </p>
      <TeamList team={team} className='mt-10' />
    </section>
  )
}
