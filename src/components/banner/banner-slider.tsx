'use client'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils/cn'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'
import { BiChevronLeft } from 'react-icons/bi'

const slides = [
  {
    id: 1,
    title: 'Lorem ipsum',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi sequi magni impedit id doloribus!',
    image: '/images/avatar.png',
    bg: '/images/banner-bg.jpg',
  },
  {
    id: 2,
    title: 'Dolor sit amet',
    description:
      'Explicabo illum excepturi incidunt saepe atque maiores. Dolores pariatur ratione doloribus.',
    image: '/images/avatar.png',
    bg: '/images/banner-bg.jpg',
  },
  {
    id: 3,
    title: 'Consectetur elit',
    description:
      'Tempora suscipit odio eveniet veniam temporibus eos fugiat! Ducimus ratione magni laudantium.',
    image: '/images/avatar.png',
    bg: '/images/banner-bg.jpg',
  },
]

export const BannerSlider = () => {
  const t = useTranslations()
  const [current, setCurrent] = useState(0)

  const prevSlide = () =>
    setCurrent(prev => (prev === 0 ? slides.length - 1 : prev - 1))

  return (
    <>
      {slides.map((slide, index) => (
        <section
          key={slide.id}
          className={cn(
            'flex min-h-screen w-full flex-col-reverse items-center justify-center gap-10 bg-cover bg-fixed bg-center bg-no-repeat px-8 text-center text-white transition-opacity duration-700 ease-in-out',
            'absolute inset-0 z-10',
            'md:gap-16 md:text-left lg:flex-row lg:gap-3 lg:px-2',
            index === current ? 'opacity-100' : 'opacity-0',
          )}
          style={{ backgroundImage: `url(${slide.bg})` }}
        >
          <div className='from-brown/30 to-brown/70 absolute inset-0 z-0 bg-gradient-to-b' />

          <div className='relative flex flex-col items-center gap-8 md:items-start md:gap-10'>
            <h1 className='text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl'>
              {slide.title}
            </h1>
            <p className='max-w-xl text-base font-medium sm:text-lg md:text-xl'>
              {slide.description}
            </p>
            <Link
              href='#'
              className='text-brown hover:bg-brown w-fit rounded-2xl bg-white px-6 py-3 font-semibold shadow-md transition hover:text-white'
            >
              {t('links.readMore')}
            </Link>
          </div>

          <div className='bg-brown relative z-10 flex-shrink-0'>
            <Image
              src={slide.image}
              alt={`${slide.title} illustration`}
              width={200}
              height={200}
              priority={index === current}
              className='h-auto w-full max-w-xs object-contain md:max-w-sm lg:max-w-md'
            />
          </div>
        </section>
      ))}

      <button
        onClick={prevSlide}
        aria-label='Previous slide'
        className='absolute top-1/2 -left-2 z-20 -translate-y-1/2 rounded-full p-3 text-white transition hover:bg-white/50 md:left-4'
      >
        <BiChevronLeft className='h-6 w-6' />
      </button>

      <div className='absolute top-1/2 left-3 z-20 flex w-fit translate-y-16 flex-col justify-center gap-3 md:left-8'>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={cn(
              'h-3 w-3 cursor-pointer rounded-full transition',
              index === current ? 'bg-white' : 'outline outline-white',
            )}
          />
        ))}
      </div>
    </>
  )
}
