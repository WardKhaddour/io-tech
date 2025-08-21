import { Link } from '@/i18n/navigation'
import { getServices } from '@/lib/api/services'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { FaChevronLeft } from 'react-icons/fa'

type Props = {
  params: Promise<{ slug: string }>
}

export default async function ServiceDetails({ params }: Props) {
  const { slug } = await params
  const t = await getTranslations()
  const services = await getServices()
  const service = services.find(s => s.slug === slug)
  if (!service) {
    return notFound()
  }
  return (
    <main className='text-brown from-brown/10 to-brown/30 z-0 bg-gradient-to-b px-8 py-10 md:px-24'>
      <Link href='/' className='flex items-center gap-2 font-bold'>
        <FaChevronLeft className='rtl:rotate-180' />
        {t('links.back')}
      </Link>

      <h2 className='my-16 text-5xl font-medium'>{service.title}</h2>

      <p
        dangerouslySetInnerHTML={{
          __html: service.description,
        }}
      />

      <section className='bg-beige mt-8 mb-12'>
        <h3 className='mb-6 text-3xl font-semibold'>
          Comprehensive Service Overview
        </h3>

        <ul className='mb-8 flex flex-col'>
          <li className='flex gap-5'>
            <div className='bg-brown/10 h-full w-1 self-stretch'>&nbsp;</div>
            <div>
              <span className='flex items-start gap-3'>
                <span className='bg-brown mt-1.5 h-3 w-3 flex-shrink-0' />
                <span>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                </span>
              </span>
              <p className='block w-full'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia
                quam, non enim delectus provident, autem molestiae neque labore
                asperiores natus fugiat suscipit vel, modi quas assumenda illo
                numquam ad tenetur?
              </p>
            </div>
          </li>
        </ul>
      </section>
    </main>
  )
}
