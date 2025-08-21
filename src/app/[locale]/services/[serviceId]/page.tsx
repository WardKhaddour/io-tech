import { Link } from '@/i18n/navigation'
import { getTranslations } from 'next-intl/server'
import { FaChevronLeft } from 'react-icons/fa'

type Props = {
  params: Promise<{ serviceId: string }>
}

export default async function ServiceDetails({ params }: Props) {
  const { serviceId } = await params
  const t = await getTranslations()
  return (
    <main className='text-brown my-10 px-8 md:px-24'>
      <Link href='/' className='flex items-center gap-2 font-bold'>
        <FaChevronLeft />
        {t('links.back')}
      </Link>
      {serviceId}
    </main>
  )
}
