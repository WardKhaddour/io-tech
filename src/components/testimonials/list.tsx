'use client'
import { Client } from '@/lib/api/client'
import { cn } from '@/lib/utils/cn'
import Image from 'next/image'
import { use } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { Carousel } from '../carousel'

const Member = ({ member }: { member: Client }) => {
  const { name, testimonial } = member
  return (
    <div className='flex w-full gap-8 text-white'>
      <Image
        src={'/images/avatar.png'}
        alt={name}
        width={400}
        height={400}
        className='bg-light-brown object-cover'
      />
      <div className='flex flex-col justify-between gap-2'>
        <p
          dangerouslySetInnerHTML={{
            __html: testimonial,
          }}
        />
        <span>
          <p className='text-2xl font-semibold'>John Doe</p>
          <p>{name}</p>
        </span>
      </div>
    </div>
  )
}

type Props = {
  reviews: Promise<Client[]>
  className?: string
}
export const TestimonialsList: React.FC<Props> = ({ reviews, className }) => {
  const testimonials = use(reviews)
  if (!testimonials.length) return null

  return (
    <div className={cn('relative w-full', className)}>
      <Carousel
        showArrows
        renderNextArrow={(goNext, isActive) => (
          <button
            onClick={goNext}
            className={cn(
              'absolute end-0 -bottom-16 rounded-full bg-white p-2 text-3xl',
              isActive
                ? 'text-brown cursor-pointer bg-white'
                : 'cursor-not-allowed bg-white/10 text-white',
            )}
          >
            <FiArrowRight className='rtl:rotate-180' />
          </button>
        )}
        renderPrevArrow={(goPrev, isActive) => (
          <button
            onClick={goPrev}
            className={cn(
              'absolute end-16 -bottom-16 rounded-full p-2 text-3xl',
              isActive
                ? 'text-brown cursor-pointer bg-white'
                : 'cursor-not-allowed bg-white/10 text-white',
            )}
          >
            <FiArrowLeft className='rtl:rotate-180' />
          </button>
        )}
        slidesPerView={1}
        className='static mx-auto items-center'
        slides={testimonials.map(testimonial => (
          <Member key={testimonial.id} member={testimonial} />
        ))}
      />
    </div>
  )
}
